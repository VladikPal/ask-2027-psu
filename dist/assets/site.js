(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;
  const small = window.matchMedia('(max-width: 47.9375rem)');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  let open = false;
  document.documentElement.classList.add('menu-ready');
  function sync() {
    toggle.hidden = !small.matches;
    nav.hidden = small.matches && !open;
    toggle.setAttribute('aria-expanded', String(small.matches && open));
  }
  function markCurrent() {
    const current = location.hash || '#top';
    links.forEach(link => {
      if (link.hash === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  toggle.addEventListener('click', () => { open = !open; sync(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && small.matches && open) {
      open = false;
      sync();
      toggle.focus();
    }
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !small.matches || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(link.hash.slice(1));
    open = false;
    sync();
    if (section && section.hasAttribute('tabindex')) section.focus({preventScroll:true});
  });
  small.addEventListener('change', () => { open = false; sync(); });
  window.addEventListener('hashchange', markCurrent);
  sync();
  markCurrent();
})();

