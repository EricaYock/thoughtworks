/**
 * story-cards — "Client stories": heading over a grid of client-story cards; each card is an
 * image with an overlapping white text panel (tag label, title, arrow CTA) that slides on
 * hover (source cmp "related client stories"). Decode tier: reconstructive.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "story-cards").
 *
 * Authoring: an optional one-cell heading row (h2 only), then one row per card:
 * image | ONE paragraph "*tag* **title** [Learn more](card target)" — italic run = tag,
 * bold run = title, the link text is the CTA label. The card is the link (EW6).
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function buildCard(els) {
  const holder = els.find((e) => e.querySelector('a[href]') || e.matches('a[href]'));
  const link = holder && (holder.matches('a[href]') ? holder : holder.querySelector('a[href]'));
  const li = el('li', 'story-card');
  const card = el(link ? 'a' : 'div', 'story-card-link');
  const media = el('span', 'story-card-media');
  const text = el('div', 'story-card-text');
  els.forEach((e) => {
    const pic = e.tagName === 'PICTURE' || e.tagName === 'IMG' ? e : e.querySelector('picture, img');
    if (pic && !e.textContent.trim()) media.append(pic.closest('picture') || pic);
    else text.append(e);
  });
  // presentation spans inside the authored paragraph (EW2): italic run = tag,
  // bold run = title, the link = CTA label
  const para = text.querySelector('p') || text;
  const tag = el('div', 'story-card-tag');
  const title = el('div', 'story-card-title');
  const cta = el('div', 'story-card-cta');
  [...para.childNodes].forEach((n) => {
    if (link && n.contains && n.contains(link)) return;
    if (n.nodeType === 1 && n.tagName === 'EM' && !tag.childNodes.length) tag.append(n);
    else if (n.nodeType === 1 && n.tagName === 'STRONG' && !title.childNodes.length) title.append(n);
    else if (n.nodeType === 3 && !n.textContent.trim()) n.remove();
    else title.append(n);
  });
  para.prepend(tag, title);
  if (link) {
    card.href = link.getAttribute('href');
    // EW6: the card is the link — the inner anchor's text becomes the CTA label
    const label = el('span', 'story-card-cta-text', ...link.childNodes);
    const arrow = el('span', 'cta-arrow cta-arrow-icon');
    arrow.setAttribute('aria-hidden', 'true');
    cta.append(label, ' ', arrow);
    link.replaceWith(cta);
    if (cta.parentElement !== para) para.append(cta);
  }
  if (media.childNodes.length) card.append(media);
  card.append(text);
  li.append(card);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .story-cards-inner')) return; // re-entrant
  const heading = el('div', 'story-cards-heading');
  const grid = el('ul', 'story-cards-grid');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (!els.length) return;
    if (row.querySelector('img, a[href]')) grid.append(buildCard(els));
    else heading.append(...els);
  });
  const inner = el('div', 'story-cards-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  block.replaceChildren(inner);
}
