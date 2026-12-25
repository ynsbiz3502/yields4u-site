// The site script handles the outer mobile menu. This handles its one disclosure.
(() => {
  const nav = document.querySelector('#site-nav');
  const menu = nav.querySelector('.planning-menu');
  const trigger = menu.querySelector('summary');
  const toggle = document.querySelector('.nav-toggle');
  const header = nav.closest('.site-header');
  const compact = matchMedia('(max-width: 1010px)');
  const links = Array.from(nav.querySelectorAll('a:not(.nav__book)'));

  function highlight() {
    const matches = links.filter(link => link.pathname === location.pathname);
    const current = matches.find(link => link.hash === location.hash) ||
      matches.find(link => !link.hash);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    menu.classList.toggle('is-current', !!current && menu.contains(current));
  }
  function fitMenu() {
    if (menu.open || nav.classList.contains('is-open')) {
      // The mission banner scrolls away before the header sticks.
      nav.style.setProperty('--menu-top', Math.ceil(header.getBoundingClientRect().bottom) + 'px');
    }
  }
  function reset() {
    menu.open = false;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
  }
  function closeOutside(event) {
    if (!menu.contains(event.target)) menu.open = false;
  }

  trigger.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    menu.open = true;
    links[0].focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      event.stopPropagation();
      menu.open = false;
      trigger.focus();
    }
  }, true);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('click', closeOutside);
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  toggle.addEventListener('click', () => {
    nav.scrollTop = 0;
    fitMenu();
  });
  menu.addEventListener('toggle', fitMenu);
  compact.addEventListener('change', reset);
  window.addEventListener('pageshow', reset);
  window.addEventListener('scroll', fitMenu, { passive:true });
  window.addEventListener('resize', fitMenu);
  window.addEventListener('hashchange', highlight);
  highlight();
})();
