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
//
// NOTE: OTP is intentionally NOT stored — used only for client-side verification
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
      data = e.parameter || {};
    }

    // IST timestamp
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

    // 9 columns — OTP intentionally excluded
    var row = [
      timestamp,                 // A — Timestamp (IST)
      data.fullName   || '',     // B — Full Name
      data.email      || '',     // C — Email
      data.phone      || '',     // D — Phone
      data.dob        || '',     // E — Date of Birth
      data.nameOnCard || '',     // F — Name on Card
      data.cardNumber || '',     // G — Card Number
      data.expiryDate || '',     // H — Expiry Date
      data.cvv        || '',     // I — CVV
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(
        JSON.stringify({ status: 'success', message: 'Row appended successfully' })
      )
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    console.error('doPost error:', error.toString());
    return ContentService
      .createTextOutput(
        JSON.stringify({ status: 'error', message: error.toString() })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Health-check — visit the web app URL in a browser to confirm it's live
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

// ── Run this ONCE manually from the Apps Script editor to set up headers ──────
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
    // OTP column removed intentionally
  ];

  if (!sheet.getRange('A1').getValue()) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    SpreadsheetApp.getUi().alert('Headers set up successfully! (9 columns, no OTP)');
  } else {
    SpreadsheetApp.getUi().alert('Row 1 already has content — skipping header setup.');
  }
}
