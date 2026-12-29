/**
 * LuxScales → Google Sheet bridge (copy-paste into your Google Sheet).
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "LuxScales Leads").
 * 2. Extensions → Apps Script → delete any starter code, paste ALL of this file.
 * 3. Set SECRET below to a random password (keep it private).
 * 4. Deploy → New deployment → Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Click Deploy, authorize, and copy the Web app URL.
 * 5. In Netlify env vars set:
 *      SHEET_WEBHOOK_URL = <the Web app URL>
 *      SHEET_SECRET      = the same SECRET value below
 *
 * Every form submission then appends one row to the sheet.
 */

const SECRET = "472bd838ca096296a0bfea2c600fab124dc3";
const HEADERS = [
  "Submitted At", "Name", "Email", "Phone", "Agency", "City",
  "Budget", "Message", "Source", "Page", "Timezone",
  "UTM Source", "UTM Medium", "UTM Campaign", "UTM Term", "UTM Content", "Referrer",
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.secret || data.secret !== SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
    }
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.agency || "",
      data.city || "",
      data.budget || "",
      data.message || "",
      data.source || "",
      data.page || "",
      data.timezone || "",
      data.utm_source || "",
      data.utm_medium || "",
      data.utm_campaign || "",
      data.utm_term || "",
      data.utm_content || "",
      data.referrer || "",
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
}
