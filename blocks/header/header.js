import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Thoughtworks site header — template-slotted from the gated prototype
 * (stardust/prototypes/index-proposed.html `.site-header`, js/chrome.js).
 *
 * Authored /nav document (one section each, in order):
 *   1. brand — a linked logo image
 *   2. locale — the current-locale label paragraph (icon + text) and a list of
 *      countries (`:flag-xx:Country <a>Language</a> | <a>…</a>`)
 *   3. primary nav — a list; an item with a nested list carries a mega panel
 *      (first nested item = overview link, then one item per group:
 *      optional heading text + a list of links)
 *   4. tools — the Search link (its href is the search form action) and the Ask Tai link
 *
 * @ew-exempt UI labels of controls the header creates (Menu, Close, the search
 * placeholder, Search submit, Close) are interface strings, not authored content.
 */

const DESKTOP = window.matchMedia('(width >= 1200px)');
const INSTRUMENTATION = ['data-prose-index', 'data-image-index', 'data-block-index'];

function stripInstrumentation(root) {
  [root, ...root.querySelectorAll('*')].forEach((node) => {
    INSTRUMENTATION.forEach((a) => node.removeAttribute(a));
    if (node.id) node.removeAttribute('id');
  });
  return root;
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  children.forEach((c) => node.append(c));
  return node;
}

/** nav document path: page metadata `nav`, else the locale root's /<locale>/nav */
function navPath() {
  const meta = getMetadata('nav');
  if (meta) return new URL(meta, window.location).pathname;
  const m = window.location.pathname.match(/^\/([a-z]{2}-[a-z]{2})(\/|$)/);
  return m ? `/${m[1]}/nav` : '/nav';
}

/** unwrap the `<p>` the pipeline puts around a list item's leading link (#98) */
function leadLink(li) {
  const a = li.querySelector(':scope > a, :scope > p > a');
  if (a && a.parentElement.tagName === 'P') {
    const p = a.parentElement;
    p.before(a);
    p.remove();
  }
  return a;
}

function buildBrand(section) {
  const a = section?.querySelector('a');
  if (!a) return el('a', { class: 'site-header-logo', href: '/' });
  a.className = 'site-header-logo';
  if (!a.title) a.title = 'Thoughtworks';
  // keep the vector logo: drop the raster renditions the media pipeline adds
  a.querySelectorAll('picture source[type="image/webp"]').forEach((s) => s.remove());
  a.querySelectorAll('img').forEach((img) => {
    img.loading = 'eager';
    img.width = 136;
    img.height = 24;
  });
  return a;
}

function buildLocale(section, idSuffix) {
  const root = el('div', { class: 'locale' });
  if (!section) return root;
  const label = section.querySelector('p');
  const list = section.querySelector('ul');
  const menuId = `locale-menu${idSuffix}`;
  const toggle = el('div', {
    class: 'locale-toggle',
    role: 'button',
    tabindex: '0',
    'aria-expanded': 'false',
    'aria-controls': menuId,
  });
  if (label) {
    label.classList.add('locale-label');
    toggle.append(label);
    toggle.setAttribute('aria-label', `Language navigation dropdown, ${label.textContent.replace('|', ',').trim()} selected`);
  }
  toggle.append(el('span', { class: 'locale-chevron', 'aria-hidden': 'true' }));
  root.append(toggle);
  if (list) {
    list.classList.add('locale-menu');
    list.id = menuId;
    list.setAttribute('aria-label', 'country and language selector');
    list.hidden = true;
    const here = window.location.pathname.match(/^\/[a-z]{2}-[a-z]{2}(\/|$)/) ? window.location.pathname.split('/')[1] : '';
    [...list.children].forEach((li) => {
      const firstLink = li.querySelector('a');
      const country = el('span', { class: 'locale-country' });
      const langs = el('span', { class: 'locale-langs' });
      let inLangs = false;
      [...li.childNodes].forEach((n) => {
        if (n === firstLink) inLangs = true;
        (inLangs ? langs : country).append(n);
      });
      // the ` | ` between languages is a thin rule in the source
      [...langs.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent.includes('|'))
        .forEach((n) => n.replaceWith(el('span', { class: 'locale-pipe', 'aria-hidden': 'true' }, '|')));
      li.append(country, langs);
      langs.querySelectorAll('a').forEach((a) => {
        const path = new URL(a.href, window.location).pathname.replace(/\/$/, '');
        const target = path.split('/')[1] || '';
        if (target === here) {
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'true');
        }
      });
    });
    root.append(list);
  }
  return root;
}

/** a path without its locale prefix and trailing slash: /en-us/clients/x → /clients/x */
function sitePath(href) {
  const path = new URL(href, window.location).pathname.replace(/\/$/, '');
  return path.replace(/^\/[a-z]{2}-[a-z]{2}(?=\/|$)/, '');
}

