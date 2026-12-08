import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

test('signed Google receiver records one row, suppresses test email and rejects unsigned or stale requests', () => {
  const secret = randomBytes(32).toString('hex');
  const rows: string[][] = [];
  const columns = [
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
  rows.push(columns);
  let mailed = 0;
  const sheet = {
    getLastRow: () => rows.length,
    getRange(row: number, column: number) {
      return {
        getDisplayValues: () => [rows[row - 1]],
        createTextFinder: (ref: string) => ({
          matchEntireCell: () => ({ findNext: () => rows.some((r) => r[0] === ref) }),
        }),
        setValues: (values: string[][]) => {
          rows[row - 1] = Array.from(values[0]);
        },
        setValue: (value: string) => {
          rows[row - 1][column - 1] = value;
        },
      };
    },
  };
  const props: Record<string, string> = {
    SHEETS_SECRET: secret,
    SHEET_ID: 'test-sheet',
    NOTIFY_EMAIL: 'qa@example.invalid',
  };
  const ctx = createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key: string) => props[key] }) },
    SpreadsheetApp: {
      openById: () => ({ getSheetByName: () => sheet, getUrl: () => 'https://example.invalid/tracker' }),
      flush: () => {},
    },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: (json: string) => ({ setMimeType: () => JSON.parse(json) }),
    },
    LockService: {
      getScriptLock: () => ({ waitLock: () => {}, hasLock: () => true, releaseLock: () => {} }),
    },
    Utilities: {
      Charset: { UTF_8: 'UTF-8' },
      computeHmacSha256Signature: (value: string, key: string) =>
        Array.from(createHmac('sha256', key).update(value).digest()),
      formatDate: () => '2026-12-02 11:00:00',
    },
    MailApp: {
      sendEmail: () => {
        mailed++;
      },
    },
  });
  runInContext(readFileSync('integrations/google-sheets/Code.gs', 'utf8'), ctx);
  const incoming = (id: string, isTest: boolean, timestamp = Date.now()) => {
    const body = JSON.stringify({
      requestId: id,
      reference: 'SV-' + id.toUpperCase(),
      received: new Date().toISOString(),
      name: 'Synthetic QA',
      method: 'email',
      contact: 'example@example.invalid',
      topic: 'vastu',
      message: isTest ? '[TEST] local' : 'Local notification check',
      test: isTest,
    });
    return {
      timestamp,
      body,
      signature: createHmac('sha256', secret)
        .update(timestamp + '.' + body)
        .digest('hex'),
    };
  };
  const submit = (msg: ReturnType<typeof incoming>) =>
    ctx.doPost({ postData: { contents: JSON.stringify(msg) } });
  const sample = incoming(randomUUID(), true);
  assert.equal(submit({ ...sample, signature: '' }).ok, false);
  assert.equal(submit(incoming(randomUUID(), true, Date.now() - 400000)).ok, false);
  assert.equal(rows.length, 1);
  assert.equal(submit(sample).ok, true);
  assert.equal(submit(sample).ok, true);
  assert.equal(rows.length, 2);
  assert.equal(rows[1][9], 'Closed');
  assert.equal(mailed, 0);
  const fresh = incoming(randomUUID(), false);
  assert.equal(submit(fresh).ok, true);
  assert.equal(submit(fresh).ok, true);
  assert.equal(rows[2][10], 'Sent');
  assert.equal(mailed, 1);
});
