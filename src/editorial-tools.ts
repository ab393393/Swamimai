import { LIFE_PATHS, MAJOR_ARCANA } from './editorial-data';

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

function reduceDigit(num: number, keepMaster = true): number {
  let current = Math.abs(Math.trunc(num));
  while (current > 9) {
    if (keepMaster && (current === 11 || current === 22 || current === 33)) {
      return current;
    }
    let next = 0;
    while (current > 0) {
      next += current % 10;
      current = Math.floor(current / 10);
    }
    current = next;
  }
  return current;
}

function sumDigits(num: number): number {
  let s = 0;
  for (const ch of String(Math.abs(Math.trunc(num)))) s += Number(ch);
  return s;
}

function pythagoreanLetter(ch: string): number {
  const code = ch.charCodeAt(0);
  if (code < 65 || code > 90) return 0;
  return ((code - 65) % 9) + 1;
}

function computeNameNumbers(fullName: string) {
  const letters = fullName.toUpperCase().replace(/[^A-Z]/g, '');
  if (!letters) return null;
  let allSum = 0;
  let vowelSum = 0;
  let consonantSum = 0;
  for (const ch of letters) {
    const val = pythagoreanLetter(ch);
    allSum += val;
    if (VOWELS.has(ch)) vowelSum += val;
    else consonantSum += val;
  }
  return {
    expression: reduceDigit(allSum),
    soulUrge: vowelSum > 0 ? reduceDigit(vowelSum) : null,
    personality: consonantSum > 0 ? reduceDigit(consonantSum) : null,
  };
}

function computeDateNumbers(dob: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;

  const rMonth = reduceDigit(month);
  const rDay = reduceDigit(day);
  const rYear = reduceDigit(sumDigits(year));
  const rawTotal = rMonth + rDay + rYear;
  const lifePath = reduceDigit(rawTotal);

  const currentYear = new Date().getFullYear();
  const personalYear = reduceDigit(
    reduceDigit(month, false) + reduceDigit(day, false) + reduceDigit(sumDigits(currentYear), false),
    false,
  );

  return {
    year,
    month,
    day,
    rMonth,
    rDay,
    rYear,
    rawTotal,
    lifePath,
    personalYear,
    currentYear,
  };
}

function findLifePath(num: number | null) {
  if (!num) return undefined;
  return LIFE_PATHS.find((p) => p.num === num);
}

const PERSONAL_YEAR_NOTES: Record<number, string> = {
  1: 'Fresh starts, decisive pivots, and planting new priorities.',
  2: 'Patience, diplomacy, quiet alliances, and tending details.',
  3: 'Creative expression, visible sharing, and joyful momentum.',
  4: 'Building foundations, routines, home order, and steady craft.',
  5: 'Calculated change, adaptability, travel, and wider horizons.',
  6: 'Home stewardship, family harmony, beauty, and responsibility.',
  7: 'Quiet study, solitude, reflection, and refining intuition.',
  8: 'Executive scale, material stewardship, and reaping earlier effort.',
  9: 'Completion, forgiving old chapters, and clearing space cleanly.',
};

