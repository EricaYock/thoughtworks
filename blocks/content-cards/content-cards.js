/**
 * content-cards — "Recommended reading": heading over a grid of content cards (image, tag,
 * title, arrow CTA; the text lifts and the CTA fades in on hover >= 1440). Below 768 px only
 * the first card shows, with a View more / View less toggle (source cmp "content cards").
 * Decode tier: reconstructive.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "content-cards").
 *
 * Authoring: an optional one-cell heading row (h2 only), then one row per card:
 * image | ONE paragraph "*tag* **title** [Learn more](card target)" — italic run = tag,
 * bold run = title, the link text is the CTA label. The card is the link (EW6).
 * @variants related (archetype-article, source relatedcontentcards): white band, mist card
 *   text, no heading row, every card shown at every width (no View more toggle).
 *   `gap-t` / `gap-tb` — the source's empty sharing band above (2 rem / 2 rem + section pad,
 *   below 992 px only).
 *   cluster-article siblings: `paper` (source contentCards list: white band, mist card text);
 *   `gap-disclaimer` (the source's empty disclaimer band above); a heading row on `related`;
 *   `toggle` with `related` (source related cards with View more): one card and the View more /
 *   View less toggle below 768 px, as the base block.
 *   `fold-6` (listing sibling perspectives): six cards from 768 px, View more / View less
 *   toggles the rest (as `fold-3`, the industry siblings' three).
 *   static archetype en-us-about-us (schema stardust/eds-schema/en-us-about-us.json): `news`
 *   (source contentCards without images: white band, mist card text, a 12 px accent bar per
 *   card; text after the bold title in the card paragraph is the date line, the text lifts
 *   20 px on hover >= 1440) and `white` (image cards on white, title clamp 4 lines >= 1440);
 *   both keep View more / View less in flow at every width (link shown below 768 px only).
 * @ew-exempt toggle UI strings "View more" / "View less" (generated list control)
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function buildCard(els, dated) {
  const holder = els.find((e) => e.querySelector('a[href]') || e.matches('a[href]'));
  const link = holder && (holder.matches('a[href]') ? holder : holder.querySelector('a[href]'));
  const li = el('li', 'content-card');
  const card = el(link ? 'a' : 'div', 'content-card-link');
  const media = el('div', 'content-card-media');
  const text = el('div', 'content-card-text');
  els.forEach((e) => {
    const pic = e.tagName === 'PICTURE' || e.tagName === 'IMG' ? e : e.querySelector('picture, img');
    if (pic && !e.textContent.trim()) media.append(pic.closest('picture') || pic);
    else text.append(e);
  });
  // presentation spans inside the authored paragraph (EW2): italic run = tag,
  // bold run = title, the link = CTA label
  const para = text.querySelector('p') || text;
  const body = el('div', 'content-card-body');
  const tag = el('div', 'content-card-tag');
  const title = el('div', 'content-card-title');
  const cta = el('div', 'content-card-cta');
  const date = el('div', 'content-card-date');
  [...para.childNodes].forEach((n) => {
    if (link && n.contains && n.contains(link)) return;
    if (dated && title.childNodes.length && !(n.nodeType === 3 && !n.textContent.trim())) {
      date.append(n);
      return;
    }
    if (n.nodeType === 1 && n.tagName === 'EM' && !tag.childNodes.length) tag.append(n);
    else if (n.nodeType === 1 && n.tagName === 'STRONG' && !title.childNodes.length) title.append(n);
    else if (n.nodeType === 3 && !n.textContent.trim()) n.remove();
    else title.append(n);
  });
  body.append(tag, title);
  if (date.childNodes.length) body.append(date);
  para.prepend(body);
  if (link) {
    card.href = link.getAttribute('href');
    // EW6: the card is the link — the inner anchor's text becomes the CTA label
    const label = el('span', 'content-card-cta-text', ...link.childNodes);
    const arrow = el('span', 'cta-arrow');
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

function toggle(kind, label) {
  const box = el('div', `content-cards-${kind}`);
  const a = el('a', 'content-cards-toggle');
  a.href = '#';
  a.setAttribute('role', 'button');
  const icon = el('span', `content-cards-more-icon${kind === 'less' ? ' up' : ''}`);
  icon.setAttribute('aria-hidden', 'true');
  const txt = el('div', 'content-cards-more-text');
  txt.textContent = label;
  if (kind === 'less') a.append(icon, txt);
  else a.append(txt, icon);
  box.append(a);
  return box;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .content-cards-inner')) return; // re-entrant
  const heading = el('div', 'content-cards-heading');
  const grid = el('ul', 'content-cards-grid');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (!els.length) return;
    if (row.querySelector('img, a[href]')) {
      grid.append(buildCard(els, block.classList.contains('news')));
    } else heading.append(...els);
  });
  [...grid.children].slice(1).forEach((li) => li.classList.add('extra'));
  const inner = el('div', 'content-cards-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  const folds = !block.classList.contains('related') || block.classList.contains('toggle');
  if (grid.children.length > 1 && folds) {
    const more = toggle('more', 'View more');
    const less = toggle('less', 'View less');
    inner.append(more, less);
    [more, less].forEach((box) => box.firstElementChild.addEventListener('click', (e) => {
      e.preventDefault();
      block.classList.toggle('is-expanded');
    }));
  }
  block.replaceChildren(inner);
}
