/**
 * icon-list — heading over icon cards (icon, title, hover CTA), a carousel below 1024
 * (transform 0.5 s ease-in-out, counter n/total) (source cmp "icon list with CTA").
 * Decode tier: reconstructive.
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json ("icon-list").
 *
 * Authoring: optional h2-only row = heading, then one row per card: icon image |
 * title paragraph, link paragraph (target = the card target, text = the CTA label).
 * The whole card is clickable through an overlay link; the CTA label is its visible text (EW6).
 * More than three cards (class `paged`, set from the content): the carousel also runs from
 * 1024, three cards per view, counter = last visible card (source "3/4").
 * @variants carousel (static archetype en-us-about-us, source iconListWithCTA with six
 *   cards; schema stardust/eds-schema/en-us-about-us.json, section "icon-list"): controls at
 *   every width, one / two / three cards per view below 768 / below 1024 / from 1024 px, one
 *   card per step, counter = last visible card | pad-t | pad-b — section spacing.
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

function button(label, icon) {
  const b = el('button', 'carousel-controls-btn', el('span', `carousel-controls-icon ${icon}`));
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.title = label;
  return b;
}

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  const link = row.querySelector('a[href]');
  const image = el('div', 'icon-list-image');
  const title = el('div', 'icon-list-title');
  const cta = el('div', 'icon-list-cta');
  els.forEach((e) => {
    const pic = e.tagName === 'PICTURE' || e.tagName === 'IMG' ? e : e.querySelector('picture, img');
    if (pic && !e.textContent.trim()) image.append(pic.closest('picture') || pic);
    else if (link && e.contains(link)) cta.append(e);
    else title.append(e);
  });
  const wrap = el('div', 'icon-list-wrap');
  if (link) {
    const overlay = el('a', 'icon-list-link');
    overlay.href = link.getAttribute('href');
    overlay.setAttribute('aria-label', link.textContent.trim());
    // EW6: the inner anchor's text becomes the visible CTA label
    const name = el('span', 'icon-list-cta-name', ...link.childNodes);
    const w = link.closest('em, strong');
    (w && w.textContent.trim() === link.textContent.trim() ? w : link).replaceWith(name);
    const chevron = el('span', 'material-symbols-outlined', 'chevron_right');
    chevron.setAttribute('aria-hidden', 'true');
    name.after(chevron);
    wrap.append(overlay);
  }
  wrap.append(image, title, cta);
  return el('li', 'icon-list-card', wrap);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  const heading = el('div', 'icon-list-heading');
  const list = el('ul', 'icon-list-cards');
  [...block.children].forEach((row) => {
    if (row.querySelector('img')) list.append(buildCard(row));
    else [...row.children].forEach((cell) => heading.append(...cell.children));
  });
  const cards = [...list.children];
  const current = el('span', 'carousel-controls-current', '1');
  const prev = button('Previous slide', 'prev');
  const next = button('Next slide', 'next');
  const controls = el('div', 'carousel-controls icon-list-controls', el(
    'div',
    'carousel-controls-nav',
    el('div', 'carousel-controls-count', current, '/', el('span', '', String(cards.length))),
    el('div', 'carousel-controls-buttons', prev, next),
  ));
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Icon list navigation');
  const inner = el('div', 'rgrid');
  if (heading.children.length) inner.append(heading);
  inner.append(el('div', 'icon-list-viewport', list), controls);
  block.replaceChildren(inner);
  const carousel = block.classList.contains('carousel');
  const paged = cards.length > 3;
  block.classList.toggle('paged', paged);
  const wide = window.matchMedia('(width >= 1024px)');
  const mid = window.matchMedia('(width >= 768px)');
  const perView = () => {
    if (carousel) {
      if (wide.matches) return 3;
      return mid.matches ? 2 : 1;
    }
    return paged && wide.matches ? 3 : 1;
  };
  const step = () => (carousel && cards[1]
    ? cards[1].offsetLeft - cards[0].offsetLeft
    : cards[0].getBoundingClientRect().width + 16);
  let i = 0;
  const go = (to) => {
    i = Math.max(0, Math.min(cards.length - perView(), to));
    list.style.transform = i || !carousel ? `translateX(${-step() * i}px)` : '';
    current.textContent = String(i + perView());
  };
  go(0);
  wide.addEventListener('change', () => go(0));
  mid.addEventListener('change', () => go(0));
  next.addEventListener('click', () => go(i + 1));
  prev.addEventListener('click', () => go(i - 1));
}