/**
 * The source marks the section of the current page: the item whose lead link or panel link
 * is a path prefix of the page. `nav-section` metadata names the item outright (`none`: no item).
 */
function markActiveSection(list) {
  const items = [...list.children];
  const named = getMetadata('nav-section').trim().toLowerCase();
  let active;
  if (named) {
    active = items.find((li) => leadLink(li)?.textContent.trim().toLowerCase() === named);
  } else {
    const here = sitePath(window.location.href);
    const under = (a) => {
      const p = sitePath(a.href);
      return p && (here === p || here.startsWith(`${p}/`));
    };
    active = items.find((li) => [...li.querySelectorAll('a')].some(under));
  }
  const a = active && leadLink(active);
  if (a) a.classList.add('is-active');
}

function buildPrimaryNav(section) {
  const nav = el('nav', { class: 'primary-nav', 'aria-label': 'main menu' });
  const list = section?.querySelector('ul');
  if (!list) return nav;
  list.className = 'primary-nav-list';
  [...list.children].forEach((li, i) => {
    li.className = 'primary-nav-item';
    const a = leadLink(li);
    if (a) a.className = 'primary-nav-link';
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    li.classList.add('has-panel');
    const mega = el('div', { class: 'mega', id: `mega-${i}` });
    mega.hidden = true;
    sub.className = 'mega-groups';
    [...sub.children].forEach((g) => {
      const groupList = g.querySelector(':scope > ul');
      if (!groupList) {
        g.className = 'mega-overview';
        leadLink(g);
        return;
      }
      g.className = 'mega-group';
      const heading = g.querySelector(':scope > p');
      if (heading) heading.classList.add('mega-heading');
      groupList.querySelectorAll('a').forEach((x) => x.classList.add('mega-link'));
    });
    sub.after(mega);
    mega.append(sub);
  });
  markActiveSection(list);
  nav.append(list);
  return nav;
}

function buildSearchForm(action, id) {
  const input = el('input', {
    class: 'site-search-input',
    type: 'search',
    name: 'q',
    'aria-label': 'Type to search...',
    placeholder: 'Type to search...',
  });
  const submit = el('button', { class: 'site-search-submit', type: 'submit', 'aria-label': 'Search' }, el('span', { class: 'site-search-submit-label' }, 'Search'));
  const close = el('button', { class: 'site-search-close', type: 'button' }, 'Close');
  const form = el('form', {
    class: 'site-search', id, role: 'search', action,
  }, el('div', { class: 'site-search-box' }, input, submit), close);
  form.hidden = true;
  return form;
}

function toggleControl(cls, id, label, iconCls) {
  return el('a', {
    class: `site-header-menu-toggle ${cls}`,
    id,
    role: 'button',
    tabindex: '0',
    'aria-controls': 'site-nav',
    'aria-expanded': 'false',
  }, label, el('span', { class: iconCls, 'aria-hidden': 'true' }));
}

const onActivate = (fn) => (e) => {
  if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn(e);
  }
};

function wireLocale(root) {
  const btn = root.querySelector('.locale-toggle');
  const menu = root.querySelector('.locale-menu');
  if (!btn || !menu) return null;
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };
  ['click', 'keydown'].forEach((t) => btn.addEventListener(t, onActivate((e) => {
    e.stopPropagation();
    set(menu.hidden);
  })));
  return { menu, set };
}

