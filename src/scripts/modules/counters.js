/** Counts the stat numbers up when the trust bar scrolls into view.
 *  Values like "4.9/5", "12 yrs" and "340+" keep their prefix/suffix intact. */
export function initCounters() {
  const stats = document.querySelectorAll('[data-count]');
  if (!stats.length) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const run = (el) => {
    const raw = el.dataset.count;
    const m = raw.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!m || reduce) { el.textContent = raw; return; }
    const [, prefix, numStr, suffix] = m;
    const target = parseFloat(numStr);
    const decimals = (numStr.split('.')[1] || '').length;

    const duration = 1500;
    let start = null;
    const tick = (ts) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const v = target * (1 - Math.pow(1 - p, 3));
      el.textContent = prefix + v.toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    stats.forEach((el) => (el.textContent = el.dataset.count));
    return;
  }
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  stats.forEach((el) => io.observe(el));
}
