/**
 * stat-cards — row of result cards, each card one link (source cmp "service cards").
 * Schema: stardust/eds-schema/index.json (section "stat-cards"). Decode tier: reconstructive.
 *
 * Authoring: one row per card, one paragraph that reads as a sentence:
 *   **bold stat line** description copy … [link label](card target)
 * The bold run is the card title, the link's href the card target and its text the arrow
 * label at the card foot ("Read the story"). Extra paragraphs join the description.
 * A card without a link renders as a plain (non-link) card.
 * @variants block class: pad-t | pad-b | headed — a heading-only first row is kept above the
 *   grid as the section heading | paper — white cards | cols-2 | cols-4 — cards per row from
 *   992 px (default 3) | rule-t — separator rule above (industry template siblings)
 *   | service (with headed cols-4; cluster-static-company alumni / careers, source service
 *   cards with descriptions): 10 % grid, 48 px heading gap, 32 px titles from 1200 px (CSS only)
 *   | titles — the listing template's title-only service cards (archetype insights, schema
 *   stardust/eds-schema/insights.json, section "stat-cards"; source size-8): the bold title
 *   and the foot label only, four per row from 992 px, the 24 / 32 px / 80 % grid, hover fills
 *   the card in the source's four accent colours (CSS only).
 */

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => {
    if (cell.children.length) els.push(...cell.children);
    else if (cell.textContent.trim()) els.push(cell); // bare-text cell (single paragraph)
  });
  if (!els.length) return null;
  const link = row.querySelector('a[href]');
  const card = document.createElement(link ? 'a' : 'div');
  card.className = 'stat-card';
  const body = document.createElement('div');
  body.className = 'stat-card-body';
  els.forEach((el) => body.append(el));
  card.append(body);
  if (link) {
    card.href = link.getAttribute('href');
    // EW6: the card is the link — the inner anchor becomes the foot label, its text moves
    const cta = document.createElement('span');
    cta.className = 'stat-card-cta';
    const label = document.createElement('span');
    label.className = 'stat-card-label';
    label.append(...link.childNodes);
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    cta.append(label, arrow);
    const wrap = link.closest('em, strong');
    (wrap && wrap.textContent.trim() === label.textContent.trim() ? wrap : link).replaceWith(cta);
  }
  // presentation refinement inside the authored paragraph (EW2): the copy between the bold
  // title and the foot label gets its own box, as the source's description paragraph
  const para = body.querySelector('strong') ? body.querySelector('strong').parentElement : null;
  if (para) {
    const desc = document.createElement('span');
    desc.className = 'stat-card-desc';
    let n = para.querySelector('strong').nextSibling;
    while (n && !(n.classList && n.classList.contains('stat-card-cta'))) {
      const next = n.nextSibling;
      desc.append(n);
      n = next;
    }
    para.insertBefore(desc, n);
  }
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .stat-cards-grid')) return; // re-entrant
  const grid = document.createElement('div');
  grid.className = 'stat-cards-grid';
  let head = null;
  [...block.children].forEach((row) => {
    const isHead = block.classList.contains('headed') && !head && !row.querySelector('a[href], img')
      && row.querySelector('h1, h2, h3, h4, h5, h6');
    if (isHead) {
      head = document.createElement('div');
      head.className = 'stat-cards-head';
      [...row.children].forEach((cell) => head.append(...cell.children));
      return;
    }
    const card = buildCard(row);
    if (card) grid.append(card);
  });
  block.replaceChildren(...(head ? [head] : []), grid);
}
