/**
 * vtabs — "How can we help you?" vertical tabs: accordion below 1440, tab list + sticky
 * panel from 1440 (source cmp vertical tabs). Decode tier: reconstructive (tabs repeat).
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json (section "vtabs").
 *
 * Authoring: optional one-cell row with the h2 heading, then one row per tab:
 *   tab label paragraph | description paragraph(s) (empty paragraph = spacer line) |
 *   card: image, tag paragraph, h3 title, client paragraph, italic-link CTA paragraph.
 * The first tab opens selected. The tab is a focusable role=tab wrapper (not a <button>)
 * so the authored label stays editable (EW7).
 * @variants media — the listing template's publication tabs (archetype insights, schema
 *   stardust/eds-schema/insights.json, section "vtabs"): each tab's third cell is one image
 *   (2.3 : 1, .vtabs-media) instead of a story card, and the arrow-link paragraph of the
 *   description cell moves under the copy into .vtabs-cta | pad-t | pad-b — section spacing.
 */

let uid = 0;

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

const isCta = (el) => el.tagName === 'P' && !!el.querySelector('a[href]')
  && el.textContent.trim() === el.querySelector('a[href]').textContent.trim();

function addArrows(root) {
  root.querySelectorAll('a.button.secondary, a.button.accent').forEach((a) => {
    if (a.querySelector('.cta-arrow')) return;
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
  });
}

function buildCard(cell) {
  const image = wrap('vtabs-card-image');
  const tag = wrap('vtabs-card-tag');
  const title = wrap('vtabs-card-title');
  const client = wrap('vtabs-card-client');
  const cta = wrap('vtabs-card-cta');
  [...cell.children].forEach((el) => {
    const img = el.tagName === 'IMG' || el.tagName === 'PICTURE' ? el : el.querySelector('picture, img');
    if (img && !el.textContent.trim()) image.append(img.closest('picture') || img);
    else if (/^H[1-6]$/.test(el.tagName)) title.append(el);
    else if (isCta(el)) cta.append(el);
    else if (!title.children.length) tag.append(el);
    else client.append(el);
  });
  const content = wrap('vtabs-card-content', wrap('vtabs-card-head', tag, title), wrap('vtabs-card-foot', client, cta));
  return wrap('vtabs-card', image, content);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  uid += 1;
  const grid = wrap('vtabs-grid');
  grid.setAttribute('role', 'tablist');
  const heading = wrap('vtabs-heading');
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1) {
      heading.append(...cells[0].children);
      return;
    }
    const n = tabs.length;
    const tab = wrap('vtabs-tab', wrap('vtabs-label', ...cells[0].children));
    tab.id = `vtab-${uid}-${n}`;
    tab.setAttribute('role', 'tab');
    tab.tabIndex = 0;
    const desc = wrap('vtabs-desc', ...(cells[1] ? cells[1].children : []));
    const panel = wrap('vtabs-panel', desc);
    if (block.classList.contains('media')) {
      const cta = wrap('vtabs-cta', ...[...desc.children].filter(isCta));
      if (cta.children.length) panel.append(cta);
      if (cells[2]) panel.append(wrap('vtabs-media', ...cells[2].children));
    } else if (cells[2]) panel.append(buildCard(cells[2]));
    panel.id = `vpanel-${uid}-${n}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', String(n === 0));
    panel.classList.toggle('is-active', n === 0);
    tabs.push(tab);
    grid.append(tab, panel);
  });
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    grid.querySelector(`#${t.getAttribute('aria-controls')}`).classList.toggle('is-active', on);
  });
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(tab);
      }
    });
  });
  // additive (cluster-static-hubs, /en-us/clients — 11 industries): more than six tabs widen
  // the desktop grid so the panel spans every tab row (no stretched sixth row)
  if (tabs.length > 6) {
    block.classList.add('many');
    grid.style.setProperty('--vtabs-rows', String(tabs.length));
  }
  const inner = wrap('rgrid');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  block.replaceChildren(inner);
  addArrows(block);
}
