import { dateInIndia, occasion, validDay } from './profile';
import { phonePattern, phoneValidationMessage } from './enquiry';
import { initMetrics, emit } from './metrics';
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
const aura = document.querySelector<HTMLElement>('.hero-3d-stage');
if (aura) {
  const loadHero = () => void import('./hero-3d').then(({ mountHero3D }) => mountHero3D(aura));
  if (document.readyState === 'complete') loadHero();
  else window.addEventListener('load', loadHero, { once: true });
}
const timeline = document.querySelector<HTMLElement>('.process-steps');
if (timeline) {
  void import('./process-timeline').then(({ initProcessTimeline }) =>
    initProcessTimeline(timeline, reduce),
  );
}
const gallery = document.querySelector<HTMLElement>('.consultation-choices');
if (gallery) {
  void import('./consultation-gallery').then(({ initConsultationGallery }) =>
    initConsultationGallery(gallery),
  );
}
const loadEditorialMotion = () => {
  void import('./editorial-motion').then(({ initEditorialMotion }) => initEditorialMotion(reduce));
};
if (reduce.matches) reduce.addEventListener('change', loadEditorialMotion, { once: true });
else loadEditorialMotion();
const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
initMetrics();
const motionEase = 'cubic-bezier(0.23, 1, 0.32, 1)';
const fromPointer = (event: MouseEvent) => event.detail > 0;
for (const dropdown of document.querySelectorAll<HTMLElement>('[data-nav-dropdown]')) {
  const toggleBtn = dropdown.querySelector<HTMLButtonElement>('.nav-dropdown-toggle');
  const setOpen = (open: boolean) => {
    dropdown.toggleAttribute('data-open', open);
    toggleBtn?.setAttribute('aria-expanded', String(open));
  };

  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!dropdown.hasAttribute('data-open'));
  });
  dropdown.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dropdown.hasAttribute('data-open')) {
      event.stopPropagation();
      setOpen(false);
      toggleBtn?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (dropdown.hasAttribute('data-open') && !dropdown.contains(event.target as Node)) {
      setOpen(false);
    }
  });
  dropdown.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && !dropdown.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
}
const menu = document.querySelector<HTMLDetailsElement>('.mobile-menu');
if (menu) {
  const summary = menu.querySelector('summary')!;
  const nav = menu.querySelector('nav')!;
  const canAnimate = CSS.supports('selector(details::details-content)') && Boolean(nav.animate);
  let animation: Animation | undefined;
  const stopMotion = () => {
    animation?.cancel();
    animation = undefined;
    menu.removeAttribute('data-exiting');
    nav.inert = false;
  };
  const dismiss = () => {
    menu.open = false;
    stopMotion();
  };
  summary.addEventListener('click', (event) => {
    if (!fromPointer(event) || reduce.matches || !canAnimate) {
      stopMotion();
      return;
    }
    event.preventDefault();
    const opening = !menu.open;
    const shown = { opacity: '1', transform: 'translateY(0px)' };
    const folded = { opacity: '0.88', transform: 'translateY(-4px)' };
    let start = opening ? folded : shown;
    if (animation) {
      const { opacity, transform } = getComputedStyle(nav);
      start = { opacity, transform };
      animation.cancel();
    }
    if (!opening && nav.contains(document.activeElement)) summary.focus();
    menu.toggleAttribute('data-exiting', !opening);
    menu.open = opening;
    nav.inert = !opening;
    const current = nav.animate([start, opening ? shown : folded], {
      duration: opening ? 160 : 120,
      easing: motionEase,
      fill: 'both',
    });
    animation = current;
    void current.finished.then(
      () => {
        if (animation === current) stopMotion();
      },
      () => {},
    );
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (menu.open || animation)) {
      dismiss();
      summary.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if ((menu.open || animation) && !menu.contains(event.target as Node)) dismiss();
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) dismiss();
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) stopMotion();
  });
}
const finder = document.querySelector<HTMLElement>('[data-finder]');
if (finder) {
  const field = finder.querySelector<HTMLInputElement>('#search-services')!;
  finder.querySelector<HTMLElement>('[data-search-box]')!.hidden = false;
  field.addEventListener('input', () => {
    const q = field.value.toLowerCase().trim();
    let count = 0;
    finder.querySelectorAll<HTMLElement>('[data-group]').forEach((section) => {
      let n = 0;
      section.querySelectorAll<HTMLAnchorElement>('.offer-row').forEach((a) => {
        const searchable = (a.textContent + ' ' + a.dataset.search).toLowerCase();
        a.hidden = !q.split(/\s+/).every((word) => searchable.includes(word));
        if (!a.hidden) n++;
      });
      section.hidden = n === 0;
      count += n;
    });
    finder.querySelector('[data-result]')!.textContent = q
      ? count
        ? count + ' matching consultation' + (count === 1 ? '' : 's')
        : 'No matching consultations. Try a different word.'
      : '';
  });
}
const form = document.querySelector<HTMLFormElement>('#enquiry');
if (form) {
  const control = <T extends HTMLInputElement | HTMLSelectElement>(name: string) =>
    form.elements.namedItem(name) as T;
  const method = control<HTMLSelectElement>('method'),
    contact = control<HTMLInputElement>('contact'),
    date = control<HTMLInputElement>('date'),
    topic = control<HTMLSelectElement>('topic');
  const selected = new URLSearchParams(location.search).get('topic');
  if (!topic.value && selected && Array.from(topic.options).some((o) => o.value === selected))
    topic.value = selected;
  date.min = dateInIndia();
  date.max = dateInIndia(new Date(Date.now() + 365 * 86400000));
  const syncContact = () => {
    const email = method.value === 'email';
    contact.type = email ? 'email' : 'tel';
    contact.inputMode = email ? 'email' : 'tel';
    contact.autocomplete = email ? 'email' : 'tel';
    contact.maxLength = email ? 180 : 22;
    if (email) {
      contact.removeAttribute('pattern');
      contact.removeAttribute('title');
    } else {
      contact.pattern = phonePattern;
      contact.title = phoneValidationMessage;
    }
    contact.spellcheck = false;
    form.querySelector('#contact-label')!.textContent = email
      ? 'Email address *'
      : method.value === 'whatsapp'
        ? 'WhatsApp number *'
        : 'Mobile number *';
  };
  syncContact();
  method.addEventListener('change', syncContact);
  const syncDate = () => {
    date.setCustomValidity(
      date.value && !validDay(date.value) ? 'Choose an available date within the next year.' : '',
    );
    const msg = occasion(date.value);
    form.querySelector('[data-festival-message]')!.textContent = msg
      ? msg + ' on your selected date.'
      : '';
  };
  date.addEventListener('input', syncDate);
  syncDate();
  const calendar = form.querySelector<HTMLDetailsElement>('[data-calendar]');
  if (calendar) void import('./calendar').then(({ initCalendar }) => initCalendar(calendar, date));
}
function isFormControl(
  control: unknown,
): control is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
  return (
    control instanceof HTMLInputElement ||
    control instanceof HTMLSelectElement ||
    control instanceof HTMLTextAreaElement
  );
}
for (const form of document.querySelectorAll<HTMLFormElement>('#enquiry, #property-enquiry')) {
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const id = form.elements.namedItem('requestId') as HTMLInputElement;
  const showStatus = (message: string, error = false) => {
    status.toggleAttribute('data-error', error);
    status.textContent = message;
  };
  const markInvalid = (control: HTMLElement) => {
    control.setAttribute('aria-invalid', 'true');
    const descriptions = new Set(
      (control.getAttribute('aria-describedby') || '').split(' ').filter(Boolean),
    );
    descriptions.add(status.id);
    control.setAttribute('aria-describedby', [...descriptions].join(' '));
  };
  form.addEventListener(
    'invalid',
    ({ target }) => {
      if (!isFormControl(target)) return;
      if (
        target instanceof HTMLInputElement &&
        target.type === 'tel' &&
        target.validity.patternMismatch
      ) {
        showStatus(phoneValidationMessage, true);
        markInvalid(target);
      } else {
        target.setAttribute('aria-invalid', 'true');
      }
    },
    true,
  );
  const clearInvalid = (control: unknown) => {
    if (!isFormControl(control) || !control.hasAttribute('aria-invalid')) return;
    control.removeAttribute('aria-invalid');
    const descriptions = (control.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (!descriptions.includes(status.id)) return;
    const remaining = descriptions.filter((id) => id !== status.id);
    if (remaining.length) control.setAttribute('aria-describedby', remaining.join(' '));
    else control.removeAttribute('aria-describedby');
    if (status.hasAttribute('data-error')) showStatus('');
  };
  form.addEventListener('input', ({ target }) => clearInvalid(target));
  form.addEventListener('change', ({ target }) => {
    if (target instanceof HTMLSelectElement && target.name === 'method')
      clearInvalid(form.elements.namedItem('contact'));
  });
  if (!id.value) id.value = crypto.randomUUID();
  form.addEventListener('focusin', () => emit('form_start'), { once: true });
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy || !form.reportValidity()) return;
    busy = true;
    const data = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    showStatus('Sending your enquiry…');
    let feedbackTarget: HTMLElement = status;
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(22000),
      });
      const b = (await r.json()) as {
        accepted?: boolean;
        error?: string;
        field?: string;
        duplicate?: boolean;
        test?: boolean;
      };
      if (!r.ok || !b.accepted) {
        const control = b.field ? form.elements.namedItem(b.field) : null;
        if (isFormControl(control) && control.willValidate) {
          markInvalid(control);
          feedbackTarget = control;
        }
        throw new Error(b.error || 'Your enquiry could not be confirmed. Please try again.');
      }
      showStatus('Your enquiry was received.');
      const service = String(data.topic);
      if (!b.duplicate && !b.test)
        emit('generate_lead', {
          enquiry_type: ['crystals', 'rudraksha'].includes(service) ? 'product' : 'consultation',
          service,
        });
      location.assign('/thank-you');
    } catch (error) {
      const e = error as Error;
      showStatus(
        e.name === 'TimeoutError' || e.name === 'TypeError'
          ? 'The connection was interrupted. Your details are still here. Retry to check the same request.'
          : e.message,
        true,
      );
      const widget = (window as Window & { turnstile?: { reset: () => void } }).turnstile;
      busy = false;
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      if (widget) widget.reset();
      feedbackTarget.focus();
    }
  });
}
if (document.querySelector('[data-gallery]')) {
  void import('./gallery').then((m) => m.initGallery());
}
if (
  document.querySelector(
    '[data-numerology-calc], [data-lifepath-calc], [data-tarot-deck], [data-zodiac-filter]',
  )
) {
  void import('./editorial-tools').then((m) => m.initEditorialTools());
}
const compass = document.querySelector('[data-vastu-compass]');
if (compass) {
  const loadCompass = () => void import('./vastu-compass-client').then((m) => m.initVaastuCompass());
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        loadCompass();
      }
    }, { rootMargin: '500px' });
    observer.observe(compass);
  } else loadCompass();
}
