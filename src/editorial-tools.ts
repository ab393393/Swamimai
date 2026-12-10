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
    nameInput.addEventListener('input', update);
    dobInput.addEventListener('change', update);
    if (nameInput.value || dobInput.value) update();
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
    });
    dobInput.addEventListener('change', render);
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
    arcanaInput.addEventListener('input', () => {
      const q = arcanaInput.value.trim().toLowerCase();
      for (const card of cards) {
        const text = card.dataset.search || '';
        card.hidden = q ? !text.includes(q) : false;
      }
    });
  }

  // 4. Zodiac Sign Element Filter & Opening Celestial Animation (/zodiac-signs)
  const zodiacHero = document.querySelector<HTMLElement>('[data-zodiac-hero]');
  const zodiacFilter = document.querySelector<HTMLElement>('[data-zodiac-filter]');
  const zodiacGrid = document.querySelector<HTMLElement>('[data-zodiac-grid]');
  const zodiacStatus = document.querySelector<HTMLElement>('[data-zodiac-status]');
  const replayBtn = document.querySelector<HTMLButtonElement>('[data-zodiac-replay]');

  let gsapLib: typeof import('gsap').default | undefined;
  if (zodiacHero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      gsapLib = (await import('gsap')).default;
    } catch {
      gsapLib = undefined;
    }
  }

  const playWheelSequence = (withPageIntro: boolean) => {
    if (!gsapLib || !zodiacHero) return;
    const gsap = gsapLib;

    if (withPageIntro) {
      const titleEl = zodiacHero.querySelector<HTMLElement>('[data-zodiac-title]');
      const eyebrowEl = zodiacHero.querySelector<HTMLElement>('[data-zodiac-eyebrow]');
      const leadEl = zodiacHero.querySelector<HTMLElement>('[data-zodiac-lead]');
      const actionsEl = zodiacHero.querySelector<HTMLElement>('[data-zodiac-actions]');

      if (titleEl && !titleEl.dataset.splitDone) {
        const text = (titleEl.textContent || '').trim();
        titleEl.dataset.splitDone = 'true';
        titleEl.textContent = '';
        const words = text.split(/\s+/);
        words.forEach((word, wIdx) => {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'zodiac-word';
          for (const ch of word) {
            const chSpan = document.createElement('span');
            chSpan.className = 'zodiac-char';
            chSpan.textContent = ch;
            wordSpan.appendChild(chSpan);
          }
          titleEl.appendChild(wordSpan);
          if (wIdx < words.length - 1) {
            titleEl.appendChild(document.createTextNode(' '));
          }
        });
      }

      const chars = zodiacHero.querySelectorAll('.zodiac-char');
      if (eyebrowEl) {
        gsap.fromTo(eyebrowEl, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      }
      if (chars.length) {
        gsap.fromTo(
          chars,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.48, stagger: 0.013, ease: 'power2.out', delay: 0.06 },
        );
      }
      if (leadEl) {
        gsap.fromTo(
          leadEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.25 },
        );
      }
      if (actionsEl) {
        gsap.fromTo(
          actionsEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.35 },
        );
      }

      const cards = zodiacGrid?.querySelectorAll<HTMLElement>('.zodiac-card');
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.68, stagger: 0.055, ease: 'power2.out', delay: 0.22 },
        );
      }
    }

    const wheelTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    wheelTl
      .set('[data-zodiac-center]', { scale: 0, opacity: 0, svgOrigin: '248 248' })
      .set('#zodiac-ring-5', { opacity: 0, scale: 0, rotation: -15, svgOrigin: '248 248' })
      .set('#zodiac-ring-4', { opacity: 0, scale: 0, rotation: 30, svgOrigin: '248 248' })
      .set('#zodiac-ring-3', { opacity: 0, scale: 0, rotation: -45, svgOrigin: '248 248' })
      .set('#zodiac-ring-2', { opacity: 0, scale: 0, rotation: 60, svgOrigin: '248 248' })
      .set('#zodiac-ring-1', { opacity: 0, scale: 0, rotation: -75, svgOrigin: '248 248' })
      .to('[data-zodiac-center]', { scale: 1, opacity: 1, duration: 0.9 }, 0)
      .to('#zodiac-ring-5', { opacity: 1, scale: 1, rotation: -7.5, duration: 1.5 }, 0.04)
      .to('#zodiac-ring-4', { opacity: 1, scale: 1, rotation: 15, duration: 1.5 }, 0.08)
      .to('#zodiac-ring-3', { opacity: 1, scale: 1, rotation: -22.5, duration: 1.5 }, 0.12)
      .to('#zodiac-ring-2', { opacity: 1, scale: 1, rotation: 30, duration: 1.5 }, 0.16)
      .to('#zodiac-ring-1', { opacity: 1, scale: 1, rotation: -37.5, duration: 1.5 }, 0.2)
      .to(
        ['#zodiac-ring-5', '#zodiac-ring-4', '#zodiac-ring-3', '#zodiac-ring-2', '#zodiac-ring-1'],
        { rotation: 0, duration: 2.2 },
        0.78,
      );
  };

  if (zodiacHero && gsapLib) {
    playWheelSequence(true);
    replayBtn?.addEventListener('click', () => playWheelSequence(false));
  }

  if (zodiacFilter && zodiacGrid && zodiacStatus) {
    const buttons = Array.from(zodiacFilter.querySelectorAll<HTMLButtonElement>('[data-element-filter]'));
    const cards = Array.from(zodiacGrid.querySelectorAll<HTMLElement>('.zodiac-card'));
    const elementAngles: Record<string, number> = {
      All: 0,
      Fire: 30,
      Earth: -30,
      Air: 60,
      Water: -60,
    };

    for (const btn of buttons) {
      btn.addEventListener('click', () => {
        const element = btn.dataset.elementFilter || 'All';
        for (const b of buttons) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        }
        const visibleCards: HTMLElement[] = [];
        for (const card of cards) {
          const match = element === 'All' || card.dataset.element === element;
          card.hidden = !match;
          if (match) visibleCards.push(card);
        }
        zodiacStatus.textContent =
          element === 'All'
            ? 'Showing all 12 signs across Fire, Earth, Air, and Water.'
            : `Showing ${visibleCards.length} ${element} signs.`;

        if (gsapLib) {
          const rot = elementAngles[element] ?? 0;
          gsapLib.to('#zodiac-ring-4', { rotation: rot, duration: 1.2, ease: 'power3.out', svgOrigin: '248 248' });
          gsapLib.to('#zodiac-ring-2', { rotation: -rot * 0.75, duration: 1.2, ease: 'power3.out', svgOrigin: '248 248' });
          if (visibleCards.length) {
            gsapLib.fromTo(
              visibleCards,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power2.out' },
            );
          }
        }
      });
    }
  }
}
