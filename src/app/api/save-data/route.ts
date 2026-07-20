import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('Data received:', body);

    // Use Google Apps Script webhook
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK;
    
    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      console.log('Webhook sent');
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Data saved successfully!',
      data: body
    }, { status: 200 });
    
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to save data',
      error: (error as Error).message
    }, { status: 500 });
  }
}
