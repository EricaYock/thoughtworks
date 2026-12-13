/**
 * story-banner — client story banner: a full-bleed image under a centred overlay with the
 * client name and the story headline (source cmp "client story banner").
 * Decode tier: template-slotted. Schema: stardust/eds-schema/en-us-clients-porsche.json
 * (section "story-banner").
 *
 * Authoring (one row; cells read in order, classified by content): the banner image(s), then
 * the client name paragraph and the h1. Several images = the source's art-directed crops
 * (e.g. 360, 768, 1024, 1440, 1800 wide): the widest is shown, each narrower one becomes a
 * <source media="(max-width: <its width>px)"> of it (the authored crops stay in the DOM,
 * hidden — their pictures are the alternates' authored nodes).
 * @variants hero — the article template's hero banner (source herobanner): no client line, the
 *   h1 then an optional subtitle paragraph; the band grows with the overlay (CSS only).
 *   Schema: stardust/eds-schema/insights-articles-sovereign-ai-practical-approach-to-models-
 *   infrastructure-and-control.json (section "hero-banner").
 *   `small` (with hero; cluster-article siblings, source small-banner): 300 px minimum at every
 *   width (CSS only).
 *   `cta` (with hero; cluster-static-company, en-us-alumni — source herobanner with a headline
 *   line and a CTA): an eyebrow paragraph BEFORE the h1 (24 px bold line, 24 px below it), an
 *   <em> in the h1 = the flamingo accent, then the button paragraph (16 px above) (CSS only).
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

// The crop's width: the delivered <img width>, else the crop width in the file name
// (e.g. banner-1440.jpg), for images that arrive without width (unoptimised local content)
const widthOf = (pic) => {
  const img = pic.querySelector('img');
  const attr = parseInt(img?.getAttribute('width') || '0', 10);
  if (attr) return attr;
  const m = (img?.getAttribute('src') || '').match(/-(\d{3,4})\.\w+(?:\?|$)/);
  return m ? parseInt(m[1], 10) : 0;
};

// every picture in a text-free node: one per paragraph as delivered, or several in one
// paragraph (crops authored side by side in a cell are wrapped in a single <p> by
// decorateBlock); a bare <img> (no <picture>) is wrapped so it is handled like a picture
function picturesOf(node) {
  if (node.tagName === 'PICTURE') return [node];
  const imgs = node.tagName === 'IMG' ? [node] : [...node.querySelectorAll('img')];
  return imgs.map((img) => {
    const pic = img.closest('picture');
    if (pic) return pic;
    const wrapper = document.createElement('picture');
    img.replaceWith(wrapper);
    wrapper.append(img);
    return wrapper;
  });
}

function artDirect(main, crops) {
  // narrowest first: the first <source> whose media matches wins
  const sources = crops
    .filter((p) => widthOf(p) && widthOf(p) < widthOf(main))
    .sort((a, b) => widthOf(a) - widthOf(b))
    .map((p) => {
      const w = widthOf(p);
      const optimised = p.querySelector('source');
      const src = new URL(p.querySelector('img').getAttribute('src'), window.location.href);
      const source = document.createElement('source');
      source.media = `(max-width: ${w}px)`;
      if (optimised) {
        source.type = 'image/webp';
        source.srcset = `${src.pathname}?width=${w}&format=webply&optimize=medium`;
      } else {
        source.srcset = src.pathname;
      }
      return source;
    });
  main.prepend(...sources);
  const img = main.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .story-banner-media')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const pictures = [];
  const overlay = el('div', 'story-banner-inner');
  els.forEach((node) => {
    const pics = node.textContent.trim() ? [] : picturesOf(node);
    if (pics.length) pictures.push(...pics);
    else overlay.append(node);
  });
  const media = el('div', 'story-banner-media');
  if (pictures.length) {
    const sorted = [...pictures].sort((a, b) => widthOf(b) - widthOf(a));
    const [main, ...crops] = sorted;
    media.append(main);
    if (crops.length) {
      artDirect(main, crops);
      const store = el('div', 'story-banner-crops', ...crops);
      store.hidden = true;
      media.append(store);
    }
  }
  block.replaceChildren(media, el('div', 'story-banner-overlay', overlay));
}