function wire(header) {
  // locale pickers: toggle, outside-click close
  const pickers = [...header.querySelectorAll('.locale')].map(wireLocale).filter(Boolean);
  document.addEventListener('click', (e) => {
    pickers.forEach(({ menu, set }) => {
      if (!menu.hidden && !menu.contains(e.target)) set(false);
    });
  });

  // desktop search overlay
  const searchBtn = header.querySelector('.site-header-search-toggle');
  const search = header.querySelector('#site-search');
  // the source fades the box and Close (opacity 0.3s ease-in) both ways
  let searchTimer;
  const setSearch = (open) => {
    clearTimeout(searchTimer);
    header.classList.toggle('is-searching', open);
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      search.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => search.classList.add('is-shown')));
      search.querySelector('input').focus();
    } else {
      search.classList.remove('is-shown');
      searchTimer = setTimeout(() => { search.hidden = true; }, 300);
    }
  };
  if (searchBtn && search) {
    ['click', 'keydown'].forEach((t) => searchBtn.addEventListener(t, onActivate(() => setSearch(true))));
    search.querySelector('.site-search-close').addEventListener('click', () => setSearch(false));
  }

  // mobile drawer (Menu / Close)
  const openBtn = header.querySelector('#menu-open');
  const closeBtn = header.querySelector('#menu-close');
  const setDrawer = (open) => {
    header.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  };
  ['click', 'keydown'].forEach((t) => {
    openBtn.addEventListener(t, onActivate(() => setDrawer(true)));
    closeBtn.addEventListener(t, onActivate(() => setDrawer(false)));
  });
  closeBtn.setAttribute('aria-expanded', 'true');
  DESKTOP.addEventListener('change', () => {
    if (DESKTOP.matches && header.classList.contains('is-open')) setDrawer(false);
  });

  // drawer accordion: an item with a panel expands in place below 1200px
  const items = [...header.querySelectorAll('.primary-nav-item.has-panel')];
  const setItem = (li, open) => {
    li.classList.toggle('is-expanded', open);
    li.querySelector('.mega').hidden = !open;
    li.querySelector('.primary-nav-link')?.setAttribute('aria-expanded', String(open));
  };
  const syncItems = () => items.forEach((li) => {
    const a = li.querySelector('.primary-nav-link');
    if (!a) return;
    if (DESKTOP.matches) {
      li.classList.remove('is-expanded');
      li.querySelector('.mega').hidden = true;
      a.removeAttribute('role');
      a.removeAttribute('aria-expanded');
    } else {
      a.setAttribute('role', 'button');
      a.setAttribute('aria-expanded', String(li.classList.contains('is-expanded')));
    }
  });
  items.forEach((li) => {
    const a = li.querySelector('.primary-nav-link');
    a?.addEventListener('click', (e) => {
      if (DESKTOP.matches) return;
      e.preventDefault();
      const open = !li.classList.contains('is-expanded');
      items.forEach((x) => x !== li && setItem(x, false));
      setItem(li, open);
    });
  });
  syncItems();
  DESKTOP.addEventListener('change', syncItems);

  // scroll morph: hidden on scroll down, compact (96px) on scroll up, cleared at the top;
  // the classes sit on the page's <header> too, which is the pinned element (styles.css)
  const pinned = [header, header.closest('body > header')].filter(Boolean);
  const set = (cls, on) => pinned.forEach((n) => n.classList.toggle(cls, on));
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header.classList.contains('is-open')) return;
    if (y <= 0) {
      set('hide-header', false);
      set('shrink-header', false);
    } else if (y > lastY && y > header.offsetHeight) {
      set('hide-header', true);
    } else if (y < lastY) {
      set('hide-header', false);
      set('shrink-header', true);
    }
    lastY = y;
  }, { passive: true });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(navPath());
  block.textContent = '';
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper') || s);
  const [brandSec, localeSec, navSec, toolsSec] = sections;

  const header = el('div', { class: 'site-header' });

  // bar: logo, Menu / Close, desktop locale
  const bar = el('div', { class: 'site-header-bar' });
  bar.append(
    buildBrand(brandSec),
    toggleControl('toggle-open', 'menu-open', 'Menu', 'site-header-menu-icon'),
    toggleControl('toggle-close', 'menu-close', 'Close ', 'site-header-close-icon'),
  );
  const desktopLocale = buildLocale(localeSec, '');
  bar.append(el('div', { class: 'site-header-locale' }, desktopLocale));

  // tools: Search link → overlay toggle; Ask Tai
  const toolLinks = toolsSec ? [...toolsSec.querySelectorAll('a')] : [];
  const searchLink = toolLinks.find((a) => /search/i.test(new URL(a.href, window.location).pathname))
    || toolLinks[0];
  const taiLink = toolLinks.find((a) => a !== searchLink);
  const action = searchLink ? searchLink.href : '/search';

  const navWrap = el('div', { class: 'site-header-nav', id: 'site-nav' });
  const drawerTop = el('div', { class: 'site-header-drawer-top' }, buildSearchForm(action, 'site-search-mobile'));
  if (taiLink) {
    taiLink.className = 'site-header-tai';
    taiLink.setAttribute('aria-label', `${taiLink.textContent.trim()}, the Thoughtworks AI assistant`);
    drawerTop.append(stripInstrumentation(taiLink.cloneNode(true)));
  }
  const drawerLocaleWrap = el('div', { class: 'site-header-drawer-locale' });
  navWrap.append(drawerTop, drawerLocaleWrap, buildPrimaryNav(navSec));

  const actions = el('div', { class: 'site-header-actions' });
  if (searchLink) {
    searchLink.className = 'site-header-search-toggle';
    searchLink.setAttribute('role', 'button');
    searchLink.setAttribute('aria-expanded', 'false');
    searchLink.setAttribute('aria-controls', 'site-search');
    actions.append(searchLink);
  }
  actions.append(buildSearchForm(action, 'site-search'));
  if (taiLink) actions.append(taiLink);
  navWrap.append(actions);

  // drawer locale: presentational clone of the desktop picker
  const drawerLocale = stripInstrumentation(desktopLocale.cloneNode(true));
  drawerLocale.querySelector('.locale-toggle')?.setAttribute('aria-controls', 'locale-menu-mobile');
  const drawerMenu = drawerLocale.querySelector('.locale-menu');
  if (drawerMenu) drawerMenu.id = 'locale-menu-mobile';
  drawerLocaleWrap.append(drawerLocale);

  header.append(bar, navWrap);
  block.append(header);
  wire(header);
}
