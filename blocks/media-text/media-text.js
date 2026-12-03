import { loadScript } from '../../scripts/aem.js';

/**
 * media-text — 50/50 band: image beside a mist text panel (heading, copy, button); stacked
 * below 992 px (source cmp "side by side image and text", image left).
 * Decode tier: template-slotted. Cells classified by content, never by index.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "media-text").
 *
 * Authoring (one row): image cell | text cell — heading (h2), copy paragraph(s), then the
 * CTA paragraph (bold link = primary button). A lazy image fades in once loaded.
 * @variants article (cluster-article siblings, source side by side image and text in an
 *   article body): white band, 40 / 60 columns with a 64 px gap from 1200 px, stacked below;
 *   only a button paragraph (bold / italic link) is the CTA — a plain link paragraph stays
 *   in the copy. `mist` — mist band (author-set source background). `img-link` — the image
 *   also links to the first link of the text (source: the image is a link to the same page).
 * @variants profile (cluster-static-company, profile pages; source side by side image and
 *   text "profile-component"): mist band, h1 name + bold role line + bio beside a square
 *   portrait on the right from 992 px, portrait first below (CSS only).
 *   `video` (cluster-static-company, en-us-careers; source side by side image and text with
 *   a Wistia video component): the player is authored as default content of the same
 *   section, right before the block — a paragraph holding only a link to
 *   https://fast.wistia.com/embed/medias/<id> (link text = the video label; davids-model D1:
 *   no embed URL inside a block). The block moves that paragraph into its media column and
 *   mounts Wistia's async embed around it (16:9, 60 % column from 992 px), as story-body
 *   video does; a link cell inside the block is read the same way.
 *   `paper` (cluster-static-company, source 50-50 on white): white text panel (CSS only).
 *   `subtitle` (with boxed; source side-by-side subtitle line, no title): the bold first
 *   paragraph on the subtitle scale (CSS only).
 * @ew-exempt video link — a media reference, rendered as the Wistia player (not text)
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

const WISTIA = /^https:\/\/fast\.wistia\.(?:net|com)\/embed\/(?:iframe|medias)\/([a-z0-9]+)/i;

const wistiaLink = (el) => {
  const a = el.tagName === 'P' && el.querySelectorAll('a').length === 1 && el.querySelector('a[href]');
  return a && WISTIA.test(a.href) && el.textContent.trim() === a.textContent.trim() ? a : null;
};

// the source's Wistia video component: Wistia's own async embed around the authored link
function mountVideo(media, link) {
  const id = link.href.match(WISTIA)[1];
  const embed = document.createElement('div');
  embed.className = `wistia_embed wistia_async_${id} videoFoam=true`;
  embed.append(link.closest('p') || link);
  media.append(wrap('media-text-video', embed));
  loadScript(`https://fast.wistia.com/embed/medias/${id}.jsonp`, { async: '' }).catch(() => {});
  loadScript('https://fast.wistia.net/assets/external/E-v1.js', { async: '' }).catch(() => {});
}

const isCta = (el) => el.tagName === 'P' && el.querySelector('a[href]')
  && el.textContent.trim() === el.querySelector('a[href]').textContent.trim();

export default function decorate(block) {
  if (block.querySelector(':scope > .media-text-media')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const article = block.classList.contains('article');
  const media = wrap('media-text-media');
  const title = wrap('media-text-title');
  const desc = wrap('media-text-desc');
  const cta = wrap('media-text-cta');
  const video = block.classList.contains('video');
  if (video) {
    // the section's default-content paragraph right before the block holds the player link
    const prev = block.parentElement && block.parentElement.previousElementSibling;
    const p = prev && [...prev.children].reverse().find((c) => wistiaLink(c));
    if (p) {
      els.unshift(p);
      if (!prev.children.length || !prev.textContent.trim()) prev.remove();
    }
  }
  els.forEach((el) => {
    const vl = video && !media.children.length && wistiaLink(el);
    if (vl) {
      mountVideo(media, vl);
      return;
    }
    const pic = el.tagName === 'PICTURE' || el.tagName === 'IMG' ? el : el.querySelector('picture, img');
    if (pic && !el.textContent.trim()) media.append(pic.closest('picture') || pic);
    else if (/^H[1-6]$/.test(el.tagName) && !title.children.length) title.append(el);
    else if (isCta(el) && (!article || el.querySelector('a.button, strong a, em a'))) cta.append(el);
    else desc.append(el);
  });
  const href = block.classList.contains('img-link') && [desc, cta]
    .map((part) => part.querySelector('a[href]')).find(Boolean);
  if (href && media.children.length && !media.querySelector('a')) {
    const a = document.createElement('a');
    a.className = 'media-text-media-link';
    a.href = href.href;
    a.append(...media.children);
    media.append(a);
  }
  const inner = wrap('media-text-inner');
  [title, desc, cta].forEach((w) => {
    if (w.children.length) inner.append(w);
  });
  block.replaceChildren(media, wrap('media-text-text', inner));
  block.querySelectorAll('.media-text-media img').forEach((img) => {
    if (img.complete && img.naturalWidth) return;
    img.classList.add('is-loading');
    img.addEventListener('load', () => img.classList.remove('is-loading'), { once: true });
  });
}
