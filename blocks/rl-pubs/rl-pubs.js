/**
 * rl-pubs — the AI Research Labs publications list (source cmp "listview", accordion list view,
 * research.thoughtworks.com): heading and intro, content-type tabs, then the selected type's
 * items as an accordion (meta line, title, description + links). Wide screens page the list by
 * six (Previous · n of N · Next) with the first item open; narrow screens show every item open,
 * three at a time, with a "View more" row.
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite RL branch).
 *
 * Authoring: an intro row (h2 + paragraph); a one-cell h4 row starts each tab (its label);
 * item rows: head cell (category paragraph, date paragraph, h3 title) | body cell (description,
 * one paragraph per link). Rows are classified by content.
 * EW7: the authored title (h3) stays in place inside a role=button wrapper.
 */
const PAGE_WIDE = 6;
const PAGE_NARROW = 3;

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

function buildItem(head, body, id) {
  const ps = [...head.querySelectorAll(':scope > p')];
  const meta = el('div', 'rl-pubs-meta', ...ps);
  if (ps[0]) ps[0].classList.add('rl-pubs-category');
  if (ps[1]) ps[1].classList.add('rl-pubs-date');
  const h3 = head.querySelector('h3');
  const toggle = el('span', 'rl-pubs-toggle');
  const bar = el('div', 'rl-pubs-header', ...(h3 ? [h3] : []), toggle);
  bar.setAttribute('role', 'button');
  bar.tabIndex = 0;
  bar.setAttribute('aria-controls', id);
  const panel = el('div', 'rl-pubs-panel');
  panel.id = id;
  const links = el('div', 'rl-pubs-links');
  if (body) {
    [...body.children].forEach((c) => {
      const a = c.tagName === 'P' && c.children.length === 1 && c.querySelector(':scope > a[href]');
      if (a && c.textContent.trim() === a.textContent.trim()) {
        a.className = 'rl-pubs-link';
        links.append(a);
      } else panel.append(c);
    });
  }
  [...links.children].forEach((a, i) => a.classList.add(i === 0 ? 'more' : 'pop-out'));
  panel.querySelectorAll(':scope > p').forEach((p) => p.classList.add('rl-pubs-description'));
  if (links.children.length) panel.append(links);
  const item = el('article', 'rl-pubs-item', meta, bar, panel);
  const set = (open) => {
    item.classList.toggle('open', open);
    bar.setAttribute('aria-expanded', String(open));
  };
  bar.addEventListener('click', () => set(!item.classList.contains('open')));
  bar.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    set(!item.classList.contains('open'));
  });
  set(false);
  item.setOpen = set;
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rl-pubs-tabs')) return; // re-entrant
  const intro = el('div', 'rl-pubs-intro');
  const groups = [];
  [...block.children].forEach((row, i) => {
    const cells = [...row.children].filter((c) => c.children.length || c.textContent.trim());
    if (!cells.length) return;
    if (cells.length === 1 && cells[0].querySelector('h2')) {
      intro.append(...cells[0].children);
      return;
    }
    if (cells.length === 1 && cells[0].querySelector('h4') && !cells[0].querySelector('h3')) {
      groups.push({ label: cells[0].querySelector('h4'), items: [] });
      return;
    }
    if (!groups.length) groups.push({ label: null, items: [] });
    const head = cells.find((c) => c.querySelector('h3')) || cells[0];
    const body = cells.find((c) => c !== head);
    groups[groups.length - 1].items.push(buildItem(head, body, `rl-pubs-${i}`));
  });

  const narrow = window.matchMedia('(width < 768px)');
  const tabs = el('div', 'rl-pubs-tabs');
  const list = el('div', 'rl-pubs-items');
  const prev = el('button', 'rl-pubs-prev', 'Previous');
  const next = el('button', 'rl-pubs-next', 'Next');
  prev.type = 'button';
  next.type = 'button';
  const current = el('span', 'rl-pubs-current');
  const total = el('span', 'rl-pubs-total');
  const status = el('p', 'rl-pubs-status', current, ' of ', total);
  const pager = el('nav', 'rl-pubs-pagination', prev, status, next);
  pager.setAttribute('aria-label', 'Publications pages');
  const moreBtn = el('button', 'rl-pubs-more', 'View more');
  moreBtn.type = 'button';
  const more = el('div', 'rl-pubs-view-more', moreBtn);
  let g = 0;
  let page = 0;
  let shown = PAGE_NARROW;

  const render = () => {
    const { items } = groups[g] || { items: [] };
    const isNarrow = narrow.matches;
    let visible;
    if (isNarrow) {
      visible = items.slice(0, shown);
      items.forEach((it) => it.setOpen(true));
    } else {
      const pages = Math.max(1, Math.ceil(items.length / PAGE_WIDE));
      page = Math.min(page, pages - 1);
      visible = items.slice(page * PAGE_WIDE, (page + 1) * PAGE_WIDE);
      items.forEach((it) => it.setOpen(false));
      if (visible[0]) visible[0].setOpen(true);
      current.textContent = String(page + 1);
      total.textContent = String(pages);
      prev.disabled = page === 0;
      next.disabled = page >= pages - 1;
    }
    list.replaceChildren(...visible);
    pager.hidden = isNarrow;
    more.hidden = !isNarrow || shown >= items.length;
    [...tabs.children].forEach((b, i) => {
      b.classList.toggle('active', i === g);
      b.setAttribute('aria-pressed', String(i === g));
    });
  };

  groups.forEach((grp, i) => {
    if (!grp.label) return;
    const b = el('button', 'rl-pubs-tab', ...grp.label.childNodes);
    b.type = 'button';
    b.addEventListener('click', () => {
      g = i;
      page = 0;
      shown = PAGE_NARROW;
      render();
    });
    tabs.append(b);
  });
  prev.addEventListener('click', () => { page -= 1; render(); });
  next.addEventListener('click', () => { page += 1; render(); });
  moreBtn.addEventListener('click', () => { shown += PAGE_NARROW; render(); });
  narrow.addEventListener('change', render);
  block.replaceChildren(intro, tabs, list, pager, more);
  render();
}
