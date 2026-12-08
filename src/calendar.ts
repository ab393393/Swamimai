import { validDay } from './profile';

const monthName = new Intl.DateTimeFormat('en-IN', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const dateName = new Intl.DateTimeFormat('en-IN', { dateStyle: 'full', timeZone: 'UTC' });
const iso = (day: Date) => day.toISOString().slice(0, 10);
const move = (month: Date, offset: number) =>
  new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + offset, 1));

export function initCalendar(root: HTMLDetailsElement, input: HTMLInputElement) {
  const prev = root.querySelector<HTMLButtonElement>('[data-calendar-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-calendar-next]')!;
  const heading = root.querySelector<HTMLElement>('[data-calendar-month]')!;
  const grid = root.querySelector<HTMLElement>('[data-calendar-days]')!;
  const summary = root.querySelector('summary')!;
  const selectedMonth = () => move(new Date((input.value || input.min) + 'T00:00:00Z'), 0);
  let month = selectedMonth();

  function render() {
    heading.textContent = monthName.format(month);
    prev.disabled = iso(month).slice(0, 7) <= input.min.slice(0, 7);
    next.disabled = iso(month).slice(0, 7) >= input.max.slice(0, 7);
    const days = document.createDocumentFragment();
    for (const [short, full] of [
      ['Mo', 'Monday'],
      ['Tu', 'Tuesday'],
      ['We', 'Wednesday'],
      ['Th', 'Thursday'],
      ['Fr', 'Friday'],
      ['Sa', 'Saturday'],
      ['Su', 'Sunday'],
    ]) {
      const label = document.createElement('abbr');
      label.title = full;
      label.textContent = short;
      days.append(label);
    }
    const first = (month.getUTCDay() + 6) % 7;
    for (let i = 0; i < first; i++) days.append(document.createElement('span'));
    for (const day = new Date(month); day < move(month, 1); day.setUTCDate(day.getUTCDate() + 1)) {
      const value = iso(day);
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(day.getUTCDate());
      button.setAttribute('aria-label', dateName.format(day));
      button.setAttribute('aria-pressed', String(value === input.value));
      button.disabled = !validDay(value);
      button.addEventListener('click', () => {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        root.open = false;
        input.focus();
      });
      days.append(button);
    }
    grid.replaceChildren(days);
  }

  prev.addEventListener('click', () => {
    month = move(month, -1);
    render();
    if (prev.disabled) next.focus();
  });
  next.addEventListener('click', () => {
    month = move(month, 1);
    render();
    if (next.disabled) prev.focus();
  });
  root.addEventListener('toggle', () => {
    if (!root.open) return;
    month = selectedMonth();
    render();
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.open) {
      event.preventDefault();
      root.open = false;
      summary.focus();
    }
  });
  root.hidden = false;
}
