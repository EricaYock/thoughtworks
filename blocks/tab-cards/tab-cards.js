/**
 * tab-cards — "Hands on engineering knowledge" (source cmp horizontal tabs with cards): a
 * heading, a row of pill tabs, and per tab a description, an arrow link and a sliding row of
 * text cards (type + title, the whole card one link) with prev / next buttons.
 * Decode tier: reconstructive. Unit cluster-static-hubs (en-us-engineering).
 *
 * Authoring, rows classified by content:
 *   heading-only row = the block heading
 *   any other row = one tab: label | description paragraphs + italic arrow link |
 *     per card a type paragraph and an h3 holding the linked title (link = card target)
 * @variants pad-t | pad-b — section spacing.
 * @ew-exempt carousel buttons — presentational prev / next arrows (aria labels only)
 */

let uid = 0;

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

// one card = the paragraphs before a heading (type) + the heading holding the link (title)
function buildCards(cell) {
  const cards = [];
  let pending = [];
  [...cell.children].forEach((el) => {
    if (!/^H[1-6]$/.test(el.tagName)) {
      pending.push(el);
      return;
    }
    const link = el.querySelector('a[href]');
    // EW6: the card is the link; the inner anchor is unwrapped inside the heading
    const card = document.createElement(link ? 'a' : 'div');
    card.className = 'tab-cards-card';
    if (link) {
      card.href = link.href;
      link.replaceWith(...link.childNodes);
    }
    card.append(...pending, el);
    pending = [];
    cards.push(card);
  });
  if (pending.length) cards.push(wrap('tab-cards-card', ...pending));
  return cards;
}

function addArrows(root) {
  root.querySelectorAll('a.button.secondary').forEach((a) => {
    if (a.querySelector('.cta-arrow')) return;
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
  });
}

function slider(viewport, track) {
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'tab-cards-prev';
  prev.setAttribute('aria-label', 'Previous slide');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'tab-cards-next';
  next.setAttribute('aria-label', 'Next slide');
  let index = 0;
  const go = (d) => {
    const cards = [...track.children];
    index = Math.max(0, Math.min(cards.length - 1, index + d));
    const x = cards[index] ? cards[index].offsetLeft : 0;
    const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
    track.style.transform = `translateX(${-Math.min(x, max)}px)`;
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  return wrap('tab-cards-nav', prev, next);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .tab-cards-inner')) return; // re-entrant
  uid += 1;
  const head = wrap('tab-cards-head');
  const list = wrap('tab-cards-tablist');
  list.setAttribute('role', 'tablist');
  const panels = wrap('tab-cards-panels');
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1 && !row.querySelector('a[href]')) {
      head.append(...cells[0].children);
      return;
    }
    const n = tabs.length;
    const tab = wrap('tab-cards-tab', ...cells[0].children);
    tab.id = `tab-cards-${uid}-${n}`;
    tab.setAttribute('role', 'tab');
    tab.tabIndex = 0;
    const panel = wrap('tab-cards-panel', wrap('tab-cards-desc', ...(cells[1] ? cells[1].children : [])));
    if (cells[2]) {
      const track = wrap('tab-cards-track', ...buildCards(cells[2]));
      const viewport = wrap('tab-cards-viewport', track);
      panel.append(wrap('tab-cards-row', viewport, slider(viewport, track)));
    }
    panel.id = `tab-cards-panel-${uid}-${n}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', String(n === 0));
    panel.hidden = n !== 0;
    tabs.push(tab);
    list.append(tab);
    panels.append(panel);
  });
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    panels.querySelector(`#${t.getAttribute('aria-controls')}`).hidden = !on;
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
  const inner = wrap('tab-cards-inner');
  if (head.children.length) inner.append(head);
  inner.append(list, panels);
  block.replaceChildren(inner);
  addArrows(block);
}
