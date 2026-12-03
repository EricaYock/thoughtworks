/**
 * inline-media — one full-width inline image on the page grid (source cmp "inline image").
 * Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (figure "inline-media").
 *
 * Authoring: one cell holding the image (its alt text is the image description).
 * @variants column — the article template's inline image on the 80 % / 960 px text column
 *   (CSS only; schema insights-articles-sovereign-ai-…-and-control.json, "inline-figure").
 * @variants art — art-directed image (listing archetype insights, source inline image with a
 *   mobile rendition; schema stardust/eds-schema/insights.json, figure "inline-media"): the first
 *   image is the desktop rendition, the second the one shown below 992 px — it becomes a
 *   <source media="(max-width: 991px)"> of the first picture; the authored picture stays in the
 *   DOM, hidden (its node is the alternate's authored node).
 * @variants bleed — full-viewport image (cluster-static-company en-us-alumni, source inline
 *   image without the responsive-grid wrapper; CSS only).
 * Optional caption (cluster-article siblings, source inline image caption): text paragraphs
 * after the image are moved into a caption wrapper under the frame.
 */

function artDirect(main, crop) {
  const img = crop.querySelector('img');
  if (!img) return;
  const { pathname } = new URL(img.getAttribute('src'), window.location.href);
  const sources = [['image/webp', 'webply'], [null, pathname.split('.').pop()]].map(([type, fmt]) => {
    const source = document.createElement('source');
    source.media = '(max-width: 991px)';
    if (type) source.type = type;
    source.srcset = `${pathname}?width=991&format=${fmt}&optimize=medium`;
    return source;
  });
  main.prepend(...sources);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .inline-media-frame')) return; // re-entrant
  const frame = document.createElement('div');
  frame.className = 'inline-media-frame';
  const caption = document.createElement('div');
  caption.className = 'inline-media-caption';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((el) => {
        if (el.textContent.trim() && !el.querySelector('picture, img')) caption.append(el);
        else frame.append(el);
      });
    });
  });
  block.replaceChildren(frame);
  if (block.classList.contains('art')) {
    const [main, ...crops] = frame.querySelectorAll('picture');
    if (main && crops.length) {
      artDirect(main, crops[0]);
      const store = document.createElement('div');
      store.className = 'inline-media-crops';
      store.hidden = true;
      crops.forEach((pic) => store.append(pic.parentElement === frame ? pic : pic.parentElement));
      block.append(store);
    }
  }
  if (caption.children.length) block.append(caption);
}
