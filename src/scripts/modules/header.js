/** Sticky-state shadow, mobile drawer, and mobile submenu disclosure. */
export function initHeader() {
  const hdr = document.querySelector('.hdr');
  if (!hdr) return;

  // 40px is the utility bar's height — the main bar only pins once that has
  // scrolled past, so the stuck styling should start at the same moment.
  const onScroll = () => hdr.classList.toggle('is-stuck', scrollY > 40);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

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
