/* Legal-page table of contents: open beside the article on desktop, collapsed
   above it on mobile so a 20-item list does not bury the document. The markup
   ships `open`, so it still works with JS off. */
export function initLegalToc() {
  const toc = document.querySelector('.legal-toc__details');
  if (!toc) return;

  const mq = window.matchMedia('(min-width: 992px)');
  const sync = () => { toc.open = mq.matches; };
  sync();
  mq.addEventListener('change', sync);

  // On mobile, close the list after a jump so the section is not hidden behind it.
  toc.addEventListener('click', (e) => {
    if (!mq.matches && e.target.closest('a')) toc.open = false;
  });
}
