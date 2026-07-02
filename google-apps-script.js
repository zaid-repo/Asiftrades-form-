const SHEET_NAME = "Asiftrade Leads";
const HEADERS = [
  "Timestamp",
  "Name",
  "Phone No.",
  "Telegram Username",
  "Live Capital Not Funded",
  "Platform",
  "Trading Problem",
  "Submitted At"
];

function doGet() {
  return jsonResponse({ok: true, message: "Asiftrade form endpoint is live."});
}

function doPost(e) {
  try {
    const sheet = getLeadSheet();
    const data = parseRequest(e);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.telegram || "",
      data.capital || "",
      data.platform || "",
      data.problem || "",
      data.submittedAt || ""
    ]);

    return jsonResponse({ok: true, message: "Saved"});
  } catch (error) {
    return jsonResponse({ok: false, message: error.toString()});
  }
}

function getLeadSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function parseRequest(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return {};
  }

  return JSON.parse(e.postData.contents);
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
