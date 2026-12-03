/* Shared chrome behaviour: locale pickers, header search, mobile drawer, footer accordion,
   WeChat dialog, header scroll morph (hidden on scroll down, compact on scroll up — header contract). */
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // Locale pickers (desktop bar + mobile drawer): toggle, outside-click close.
  const pickers = [...header.querySelectorAll('.locale')].map((root) => {
    const btn = root.querySelector('.locale__toggle');
    const menu = root.querySelector('.locale__menu');
    const set = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.hidden = !open; };
    btn.addEventListener('click', (e) => { e.stopPropagation(); set(menu.hidden); });
    return { menu, set };
  });
  document.addEventListener('click', (e) => {
    pickers.forEach(({ menu, set }) => { if (!menu.hidden && !menu.contains(e.target)) set(false); });
  });

  // Header search (desktop).
  const searchBtn = header.querySelector('.site-header__search-toggle');
  const search = header.querySelector('#site-search');
  const setSearch = (open) => {
    search.hidden = !open; header.classList.toggle('is-searching', open);
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) search.querySelector('input').focus();
  };
  searchBtn?.addEventListener('click', () => setSearch(true));
  search?.querySelector('.site-search__close')?.addEventListener('click', () => setSearch(false));

  // Mobile drawer (Menu / Close).
  const openBtn = header.querySelector('#menu-open');
  const closeBtn = header.querySelector('#menu-close');
  const setDrawer = (open) => {
    header.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    closeBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  };
  const onKey = (fn) => (e) => { if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
  ['click', 'keydown'].forEach((t) => {
    openBtn?.addEventListener(t, onKey(() => setDrawer(true)));
    closeBtn?.addEventListener(t, onKey(() => setDrawer(false)));
  });

  // Footer accordion (mobile; headings are inert at >= 1200px).
  document.querySelectorAll('.site-footer__heading').forEach((h) => {
    const toggle = () => {
      const list = h.closest('.site-footer__list');
      const open = !list.classList.contains('is-open');
      list.classList.toggle('is-open', open);
      h.setAttribute('aria-expanded', String(open));
    };
    ['click', 'keydown'].forEach((t) => h.addEventListener(t, onKey(toggle)));
  });

  // WeChat QR dialog.
  const modal = document.getElementById('wechat-modal');
  document.querySelector('.js-wechat')?.addEventListener('click', (e) => { e.preventDefault(); modal.hidden = false; });
  modal?.querySelector('.wechat-modal__close')?.addEventListener('click', (e) => { e.preventDefault(); modal.hidden = true; });

  // Scroll morph — the live state machine: hide-header on scroll down, shrink-header (96 px) on scroll up,
  // both cleared at the top; main switches compensate-header-height--long / --short with it.
  const main = document.querySelector('main');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header.classList.contains('is-open')) return;
    if (y <= 0) { header.classList.remove('hide-header', 'shrink-header'); }
    else if (y > lastY && y > header.offsetHeight) { header.classList.add('hide-header'); }
    else if (y < lastY) { header.classList.remove('hide-header'); header.classList.add('shrink-header'); }
    const short = header.classList.contains('shrink-header');
    main?.classList.toggle('compensate-header-height--short', short);
    main?.classList.toggle('compensate-header-height--long', !short);
    lastY = y;
  }, { passive: true });
})();
