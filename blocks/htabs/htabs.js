/**
 * htabs — "Who we are" horizontal tabs: a row of pill tabs over one panel (copy, arrow
 * link, 2.3 : 1 image from 1024 px); a click selects the tab and its panel, no transition
 * (source cmp "horizontal tabs", prototype js/en-us-about-us.js).
 * Decode tier: reconstructive (tabs repeat).
 * Schema: stardust/eds-schema/en-us-about-us.json (section "htabs").
 *
 * Authoring: optional one-cell row with the h2 heading, then one row per tab:
 *   tab label paragraph | copy paragraph(s) (an empty paragraph is a spacer line) and an
 *   italic-link paragraph (the arrow link) | image.
 * The first tab opens selected. The tab is a focusable role=tab wrapper (not a <button>)
 * so the authored label stays editable (EW7).
 * @variants rule-t — the source separator rule above the module | pad-t | pad-b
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

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  uid += 1;
  const heading = wrap('htabs-heading');
  const group = wrap('htabs-group');
  group.setAttribute('role', 'tablist');
  const panels = [];
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1) {
      heading.append(...cells[0].children);
      return;
    }
    const n = tabs.length;
    const tab = wrap('htabs-tab', wrap('htabs-label', ...cells[0].children));
    tab.id = `htab-${uid}-${n}`;
    tab.setAttribute('role', 'tab');
    tab.tabIndex = 0;
    const desc = wrap('htabs-desc');
    const cta = wrap('htabs-cta');
    [...(cells[1] ? cells[1].children : [])].forEach((el) => {
      if (isCta(el)) cta.append(el);
      else desc.append(el);
    });
    if (cta.children.length) desc.append(cta);
    const panel = wrap('htabs-panel', desc);
    if (cells[2] && cells[2].querySelector('img')) panel.append(wrap('htabs-media', ...cells[2].children));
    panel.id = `hpanel-${uid}-${n}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', String(n === 0));
    panel.classList.toggle('is-active', n === 0);
    tabs.push(tab);
    panels.push(panel);
    group.append(tab);
  });
  const select = (tab) => tabs.forEach((t, i) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    panels[i].classList.toggle('is-active', on);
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
  const inner = wrap('rgrid');
  if (heading.children.length) inner.append(heading);
  inner.append(group, ...panels);
  block.replaceChildren(inner);
  block.querySelectorAll('a.button.secondary, a.button.accent').forEach((a) => {
    if (a.querySelector('.cta-arrow')) return;
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
  });
}
