# Asiftrade Pages

Open `index.html` for the Google-style lead form and `performance.html` for the redesigned performance page.

## Connect The Form To Google Sheets

1. Create a Google Sheet with a tab named `Asiftrade Leads`.
2. Add this header row:
   `Timestamp, Name, Phone, Telegram, Capital, Platform, Problem, Submitted At`
3. In Google Sheets, open `Extensions > Apps Script`.
4. Paste the code from `google-apps-script.js`.
5. Deploy as `Web app`, with access set to `Anyone`.
6. Copy the Web App URL.
7. In `index.html`, replace `PASTE_YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE` with that URL.

