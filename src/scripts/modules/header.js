/**
 * Sticky header: shrink-on-scroll, scroll progress bar, mobile drawer and
 * mobile submenu disclosure.
 *
 * The shrink state is written as a class and animated in CSS, so the scroll
 * handler stays cheap and the whole thing degrades to a plain sticky bar
 * when motion is reduced.
 */
export function initHeader() {
  const hdr = document.querySelector('[data-header]');
  if (!hdr) return;

  const progress = hdr.querySelector('[data-progress]');

  let ticking = false;

  const update = () => {
    ticking = false;
    const y = scrollY;

    // Shrunk state only — the header never slides away. Hysteresis: it takes
    // 56px to shrink but drops back below 24px, so a wheel nudge parked near
    // the threshold cannot toggle the class every frame (that was the flicker).
    if (!hdr.classList.contains('is-stuck') && y > 56) hdr.classList.add('is-stuck');
    else if (hdr.classList.contains('is-stuck') && y < 24) hdr.classList.remove('is-stuck');

    if (progress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile drawer --------------------------------------------------- */
  const toggle = hdr.querySelector('.nav-toggle');
  const nav = hdr.querySelector('#site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Mobile only: a parent link with a submenu discloses it instead of navigating.
  const mobile = () => matchMedia('(max-width: 1099.98px)').matches;
  nav.querySelectorAll('.nav__item.has-menu > .nav__link').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!mobile()) return;
      e.preventDefault();
      link.closest('.nav__item').classList.toggle('is-open');
    });
  });

  // Any real navigation closes the drawer.
  nav.querySelectorAll('.nav__menu a, .nav__item:not(.has-menu) > .nav__link').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  addEventListener('resize', () => { if (!mobile()) setOpen(false); });
}