export async function initEditorialTools() {
  // 1. Numerology multi-number calculator (/numerology)
  const numCalc = document.querySelector<HTMLElement>('[data-numerology-calc]');
  if (numCalc) {
    const form = numCalc.querySelector<HTMLFormElement>('form')!;
    const nameInput = form.querySelector<HTMLInputElement>('input[name="fullName"]')!;
    const dobInput = form.querySelector<HTMLInputElement>('input[name="dob"]')!;
    const status = numCalc.querySelector<HTMLElement>('[data-calc-status]')!;
    const results = numCalc.querySelector<HTMLElement>('[data-calc-results]')!;

    const setSlot = (key: string, val: number | null, title: string, desc: string) => {
      const outEl = results.querySelector<HTMLElement>(`[data-out="${key}"]`);
      const titleEl = results.querySelector<HTMLElement>(`[data-out-title="${key}"]`);
      const descEl = results.querySelector<HTMLElement>(`[data-out-desc="${key}"]`);
      if (outEl) outEl.textContent = val ? String(val) : '—';
      if (titleEl) titleEl.textContent = title;
      if (descEl) descEl.textContent = desc;
    };

    const update = () => {
      const name = nameInput.value.trim();
      const unsupported = name.length > 0 && (!/[A-Za-z]/.test(name) || /[^A-Za-z\s.'’-]/u.test(name));
      const nameHint = 'Enter your name in English letters, for example, Rima.';
      nameInput.setAttribute('aria-invalid', String(unsupported));
      const nameRes = unsupported ? null : computeNameNumbers(name);
      const dateRes = computeDateNumbers(dobInput.value);
      if (!nameRes && !dateRes) {
        results.hidden = true;
        status.textContent = unsupported ? nameHint :
          'Enter a full birth name or date of birth above to calculate your numbers locally.';
        return;
      }

      results.hidden = false;
      results.querySelector<HTMLElement>('[data-personal-year-label]')!.textContent = dateRes ? '· ' + dateRes.currentYear : '';
      status.textContent = unsupported ? nameHint : 'Calculated locally using Pythagorean reduction (Master Numbers 11, 22, 33 preserved).';

      const lpInfo = findLifePath(dateRes?.lifePath ?? null);
      setSlot(
        'lifePath',
        dateRes?.lifePath ?? null,
        lpInfo ? lpInfo.title : 'Add birth date',
        lpInfo ? lpInfo.keywords : 'Provide your date of birth to compute Life Path.',
      );

      const expInfo = findLifePath(nameRes?.expression ?? null);
      setSlot(
        'expression',
        nameRes?.expression ?? null,
        expInfo ? expInfo.title : 'Add birth name',
        expInfo ? expInfo.keywords : 'Enter your full name to compute Expression.',
      );

      const soulInfo = findLifePath(nameRes?.soulUrge ?? null);
      setSlot(
        'soulUrge',
        nameRes?.soulUrge ?? null,
        soulInfo ? soulInfo.title : nameRes ? 'No vowels found' : 'Add birth name',
        soulInfo ? soulInfo.keywords : 'Reflects inner motivations from the vowels in your name.',
      );

      const persInfo = findLifePath(nameRes?.personality ?? null);
      setSlot(
        'personality',
        nameRes?.personality ?? null,
        persInfo ? persInfo.title : nameRes ? 'No consonants found' : 'Add birth name',
        persInfo ? persInfo.keywords : 'First impression carried by consonants in your name.',
      );

      setSlot(
        'personalYear',
        dateRes?.personalYear ?? null,
        dateRes ? `Year ${dateRes.currentYear} Cycle` : 'Add birth date',
        dateRes
          ? PERSONAL_YEAR_NOTES[dateRes.personalYear] || ''
          : 'Shows the recurring seasonal focus of the current calendar year.',
      );
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      update();
    });
    form.addEventListener('input', () => {
      results.hidden = true;
      status.textContent = 'Select Reveal numbers to calculate your results.';
      nameInput.removeAttribute('aria-invalid');
    });
  }

  // 2. Life Path dedicated calculator (/life-path-number)
  const lpCalc = document.querySelector<HTMLElement>('[data-lifepath-calc]');
  if (lpCalc) {
    const form = lpCalc.querySelector<HTMLFormElement>('form')!;
    const dobInput = form.querySelector<HTMLInputElement>('input[name="dob"]')!;
    const output = lpCalc.querySelector<HTMLElement>('[data-lp-output]')!;
    const numEl = lpCalc.querySelector<HTMLElement>('[data-lp-num]')!;
    const titleEl = lpCalc.querySelector<HTMLElement>('[data-lp-title]')!;
    const stepsEl = lpCalc.querySelector<HTMLElement>('[data-lp-steps]')!;
    const overviewEl = lpCalc.querySelector<HTMLElement>('[data-lp-overview]')!;
    const strengthsEl = lpCalc.querySelector<HTMLElement>('[data-lp-strengths]')!;
    const challengesEl = lpCalc.querySelector<HTMLElement>('[data-lp-challenges]')!;

    const render = () => {
      const calc = computeDateNumbers(dobInput.value);
      if (!calc) {
        output.hidden = true;
        return;
      }
      const info = findLifePath(calc.lifePath);
      if (!info) return;

      output.hidden = false;
      output.querySelector<HTMLAnchorElement>('[data-lp-link]')!.href = '#path-' + info.num;
      numEl.textContent = String(info.num);
      titleEl.textContent = `Life Path ${info.num}: ${info.title}`;
      stepsEl.textContent = `Month ${calc.month} -> ${calc.rMonth} · Day ${calc.day} -> ${calc.rDay} · Year ${calc.year} -> ${calc.rYear} · Sum ${calc.rawTotal} -> ${calc.lifePath}`;
      overviewEl.textContent = info.overview;
      strengthsEl.textContent = info.strengths;
      challengesEl.textContent = info.challenges;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      render();
      if (!output.hidden) output.focus();
    });
    form.addEventListener('input', () => { output.hidden = true; });
  }

  // 3. Interactive Tarot Reflection Spread + Major Arcana filter (/tarot)
  const tarotDeck = document.querySelector<HTMLElement>('[data-tarot-deck]');
  if (tarotDeck) {
    const btnOne = tarotDeck.querySelector<HTMLButtonElement>('[data-draw-one]')!;
    const btnThree = tarotDeck.querySelector<HTMLButtonElement>('[data-draw-three]')!;
    const btnReset = tarotDeck.querySelector<HTMLButtonElement>('[data-draw-reset]')!;
    const allowRev = tarotDeck.querySelector<HTMLInputElement>('[data-allow-reversals]')!;
    const status = tarotDeck.querySelector<HTMLElement>('[data-tarot-status]')!;
    const spread = tarotDeck.querySelector<HTMLElement>('[data-tarot-spread]')!;

    const drawCards = (count: 1 | 3) => {
      const pool = [...MAJOR_ARCANA];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const picked = pool.slice(0, count);
      const roles = count === 1 ? ['Daily Focus'] : ['Situation', 'Tension', 'Guidance'];

      spread.replaceChildren();
      picked.forEach((card, idx) => {
        const reversed = allowRev.checked && Math.random() < 0.3;
        const article = document.createElement('article');
        article.className = reversed ? 'tarot-drawn-card is-reversed' : 'tarot-drawn-card';

        const roleEl = document.createElement('p');
        roleEl.className = 'tarot-drawn-role';
        roleEl.textContent = `${roles[idx]} · ${reversed ? 'Reversed' : 'Upright'}`;

        const badgeEl = document.createElement('div');
        badgeEl.className = 'tarot-drawn-emblem';
        badgeEl.textContent = card.numeral;

        const titleEl = document.createElement('h3');
        titleEl.textContent = card.name;

        const elemEl = document.createElement('p');
        elemEl.className = 'editorial-meta-line';
        elemEl.textContent = card.element;

        const meaningEl = document.createElement('p');
        meaningEl.textContent = reversed ? card.reversed : card.upright;

        const promptEl = document.createElement('p');
        promptEl.className = 'tarot-drawn-prompt';
        promptEl.textContent = card.reflection;

        for (const el of [roleEl, badgeEl, titleEl, elemEl, meaningEl, promptEl]) {
          article.appendChild(el);
        }
        spread.appendChild(article);
      });

      spread.hidden = false;
      btnReset.hidden = false;
      status.textContent =
        count === 1
          ? `Drawn: ${picked[0].name}. Sit with the question below before deciding what fits.`
          : 'Three-card spread drawn for Situation, Tension, and Guidance.';
    };

    btnOne.addEventListener('click', () => drawCards(1));
    btnThree.addEventListener('click', () => drawCards(3));
    btnReset.addEventListener('click', () => {
      spread.replaceChildren();
      spread.hidden = true;
      btnOne.focus();
      btnReset.hidden = true;
      status.textContent =
        'Select “Draw 1 card” for a single daily focus or “Draw 3-card spread” for Situation · Tension · Guidance.';
    });
  }

  const arcanaWrap = document.querySelector<HTMLElement>('[data-arcana-search-wrap]');
  const arcanaInput = document.querySelector<HTMLInputElement>('[data-arcana-filter]');
  const arcanaGrid = document.querySelector<HTMLElement>('[data-arcana-grid]');
  if (arcanaWrap && arcanaInput && arcanaGrid) {
    arcanaWrap.hidden = false;
    const cards = Array.from(arcanaGrid.querySelectorAll<HTMLElement>('[data-arcana-card]'));
    const clear = arcanaWrap.querySelector<HTMLButtonElement>('[data-arcana-clear]')!;
    const feedback = arcanaWrap.querySelector<HTMLElement>('[data-arcana-empty]')!;
    const filter = () => {
      const q = arcanaInput.value.trim().toLowerCase();
      for (const card of cards) {
        const text = card.dataset.search || '';
        card.hidden = q ? !text.includes(q) : false;
      }
      clear.hidden = !q;
      feedback.textContent = cards.every(card => card.hidden) ? 'No cards match your search.' : '';
    };
    arcanaInput.addEventListener('input', filter);
    clear.addEventListener('click', () => { arcanaInput.value = ''; filter(); arcanaInput.focus(); });
  }

  // 4. Zodiac Sign Element Filter & Opening Celestial Animation (/zodiac-signs)
  const zodiacHero = document.querySelector<HTMLElement>('[data-zodiac-hero]');
  const zodiacFilter = document.querySelector<HTMLElement>('[data-zodiac-filter]');
  const zodiacGrid = document.querySelector<HTMLElement>('[data-zodiac-grid]');
  const zodiacStatus = document.querySelector<HTMLElement>('[data-zodiac-status]');
  const replayBtn = document.querySelector<HTMLButtonElement>('[data-zodiac-replay]');

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (zodiacHero && replayBtn && typeof Element.prototype.animate === 'function') {
    let animations: Animation[] = [];
    const replay = () => {
      animations.forEach(animation => animation.cancel());
      animations = [];
      if (!motion.matches) return;
      zodiacHero.querySelectorAll<SVGElement>('[id^="zodiac-ring-"]').forEach((ring, i) => {
        ring.style.transformOrigin = '248px 248px';
        animations.push(ring.animate([
          { transform: 'rotate('+ (i % 2 ? 12 : -12) +'deg)', opacity: .65 },
          { transform: 'rotate(0)', opacity: 1 },
        ], { duration: 650 + i * 45, easing: 'ease-out' }));
      });
    };
    const sync = () => { replayBtn.hidden = !motion.matches; replay(); };
    motion.addEventListener('change', sync);
    replayBtn.addEventListener('click', replay);
    sync();
  }

  if (zodiacFilter && zodiacGrid && zodiacStatus) {
    const buttons = Array.from(zodiacFilter.querySelectorAll<HTMLButtonElement>('[data-element-filter]'));
    const cards = Array.from(zodiacGrid.querySelectorAll<HTMLElement>('.zodiac-card'));
    for (const btn of buttons) {
      btn.addEventListener('click', () => {
        const element = btn.dataset.elementFilter || 'All';
        for (const b of buttons) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        }
        for (const card of cards) {
          const match = element === 'All' || card.dataset.element === element;
          card.hidden = !match;
        }
        zodiacStatus.textContent =
          element === 'All'
            ? 'Showing all 12 signs across Fire, Earth, Air, and Water.'
            : `Showing ${cards.filter(card => !card.hidden).length} ${element} signs.`;

      });
    }
  }
}
