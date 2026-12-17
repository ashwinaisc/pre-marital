/**
 * Premarital questionnaire Google Sheets receiver.
 * Run setup() once from the Apps Script editor, then deploy as a Web app.
 * Execute as: Me. Who has access: Anyone.
 */
function setup() {
  var ss = SpreadsheetApp.create('JJCC Premarital Questionnaire Responses');
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', ss.getId());
  var sheet = ss.getSheets()[0];
  sheet.setName('Responses');
  sheet.appendRow(['Submitted at', 'Name', 'Contact Number', 'Response JSON']);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#eaf0e9');
  Logger.log('Created response sheet: ' + ss.getUrl());
  return ss.getUrl();
}

function doPost(e) {
  try {
    var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
    if (!id) throw new Error('Run setup() first to create the response sheet.');
    var payload = JSON.parse(e.postData.contents || '{}');
    var answers = payload.answers || {};
    var ss = SpreadsheetApp.openById(id);
    var sheet = ss.getSheetByName('Responses') || ss.insertSheet('Responses');
    var headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    if (headers.length < 4 || headers[3] !== 'Response JSON') {
      sheet.clear();
      sheet.appendRow(['Submitted at', 'Name', 'Contact Number', 'Response JSON']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([payload.submittedAt || new Date().toISOString(), answers.name || '', answers.contact || '', JSON.stringify(answers)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
