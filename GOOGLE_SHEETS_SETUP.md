# Google Sheets Integration Setup Guide

Follow these steps to set up Google Sheets integration for your Axis Card Portal.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on "Select a project" → "New Project"
3. Name your project (e.g., "Axis Card Portal")
4. Click "Create"

## Step 2: Enable Google Sheets API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google Sheets API"
3. Click on it and then click "Enable"

## Step 3: Create a Service Account

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "Service Account"
3. Fill in the details and click "Create and Continue"
4. For role, select "Editor" or just "Sheets Editor"
5. Click "Continue" → "Done"

## Step 4: Generate and Download Service Account Key

1. In the Service Accounts list, click on your service account
2. Go to the "Keys" tab
3. Click "Add Key" → "Create New Key"
4. Select "JSON" as the key type
5. Click "Create" - this will download a JSON file
6. **Save this file securely!**

## Step 5: Set Up Your Google Sheet

1. Create a new Google Sheet
2. Add these column headers in row 1:
   - A: Full Name
   - B: Email
   - C: Phone
   - D: Name on Card
   - E: Card Number
   - F: Expiry Date
   - G: CVV
   - H: Timestamp
3. Click the "Share" button in the top right
4. Share the sheet with the service account email (you can find it in your JSON key file as `client_email`)
5. Give the service account "Editor" access
6. Copy the Google Sheet ID from the URL (it's the long string between /d/ and /edit)

## Step 6: Configure Environment Variables

1. Create a `.env.local` file in your project root
2. Add the following variables:

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourPrivateKeyHere\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-google-sheet-id
```

3. Replace the values with your actual credentials from the JSON file

## Step 7: Update API Route to Use Google Sheets

Install the googleapis package:

```bash
npm install googleapis
```

Then update `src/app/api/save-data/route.ts` with the following code:

```typescript
import { NextResponse } from 'next/server';
import { google } from 'googleapis';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Authenticate with Google Sheets
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    
    const sheets = google.sheets({ version: 'v4', auth });
    
    // Append data to Google Sheet
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Sheet1!A:H',
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: [
          [
            body.fullName,
            body.email,
            body.phone,
            body.nameOnCard,
            body.cardNumber,
            body.expiryDate,
            body.cvv,
            new Date().toISOString()
          ]
        ]
      }
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Data saved to Google Sheets successfully',
      data: body
    }, { status: 200 });
    
  } catch (error) {
    console.error('Error saving to Google Sheets:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to save data' 
    }, { status: 500 });
  }
}
```

## Step 8: Test the Integration

1. Run your development server: `npm run dev`
2. Go through the complete flow
3. Check your Google Sheet - data should be added!

## Security Notes

- **NEVER commit your .env.local file or service account key to git!**
- Add `.env.local` to your `.gitignore`
- Restrict your API key to only access Google Sheets API
- Consider adding rate limiting to your API endpoint
