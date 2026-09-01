/** Scroll-reveal with staggered groups and a visibility failsafe. */
export function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    const step = parseInt(group.dataset.revealStep, 10) || 90;
    group.querySelectorAll('[data-reveal]').forEach((child, i) => {
      if (!child.style.getPropertyValue('--reveal-delay')) {
        child.style.setProperty('--reveal-delay', `${i * step}ms`);
      }
    });
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  items.forEach((el) => io.observe(el));

  // Content must never stay invisible if the observer never fires.
  const failsafe = () => {
    if (document.hidden) return;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { el.classList.add('is-visible'); io.unobserve(el); }
    });
  };
  setTimeout(failsafe, 1800);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(failsafe, 400); });
}
