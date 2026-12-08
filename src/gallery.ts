export function initGallery() {
  const root = document.querySelector<HTMLElement>('[data-gallery]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('.gallery-track')!,
    figures = [...track.querySelectorAll('figure')],
    picks = [...root.querySelectorAll<HTMLButtonElement>('[data-pick]')],
    prev = root.querySelector<HTMLButtonElement>('[data-prev]')!,
    next = root.querySelector<HTMLButtonElement>('[data-next]')!,
    status = root.querySelector<HTMLElement>('[data-count]')!;
  root.dataset.ready = 'true';
  root.querySelector<HTMLElement>('.gallery-tools')!.hidden = false;
  root.querySelector<HTMLElement>('.thumbs')!.hidden = false;
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  let current = 0,
    raf = 0;
  function setActive(i: number) {
    current = i;
    prev.disabled = i === 0;
    next.disabled = i === figures.length - 1;
    status.textContent = i + 1 + ' of ' + figures.length;
    picks.forEach((p, j) => p.setAttribute('aria-pressed', String(i === j)));
  }
  function choose(index: number, animate = true) {
    const i = Math.max(0, Math.min(figures.length - 1, index));
    setActive(i);
    const delta = figures[i].getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: motion.matches && animate ? 'smooth' : 'instant',
    });
  }
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const bounds = track.getBoundingClientRect();
      let best = 0,
        min = Infinity;
      figures.forEach((f, j) => {
        const d = Math.abs(f.getBoundingClientRect().left - bounds.left);
        if (d < min) {
          min = d;
          best = j;
        }
      });
      if (Math.ceil(track.scrollLeft + track.clientWidth) >= track.scrollWidth - 2)
        best = figures.length - 1;
      setActive(best);
      raf = 0;
    });
  }
  prev.onclick = (event) => choose(current - 1, event.detail > 0);
  next.onclick = (event) => choose(current + 1, event.detail > 0);
  picks.forEach((pick, index) => (pick.onclick = (event) => choose(index, event.detail > 0)));
  motion.addEventListener('change', () => {
    if (!motion.matches) track.scrollTo({ left: track.scrollLeft, behavior: 'instant' });
  });
  track.addEventListener('scroll', onScroll, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      choose(
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? figures.length - 1
            : current + (e.key === 'ArrowRight' ? 1 : -1),
        false,
      );
    }
  });
  setActive(0);
  const model = document.querySelector<HTMLButtonElement>('#start-model');
  const feedback = document.querySelector<HTMLElement>('#model-status');
  if (model && feedback) {
    model.hidden = false;
    model.onclick = async () => {
      model.disabled = true;
      feedback.textContent = 'Loading the study…';
      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgl2');
        if (!context) throw Error();
        context.getExtension('WEBGL_lose_context')?.loseContext();
        const x = await import('./model');
        x.mountModel(document.querySelector('#model-view')!);
        feedback.textContent = 'Drag to turn, or use the left and right arrow keys.';
        model.hidden = true;
      } catch {
        feedback.textContent =
          'The interactive study is unavailable on this device. The illustrated gallery is available above.';
      } finally {
        model.disabled = false;
      }
    };
  }
  const jump = document.createElement('button');
  jump.type = 'button';
  jump.className = 'outline';
  jump.textContent = 'Back to gallery';
  const panel = document.querySelector('.shape-study');
  if (panel) {
    panel.querySelector('div')?.appendChild(jump);
    jump.addEventListener('click', () => {
      root.scrollIntoView();
      track.focus({ preventScroll: true });
    });
  }
}
