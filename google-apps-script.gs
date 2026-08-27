function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Leads') || ss.insertSheet('Leads');

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Location', 'Can travel', 'Want updates', 'Notes']);
  }

  const p = e.parameter || {};
  sheet.appendRow([
    new Date(),
    p.name || '',
    p.email || '',
    p.phone || '',
    p.location || '',
    p.can_travel ? 'Yes' : 'No',
    p.want_updates ? 'Yes' : 'No',
    p.notes || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
