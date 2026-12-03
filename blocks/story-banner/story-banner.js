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

const widthOf = (pic) => parseInt(pic.querySelector('img')?.getAttribute('width') || '0', 10);

function artDirect(main, crops) {
  // narrowest first: the first <source> whose media matches wins
  const sources = crops
    .filter((p) => widthOf(p) && widthOf(p) < widthOf(main))
    .sort((a, b) => widthOf(a) - widthOf(b))
    .map((p) => {
      const w = widthOf(p);
      const src = new URL(p.querySelector('img').getAttribute('src'), window.location.href);
      const source = document.createElement('source');
      source.media = `(max-width: ${w}px)`;
      source.type = 'image/webp';
      source.srcset = `${src.pathname}?width=${w}&format=webply&optimize=medium`;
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
    const pic = node.tagName === 'PICTURE' ? node : node.querySelector('picture');
    if (pic && !node.textContent.trim()) pictures.push(pic);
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
