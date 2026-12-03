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

  /* The header is sticky, so it takes up space in the page. When it shrinks,
     everything below moves up by `drop` px and the browser's scroll anchoring
     pulls scrollY down by the same amount (and back up when it grows). If the
     hysteresis gap is smaller than `drop`, that shift alone re-crosses the
     opposite threshold and the header flaps open/closed on every frame.
     So the shrink threshold sits `drop` px above the un-shrink one, plus a
     margin. `drop` is measured, because it differs per breakpoint. */
  const RELEASE = 24;
  const MARGIN = 40;
  let drop = 0;

  const measure = () => {
    const stuck = hdr.classList.contains('is-stuck');
    hdr.classList.add('no-anim');
    hdr.classList.remove('is-stuck');
    const rest = hdr.offsetHeight;
    hdr.classList.add('is-stuck');
    drop = Math.max(0, rest - hdr.offsetHeight);
    // The hero sizes itself to "one screen minus the header", so it needs the real resting height.
    document.documentElement.style.setProperty('--hdr-h', `${rest}px`);
    hdr.classList.toggle('is-stuck', stuck);
    void hdr.offsetHeight; // commit the restored state before animations return
    hdr.classList.remove('no-anim');
  };

  const update = () => {
    ticking = false;
    const y = scrollY;

    // Shrunk state only — the header never slides away.
    if (!hdr.classList.contains('is-stuck') && y > RELEASE + drop + MARGIN) hdr.classList.add('is-stuck');
    else if (hdr.classList.contains('is-stuck') && y < RELEASE) hdr.classList.remove('is-stuck');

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

  measure();
  update();
  addEventListener('scroll', onScroll, { passive: true });

  let resizeT;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { measure(); onScroll(); }, 150);
  });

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
