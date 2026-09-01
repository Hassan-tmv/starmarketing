/** Accordion. Animates to a measured pixel height, then releases to `none` so
 *  the answer can still reflow if the viewport changes while it is open. */
export function initFaq() {
  const root = document.querySelector('[data-faq]');
  if (!root) return;

  const items = [...root.querySelectorAll('.faq__q')];

  const close = (btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = `${panel.scrollHeight}px`;
    requestAnimationFrame(() => { panel.style.maxHeight = '0px'; });
  };

  const open = (btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = `${panel.scrollHeight}px`;

    // Release the pixel cap once the animation lands, so the answer can still
    // reflow if the viewport changes while it is open. transitionend can be
    // missed — an interrupted transition, or a backgrounded tab that freezes
    // the animation — so a timer backs it up.
    const release = () => {
      if (btn.getAttribute('aria-expanded') === 'true') panel.style.maxHeight = 'none';
      panel.removeEventListener('transitionend', onEnd);
      clearTimeout(timer);
    };
    const onEnd = (e) => { if (e.propertyName === 'max-height') release(); };
    panel.addEventListener('transitionend', onEnd);
    const timer = setTimeout(release, 600);
  };

  items.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // One at a time — six answers open at once buries the list.
      items.forEach((o) => { if (o !== btn && o.getAttribute('aria-expanded') === 'true') close(o); });
      isOpen ? close(btn) : open(btn);
    });
  });
}
