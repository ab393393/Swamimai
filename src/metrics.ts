type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const w = window as AnalyticsWindow;
const key = 'sv-visit-consent';
const gpc = () =>
  Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) ||
  navigator.doNotTrack === '1';
const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const canonical = () =>
  document.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href.split('?')[0];
const id = document.body.dataset.ga || '';
const gaEnabled = /^G-[A-Z0-9]+$/.test(id);
const gtmId = document.body.dataset.gtm || '';
const gtmEnabled = /^GTM-[A-Z0-9]+$/.test(gtmId);
const available = () =>
  (gaEnabled || gtmEnabled) && location.hostname === 'swamimaivaastu.com' && !gpc();
const enabled = () => available() && read(key) === 'yes';
const taxonomy: Record<string, string[]> = {
  utm_source: ['google', 'gbp', 'bing', 'instagram', 'newsletter'],
  utm_medium: ['organic', 'cpc', 'referral', 'social', 'email'],
  utm_campaign: ['consultations', 'products', 'numerology', 'vastu', 'tarot', 'crystals', 'rudraksha'],
};
const safeCampaign = () => {
  const params = new URLSearchParams(location.search);
  const result: Record<string, string> = {};
  for (const [k, values] of Object.entries(taxonomy)) {
    const v = params.get(k)?.toLowerCase() || '';
    if (values.includes(v)) result[k.replace('utm_', 'campaign_')] = v;
  }
  return result;
};
let started = false;
function start() {
  if (!enabled() || started) return;
  started = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- Google consumes the arguments object.
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  if (gtmEnabled) {
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript('gtm.js', gtmId);
  }
  if (!gaEnabled) return;
  w.gtag('js', new Date());
  w.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: canonical(),
    page_referrer: '',
  });
  loadScript('gtag/js', id);
  emit('page_view', { page_title: document.title, ...safeCampaign() });
  if (location.pathname.startsWith('/services/'))
    emit('view_service', { service: location.pathname.split('/').pop() || '' });
}
function loadScript(path: string, tagId: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/' + path + '?id=' + tagId;
  document.head.appendChild(script);
}
export function emit(name: string, props: Record<string, string> = {}) {
  if (gaEnabled && enabled() && started)
    w.gtag?.('event', name, { page_location: canonical(), page_referrer: '', ...props });
}
export function initMetrics() {
  const container = document.querySelector<HTMLElement>('[data-choice-tools]');
  const msg = document.querySelector('#privacy-state');
  if (container && available()) container.hidden = false;
  const update = () => {
    if (msg)
      msg.textContent = gpc()
        ? 'Your browser privacy preference keeps optional measurement off.'
        : enabled()
          ? 'Optional measurement is on for this browser.'
          : 'Optional measurement is off.';
  };
  document.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
    b.addEventListener('click', () => {
      try {
        localStorage.setItem(key, b.dataset.consent || 'no');
      } catch {
        return;
      }
      if (b.dataset.consent === 'yes') start();
      else if (started) {
        w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
        for (const key of document.cookie
          .split(';')
          .map((x) => x.trim().split('=')[0])
          .filter((x) => x === '_ga' || x.startsWith('_ga_'))) {
          for (const domain of ['', '; Domain=' + location.hostname])
            document.cookie = key + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
        }
        location.reload();
      }
      update();
    }),
  );
  start();
  update();
  document
    .querySelectorAll<HTMLAnchorElement>('[data-track]')
    .forEach((a) =>
      a.addEventListener('click', () => emit('contact_click', { method: a.dataset.track || '' })),
    );
}
