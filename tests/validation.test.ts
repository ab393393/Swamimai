import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, timeSlots } from '../src/enquiry';
import { dateInIndia, occasion, validDay, profile } from '../src/profile';
import { pages, graph } from '../src/pages';
import { offerings } from '../src/offerings';
const base = {
  requestId: '02743001-faee-4240-ad88-b01780b10207',
  name: 'Local test',
  method: 'email',
  contact: 'test@example.invalid',
  topic: 'numerology',
};
const now = new Date('2026-12-01T23:00:00Z');
test('date rules follow the practice timezone, real calendar dates and closures', () => {
  assert.equal(dateInIndia(now), '2026-12-02');
  for (const d of ['2026-12-01', '2027-02-29', '2027-12-03', '1/12/2026'])
    assert.equal(validDay(d, now), false);
  assert.ok(validDay('2027-12-02', now));
  profile.closedDates.push('2026-12-09');
  try {
    assert.equal(validDay('2026-12-09', now), false);
  } finally {
    profile.closedDates.pop();
  }
});
test('festival feedback only appears on the chosen date', () => {
  assert.equal(occasion('2026-12-25'), 'Christmas');
  assert.equal(occasion('2027-10-29'), 'Diwali');
  for (const day of ['2026-12-24', '2027-10-30', '2028-10-29', '']) assert.equal(occasion(day), '');
});
test('enquiries have bounded text, recognised choices and one valid reply method', () => {
  assert.equal(validate(base).test, false);
  assert.equal(validate({ ...base, message: '[TEST] smoke', time: timeSlots[0] }).test, true);
  assert.ok(validate({ ...base, method: 'whatsapp', contact: '+91 (999) 000 1234' }));
  assert.ok(validate({ ...base, method: 'phone', contact: '9990001234' }));
  assert.ok(validate({ ...base, method: 'phone', contact: '+44 7700 900123' }));
  for (const patch of [
    { requestId: 'new' },
    { name: ' ' },
    { name: 'a'.repeat(81) },
    { contact: 'invalid' },
    { method: 'whatsapp', contact: '()-  --' },
    { method: 'phone', contact: '+0 12345678' },
    { method: 'phone', contact: '+1 2345 6789 0123456' },
    { topic: 'unknown' },
    { method: 'other' },
    { message: 'a'.repeat(801) },
    { time: '12:01' },
    { date: '2026-02-31' },
  ])
    assert.throws(() => validate({ ...base, ...patch }, now));
});
test('each offering is linked to a unique prerendered route and every route has unique metadata', () => {
  assert.equal(offerings.filter((x) => x.group !== 'Objects').length, 12);
  assert.equal(offerings.filter((x) => x.group === 'Objects').length, 2);
  for (const field of ['path', 'title', 'desc'] as const)
    assert.equal(new Set(pages.map((p) => p[field])).size, pages.length);
  for (const p of pages) {
    assert.equal(graph(p)['@context'], 'https://schema.org');
    if (p.path.startsWith('/services/') || p.path.startsWith('/products/')) assert.ok(p.faq?.length);
  }
});
