/**
 * campaign-hero — full-bleed banner image under a left-aligned overlay: eyebrow line, h1,
 * subtitle line and a primary button (source herobanner large-banner hero-banner-regular with
 * headline + subtitle + CTA: /en-us/radar, /radar/faq). Decode tier: template-slotted.
 * Encoder: stardust/.work/rollout/cluster-static-radar/encode.mjs (static siblings).
 *
 * Authoring (one row; cells classified by content, never by index): image cell — the desktop
 * image, then optionally the mobile rendition (shown below 768 px) | text cell — paragraphs
 * before the h1 are the eyebrow, the h1, paragraphs after it the subtitle, a bold-link
 * paragraph the button.
 * @variants small — the source small-banner: a 300 px band at every width (CSS only)
 */

function wrap(className, ...nodes) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...nodes);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .campaign-hero-media')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const pics = [];
  const eyebrow = wrap('campaign-hero-eyebrow');
  const title = wrap('campaign-hero-title');
  const sub = wrap('campaign-hero-subtitle');
  const cta = wrap('campaign-hero-cta');
  let seenTitle = false;
  els.forEach((node) => {
    const pic = node.tagName === 'PICTURE' ? node : node.querySelector('picture');
    if (pic && !node.textContent.trim()) {
      pics.push(pic);
    } else if (/^H[1-6]$/.test(node.tagName)) {
      seenTitle = true;
      title.append(node);
    } else if (node.querySelector('a') && (node.querySelector('strong a, em a, a.button'))) {
      cta.append(node);
    } else if (seenTitle) {
      sub.append(node);
    } else {
      eyebrow.append(node);
    }
  });
  const media = wrap('campaign-hero-media');
  pics.forEach((p, i) => media.append(wrap(i === 0 ? 'campaign-hero-desktop' : 'campaign-hero-mobile', p)));
  if (pics.length > 1) media.classList.add('has-mobile');
  const inner = wrap('campaign-hero-inner');
  [eyebrow, title, sub, cta].forEach((w) => { if (w.children.length) inner.append(w); });
  block.replaceChildren(media, wrap('campaign-hero-overlay', inner));
  const img = media.querySelector('img');
  if (img) img.loading = 'eager';
}
