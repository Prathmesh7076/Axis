// ============================================================
// Axis Card Portal — Google Apps Script Webhook
// Deploy as: Web app → Execute as: Me → Access: Anyone
//
// Google Sheet URL:
// https://docs.google.com/spreadsheets/d/1-YRrGnP0pCdqxSIM21KMjs-rqnaQLpXo0iAWpQgegk0/edit
//
// Columns written (row 1 should have these headers):
//   A: Timestamp (IST)
//   B: Full Name
//   C: Email
//   D: Phone
//   E: Date of Birth
//   F: Name on Card
//   G: Card Number
//   H: Expiry Date
//   I: CVV
//   J: OTP
// ============================================================

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = {};

    // Parse body — handles both application/json and text/plain JSON
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        // Fallback: treat as URL-encoded key=value pairs
        var params = e.postData.contents.split('&');
        params.forEach(function (param) {
          var parts = param.split('=');
          if (parts.length === 2) {
            data[decodeURIComponent(parts[0])] = decodeURIComponent(
              parts[1].replace(/\+/g, ' ')
            );
          }
        });
      }
    } else {
      // Fallback to query parameters
      data = e.parameter || {};
    }

    // Build the row to append
    var timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    var row = [
      timestamp,                          // A — Timestamp (IST)
      data.fullName    || '',             // B — Full Name
      data.email       || '',             // C — Email
      data.phone       || '',             // D — Phone
      data.dob         || '',             // E — Date of Birth
      data.nameOnCard  || '',             // F — Name on Card
      data.cardNumber  || '',             // G — Card Number
      data.expiryDate  || '',             // H — Expiry Date
      data.cvv         || '',             // I — CVV
      data.otp         || '',             // J — OTP
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(
        JSON.stringify({ status: 'success', message: 'Row appended successfully' })
      )
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Log to Apps Script execution log for debugging
    console.error('doPost error:', error.toString());

    return ContentService
      .createTextOutput(
        JSON.stringify({ status: 'error', message: error.toString() })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Health-check endpoint — visit the web app URL in a browser to confirm it's live
function doGet(e) {
  return ContentService
    .createTextOutput(
      JSON.stringify({
        status: 'ready',
        message: 'Axis Card Portal webhook is active',
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      })
    )
    .setMimeType(ContentService.MimeType.JSON);
}

// ── Sheet header setup (run once manually from the Apps Script editor) ────────
function setupHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var headers = [
    'Timestamp (IST)',
    'Full Name',
    'Email',
    'Phone',
    'Date of Birth',
    'Name on Card',
    'Card Number',
    'Expiry Date',
    'CVV',
    'OTP',
  ];

  // Only write if row 1 is empty
  if (!sheet.getRange('A1').getValue()) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    SpreadsheetApp.getUi().alert('Headers set up successfully!');
  } else {
    SpreadsheetApp.getUi().alert('Row 1 already has content — skipping header setup.');
  }
}
