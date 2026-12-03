/**
 * featured-card — "Featured content": section heading over one large card — image, and a white
 * text panel overlapping it (tag pill, title, copy, arrow CTA); the whole card is one link
 * (source cmp "featured card", topic pages). Decode tier: template-slotted.
 * Encoder: stardust/.work/rollout/cluster-listing/encode.mjs (sibling tier, no prototype schema).
 *
 * Authoring: an optional one-cell heading row (h2 only), then one row: image(s) | text cell —
 * tag paragraph (italic), title paragraph (bold), copy paragraph(s), the link paragraph
 * (its text is the CTA label, its href the card target). Classified by content.
 * Several images = the source's art-directed crops, in this order: the default (widest)
 * rendition, then the crops for <= 1440, <= 1024 and <= 360 px viewports; the first is shown and
 * each further one becomes a <source> of it (the authored crops stay in the DOM, hidden).
 * @variants pad-t | pad-b — section spacing
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

// media query per authored crop position (position 0 is the default rendition)
const CROPS = ['', '(max-width: 1440px)', '(max-width: 1024px)', '(max-width: 360px)'];

function artDirect(media) {
  const pics = [...media.querySelectorAll('picture')];
  if (pics.length < 2) return;
  const [main, ...crops] = pics;
  const sources = crops.slice(0, CROPS.length - 1).map((p, i) => {
    const src = new URL(p.querySelector('img').getAttribute('src'), window.location.href);
    const source = document.createElement('source');
    source.media = CROPS[i + 1];
    source.type = 'image/webp';
    source.srcset = `${src.pathname}?width=750&format=webply&optimize=medium`;
    return source;
  }).reverse(); // narrowest first: the first <source> whose media matches wins
  main.prepend(...sources);
  const store = el('div', 'featured-card-crops', ...crops.map((p) => p.closest('p') || p));
  store.hidden = true;
  media.append(store);
}

const isLinkPara = (e) => {
  const a = e.querySelector('a[href]');
  return e.tagName === 'P' && !!a && e.textContent.trim() === a.textContent.trim();
};

export default function decorate(block) {
  if (block.querySelector(':scope > .featured-card-inner')) return; // re-entrant
  const heading = el('div', 'featured-card-heading');
  const media = el('div', 'featured-card-media');
  const tag = el('div', 'featured-card-tag');
  const title = el('div', 'featured-card-title');
  const desc = el('div', 'featured-card-desc');
  const cta = el('div', 'featured-card-cta');
  let link = null;
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((e) => {
        const pic = e.querySelector('picture, img');
        if (/^H[1-6]$/.test(e.tagName)) heading.append(e);
        else if (pic && !e.textContent.trim()) media.append(e);
        else if (isLinkPara(e)) {
          link = e.querySelector('a[href]');
          cta.append(e);
        } else if (e.querySelector(':scope > em') && !tag.children.length && !title.children.length) {
          tag.append(e);
        } else if (e.querySelector(':scope > strong') && !title.children.length) title.append(e);
        else desc.append(e);
      });
    });
  });
  const card = el(link ? 'a' : 'div', 'featured-card-link');
  if (link) {
    card.href = link.getAttribute('href');
    // EW6: the card is the link — the inner anchor's text nodes become the CTA label
    const label = el('span', 'featured-card-cta-text', ...link.childNodes);
    const arrow = el('span', 'cta-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    link.replaceWith(label, arrow);
  }
  artDirect(media);
  const text = el('div', 'featured-card-text', tag, title, desc, cta);
  card.append(media, text);
  const inner = el('div', 'featured-card-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(card);
  block.replaceChildren(inner);
}
