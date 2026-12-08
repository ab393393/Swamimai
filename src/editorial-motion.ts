import Lenis from 'lenis';

function enableReveals(signal: AbortSignal, revealed: WeakSet<Element>) {
  if (!('IntersectionObserver' in window)) return;
  const lead = 18;
  const initialScroll = scrollY;
  const cards = '.consultation-choice, .scope-entry, .service-tile, .journal-card';
  const candidates = document.querySelectorAll<HTMLElement>(
    `main :is(h2, .meta, .process-step-copy, .process-timeline figure), ${cards}`,
  );
  const pending = [...candidates].filter((element) => {
    if (element.closest(cards) !== null && !element.matches(cards)) return false;
    if (revealed.has(element) || element.closest('form, .editorial-index, :target')) return false;
    if (element.matches(':focus-within')) return false;
    const bounds = element.getBoundingClientRect();
    return bounds.height > 0 && bounds.top >= innerHeight + lead;
  });
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        revealed.add(target);
        target.removeAttribute('data-reveal-pending');
        if (scrollY !== initialScroll) target.setAttribute('data-reveal-entering', '');
        observer.unobserve(target);
      }
    },
    { rootMargin: `0px 0px ${lead}px 0px` },
  );
  for (const element of pending) {
    element.setAttribute('data-reveal-pending', '');
    element.addEventListener(
      'animationend',
      ({ animationName }) => {
        if (animationName === 'editorial-reveal') element.removeAttribute('data-reveal-entering');
      },
      { signal },
    );
    observer.observe(element);
  }
  document.addEventListener(
    'focusin',
    ({ target }) => {
      if (!(target instanceof Element)) return;
      const element = target.closest('[data-reveal-pending], [data-reveal-entering]');
      if (!element) return;
      revealed.add(element);
      element.removeAttribute('data-reveal-entering');
      element.removeAttribute('data-reveal-pending');
      observer.unobserve(element);
    },
    { signal },
  );
  signal.addEventListener('abort', () => {
    observer.disconnect();
    for (const element of pending) {
      element.removeAttribute('data-reveal-entering');
      element.removeAttribute('data-reveal-pending');
    }
  });
}

function enableTicker(signal: AbortSignal) {
  const ticker = document.querySelector('.brand-ticker');
  if (!ticker || !('IntersectionObserver' in window)) return;
  const button = ticker.querySelector('button')!;
  ticker.setAttribute('data-ticker-ready', '');
  button.addEventListener(
    'click',
    () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    },
    { signal },
  );
  const observer = new IntersectionObserver(([entry]) => {
    ticker.toggleAttribute('data-in-view', entry.isIntersecting);
  });
  observer.observe(ticker);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    ticker.removeAttribute('data-ticker-ready');
    ticker.removeAttribute('data-in-view');
  });
}

function enableScrollEffects(signal: AbortSignal) {
  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    autoRaf: true,
    syncTouch: false,
    prevent: (element) => element.matches('.gallery-track, select, textarea'),
  });
  const header = document.querySelector('.mast');
  const hero = document.querySelector<HTMLElement>('.practice-hero');
  let heroTop = 0;
  let heroHeight = 0;
  let lastProgress = -1;

  const measureHero = () => {
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    heroTop = rect.top + scrollY;
    heroHeight = rect.height;
    lastProgress = -1;
  };

  const applyScroll = (currentY: number) => {
    header?.toggleAttribute('data-scrolled', currentY > 16);
    if (!hero || heroHeight <= 0) return;
    const distance = Math.max(0, currentY - heroTop);
    const progress = Math.max(0, Math.min(1, distance / heroHeight));
    if (progress === lastProgress) return;
    lastProgress = progress;

    const photoY = progress * Math.min(180, heroHeight * 0.145);
    const photoScale = 1 + progress * 0.06;
    const canvasY = progress * Math.min(96, heroHeight * 0.075);
    const copyY = -progress * Math.min(34, heroHeight * 0.042);
    const copyOpacity = 1 - Math.max(0, (progress - 0.28) / 0.72) * 0.42;

    hero.style.setProperty('--hero-photo-y', `${photoY.toFixed(2)}px`);
    hero.style.setProperty('--hero-photo-scale', photoScale.toFixed(4));
    hero.style.setProperty('--hero-canvas-y', `${canvasY.toFixed(2)}px`);
    hero.style.setProperty('--hero-copy-y', `${copyY.toFixed(2)}px`);
    hero.style.setProperty('--hero-copy-opacity', copyOpacity.toFixed(3));
  };

  let heroObserver: ResizeObserver | undefined;
  if (hero) {
    measureHero();
    heroObserver = new ResizeObserver(() => {
      measureHero();
      applyScroll(lenis.animatedScroll);
    });
    heroObserver.observe(hero);
  }

  const unbindLenis = lenis.on('scroll', (instance) => {
    applyScroll(instance.animatedScroll);
  });

  let frame: number | undefined;
  const render = () => {
    frame = undefined;
    applyScroll(lenis.animatedScroll);
  };
  const schedule = () => {
    frame ??= requestAnimationFrame(render);
  };
  const resetInertia = () => {
    if (lenis.isScrolling === 'smooth') lenis.reset();
  };
  window.addEventListener(
    'scroll',
    () => {
      // A native jump can arrive while Lenis is still settling a wheel gesture.
      if (Math.abs(lenis.actualScroll - lenis.animatedScroll) > 2) resetInertia();
      schedule();
    },
    { passive: true, signal },
  );
  window.addEventListener('hashchange', resetInertia, { signal });
  window.addEventListener('pageshow', resetInertia, { signal });
  document.addEventListener('focusin', resetInertia, { signal });
  document.addEventListener(
    'keydown',
    (event) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
        resetInertia();
    },
    { signal },
  );
  document.addEventListener(
    'click',
    ({ target }) => {
      if (target instanceof Element && target.closest('a[href]')) resetInertia();
    },
    { capture: true, signal },
  );
  applyScroll(scrollY);
  signal.addEventListener('abort', () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    unbindLenis();
    heroObserver?.disconnect();
    lenis.destroy();
    header?.removeAttribute('data-scrolled');
    if (hero) {
      hero.style.removeProperty('--hero-photo-y');
      hero.style.removeProperty('--hero-photo-scale');
      hero.style.removeProperty('--hero-canvas-y');
      hero.style.removeProperty('--hero-copy-y');
      hero.style.removeProperty('--hero-copy-opacity');
    }
  });
}

export function initEditorialMotion(preference: MediaQueryList) {
  let controller: AbortController | undefined;
  const revealed = new WeakSet<Element>();
  const update = () => {
    controller?.abort();
    controller = undefined;
    if (preference.matches) return;
    controller = new AbortController();
    const { signal } = controller;
    enableScrollEffects(signal);
    enableReveals(signal, revealed);
    enableTicker(signal);
  };
  preference.addEventListener('change', update);
  update();
}
