import { initReveal }   from './modules/reveal.js';
import { initHeader }   from './modules/header.js';
import { initCounters } from './modules/counters.js';
import { initFilters }  from './modules/filters.js';
import { initToTop }    from './modules/toTop.js';

/* The accordion, tabs, navbar collapse and dropdowns are Bootstrap's own
   components — its bundle is imported in Base.astro. Only behaviour Bootstrap
   does not provide lives here. */
const boot = () => {
  initReveal();
  initHeader();
  initCounters();
  initFilters();
  initToTop();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
