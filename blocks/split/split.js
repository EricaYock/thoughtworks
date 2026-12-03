/**
 * split — 50/50 image + text band (source cmp "50-50 card"); home hero is the `hero` variant.
 * Schema: stardust/eds-schema/index.json (sections "split"). Decode tier: template-slotted.
 *
 * Authoring (one row, cells in any order; classified by content, never by index):
 *   - image cell: one image, or two — the FIRST is the desktop rendition (>= 992px),
 *     the SECOND the mobile rendition (< 992px)
 *   - text cell: optional title (h1 on the lead band, h2 elsewhere), then body
 *     (h3 / p; an <em> inside a heading is the highlight colour), then the CTA
 *     paragraph(s) — bold link = primary button, italic link = arrow link
 *
 * @variants block class: mist | image-left | image-right | hero | pad-t | pad-b
 *   (image-left default; mist = tinted panels below 992px; hero = lead type scale)
 *   | navy (listing sibling perspectives, source 50-50 on #163c4d: white copy, blank spacer
 *   lines, 42vw text box beside the image from 992 px; with `sans`; CSS only)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isCta = (el) => {
  if (el.tagName !== 'P') return false;
  const a = el.querySelector('a[href]');
  return !!a && !el.querySelector('picture, img') && el.textContent.trim() === a.textContent.trim();
};

const isMedia = (el) => (el.tagName === 'PICTURE' || el.tagName === 'IMG'
  || (el.querySelector('picture, img') && !el.textContent.trim()));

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
  if (block.querySelector(':scope > .split-text')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });

  const pics = [];
  const texts = [];
  els.forEach((el) => {
    if (isMedia(el)) {
      const imgs = el.tagName === 'IMG' ? [el] : [...el.querySelectorAll('img')];
      imgs.forEach((img) => pics.push(img.closest('picture') || img));
    } else texts.push(el);
  });

  const media = document.createElement('div');
  media.className = 'split-media';
  pics.forEach((p, i) => {
    let cls = 'split-pic';
    if (pics.length > 1) cls += i === 0 ? ' split-pic-lg' : ' split-pic-sm';
    const w = wrapNode(p, cls);
    const img = w.querySelector('img');
    if (img && !(img.complete && img.naturalWidth)) {
      w.classList.add('is-loading');
      img.addEventListener('load', () => w.classList.remove('is-loading'), { once: true });
      img.addEventListener('error', () => w.classList.remove('is-loading'), { once: true });
    }
    media.append(w);
  });

  const text = document.createElement('div');
  text.className = 'split-text';
  let i = 0;
  if (texts[0] && /^H[12]$/.test(texts[0].tagName)) {
    text.append(wrapNode(texts[0], 'split-title'));
    i = 1;
  }
  const body = document.createElement('div');
  body.className = 'split-body';
  const cta = document.createElement('div');
  cta.className = 'split-cta';
  texts.slice(i).forEach((el) => {
    if (isCta(el)) cta.append(el);
    else body.append(el);
  });
  if (body.children.length) text.append(body);
  if (cta.children.length) text.append(cta);

  block.replaceChildren(media, text);
  addArrows(block);
}
