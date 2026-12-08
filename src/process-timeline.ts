export function initProcessTimeline(timeline: HTMLElement, reducedMotion: MediaQueryList) {
  const rail = timeline.querySelector<SVGSVGElement>('.process-rail')!;
  const [track, fill] = rail.querySelectorAll('path');
  const badges = [...timeline.querySelectorAll('.process-step-number')];
  const narrow = matchMedia('(max-width: 760px)');
  const viewWidth = rail.viewBox.baseVal.width;
  const center = viewWidth / 2;
  let start = 0;
  let timelineTop = 0;
  let inView = true;
  let height = 0;
  let frame: number | undefined;
  let lastOffset: number | undefined;

  const draw = () => {
    frame = undefined;
    if (height <= 0) return;
    const top = timelineTop - scrollY + start;
    const progress = Math.max(0, Math.min(1, (innerHeight * 0.54 - top) / height));
    const offset = Math.round((1 - progress) * 10000) / 10000;
    if (offset === lastOffset) return;
    fill.style.strokeDashoffset = String(offset);
    lastOffset = offset;
  };
  const schedule = () => {
    if (!reducedMotion.matches && inView) frame ??= requestAnimationFrame(draw);
  };

  const measure = () => {
    const bounds = timeline.getBoundingClientRect();
    timelineTop = bounds.top + scrollY;
    const centers = badges.map((badge) => {
      const box = badge.getBoundingClientRect();
      return box.top + box.height / 2 - bounds.top;
    });
    start = centers[0];
    height = centers[centers.length - 1] - start;
    if (height <= 0) return;

    let path = `M${center} 0`;
    if (narrow.matches) {
      path += ` V${height}`;
    } else {
      const bow = Math.min(30, bounds.width * 0.035);
      centers.slice(1).forEach((position, index) => {
        const from = centers[index] - start;
        const to = position - start;
        const bend = center + (index % 2 === 0 ? bow : -bow);
        const control = (to - from) / 3;
        path += ` C${bend} ${from + control} ${bend} ${to - control} ${center} ${to}`;
      });
    }

    rail.style.insetBlockStart = `${start}px`;
    rail.style.blockSize = `${height}px`;
    rail.setAttribute('viewBox', `0 0 ${viewWidth} ${height}`);
    track.setAttribute('d', path);
    fill.setAttribute('d', path);
    schedule();
  };

  const syncMotion = () => {
    if (reducedMotion.matches) {
      window.removeEventListener('scroll', schedule);
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      lastOffset = undefined;
      fill.style.removeProperty('stroke-dashoffset');
    } else {
      window.addEventListener('scroll', schedule, { passive: true });
      schedule();
    }
  };

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(timeline);
    for (const step of timeline.querySelectorAll('li')) observer.observe(step);
  }
  if ('IntersectionObserver' in window) {
    const viewObserver = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) schedule();
          },
      { rootMargin: '200px 0px' },
      );
    viewObserver.observe(timeline);
  }
  window.addEventListener('resize', measure, { passive: true });
  narrow.addEventListener('change', measure);
  reducedMotion.addEventListener('change', syncMotion);
  measure();
  syncMotion();
}
