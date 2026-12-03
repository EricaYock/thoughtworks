/**
 * media-cards — row of cards: image (or thin image bar), title, copy and an arrow link
 * (source cmp "collection of media"). Decode tier: reconstructive.
 * Schema: stardust/eds-schema/index.json (section "media-cards").
 *
 * Authoring: one row per card, cells read in order and classified by content:
 *   image | h2 title, description paragraph(s), link paragraph (italic link = arrow link)
 * Every part is optional; a card with no image renders without the bar.
 * @variants block class: pad-t | pad-b | headed — a heading-only first row is kept above the
 *   grid as the section heading | rule-t — separator rule above (industry template siblings)
 *   | img-link — the image also links to the card's first link (source expert cards)
 *   | mist — mist band behind the grid (author-set source background #edf1f3)
 * Video cards (cluster-static-radar: radar-faq, en-us-paradigmshift — source collection of
 *   media with Wistia video components): a paragraph that is only a link to the Wistia media
 *   page https://fast.wistia.com/medias/<id> (link text = the video label) takes the image's
 *   place — Wistia's own async embed is mounted around the moved link (16:9), as story-body
 *   video does. A card with only a video and no text is a video tile.
 * @ew-exempt video link — a media reference, rendered as the Wistia player (not text)
 */

import { loadScript } from '../../scripts/aem.js';

const WISTIA_MEDIA = /^https:\/\/fast\.wistia\.com\/medias\/([a-z0-9]+)$/i;

const wistiaMedia = (el) => {
  const a = el.tagName === 'P' && el.querySelectorAll('a').length === 1 && el.querySelector('a[href]');
  const only = a && el.textContent.trim() === a.textContent.trim();
  return only && WISTIA_MEDIA.test(a.href) ? a : null;
};

// the source's Wistia video component: Wistia's own async embed around the authored link
function mountVideo(media, para, link) {
  const id = link.href.match(WISTIA_MEDIA)[1];
  const embed = document.createElement('div');
  // the card's box sets the size (16:9; 312 x 254 below 992 px, as the source): the player
  // fills it and crops the poster/video to cover, as the source player does
  embed.className = `wistia_embed wistia_async_${id} videoFoam=false fitStrategy=cover`;
  embed.append(para);
  const frame = document.createElement('div');
  frame.className = 'media-card-video';
  frame.append(embed);
  media.append(frame);
  loadScript(`https://fast.wistia.com/embed/medias/${id}.jsonp`, { async: '' }).catch(() => {});
  loadScript('https://fast.wistia.net/assets/external/E-v1.js', { async: '' }).catch(() => {});
}

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isLinkPara = (el) => {
  if (el.tagName !== 'P') return false;
  const a = el.querySelector('a[href]');
  return !!a && !el.querySelector('img') && el.textContent.trim() === a.textContent.trim();
};

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  if (!els.length) return null;
  const card = document.createElement('div');
  card.className = 'media-card';
  const media = document.createElement('div');
  media.className = 'media-card-media';
  const desc = document.createElement('div');
  desc.className = 'media-card-desc';
  const cta = document.createElement('div');
  cta.className = 'media-card-cta';
  let title = null;
  els.forEach((el) => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    const video = wistiaMedia(el);
    if (video) mountVideo(media, el, video);
    else if (img && !el.textContent.trim()) media.append(img.closest('picture') || img);
    else if (/^H[1-6]$/.test(el.tagName) && !title) title = wrapNode(el, 'media-card-title');
    else if (isLinkPara(el)) cta.append(el);
    else desc.append(el);
  });
  const href = row.closest('.img-link')
    && [title, desc, cta].map((part) => part && part.querySelector('a[href]')).find(Boolean);
  if (href && media.children.length) {
    const a = document.createElement('a');
    a.className = 'media-card-media-link';
    a.href = href.href;
    a.append(...media.children);
    media.append(a);
  }
  [media, title, desc, cta].forEach((part) => {
    if (part && part.children.length) card.append(part);
  });
  return card;
}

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
  if (block.querySelector(':scope > .media-cards-grid')) return; // re-entrant
  const grid = document.createElement('div');
  grid.className = 'media-cards-grid';
  let head = null;
  [...block.children].forEach((row) => {
    const isHead = block.classList.contains('headed') && !head && !row.querySelector('a[href], img')
      && row.querySelector('h1, h2, h3, h4, h5, h6');
    if (isHead) {
      head = document.createElement('div');
      head.className = 'media-cards-head';
      [...row.children].forEach((cell) => head.append(...cell.children));
      return;
    }
    const card = buildCard(row);
    if (card) grid.append(card);
  });
  block.replaceChildren(...(head ? [head] : []), grid);
  addArrows(block);
}
