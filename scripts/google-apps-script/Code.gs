const SHEET_NAME = "Demo Requests";

function doPost(e) {
  try {
    const sheet = getSheet_();
    const data = (e && e.parameter) || {};

    sheet.appendRow([
      new Date(),
      data.FullName || "",
      data.PhoneNumber || "",
      data.Email || "",
      data.Institution || "",
      data.StudentSize || "",
      data.PreferredDate || "",
      data.PreferredTime || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("Pii Aura demo form endpoint is live.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "Timestamp",
      "Full Name",
      "Phone Number",
      "Email",
      "Institution",
      "Student Size",
      "Preferred Date",
      "Preferred Time",
    ]);
    sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}
