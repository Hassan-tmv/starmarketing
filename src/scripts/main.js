import { initReveal }   from './modules/reveal.js';
import { initHeader }   from './modules/header.js';
import { initCounters } from './modules/counters.js';
import { initTabs }     from './modules/tabs.js';
import { initFilters }  from './modules/filters.js';
import { initFaq }      from './modules/faq.js';
import { initToTop }    from './modules/toTop.js';

const boot = () => {
  initReveal();
  initHeader();
  initCounters();
  initTabs();
  initFilters();
  initFaq();
  initToTop();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
