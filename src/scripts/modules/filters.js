/** Results filter. Uses [hidden] rather than a class so filtered-out cells are
 *  removed from the accessibility tree, not just visually hidden. */
export function initFilters() {
  const bar = document.querySelector('[data-filters]');
  const list = document.querySelector('[data-filter-list]');
  if (!bar || !list) return;

  const buttons = [...bar.querySelectorAll('[data-filter]')];
  const cells = [...list.querySelectorAll('[data-group]')];

  const apply = (id) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
    cells.forEach((c) => { c.hidden = id !== 'all' && c.dataset.group !== id; });
  };

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));
}
