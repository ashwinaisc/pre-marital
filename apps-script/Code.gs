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
  sheet.appendRow(['Submitted at', 'Name', 'Contact Number', 'Response JSON', 'PDF Drive Link']);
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
      sheet.appendRow(['Submitted at', 'Name', 'Contact Number', 'Response JSON', 'PDF Drive Link']);
      sheet.setFrozenRows(1);
      headers = ['Submitted at', 'Name', 'Contact Number', 'Response JSON', 'PDF Drive Link'];
    }
    if (headers.indexOf('PDF Drive Link') === -1) {
      sheet.getRange(1, headers.length + 1).setValue('PDF Drive Link');
    }

    var pdfUrl = '';
    if (payload.pdfBase64) {
      var pdfBytes = Utilities.base64Decode(payload.pdfBase64);
      var safeName = String(answers.name || 'Response').replace(/[\\/:*?"<>|]/g, '-').trim();
      var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd_HHmmss');
      var blob = Utilities.newBlob(pdfBytes, 'application/pdf', (payload.pdfFileName || 'Premarital-JJCC-Assessment-Questionnaire.pdf').replace(/\.pdf$/i, '') + ' - ' + safeName + ' - ' + stamp + '.pdf');
      var folder = getOrCreatePdfFolder_();
      pdfUrl = folder.createFile(blob).getUrl();
    }
    sheet.appendRow([payload.submittedAt || new Date().toISOString(), answers.name || '', answers.contact || '', JSON.stringify(answers), pdfUrl ? 'Open PDF' : '']);
    if (pdfUrl) {
      sheet.getRange(sheet.getLastRow(), 5).setRichTextValue(
        SpreadsheetApp.newRichTextValue().setText('Open PDF').setLinkUrl(pdfUrl).build()
      );
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreatePdfFolder_() {
  var properties = PropertiesService.getScriptProperties();
  var folderId = properties.getProperty('PDF_FOLDER_ID');
  if (folderId) {
    try {
      return DriveApp.getFolderById(folderId);
    } catch (err) {
      properties.deleteProperty('PDF_FOLDER_ID');
    }
  }
  var folder = DriveApp.createFolder('JJCC Premarital Questionnaire PDFs');
  properties.setProperty('PDF_FOLDER_ID', folder.getId());
  return folder;
}

function setupPdfFolder() {
  var folder = getOrCreatePdfFolder_();
  Logger.log('PDF folder: ' + folder.getUrl());
  return folder.getUrl();
}
