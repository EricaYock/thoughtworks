/**
 * quote-carousel — "Our leaders vision": portrait + quote slides that peek right from
 * 1024 px; prev / next move the track one slide (transform 0.5 s, the source's
 * transition), the "current / total" counter follows and the index wraps (the source loops
 * through clone slides). From 1024 px the CTA link sits left of the controls; below it a
 * bordered CTA button follows the slides (source cmp "quote carousel", prototype
 * js/en-us-about-us.js). Decode tier: reconstructive (slides repeat).
 * Schema: stardust/eds-schema/en-us-about-us.json (section "quote-carousel").
 *
 * Authoring: optional one-cell row with the h2 heading, then one row per slide:
 *   portrait image | quote paragraph(s), bold name paragraph, position paragraph;
 *   then an optional one-cell row with the CTA link paragraph ("Meet all our leaders").
 * The mobile CTA is a presentational copy of the authored one (EW4, aria-hidden).
 * @ew-exempt UI labels of the generated controls (Previous / Next slide, counter digits)
 * @variants pad-t | pad-b — section spacing
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

function stripInstrumentation(node) {
  [node, ...node.querySelectorAll('[data-prose-index], [data-image-index]')].forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return node;
}

function button(label, icon) {
  const b = el('button', 'carousel-controls-btn', el('span', `carousel-controls-icon ${icon}`));
  b.type = 'button';
  b.setAttribute('aria-label', label);
  return b;
}

const isName = (e) => e.tagName === 'P' && !!e.querySelector('strong, b')
  && e.textContent.trim() === e.querySelector('strong, b').textContent.trim();

function chevron() {
  const icon = el('span', 'quote-carousel-icon', 'chevron_right');
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function buildSlide(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  const image = el('div', 'quote-slide-image');
  const quote = el('div', 'quote-slide-quote');
  const name = el('div', 'quote-slide-name');
  const position = el('div', 'quote-slide-position');
  els.forEach((e) => {
    const pic = e.tagName === 'PICTURE' || e.tagName === 'IMG' ? e : e.querySelector('picture, img');
    if (pic && !e.textContent.trim()) image.append(pic.closest('picture') || pic);
    else if (!name.children.length && isName(e)) name.append(e);
    else if (name.children.length) position.append(e);
    else quote.append(e);
  });
  const leader = el('div', 'quote-slide-leader', name, position);
  return el('li', 'quote-slide', image, el('div', 'quote-slide-content', quote, leader));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .quote-carousel-viewport')) return; // re-entrant
  const heading = el('div', 'quote-carousel-heading');
  const track = el('ul', 'quote-carousel-track');
  const cta = el('div', 'quote-carousel-cta');
  [...block.children].forEach((row) => {
    if (row.querySelector('img')) track.append(buildSlide(row));
    else if (row.querySelector('a[href]')) [...row.children].forEach((c) => cta.append(...c.children));
    else [...row.children].forEach((c) => heading.append(...c.children));
  });
  const slides = [...track.children];
  const current = el('span', 'carousel-controls-current', '1');
  const prev = button('Previous slide', 'prev');
  const next = button('Next slide', 'next');
  const controls = el('div', 'carousel-controls quote-carousel-controls', el(
    'div',
    'carousel-controls-nav',
    el('div', 'carousel-controls-count', current, '/', el('span', '', String(slides.length))),
    el('div', 'carousel-controls-buttons', prev, next),
  ));
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Quote carousel navigation');
  const viewport = el('div', 'quote-carousel-viewport', track);
  const nav = el('div', 'quote-carousel-nav');
  const link = cta.querySelector('a[href]');
  if (link) {
    link.append(chevron());
    nav.append(cta);
  }
  nav.append(controls);
  viewport.append(nav);
  if (link) {
    const copy = stripInstrumentation(cta.cloneNode(true));
    copy.className = 'quote-carousel-mobile-cta';
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    viewport.append(copy);
  }
  block.replaceChildren(...(heading.children.length ? [heading] : []), viewport);
  let i = 0;
  const pitch = () => slides[0].getBoundingClientRect().width
    + parseFloat(getComputedStyle(track).columnGap || 0);
  const go = (to) => {
    i = (to + slides.length) % slides.length;
    track.style.transform = i ? `translateX(${-pitch() * i}px)` : '';
    current.textContent = String(i + 1);
  };
  next.addEventListener('click', () => go(i + 1));
  prev.addEventListener('click', () => go(i - 1));
  window.addEventListener('resize', () => go(i));
}
