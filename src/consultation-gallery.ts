import type { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initConsultationGallery(section: HTMLElement) {
  const panel = section.querySelector<HTMLElement>('.consultation-index')!;
  const viewport = panel.querySelector<HTMLElement>('.consultation-gallery')!;
  const heading = panel.querySelector('.consultation-gallery-heading')!;
  const controls = panel.querySelector<HTMLElement>('.consultation-gallery-controls')!;
  const [previous, next] = controls.querySelectorAll('button');
  const cards = [...viewport.querySelectorAll<HTMLElement>('.consultation-choice')];
  const header = document.querySelector('.mast-inner');
  const desktop = matchMedia(
    '(min-width: 621px) and (min-height: 480px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  );
  const travel = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const topInset = () => Math.max(12, (header?.getBoundingClientRect().bottom ?? 0) + 16);
  let trigger: ScrollTrigger | undefined;
  let plugin: typeof ScrollTrigger | undefined;
  let frame: number | undefined;
  let fontsReady = false;
  let near = false;
  let loading = false;

  const updateControls = () => {
    previous.setAttribute('aria-disabled', String(viewport.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(viewport.scrollLeft >= travel() - 1));
  };
  const seek = (left: number, syncPin = true) => {
    const distance = travel();
    if (!distance) return;
    const target = Math.min(distance, Math.max(0, left));
    viewport.scrollLeft = target;
    if (syncPin && trigger?.isActive)
      trigger.scroll(trigger.start + ((trigger.end - trigger.start) * target) / distance);
    updateControls();
  };
  const move = (direction: -1 | 1) => {
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    if (step <= 0) return;
    const current = viewport.scrollLeft;
    const index = direction > 0 ? Math.floor((current + 1) / step) : Math.ceil((current - 1) / step);
    seek((index + direction) * step);
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  viewport.addEventListener('scroll', updateControls, { passive: true });
  viewport.addEventListener('focusin', (event) => {
    const link = event.target;
    if (!(link instanceof HTMLElement) || !link.matches(':focus-visible')) return;
    const card = link.closest('.consultation-choice');
    if (!card) return;
    requestAnimationFrame(() => {
      if (document.activeElement !== link) return;
      const visible = viewport.getBoundingClientRect();
      const tile = card.getBoundingClientRect();
      if (tile.left < visible.left - 1 || tile.right > visible.right + 1)
        seek(viewport.scrollLeft + tile.left - visible.left, false);
    });
  });
  controls.hidden = false;
  section.setAttribute('data-gallery-ready', '');
  updateControls();

  const clearPin = () => {
    if (!trigger) return;
    const offset = viewport.scrollLeft;
    section.removeAttribute('data-scroll-gallery');
    trigger.kill();
    trigger = undefined;
    viewport.scrollLeft = offset;
    updateControls();
  };
  const position = (scroll: ScrollTrigger) => {
    if (section.hasAttribute('data-scroll-gallery')) viewport.scrollLeft = travel() * scroll.progress;
  };
  const measure = () => {
    frame = undefined;
    updateControls();
    if (
      !plugin ||
      !desktop.matches ||
      !section.isConnected ||
      travel() <= 1 ||
      topInset() + Math.max(panel.offsetHeight, panel.scrollHeight) + 12 > innerHeight
    ) {
      clearPin();
      return;
    }
    if (trigger) {
      trigger.refresh();
      return;
    }
    // A late import must not insert pin spacing above a section the visitor is already reading.
    if (!near || panel.getBoundingClientRect().top < topInset() - 8) return;
    section.setAttribute('data-scroll-gallery', '');
    trigger = plugin.create({
      trigger: panel,
      pin: panel,
      start: () => `top ${Math.round(topInset())}px`,
      end: () => `+=${travel()}`,
      onUpdate: position,
      onRefresh: position,
    });
  };
  const schedule = () => {
    if (!fontsReady || frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(measure);
    });
  };

  const loadPin = () => {
    if (!near || !desktop.matches || plugin || loading) return;
    loading = true;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        plugin = ScrollTrigger;
        schedule();
      },
      () => {
        loading = false;
      },
    );
  };
  desktop.addEventListener('change', () => {
    if (desktop.matches) {
      loadPin();
      schedule();
    } else clearPin();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        near = entries.some((entry) => entry.isIntersecting);
        if (near) {
          loadPin();
          schedule();
        }
      },
      { rootMargin: '0px 0px 240px' },
    );
    observer.observe(heading);
  } else {
    near = true;
    loadPin();
  }
  window.addEventListener(
    'scroll',
    () => {
      if (near && plugin && desktop.matches && !trigger) schedule();
    },
    { passive: true },
  );
  window.addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) {
    const sizes = new Map<Element, string>();
    const observer = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        // Pinning can change the scrollbar and subpixel geometry without changing the layout.
        const width = Math.round(contentRect.width);
        const size = target === viewport ? String(width) : `${width}x${Math.round(contentRect.height)}`;
        if (sizes.get(target) === size) continue;
        sizes.set(target, size);
        schedule();
      }
    });
    observer.observe(viewport);
    observer.observe(heading);
    if (header) observer.observe(header);
  }
  // This page is prerendered, so wait for fonts and layout frames in the browser entry.
  void document.fonts.ready.then(() => {
    fontsReady = true;
    schedule();
  });
}
