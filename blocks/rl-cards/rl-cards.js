/**
 * rl-cards — the AI Research Labs featured cards (source cmp "featuredcards",
 * research.thoughtworks.com): four insight cards in a 2 + 2 mosaic on wide screens (wide /
 * narrow, then two halves; the first and last tinted); on narrow screens a stacked deck with
 * dots — the front card full width, the others peeking above it.
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite RL branch).
 *
 * Authoring: one row per card, one cell: type paragraph, h3 (linked title), byline (bold
 * names), date paragraph, optional description paragraph. Classified by content.
 */
function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rl-cards-track')) return; // re-entrant
  const cards = [];
  [...block.children].forEach((row) => {
    const cell = [...row.children].find((c) => c.querySelector('h3'));
    if (!cell) return;
    const h3 = cell.querySelector('h3');
    const link = h3.querySelector('a[href]');
    const ps = [...cell.querySelectorAll(':scope > p')];
    const idx = [...cell.children].indexOf(h3);
    const before = ps.filter((p) => [...cell.children].indexOf(p) < idx);
    before.forEach((p) => p.classList.add('rl-cards-type'));
    const after = ps.filter((p) => !before.includes(p));
    after.forEach((p) => {
      const txt = p.textContent.trim();
      if (p.querySelector('strong') || /^By\b/.test(txt)) p.classList.add('rl-cards-byline');
      else if (/^Published:/.test(txt)) p.classList.add('rl-cards-date');
      else p.classList.add('rl-cards-desc');
    });
    const card = el('div', 'rl-cards-card', ...cell.children);
    if (link) {
      card.classList.add('linked');
      link.classList.add('rl-cards-link');
    }
    cards.push(card);
  });
  const track = el('div', 'rl-cards-track', ...cards);
  const dots = el('div', 'rl-cards-dots');
  let active = 0;
  const show = (n) => {
    active = (n + cards.length) % cards.length;
    cards.forEach((c, i) => {
      c.dataset.pos = String((i - active + cards.length) % cards.length);
    });
    [...dots.children].forEach((d, i) => d.classList.toggle('active', i === active));
  };
  cards.forEach((c, i) => {
    const d = el('button', 'rl-cards-dot');
    d.type = 'button';
    d.setAttribute('aria-label', `Card ${i + 1} of ${cards.length}`);
    d.addEventListener('click', () => show(i));
    dots.append(d);
  });
  block.replaceChildren(track, dots);
  show(0);
}
