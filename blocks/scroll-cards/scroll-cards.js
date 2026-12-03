/**
 * scroll-cards — "Our capabilities across …" (source cmp multi-card auto scroll): a section
 * heading over a row of image cards; while the reader scrolls through the block the row is
 * pinned (sticky) and slides left, as the source's GSAP pin does (its spacer adds 1512 px).
 * Decode tier: reconstructive. Unit cluster-static-hubs (en-us-what-we-do).
 *
 * Authoring, rows classified by content:
 *   heading-only row (no image, no link) = the section heading
 *   any other row = one card: image | h3 title, link paragraph — the whole white panel becomes
 *   the link (EW6), the link text its arrow label
 * @variants pad-t | pad-b — section spacing.
 * @ew-exempt progress indicator — presentational lines, one per card (no text)
 */

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  if (!els.length) return null;
  const card = document.createElement('div');
  card.className = 'scroll-cards-card';
  const media = document.createElement('div');
  media.className = 'scroll-cards-media';
  const body = document.createElement('div');
  body.className = 'scroll-cards-body';
  els.forEach((el) => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (img && !el.textContent.trim()) media.append(el);
    else body.append(el);
  });
  // EW6 card-as-link: the source's white panel is the link; the authored link's href moves to
  // the panel and the inner anchor is unwrapped (its text nodes stay in place, as the label)
  const link = body.querySelector('a[href]');
  if (link) {
    const panel = document.createElement('a');
    panel.className = 'scroll-cards-body';
    panel.href = link.href;
    const label = document.createElement('span');
    label.className = 'scroll-cards-label';
    label.append(...link.childNodes);
    link.replaceWith(label);
    panel.append(...body.childNodes);
    if (media.children.length) card.append(media);
    card.append(panel);
    return card;
  }
  if (media.children.length) card.append(media);
  card.append(body);
  return card;
}

function addArrows(root) {
  root.querySelectorAll('.scroll-cards-label').forEach((label) => {
    if (label.querySelector('.cta-arrow')) return;
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    label.append(arrow);
  });
}

// the pin run equals the row's overflow — the track width beyond the inset column (the
// source spacer: 1512 px at 1440, 2280 px at 360); the block keeps that much extra height
function shiftOf(track) {
  const vp = track.parentElement;
  const inset = parseFloat(getComputedStyle(vp).paddingLeft) || 0;
  return Math.max(0, track.scrollWidth - (vp.clientWidth - 2 * inset));
}

function pin(block, stage, track, lines) {
  const size = () => block.style.setProperty('--scroll-cards-run', `${shiftOf(track)}px`);
  const update = () => {
    const run = shiftOf(track);
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const p = run > 0
      ? Math.min(1, Math.max(0, (top - stage.parentElement.getBoundingClientRect().top - 60)
        / run)) : 0;
    track.style.transform = `translateX(${-p * run}px)`;
    const active = Math.min(lines.length - 1, Math.round(p * (lines.length - 1)));
    lines.forEach((l, i) => l.classList.toggle('active', i === active));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => { size(); update(); });
  track.querySelectorAll('img').forEach((img) => img.addEventListener('load', size));
  size();
  update();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .scroll-cards-stage')) return; // re-entrant
  const stage = document.createElement('div');
  stage.className = 'scroll-cards-stage';
  const viewport = document.createElement('div');
  viewport.className = 'scroll-cards-viewport';
  const track = document.createElement('div');
  track.className = 'scroll-cards-track';
  let head = null;
  [...block.children].forEach((row) => {
    if (!head && !row.querySelector('img, a[href]') && row.querySelector('h1, h2, h3, h4')) {
      head = document.createElement('div');
      head.className = 'scroll-cards-head';
      [...row.children].forEach((cell) => head.append(...cell.children));
      return;
    }
    const card = buildCard(row);
    if (card) track.append(card);
  });
  viewport.append(track);
  const indicator = document.createElement('div');
  indicator.className = 'scroll-cards-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  const lines = [...track.children].map(() => {
    const l = document.createElement('span');
    indicator.append(l);
    return l;
  });
  if (head) stage.append(head);
  stage.append(viewport, indicator);
  block.replaceChildren(stage);
  addArrows(block);
  pin(block, stage, track, lines);
}
