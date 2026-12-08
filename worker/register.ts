import { DurableObject } from 'cloudflare:workers';
import type { Env } from './types';
import { reference, type Enquiry } from '../src/enquiry';
const DAY = 86_400_000;
type Row = { id: string; payload: string; received: number; attempts: number };
function hex(bytes: ArrayBuffer) {
  return [...new Uint8Array(bytes)].map((n) => n.toString(16).padStart(2, '0')).join('');
}
async function sign(key: string, data: string) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey(
    'raw',
    enc.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
export class EnquiryRegister extends DurableObject<Env> {
  private sql: SqlStorage;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(
      'CREATE TABLE IF NOT EXISTS enquiries(id TEXT PRIMARY KEY, reference TEXT UNIQUE, received INTEGER NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL, sync TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next INTEGER NOT NULL DEFAULT 0)',
    );
    this.sql.exec('CREATE INDEX IF NOT EXISTS enquiry_sync ON enquiries(sync,next)');
    this.sql.exec(
      'CREATE TABLE IF NOT EXISTS limits(key TEXT PRIMARY KEY, timestamp INTEGER NOT NULL, count INTEGER NOT NULL)',
    );
  }
  async save(enquiry: Enquiry, ip: string, preview = false) {
    const now = Date.now(),
      payload = JSON.stringify(enquiry);
    const stored = this.sql
      .exec<{ payload: string }>('SELECT payload FROM enquiries WHERE id=?', enquiry.requestId)
      .toArray()[0];
    if (stored)
      return stored.payload === payload
        ? { code: 200, duplicate: true }
        : { code: 409, duplicate: false };
    const bucket = Math.floor(now / 600000);
    let salt = await this.ctx.storage.get<string>('rate-salt');
    if (!salt) {
      salt = crypto.randomUUID();
      await this.ctx.storage.put('rate-salt', salt);
    }
    const key = await sign(salt, ip + '|' + bucket);
    await this.arm(now + 600000);
    return this.ctx.storage.transactionSync(() => {
      const again = this.sql
        .exec<{ payload: string }>('SELECT payload FROM enquiries WHERE id=?', enquiry.requestId)
        .toArray()[0];
      if (again)
        return { code: again.payload === payload ? 200 : 409, duplicate: again.payload === payload };
      const counts = this.sql
        .exec<{ count: number }>('SELECT count FROM limits WHERE key=?', key)
        .toArray()[0];
      if (counts && counts.count >= 6) return { code: 429, duplicate: false };
      this.sql.exec(
        'INSERT INTO limits VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET count=count+1',
        key,
        now,
      );
      this.sql.exec(
        'INSERT INTO enquiries(id,reference,received,payload,status,sync,next) VALUES(?,?,?,?,?,?,?)',
        enquiry.requestId,
        reference(enquiry.requestId),
        now,
        payload,
        enquiry.test ? 'Closed' : 'New',
        !preview && this.env.SHEETS_WEBHOOK && this.env.SHEETS_SECRET ? 'Pending' : 'Register only',
        now,
      );
      return { code: 201, duplicate: false };
    });
  }
  exists(id: string) {
    return this.sql.exec('SELECT id FROM enquiries WHERE id=? LIMIT 1', id).toArray().length === 1;
  }
  private async arm(at: number) {
    const current = await this.ctx.storage.getAlarm();
    if (current === null || current > at) await this.ctx.storage.setAlarm(at);
  }
  async flush() {
    if (!this.env.SHEETS_SECRET || !this.env.SHEETS_WEBHOOK || this.env.SITE_ENV === 'staging') return;
    const target = new URL(this.env.SHEETS_WEBHOOK);
    if (
      target.origin !== 'https://script.google.com' ||
      !/^\/macros\/s\/[\w-]+\/exec$/.test(target.pathname)
    )
      return;
    const rows = this.sql
      .exec<Row>(
        'SELECT id,payload,received,attempts FROM enquiries WHERE sync=? AND next<=? ORDER BY received LIMIT 12',
        'Pending',
        Date.now(),
      )
      .toArray();
    for (const row of rows) {
      const timestamp = Date.now();
      const body = JSON.stringify({
        reference: reference(row.id),
        received: new Date(row.received).toISOString(),
        ...JSON.parse(row.payload),
      });
      const signature = await sign(this.env.SHEETS_SECRET, timestamp + '.' + body);
      try {
        const request = await fetch(target, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ timestamp, body, signature }),
          redirect: 'manual',
          signal: AbortSignal.timeout(8000),
        });
        let result = request;
        if ([302, 303].includes(request.status)) {
          const loc = new URL(request.headers.get('location') || '', target);
          if (loc.origin !== 'https://script.googleusercontent.com') throw Error('unexpected redirect');
          result = await fetch(loc, { redirect: 'error', signal: AbortSignal.timeout(8000) });
        }
        const ack = (await result.json()) as { ok?: boolean; reference?: string };
        if (!result.ok || !ack.ok || ack.reference !== reference(row.id))
          throw Error('not acknowledged');
        this.sql.exec('UPDATE enquiries SET sync=? WHERE id=?', 'Synced', row.id);
      } catch {
        const tries = row.attempts + 1;
        this.sql.exec(
          'UPDATE enquiries SET sync=?,attempts=?,next=? WHERE id=?',
          tries >= 12 ? 'Needs review' : 'Pending',
          tries,
          Date.now() + Math.min(DAY, 60000 * 2 ** tries),
          row.id,
        );
      }
    }
  }
  async alarm() {
    const now = Date.now();
    try {
      this.sql.exec('DELETE FROM limits WHERE timestamp<?', now - 15 * 60000);
      this.sql.exec('DELETE FROM enquiries WHERE received<?', now - 90 * DAY);
      await this.flush();
    } finally {
      const remaining = this.sql
        .exec<{ total: number }>('SELECT count(*) AS total FROM enquiries')
        .one().total;
      if (remaining) {
        const due = this.sql
          .exec<{ soon: number | null }>(
            'SELECT MIN(next) AS soon FROM enquiries WHERE sync=?',
            'Pending',
          )
          .one().soon;
        await this.arm(due === null ? now + DAY : Math.max(now + 60000, Math.min(now + DAY, due)));
      }
    }
  }
}
