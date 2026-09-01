/** Back-to-top button, revealed after one viewport of scrolling. */
export function initToTop() {
  const btn = document.querySelector('[data-to-top]');
  if (!btn) return;

  const onScroll = () => btn.classList.toggle('is-visible', scrollY > innerHeight * 0.9);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}
