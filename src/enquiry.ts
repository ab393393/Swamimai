import { offerings } from './offerings';
import { validDay } from './profile';
export const propertyTypes = [
  'Home or flat',
  'Office or commercial space',
  'Plot or proposed build',
  'Other property',
];
export const timeSlots = ['11 AM–1 PM', '1 PM–4 PM', '4 PM–7 PM', '7 PM–10 PM'];
export const phonePattern = String.raw`(?=(?:\D*\d){7,15}\D*$)(?:\+(?=[1-9]))?[\d\s\(\)\-]+`;
export const phoneValidationMessage =
  'Enter a valid mobile number with 7 to 15 digits. Include the country code for numbers outside India.';
const phoneNumber = new RegExp('^(?:' + phonePattern + ')$', 'u');
export class EnquiryFieldError extends Error {
  constructor(
    readonly field: string,
    message: string,
  ) {
    super(message);
  }
}
export type Enquiry = {
  requestId: string;
  name: string;
  contact: string;
  method: string;
  topic: string;
  date: string;
  time: string;
  message: string;
  test: boolean;
};
export const validId = (s: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s);
export const reference = (id: string) => 'SV-' + id.toUpperCase();
// eslint-disable-next-line no-control-regex -- reject control bytes but permit line breaks in notes.
const controlCharacters = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
export function validate(input: Record<string, unknown>, now = new Date()): Enquiry {
  const field = (k: string, max: number, required = false) => {
    const v = input[k] ?? '';
    if (typeof v !== 'string' || v.length > max || controlCharacters.test(v))
      throw new EnquiryFieldError(k, 'Check the ' + k + ' field.');
    const s = v.trim();
    if (required && !s) throw new EnquiryFieldError(k, 'Complete the ' + k + ' field.');
    return s;
  };
  const requestId = field('requestId', 36, true),
    name = field('name', 80, true),
    method = field('method', 12, true),
    contact = field('contact', 180, true),
    topic = field('topic', 50, true),
    date = field('date', 10),
    time = field('time', 30),
    message = field('message', 800);
  if (!validId(requestId)) throw Error('Reload the form to start a fresh request.');
  if (!offerings.some((o) => o.slug === topic))
    throw new EnquiryFieldError('topic', 'Choose one of the listed services or products.');
  if (!['email', 'phone', 'whatsapp'].includes(method))
    throw new EnquiryFieldError('method', 'Choose a reply method.');
  if (
    method === 'email'
      ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : contact.length > 22 || !phoneNumber.test(contact)
  )
    throw new EnquiryFieldError(
      'contact',
      method === 'email' ? 'Enter a valid email address.' : phoneValidationMessage,
    );
  if (date && !validDay(date, now))
    throw new EnquiryFieldError('date', 'Choose an available preferred date within the next year.');
  if (time && !timeSlots.includes(time))
    throw new EnquiryFieldError('time', 'Choose one of the listed time windows.');
  let storedMessage = message;
  if (input.source === 'property') {
    const propertyType = field('propertyType', 50, true);
    const locality = field('locality', 100, true);
    if (topic !== 'vastu') throw Error('Choose the Vaastu consultation for a property enquiry.');
    if (!propertyTypes.includes(propertyType))
      throw new EnquiryFieldError('propertyType', 'Choose one of the listed property types.');
    storedMessage = 'Property type: ' + propertyType + '\nCity or locality: ' + locality;
  }
  return {
    requestId,
    name,
    contact,
    method,
    topic,
    date,
    time,
    message: storedMessage,
    test: /^\[TEST\](?:\s|$)/i.test(message),
  };
}
