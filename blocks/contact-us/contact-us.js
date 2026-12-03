/**
 * contact-us — the contact page body (source cmp "contact us"): the h1 and inquiry prompt over
 * a row of inquiry-type tabs, each opening its Marketo form (the source forms2 embed — same
 * munchkin id and form ids, stardust/dynamic-features.md embed-passthrough) or a plain message;
 * beside it (below on small screens) an aside of "more information" link cards and an
 * employment-verification accordion. At load no tab is chosen and the first form shows
 * dimmed and inert, as on the source, until a tab is picked.
 * Decode tier: template-slotted (intro, aside) + reconstructive (tabs, cards, regions).
 * Encoder: stardust/.work/rollout/cluster-static-company/encode.mjs (en-us-contact-us).
 *
 * Authoring (rows classified by content, never by index):
 *   - intro: h1 + prompt paragraph
 *   - tab: label | copy | form id (digits) | redirect URL (optional) — or label | message
 *   - Base | <Marketo instance URL>, Munchkin | <id> — config rows (kept, hidden)
 *   - aside head: h3 (+ copy paragraph); card: image(s) (desktop, mobile) | h2 + arrow link
 *   - region: h4 | list of "place<br>email link" items
 * EW7: tab labels and region titles stay the authored paragraphs / h4, moved into
 * role=tab / role=button wrappers (no <button> hosts authored text).
 * @variants pad-t | pad-b — section spacing
 */

const KEYS = ['base', 'munchkin'];

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function loadForms2(src) {
  window.marketoForms2 = window.marketoForms2 || new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  return window.marketoForms2;
}

const cellsOf = (row) => [...row.children].filter((c) => c.children.length || c.textContent.trim());
const onlyText = (cell) => cell.textContent.trim();
const isUrl = (cell) => /^https?:\/\/\S+$/.test(onlyText(cell));

function pressable(node, role, fn) {
  node.setAttribute('role', role);
  node.setAttribute('tabindex', '0');
  node.addEventListener('click', fn);
  node.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    fn();
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .contact-us-inner')) return; // re-entrant
  const cfg = {};
  const config = el('div', 'contact-us-config');
  config.hidden = true;
  const intro = el('div', 'contact-us-intro');
  const tabs = [];
  const aside = el('div', 'contact-us-aside');
  let group = null;
  [...block.children].forEach((row) => {
    const cells = cellsOf(row);
    if (!cells.length) return;
    const key = onlyText(cells[0]).toLowerCase();
    if (cells.length === 2 && KEYS.includes(key)) {
      cfg[key] = onlyText(cells[1]);
      config.append(row);
    } else if (cells[0].querySelector('h1')) {
      cells.forEach((c) => intro.append(...c.children));
    } else if (cells.length === 1 && /^H[2-6]$/.test(cells[0].firstElementChild?.tagName || '')) {
      group = el('div', 'contact-us-group', el('div', 'contact-us-group-head', ...cells[0].children));
      aside.append(group);
    } else if (group && cells[0].querySelector('img')) {
      const [media, ...rest] = cells;
      const link = rest.map((c) => c.querySelector('a[href]')).find(Boolean);
      const card = el('a', 'contact-us-card', el('div', 'contact-us-card-media', ...media.children));
      if (link) card.href = link.href;
      const text = el('div', 'contact-us-card-text');
      rest.forEach((c) => text.append(...c.children));
      // EW6: the card is the link; the authored anchor is unwrapped in place
      if (link) link.replaceWith(el('span', 'contact-us-card-cta', ...link.childNodes));
      card.append(text);
      group.append(card);
    } else if (group && cells[0].querySelector('h4')) {
      const [title, ...rest] = cells;
      const region = el('div', 'contact-us-region');
      const bar = el('div', 'contact-us-region-title', ...title.children, el('span', 'contact-us-plus'));
      const body = el('div', 'contact-us-region-body');
      rest.forEach((c) => body.append(...c.children));
      pressable(bar, 'button', () => {
        const open = region.classList.toggle('is-open');
        bar.setAttribute('aria-expanded', String(open));
      });
      bar.setAttribute('aria-expanded', 'false');
      region.append(bar, body);
      group.append(region);
    } else {
      const [label, ...rest] = cells;
      const formCell = rest.find((c) => /^\d+$/.test(onlyText(c)));
      const redirectCell = rest.find((c) => c !== formCell && isUrl(c));
      const copy = rest.filter((c) => c !== formCell && c !== redirectCell);
      tabs.push({
        label,
        copy,
        form: formCell && onlyText(formCell),
        redirect: redirectCell && onlyText(redirectCell),
      });
      [formCell, redirectCell].filter(Boolean).forEach((c) => config.append(c));
    }
  });

  const tabList = el('div', 'contact-us-tabs');
  tabList.setAttribute('role', 'tablist');
  const panels = el('div', 'contact-us-panels');
  const items = tabs.map((t, i) => {
    const tab = el('div', 'contact-us-tab', ...t.label.children);
    const panel = el('div', 'contact-us-panel');
    panel.id = `contact-us-panel-${i}`;
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', 'false');
    const desc = el('div', 'contact-us-desc');
    t.copy.forEach((c) => desc.append(...c.children));
    panel.append(desc);
    if (t.form) {
      const holder = el('div', 'contact-us-form');
      const form = document.createElement('form');
      form.id = `mktoForm_${t.form}`;
      holder.append(form);
      panel.append(holder);
      panel.classList.add('has-form');
    }
    tabList.append(tab);
    panels.append(panel);
    return { tab, panel, t };
  });
  const select = (i) => {
    block.classList.add('is-chosen');
    items.forEach((it, j) => {
      it.tab.classList.toggle('is-active', i === j);
      it.tab.setAttribute('aria-selected', String(i === j));
      it.panel.classList.toggle('is-active', i === j);
    });
  };
  items.forEach((it, i) => pressable(it.tab, 'tab', () => select(i)));
  if (items[0]) items[0].panel.classList.add('is-initial');

  const main = el('div', 'contact-us-main', intro, tabList, panels);
  const inner = el('div', 'contact-us-inner', main, aside, config);
  block.replaceChildren(inner);

  const withForm = items.filter((it) => it.t.form);
  if (!cfg.base || !cfg.munchkin || !withForm.length) return;
  const base = cfg.base.replace(/\/$/, '');
  loadForms2(`${base}/js/forms2/js/forms2.min.js`).then(() => {
    withForm.forEach(({ t, panel }) => {
      const host = base.replace(/^https?:/, '');
      window.MktoForms2.loadForm(host, cfg.munchkin, Number(t.form), (f) => {
        if (!t.redirect) return;
        f.onSuccess(() => {
          window.location.href = t.redirect;
          return false;
        });
      });
      panel.dataset.form = t.form;
    });
  }).catch(() => block.classList.add('is-unavailable'));
}
