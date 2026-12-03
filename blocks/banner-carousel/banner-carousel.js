/**
 * banner-carousel — wide banner image over a navy CTA panel and a manual text carousel
 * (source cmp "content carousel with CTA and banner"). Slides move by whole widths, 0.8 s
 * power1.out; prev is disabled on the first slide, next on the last; counter n/total.
 * Decode tier: template-slotted (banner + CTA) + reconstructive (slides).
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json ("banner-carousel" ×2).
 *
 * Authoring, rows classified by content: optional h2-only row = section heading (adds the
 * titled spacing) | image-only row = banner | row with a link paragraph = CTA panel (h3 title,
 * bold-link button) | every other row = one slide (h4 title, description paragraph(s)).
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

function button(label, icon) {
  const b = document.createElement('button');
  b.className = 'carousel-controls-btn';
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.title = label;
  const s = document.createElement('span');
  s.className = `carousel-controls-icon ${icon}`;
  b.append(s);
  return b;
}

function motion(slides, prevBtn, nextBtn, current) {
  let i = 0;
  let from = 0;
  let raf = 0;
  const ease = (t) => 1 - (1 - t) * (1 - t);
  const paint = (x) => slides.forEach((s) => {
    s.style.transform = `translateX(${-x * 100}%)`;
  });
  const go = (to) => {
    if (to < 0 || to >= slides.length) return;
    const x0 = from;
    const t0 = performance.now();
    cancelAnimationFrame(raf);
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 800);
      from = x0 + (to - x0) * ease(k);
      paint(from);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    slides[i].setAttribute('aria-hidden', 'true');
    i = to;
    slides[i].removeAttribute('aria-hidden');
    current.textContent = String(i + 1);
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === slides.length - 1;
  };
  prevBtn.disabled = true;
  nextBtn.disabled = slides.length < 2;
  nextBtn.addEventListener('click', () => go(i + 1));
  prevBtn.addEventListener('click', () => go(i - 1));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  const heading = wrap('banner-carousel-heading');
  const banner = wrap('banner-carousel-banner');
  const cta = wrap('banner-carousel-cta');
  const track = document.createElement('ul');
  track.className = 'banner-carousel-track';
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (!els.length) return;
    const text = els.filter((el) => el.textContent.trim());
    const link = els.find((el) => el.tagName === 'P' && el.querySelector('a[href]'));
    if (!text.length && els.some((el) => el.querySelector('img') || el.tagName === 'PICTURE')) {
      els.forEach((el) => banner.append(el.closest('picture') || el.querySelector('picture') || el));
    } else if (els.length === 1 && els[0].tagName === 'H2') {
      heading.append(els[0]);
    } else if (link) {
      const title = wrap('banner-carousel-cta-title');
      const btn = wrap('banner-carousel-cta-btn');
      els.forEach((el) => (el === link ? btn : title).append(el));
      cta.append(title, btn);
    } else {
      const li = document.createElement('li');
      li.className = 'banner-carousel-slide';
      const title = wrap('banner-carousel-slide-title');
      const desc = wrap('banner-carousel-slide-desc');
      els.forEach((el) => (/^H[1-6]$/.test(el.tagName) && !title.children.length ? title : desc).append(el));
      li.append(title, desc);
      track.append(li);
    }
  });
  const slides = [...track.children];
  slides.slice(1).forEach((s) => s.setAttribute('aria-hidden', 'true'));
  const current = document.createElement('span');
  current.className = 'carousel-controls-current';
  current.textContent = '1';
  const total = document.createElement('span');
  total.textContent = String(slides.length);
  const prevBtn = button('Previous slide', 'prev');
  const nextBtn = button('Next slide', 'next');
  const controls = wrap('carousel-controls', wrap(
    'carousel-controls-nav',
    wrap('carousel-controls-count', current, '/', total),
    wrap('carousel-controls-buttons', prevBtn, nextBtn),
  ));
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Carousel controls');
  const carousel = wrap('banner-carousel-carousel', wrap('banner-carousel-slides', track), controls);
  const inner = wrap('rgrid');
  if (heading.children.length) {
    inner.append(heading);
    block.classList.add('titled');
  }
  if (banner.children.length) inner.append(banner);
  inner.append(wrap('banner-carousel-lower', cta, carousel));
  block.replaceChildren(inner);
  motion(slides, prevBtn, nextBtn, current);
}
