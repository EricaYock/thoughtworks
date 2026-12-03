/**
 * menu-list — heading and copy over a list of icon links (source cmp "menu list with icons":
 * country flags linking to each job board). 1 / 2 / 3 / 4 columns (768 / 1024 / 1440 px);
 * below 768 px only the first ten show until "View more" opens the rest ("View less" closes).
 * Decode tier: reconstructive (rows classified by content, never by index).
 * Encoder: stardust/.work/rollout/cluster-static-company/encode.mjs (en-us-careers).
 *
 * Authoring: a first row of heading (h2) and copy paragraphs; then one row per item: icon
 * image | link paragraph (link text = the label); optional last row of two plain paragraphs =
 * the toggle labels ("View more", "View less"), moved into the toggle.
 * @variants pad-t | pad-b — section spacing
 */

const FOLD = 10;

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .menu-list-inner')) return; // re-entrant
  const head = el('div', 'menu-list-head');
  const list = el('ul', 'menu-list-items');
  const labels = [];
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    const link = els.find((e) => e.querySelector('a[href]'));
    const icon = els.find((e) => e.querySelector('img') && !e.textContent.trim());
    if (link && icon) {
      const a = link.querySelector('a[href]');
      const text = el('span', 'menu-list-text', link);
      const item = el('a', 'menu-list-item', icon, text, el('span', 'menu-list-arrow'));
      item.href = a.href;
      // EW6 card-as-link: the inner anchor's text stays in place, the anchor is unwrapped
      a.replaceWith(...a.childNodes);
      list.append(el('li', 'menu-list-entry', item));
    } else if (!list.children.length) {
      head.append(...els);
    } else {
      labels.push(...els.filter((e) => e.textContent.trim()));
    }
  });
  const inner = el('div', 'menu-list-inner', head, list);
  if (list.children.length > FOLD) {
    block.classList.add('is-folded');
    const [more, less] = labels;
    const toggle = el('div', 'menu-list-toggle');
    toggle.setAttribute('role', 'button');
    toggle.setAttribute('tabindex', '0');
    toggle.setAttribute('aria-expanded', 'false');
    const moreBox = el('span', 'menu-list-more', ...(more ? [more] : []), el('span', 'menu-list-chevron'));
    const lessBox = el('span', 'menu-list-less', el('span', 'menu-list-chevron'), ...(less ? [less] : []));
    toggle.append(moreBox, lessBox);
    const flip = () => {
      const open = block.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', flip);
    toggle.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      flip();
    });
    inner.append(toggle);
  } else if (labels.length) {
    const store = el('div', 'menu-list-labels', ...labels);
    store.hidden = true;
    inner.append(store);
  }
  block.replaceChildren(inner);
}
