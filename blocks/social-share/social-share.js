/**
 * social-share — share button and its service panel (source backNavigation
 * social-share-container, shareaholic). Docks into the back-row of its section (right edge
 * of the bar, sticks with it); without one it renders in place. Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-clients-porsche.json (back navigation).
 *
 * Authoring (one cell): a bulleted list of share links, one per service — the link text is
 * the service's accessible name ("Share to LinkedIn"); the target is the service's share
 * endpoint (the page URL and title are appended at runtime). A link to `#copy-link` copies
 * the page URL. The icon follows the endpoint's host.
 * @ew-exempt "Social share button" (toggle image alt) and "Close" (mobile panel close) are UI
 *   strings of the source widget, not authored copy.
 */

const ICONS = [
  [/linkedin\./, 'social-linkedin'],
  [/(twitter|x)\.com/, 'social-twitter'],
  [/whatsapp\./, 'share-whatsapp'],
  [/facebook\./, 'social-facebook'],
  [/mastodon/, 'share-mastodon'],
  [/^mailto:/, 'share-email'],
  [/#copy-link$/, 'share-link'],
];

function icon(name, alt = '') {
  const img = document.createElement('img');
  img.src = `${window.hlx?.codeBasePath || ''}/icons/${name}.svg`;
  img.alt = alt;
  img.width = 20;
  img.height = 20;
  return img;
}

function shareHref(href) {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.title);
  if (/linkedin\./.test(href)) return `${href.split('?')[0]}?url=${url}`;
  if (/(twitter|x)\.com/.test(href)) return `${href.split('?')[0]}?url=${url}&text=${title}`;
  if (/whatsapp\./.test(href)) return `${href.split('?')[0]}?text=${title}%20${url}`;
  if (/facebook\./.test(href)) return `${href.split('?')[0]}?u=${url}`;
  if (/mastodon/.test(href)) return `${href.split('?')[0]}?url=${url}&text=${title}`;
  if (/^mailto:/.test(href)) return `mailto:?subject=${title}&body=${url}`;
  return href;
}

function decorateLink(a) {
  const href = a.getAttribute('href') || '';
  const match = ICONS.find(([re]) => re.test(href));
  const label = document.createElement('span');
  label.className = 'social-share-label';
  label.append(...a.childNodes);
  a.setAttribute('aria-label', label.textContent.trim());
  a.classList.add('social-share-link');
  if (match) a.append(icon(match[1]));
  a.append(label);
  if (/#copy-link$/.test(href)) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
    });
  } else {
    a.href = shareHref(href);
    if (!href.startsWith('mailto:')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  }
}

// live: open = button .hide + panel .show (slideFromRight); close (button, scroll) = panel
// .show-hiding-animation (slideFromLeft), then .hide and the button returns
function bind(btn, panel, close) {
  let open = false;
  const setOpen = (next) => {
    if (next === open) return;
    open = next;
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      panel.hidden = false;
      panel.classList.remove('hide', 'show-hiding-animation');
      panel.classList.add('show');
      btn.classList.add('hide');
      return;
    }
    const done = () => {
      panel.classList.remove('show', 'show-hiding-animation');
      panel.classList.add('hide');
      panel.hidden = true;
      btn.classList.remove('hide');
    };
    if (!window.matchMedia('(width >= 768px)').matches) {
      done();
      return;
    }
    panel.classList.add('show-hiding-animation');
    panel.addEventListener('animationend', done, { once: true });
  };
  btn.addEventListener('click', () => setOpen(!open));
  close.addEventListener('click', () => setOpen(false));
  window.addEventListener('scroll', () => setOpen(false), { passive: true });
}

export default function decorate(block) {
  if (block.querySelector('.social-share-btn')
    || block.closest('.section')?.querySelector('.back-row .social-share-dock')) return;
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const panel = document.createElement('div');
  panel.className = 'social-share-panel hide';
  panel.id = `social-share-${Math.random().toString(36).slice(2, 8)}`;
  panel.hidden = true;
  els.forEach((node) => panel.append(node));
  panel.querySelectorAll('a[href]').forEach(decorateLink);

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'social-share-close';
  close.textContent = 'Close';
  panel.append(close);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'social-share-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', panel.id);
  const glyph = icon('share-fill', 'Social share button');
  glyph.className = 'social-share-icon';
  glyph.width = 28;
  glyph.height = 28;
  btn.append(glyph);

  const dock = document.createElement('div');
  dock.className = 'social-share-dock';
  dock.append(btn, panel);
  bind(btn, panel, close);

  const row = block.closest('.section')?.querySelector('.back-row');
  if (row) {
    row.append(dock);
    block.replaceChildren();
    block.closest('.social-share-wrapper')?.classList.add('docked');
  } else {
    block.replaceChildren(dock);
  }
}
