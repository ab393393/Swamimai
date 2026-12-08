// The public profile has a single owner. Leave unconfirmed business details empty.
export const profile = {
  name: 'Swamimai Vaastu',
  origin: 'https://swamimaivaastu.com',
  workerHost: 'swamimai-vaastu.abhishek-bhole123.workers.dev',
  locality: 'Thane West',
  city: 'Thane',
  region: 'Maharashtra',
  country: 'IN',
  hours: 'Daily, 11 AM–10 PM IST',
  openingTime: '11:00',
  closingTime: '22:00',
  map: 'https://www.google.com/maps?cid=17088344587828446643',
  review: 'https://g.page/r/CbPF-1zd_iXtEBI/review',
  phone: '',
  whatsapp: '+91 9769590257',
  email: '',
  practitioner: '',
  qualifications: '',
  closedDates: [] as string[],
};
export const photos = {
  architecture: 'A floor plan and brass drawing compass on a wooden table in a sunlit interior',
  practice: 'A brass compass and Rudraksha beads beside a floor plan on a sunlit walnut table',
  'still-life': 'A pale quartz cluster, brass compass and Rudraksha beads on sunlit stone',
  numbers: 'A journal with a hand-drawn number square beside a fountain pen',
  space: 'A brass compass and wooden house model resting on a floor plan',
  cards: 'Illustrated tarot cards arranged on a warm fabric surface',
  beads: 'Textured Rudraksha beads in a clay bowl beside a quartz point',
} as const;
export type Photo = keyof typeof photos;
export const illustrationCaptions: Record<Photo, string | null> = {
  architecture: 'Illustrated interior',
  practice: null,
  'still-life': 'Illustrated study of quartz and Rudraksha',
  numbers: 'Illustrated numerology journal',
  space: 'Illustrated floor plan study',
  cards: 'Illustrated tarot spread',
  beads: 'Illustrated study of Rudraksha',
};
export const dateInIndia = (date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
export function validDay(value: string, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const day = new Date(value + 'T12:00:00Z');
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== value) return false;
  const last = new Date(now.getTime() + 365 * 86400000);
  return value >= dateInIndia(now) && value <= dateInIndia(last) && !profile.closedDates.includes(value);
}
export function occasion(day: string) {
  if (/^\d{4}-12-25$/.test(day)) return 'Christmas';
  if (['2026-11-08', '2027-10-29'].includes(day)) return 'Diwali';
  return '';
}
