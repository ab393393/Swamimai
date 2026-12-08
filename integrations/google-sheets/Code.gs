// Install in the practice's Google Apps Script project. The sheet stays private.
const COLUMNS = [
  'Reference',
  'Received (IST)',
  'Name',
  'Reply method',
  'Reply detail',
  'Service or product',
  'Preferred date',
  'Time window (IST)',
  'Message',
  'Status',
  'Notification',
  'Follow-up notes',
];
function setupRegister() {
  const props = PropertiesService.getScriptProperties();
  const book = props.getProperty('SHEET_ID')
    ? SpreadsheetApp.openById(props.getProperty('SHEET_ID'))
    : SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw Error('Open this script from the private enquiry spreadsheet or set SHEET_ID.');
  props.setProperty('SHEET_ID', book.getId());
  const sheet = book.getSheetByName('Enquiries') || book.insertSheet('Enquiries');
  if (!sheet.getLastRow()) sheet.appendRow(COLUMNS);
  if (sheet.getRange(1, 1, 1, COLUMNS.length).getDisplayValues()[0].join('|') !== COLUMNS.join('|'))
    throw Error('Check the register column names before connecting it.');
  book.setSpreadsheetTimeZone('Asia/Kolkata');
  sheet.setFrozenRows(1);
  sheet
    .getRange(1, 1, 1, COLUMNS.length)
    .setFontWeight('bold')
    .setBackground('#573c30')
    .setFontColor('#fff9ee');
  sheet.setColumnWidths(1, 12, 145);
  sheet.setColumnWidth(1, 295);
  sheet.setColumnWidth(5, 210);
  sheet.setColumnWidth(9, 320);
  sheet.setColumnWidth(12, 240);
}
function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
function sameSignature(s, t) {
  if (!/^[0-9a-f]{64}$/.test(s) || s.length !== t.length) return false;
  let diff = 0;
  for (let i = 0; i < t.length; i++) diff |= s.charCodeAt(i) ^ t.charCodeAt(i);
  return diff === 0;
}
function displayText(text) {
  const v = String(text || '');
  return /^\s*[=+@-]/.test(v) ? "'" + v : v;
}
function doPost(e) {
  let lock;
  try {
    const props = PropertiesService.getScriptProperties(),
      key = props.getProperty('SHEETS_SECRET'),
      raw = e.postData.contents;
    if (!key || !raw || raw.length > 20000) return json({ ok: false });
    const msg = JSON.parse(raw);
    if (
      typeof msg.body !== 'string' ||
      typeof msg.signature !== 'string' ||
      !Number.isSafeInteger(msg.timestamp) ||
      Math.abs(Date.now() - msg.timestamp) > 300000
    )
      return json({ ok: false });
    const signature = Utilities.computeHmacSha256Signature(
      msg.timestamp + '.' + msg.body,
      key,
      Utilities.Charset.UTF_8,
    )
      .map((x) => (x & 255).toString(16).padStart(2, '0'))
      .join('');
    if (!sameSignature(msg.signature, signature)) return json({ ok: false });
    const d = JSON.parse(msg.body),
      ref = String(d.reference || '');
    if (
      !/^SV-[0-9A-F-]{36}$/.test(ref) ||
      ref !== 'SV-' + String(d.requestId).toUpperCase() ||
      !Number.isFinite(Date.parse(d.received))
    )
      return json({ ok: false });
    lock = LockService.getScriptLock();
    lock.waitLock(8000);
    const book = SpreadsheetApp.openById(props.getProperty('SHEET_ID')),
      sheet = book.getSheetByName('Enquiries');
    if (
      !sheet ||
      sheet.getRange(1, 1, 1, COLUMNS.length).getDisplayValues()[0].join('|') !== COLUMNS.join('|')
    )
      return json({ ok: false });
    const last = sheet.getLastRow(),
      found =
        last > 1 &&
        sheet
          .getRange(2, 1, last - 1, 1)
          .createTextFinder(ref)
          .matchEntireCell(true)
          .findNext();
    if (found) return json({ ok: true, reference: ref });
    const recipient = props.getProperty('NOTIFY_EMAIL'),
      send = Boolean(recipient) && d.test !== true;
    const row = [
      ref,
      Utilities.formatDate(new Date(d.received), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'),
      d.name,
      d.method,
      d.contact,
      d.topic,
      d.date,
      d.time,
      d.message,
      d.test ? 'Closed' : 'New',
      send ? 'Sending' : d.test ? 'Test record' : 'Not configured',
      '',
    ].map(displayText);
    const target = sheet.getRange(last + 1, 1, 1, COLUMNS.length);
    row[1] = "'" + row[1];
    if (row[6]) row[6] = "'" + row[6];
    target.setValues([row]);
    SpreadsheetApp.flush();
    if (send) {
      try {
        MailApp.sendEmail({
          to: recipient,
          subject: 'New Swamimai Vaastu enquiry',
          body: 'A new enquiry is in the private tracker. Reference ' + ref + '.\n' + book.getUrl(),
        });
        sheet.getRange(last + 1, 11).setValue('Sent');
      } catch {
        sheet.getRange(last + 1, 11).setValue('Needs review');
      }
    }
    return json({ ok: true, reference: ref });
  } catch {
    return json({ ok: false });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}
// Put this on a daily time-driven trigger after the owner selects the retention policy.
function purgeExpiredRows() {
  const p = PropertiesService.getScriptProperties(),
    sheet = SpreadsheetApp.openById(p.getProperty('SHEET_ID')).getSheetByName('Enquiries');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const last = sheet.getLastRow();
    if (last < 2) return;
    const dates = sheet.getRange(2, 2, last - 1, 1).getDisplayValues();
    const cutoff = Date.now() - 90 * 86400000;
    for (let i = dates.length - 1; i >= 0; i--) {
      const t = Date.parse(dates[i][0].replace(' ', 'T') + '+05:30');
      if (Number.isFinite(t) && t < cutoff) sheet.deleteRow(i + 2);
    }
  } finally {
    lock.releaseLock();
  }
}
