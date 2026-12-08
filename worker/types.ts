import type { EnquiryRegister } from './register';
export interface Env {
  ASSETS: Fetcher;
  ENQUIRIES: DurableObjectNamespace<EnquiryRegister>;
  PUBLIC_LAUNCH?: 'coming-soon' | 'live';
  SITE_ENV?: string;
  SHEETS_WEBHOOK?: string;
  SHEETS_SECRET?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
  GA4_ID?: string;
}
