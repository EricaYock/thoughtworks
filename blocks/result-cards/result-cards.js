/**
 * result-cards — "More insights on …": heading over a grid of text result cards (tag pill,
 * title, "Learn more" arrow; a colour bar under each card, cycling by position) and the
 * source's "View more insights" control (source cmp "smart content cards", a search-fed
 * listing). Delivered document-first (stardust/dynamic-features.md § Listings contract): the
 * captured results are authored rows; the more control is the authored label, inert here
 * (the source loads further results from its search API).
 * Decode tier: reconstructive (classified by content, never by row index).
 * Encoder: stardust/.work/rollout/cluster-listing/encode.mjs (sibling tier, no prototype schema).
 *
 * Authoring: an optional one-cell heading row (h2 only), then one row per card — ONE
 * paragraph "*tag* **title** [Learn more](target)": italic run = tag, bold run = title, the
 * link text is the CTA label; the card is the link (EW6). A last row holding a plain
 * paragraph (no link) is the more-results label.
 * @variants pad-t | pad-b — section spacing
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function buildCard(para, link) {
  const li = el('li', 'result-card');
  const card = el('a', 'result-card-link');
  card.href = link.getAttribute('href');
  // source parity: the source result anchor carries role="heading" (each card reads as a
  // heading in the outline — content-presence pairs the cards as h3)
  card.setAttribute('role', 'heading');
  card.setAttribute('aria-level', '3');
  const head = el('div', 'result-card-header');
  const title = el('div', 'result-card-title');
  const cta = el('div', 'result-card-cta');
  [...para.childNodes].forEach((n) => {
    if (n === link || (n.contains && n.contains(link))) return;
    if (n.nodeType === 1 && n.tagName === 'EM' && !head.childNodes.length) head.append(n);
    else if (n.nodeType === 3 && !n.textContent.trim()) n.remove();
    else title.append(n);
  });
  // EW6: the card is the link — the inner anchor's text nodes become the CTA label
  const label = el('span', 'result-card-cta-text', ...link.childNodes);
  const arrow = el('span', 'cta-arrow');
  arrow.setAttribute('aria-hidden', 'true');
  cta.append(label, arrow);
  link.remove();
  para.replaceChildren(head, title, cta);
  card.append(para);
  li.append(card);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .result-cards-inner')) return; // re-entrant
  const heading = el('div', 'result-cards-heading');
  const grid = el('ul', 'result-cards-grid');
  const more = el('div', 'result-cards-more');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    els.forEach((e) => {
      const link = e.querySelector('a[href]');
      if (/^H[1-6]$/.test(e.tagName)) heading.append(e);
      else if (link) grid.append(buildCard(e, link));
      else if (e.textContent.trim()) {
        const icon = el('span', 'result-cards-more-icon');
        icon.setAttribute('aria-hidden', 'true');
        more.append(e, icon);
      }
    });
  });
  const inner = el('div', 'result-cards-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  if (more.children.length) inner.append(more);
  block.replaceChildren(inner);
}
