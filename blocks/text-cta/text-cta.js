/**
 * text-cta — centred statement: heading(s), copy and an optional arrow CTA
 * (source cmp "text with CTA"). Schema: stardust/eds-schema/index.json (sections "text-cta").
 * Decode tier: template-slotted.
 *
 * Authoring (one cell; extra rows/cells are read in order): h2 line(s) — an <em> inside a
 * heading is the source's highlight span —, paragraphs (an empty &nbsp; paragraph or heading
 * is a deliberate spacer line), then the CTA paragraph (bold+italic link = large arrow link,
 * italic link = arrow link, bold link = primary button).
 *
 * @variants block class: pad-t | pad-b | left (left-aligned copy block + link on the
 *   program grid; the copy is grouped in a body wrapper)
 *   | wide (with left; cluster-static-company alumni / careers, source text with CTA holding
 *   an h2): 32 px band, h2 heading scale, CTA column beside the copy from 992 px (CSS only)
 *   | intro (listing sibling perspectives, source text-with-CTA holding the page h1: centred
 *   h1 / h3 / copy column, blank h6 / p spacer lines, large primary button; CSS only)
 */

const isCta = (el) => {
  if (el.tagName !== 'P') return false;
  const a = el.querySelector('a[href]');
  return !!a && el.textContent.trim() === a.textContent.trim();
};

// arrow links: the source draws the arrow as an element after a space (span.cta-arrow);
// an empty presentational span inside the anchor — the authored text is untouched
function addArrows(root) {
  root.querySelectorAll('a.button.secondary, a.button.accent').forEach((a) => {
    if (a.querySelector('.cta-arrow')) return;
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .text-cta-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const inner = document.createElement('div');
  inner.className = 'text-cta-inner';
  const cta = document.createElement('div');
  cta.className = 'text-cta-cta';
  const body = document.createElement('div');
  body.className = 'text-cta-body';
  const left = block.classList.contains('left');
  els.forEach((el) => {
    if (isCta(el)) cta.append(el);
    else (left ? body : inner).append(el);
  });
  if (left && body.children.length) inner.append(body);
  if (cta.children.length) inner.append(cta);
  block.replaceChildren(inner);
  addArrows(block);
}
