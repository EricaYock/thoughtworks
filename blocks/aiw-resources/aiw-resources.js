/**
 * aiw-resources — "Need to dig deeper?" (source cmp "card-carousel-with-animation",
 * /en-us/ai/works): a heading and kicker over a peeking card carousel — the active resource card
 * is large with its link label on top, the neighbours are smaller and bottom-aligned; dashes and
 * arrows move the carousel. Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs.
 *
 * Authoring: a heading row (h2 + paragraph, the emphasised run is pink), then one row per
 * resource: image cell (desktop image, then an optional narrow-screen image) | link paragraph
 * (the link text is the card label). Classified by content.
 */
function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

/** the source's arrow-link chevron: a Material Symbols ligature (presentational) */
function chevron(cls) {
  const icon = document.createElement('span');
  icon.className = cls;
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = 'chevron_right';
  return icon;
}

function media(cell) {
  const imgs = [...cell.querySelectorAll('img')];
  if (!imgs.length) return null;
  const [wide, narrow] = imgs;
  const pic = document.createElement('picture');
  if (narrow) {
    const source = document.createElement('source');
    source.media = '(width >= 768px)';
    source.srcset = wide.currentSrc || wide.src;
    pic.append(source);
    narrow.alt = narrow.alt || wide.alt;
    pic.append(narrow);
  } else pic.append(wide);
  pic.className = 'aiw-resources-media';
  return pic;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .aiw-resources-stage')) return; // re-entrant
  const head = el('div', 'aiw-resources-head');
  const items = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1 && cells[0].querySelector('h2')) {
      head.append(...cells[0].children);
      return;
    }
    const mcell = cells.find((c) => c.querySelector('img'));
    const tcell = cells.find((c) => c !== mcell && c.querySelector('a[href]'));
    const link = tcell && tcell.querySelector('a[href]');
    const card = el(link ? 'a' : 'div', 'aiw-resources-card');
    if (link) {
      card.href = link.href;
      const label = el('span', 'aiw-resources-label', ...link.childNodes, chevron('aiw-resources-icon'));
      card.append(label);
    }
    const pic = mcell && media(mcell);
    if (pic) card.prepend(pic);
    items.push(card);
  });
  const track = el('div', 'aiw-resources-track');
  const dashes = el('div', 'aiw-resources-dashes');
  const prev = el('button', 'aiw-resources-arrow prev');
  const next = el('button', 'aiw-resources-arrow next');
  prev.type = 'button';
  next.type = 'button';
  prev.setAttribute('aria-label', 'Previous card');
  next.setAttribute('aria-label', 'Next card');
  let active = 0;
  const n = items.length;
  // order: the previous card, the active card, then the rest — the source's peeking layout
  const show = (k) => {
    active = (k + n) % n;
    const order = [];
    for (let i = -1; i < n - 1; i += 1) order.push(items[(active + i + n) % n]);
    track.replaceChildren(...order);
    items.forEach((it, i) => {
      it.classList.toggle('active', i === active);
      it.tabIndex = i === active ? 0 : -1;
    });
    [...dashes.children].forEach((d, i) => d.classList.toggle('active', i === active));
  };
  items.forEach((it, i) => {
    const d = el('button', 'aiw-resources-dash');
    d.type = 'button';
    d.setAttribute('aria-label', `Resource ${i + 1} of ${n}`);
    d.addEventListener('click', () => show(i));
    dashes.append(d);
  });
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  const nav = el('div', 'aiw-resources-nav', dashes, el('div', 'aiw-resources-arrows', prev, next));
  block.replaceChildren(head, el('div', 'aiw-resources-stage', track), nav);
  if (n) show(0);
}
