import { loadScript } from '../../scripts/aem.js';

/**
 * story-body — the client story's running text: paragraphs and h6 subheads in one centred
 * column (source cmp "text with CTA", text-typography, without CTA).
 * Decode tier: template-slotted. Schema: stardust/eds-schema/en-us-clients-porsche.json
 * (section "story-body").
 *
 * Authoring (one cell; extra rows/cells are read in order): the story as authored — p, h2–h6,
 * lists. A paragraph holding only U+200B is a deliberate blank line (the source's &nbsp; p).
 *
 * Variant `video` (additive, cluster-case-study / en-us-clients-sf-express): the source's
 * Wistia video component (experiencefragment > videocomponent) in the same centred column,
 * 16:9, 40 px above and below. Not authored as a table: a paragraph that is only a link to
 * https://fast.wistia.net/embed/iframe/<id> (link text = the video label) is auto-blocked
 * into `story-body video` by scripts.js buildAutoBlocks(). The block mounts Wistia's own
 * async embed (E-v1.js), as the source does; without the script the link stays usable.
 *
 * Variant `article` (additive, archetype-article): the article body (textwithcta,
 * text-typography) — 32 px above and below, black text, bold h2 / h3 on their own scale,
 * underlined inline links. CSS only; several story-body article blocks may sit between
 * inline images (`inline-media column`).
 *
 * @ew-exempt video link — a media reference, rendered as the Wistia player (not text)
 */

const WISTIA = /^https:\/\/fast\.wistia\.(?:net|com)\/embed\/(?:iframe|medias)\/([a-z0-9]+)/i;

function decorateVideo(block, text) {
  const link = text.querySelector('a[href]');
  const id = link && (link.href.match(WISTIA) || [])[1];
  if (!id) return;
  const pad = document.createElement('div');
  pad.className = 'story-body-video';
  const wrap = document.createElement('div');
  wrap.className = 'story-body-video-frame';
  const embed = document.createElement('div');
  embed.className = `wistia_embed wistia_async_${id} videoFoam=true`;
  const fallback = document.createElement('a');
  fallback.href = link.href;
  fallback.textContent = link.textContent;
  embed.append(fallback);
  wrap.append(embed);
  pad.append(wrap);
  text.replaceChildren(pad);
  loadScript(`https://fast.wistia.com/embed/medias/${id}.jsonp`, { async: '' }).catch(() => {});
  loadScript('https://fast.wistia.net/assets/external/E-v1.js', { async: '' }).catch(() => {});
}

/**
 * Section style `video-expand` (additive, cluster-static-hubs / en-us-clients): the source's
 * experience fragment paints a mist band behind the video that widens from 78.62 % to the full
 * width as the reader scrolls past it (GSAP scaleX on .expanding-background-animation).
 * A presentational layer behind the player; no authored content.
 */
function expandBackdrop(block) {
  const back = document.createElement('div');
  back.className = 'story-body-backdrop';
  back.setAttribute('aria-hidden', 'true');
  block.prepend(back);
  const update = () => {
    const r = block.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight / 2 - r.top) / (r.height || 1)));
    back.style.transform = `scaleX(${0.7862 + (1 - 0.7862) * p})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .story-body-inner')) return; // re-entrant
  const text = document.createElement('div');
  text.className = 'story-body-text';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => text.append(...cell.children));
  });
  const inner = document.createElement('div');
  inner.className = 'story-body-inner';
  inner.append(text);
  block.replaceChildren(inner);
  if (block.classList.contains('video')) decorateVideo(block, text);
  if (block.classList.contains('video') && block.closest('.section.video-expand')) expandBackdrop(block);
}
