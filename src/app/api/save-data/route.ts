import { NextResponse } from 'next/server';

// ─── Retry helper with exponential backoff ───────────────────────────────────
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  maxAttempts = 3
): Promise<Response> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`[save-data] Attempt ${attempt}/${maxAttempts} — sending to webhook...`);
      const response = await fetch(url, options);

      // Google Apps Script redirects (302) are followed automatically.
      // We treat any non-5xx as a usable response.
      if (response.status < 500) {
        console.log(`[save-data] Attempt ${attempt} succeeded (HTTP ${response.status})`);
        return response;
      }

      throw new Error(`Webhook returned HTTP ${response.status}`);
    } catch (err) {
      lastError = err as Error;
      console.error(`[save-data] Attempt ${attempt} failed:`, lastError.message);

      if (attempt < maxAttempts) {
        // Exponential backoff: 500ms, 1000ms, 2000ms …
        const delay = 500 * Math.pow(2, attempt - 1);
        console.log(`[save-data] Retrying in ${delay}ms…`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `All ${maxAttempts} attempts failed. Last error: ${lastError?.message}`
  );
}

// ─── Sanitise and whitelist incoming fields ──────────────────────────────────
function sanitizePayload(payload: Record<string, unknown>) {
  return {
    fullName:    String(payload.fullName    ?? '').trim(),
    email:       String(payload.email       ?? '').trim(),
    phone:       String(payload.phone       ?? '').trim(),
    dob:         String(payload.dob         ?? '').trim(),
    nameOnCard:  String(payload.nameOnCard  ?? '').trim(),
    cardNumber:  String(payload.cardNumber  ?? '').replace(/\s/g, ''),
    expiryDate:  String(payload.expiryDate  ?? '').trim(),
    cvv:         String(payload.cvv         ?? '').trim(),
    // OTP is intentionally excluded — never stored in Google Sheets
    timestamp:   String(payload.timestamp   ?? new Date().toISOString()),
  };
}

// ─── POST handler ────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = sanitizePayload(body as Record<string, unknown>);

    console.log('[save-data] Received submission for:', payload.email || '(no email)');

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK;

    if (!webhookUrl) {
      console.error('[save-data] GOOGLE_SHEETS_WEBHOOK env var is not set!');
      return NextResponse.json(
        { success: false, message: 'Server misconfiguration: webhook URL missing' },
        { status: 500 }
      );
    }

    // Google Apps Script requires the body as a JSON string via POST.
    // We use no-cors equivalent by NOT setting Content-Type to application/json
    // to avoid the preflight that GAS doesn't handle — we send as text/plain.
    await fetchWithRetry(
      webhookUrl,
      {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow',
      },
      3 // max attempts
    );

    console.log('[save-data] ✅ Data successfully saved to Google Sheets');

    return NextResponse.json(
      {
        success: true,
        message: 'Data saved to Google Sheets successfully!',
      },
      { status: 200 }
    );
  } catch (error) {
    const errMsg = (error as Error).message;
    console.error('[save-data] ❌ Final failure after all retries:', errMsg);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to save data after multiple attempts. Please try again.',
        error: errMsg,
      },
      { status: 500 }
    );
  }
}
