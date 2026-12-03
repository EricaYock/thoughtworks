import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Thoughtworks site footer — template-slotted from the gated prototype
 * (stardust/prototypes/index-proposed.html `.site-footer`, js/chrome.js).
 *
 * Authored /footer document (one section each, in order):
 *   1. link lists — repeated `<h2>` + `<ul>` pairs (accordion below 1200px)
 *   2. connect — an `<h2>` and a list of icon links (`:social-…:`); a `#wechat` link
 *      opens the WeChat dialog
 *   3. WeChat dialog — a heading and the QR image
 *   4. copyright — one paragraph
 *
 * @ew-exempt the dialog close glyph (×) is an interface control, not authored content.
 */

const DESKTOP = window.matchMedia('(width >= 1200px)');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  children.forEach((c) => node.append(c));
  return node;
}

/** footer document path: page metadata `footer`, else the locale root's /<locale>/footer */
function footerPath() {
  const meta = getMetadata('footer');
  if (meta) return new URL(meta, window.location).pathname;
  const m = window.location.pathname.match(/^\/([a-z]{2}-[a-z]{2})(\/|$)/);
  return m ? `/${m[1]}/footer` : '/footer';
}

const onActivate = (fn) => (e) => {
  if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn(e);
  }
};

function isExternal(a) {
  try {
    const { hostname, protocol } = new URL(a.href, window.location);
    return protocol.startsWith('http') && hostname !== window.location.hostname
      && !/(^|\.)thoughtworks\.com$/.test(hostname);
  } catch {
    return false;
  }
}

function buildLists(section) {
  const nav = el('nav', { class: 'site-footer-lists', 'aria-label': 'footer links' });
  if (!section) return nav;
  [...section.querySelectorAll(':scope > h2')].forEach((h, i) => {
    const list = h.nextElementSibling;
    const group = el('section', { class: 'site-footer-list' });
    h.classList.add('site-footer-heading');
    h.setAttribute('tabindex', '0');
    h.setAttribute('aria-expanded', String(i === 0));
    if (i === 0) group.classList.add('is-open');
    group.append(h);
    if (list && list.tagName === 'UL') {
      group.append(list);
      list.querySelectorAll('a').forEach((a) => {
        if (!isExternal(a)) return;
        a.classList.add('is-external');
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('aria-label', `${a.textContent.trim()}. This is an external link. Opens in new tab`);
        a.append(el('span', { class: 'popout-icon', 'aria-hidden': 'true' }));
      });
    }
    const toggle = () => {
      const open = !group.classList.contains('is-open');
      group.classList.toggle('is-open', open);
      h.setAttribute('aria-expanded', String(open));
    };
    ['click', 'keydown'].forEach((t) => h.addEventListener(t, onActivate(() => {
      if (!DESKTOP.matches) toggle();
    })));
    nav.append(group);
  });
  return nav;
}

function buildWechat(section) {
  const modal = el('div', {
    class: 'wechat-modal', id: 'wechat-modal', role: 'dialog', 'aria-labelledby': 'wechat-title',
  });
  modal.hidden = true;
  if (!section) return modal;
  const dialog = el('div', { class: 'wechat-modal-dialog' });
  const close = el('a', { class: 'wechat-modal-close', href: '#', role: 'button' }, '×');
  const head = el('div', { class: 'wechat-modal-header' }, close);
  const title = section.querySelector('h1, h2, h3, h4, h5, h6');
  if (title) {
    title.classList.add('wechat-modal-title');
    title.id = 'wechat-title';
    head.append(title);
  }
  dialog.append(head);
  section.querySelectorAll('picture, img').forEach((pic) => {
    if (pic.tagName === 'IMG' && pic.closest('picture')) return;
    const p = pic.closest('p');
    dialog.append(p || pic);
  });
  modal.append(dialog);
  close.addEventListener('click', (e) => {
    e.preventDefault();
    modal.hidden = true;
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
  });
  return modal;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(footerPath());
  block.textContent = '';
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper') || s);
  const [listsSec, connectSec, wechatSec, copySec] = sections;

  const footer = el('div', { class: 'site-footer' });
  footer.append(buildLists(listsSec));

  if (connectSec) {
    const heading = connectSec.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading) {
      heading.classList.add('site-footer-connect');
      footer.append(heading);
    }
    const social = connectSec.querySelector('ul');
    if (social) {
      social.classList.add('social-icons');
      social.querySelectorAll('a').forEach((a) => {
        if (!a.textContent.trim() && a.title) a.setAttribute('aria-label', a.title);
      });
      footer.append(social);
    }
  }

  if (copySec) {
    const copy = el('div', { class: 'site-footer-copyright' });
    while (copySec.firstElementChild) copy.append(copySec.firstElementChild);
    footer.append(copy);
  }

  const modal = buildWechat(wechatSec);
  footer.append(modal);
  footer.querySelectorAll('.social-icons a[href*="#wechat"]').forEach((a) => {
    a.classList.add('js-wechat');
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      modal.hidden = false;
    });
  });

  block.append(footer);
}
