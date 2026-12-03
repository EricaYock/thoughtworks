/**
 * topic-index — "Explore all topics": alphabet group tabs, each selecting a panel of topic
 * links (source cmp tag list; prototype js/insights.js). Decode tier: reconstructive (groups
 * repeat). Schema: stardust/eds-schema/insights.json (section "topic-index").
 *
 * Authoring: optional one-cell row with the heading, then one row per group:
 *   group label paragraph ("A-C") | list of topic links.
 * Rows read by content: a row without a list whose only content is a heading is the block
 * heading; any other row is a group (label = its first cell, links = the rest). The first
 * group opens selected. The group tab is a focusable role=tab wrapper (not a <button>) so the
 * authored label stays editable (EW7); the arrow after each link is presentational.
 * @variants block class: pad-t | pad-b — section spacing.
 */

let uid = 0;

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .topic-index-inner')) return; // re-entrant
  uid += 1;
  const heading = wrap('topic-index-heading');
  const groups = wrap('topic-index-groups');
  groups.setAttribute('role', 'tablist');
  const panels = [];
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const isHead = !row.querySelector('ul, ol, a[href]') && row.querySelector('h1, h2, h3, h4, h5, h6');
    if (isHead) {
      cells.forEach((cell) => heading.append(...cell.children));
      return;
    }
    const n = tabs.length;
    const [labelCell, ...rest] = cells;
    const tab = wrap('topic-index-group', ...labelCell.children);
    tab.id = `topic-group-${uid}-${n}`;
    tab.setAttribute('role', 'tab');
    tab.tabIndex = 0;
    const panel = wrap('topic-index-panel');
    rest.forEach((cell) => panel.append(...cell.children));
    panel.id = `topic-panel-${uid}-${n}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', String(n === 0));
    tab.classList.toggle('is-active', n === 0);
    panel.classList.toggle('is-active', n === 0);
    panel.querySelectorAll('li').forEach((li) => {
      if (!li.querySelector('a[href]') || li.querySelector('.cta-arrow')) return;
      const arrow = document.createElement('span');
      arrow.className = 'cta-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      li.append(arrow);
    });
    tabs.push(tab);
    panels.push(panel);
    groups.append(tab);
  });
  const select = (tab) => tabs.forEach((t, i) => {
    const on = t === tab;
    t.classList.toggle('is-active', on);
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
  const inner = wrap('topic-index-inner');
  if (heading.children.length) inner.append(heading);
  if (tabs.length) inner.append(groups, ...panels);
  block.replaceChildren(inner);
}
