/**
 * news-carousel — "What's new?" content carousel: slides peek right, auto-advance every 6 s
 * once the block's top crosses 70 % of the viewport, transform 1 s ease-in-out, pause/play
 * toggle and prev/next with a "current / total" counter (source cmp "content carousel";
 * values lifted from the source clientlib, prototype js/motion.js).
 * Schema: stardust/eds-schema/index.json (section "news-carousel"). Decode tier: reconstructive.
 *
 * Section head: author the carousel heading ("What's new?") as default content in the same
 * section, before the block — styled in place via .news-carousel-container.
 * Authoring: one row per slide (cells read in order, classified by content):
 *   - image
 *   - tag paragraph (before the heading), h2/h3 slide title, description paragraph(s),
 *     link paragraph (italic link = arrow link)
 * Optional block head: a first row holding only a heading (no image, no link) is kept above
 * the carousel as its heading (.news-carousel-heading) instead of a section head.
 * @variants list — the listing template's content carousel (archetype insights, schema
 *   stardust/eds-schema/insights.json, section "news-carousel"): heading in the block, Inter
 *   heading and slide titles, the 24 / 32 px / 10 % insets, list text stack (CSS only)
 *   | pad-t | pad-b — section spacing.
 *   `quote` (with `list`; listing sibling perspectives): image-and-text quote slides —
 *   headshot | h2 quote, author paragraph, arrow link; the slide height is the text's (CSS only).
 */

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

function buildSlide(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  if (!els.length) return null;
  const li = document.createElement('li');
  li.className = 'news-slide';
  const media = document.createElement('div');
  media.className = 'news-slide-media';
  const text = document.createElement('div');
  text.className = 'news-slide-text';
  const tag = document.createElement('div');
  tag.className = 'news-slide-tag';
  const desc = document.createElement('div');
  desc.className = 'news-slide-desc';
  const cta = document.createElement('div');
  cta.className = 'news-slide-cta';
  let title = null;
  els.forEach((el) => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (img && !el.textContent.trim()) {
      media.append(img.closest('picture') || img);
    } else if (/^H[1-6]$/.test(el.tagName) && !title) {
      title = wrapNode(el, 'news-slide-title');
    } else if (isLinkPara(el)) {
      cta.append(el);
    } else if (!title) {
      tag.append(el);
    } else {
      desc.append(el);
    }
  });
  if (tag.children.length) text.append(tag);
  if (title) text.append(title);
  if (desc.children.length) text.append(desc);
  if (cta.children.length) text.append(cta);
  if (media.children.length) li.append(media);
  li.append(text);
  return li;
}

function button(kind, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'carousel-controls-btn';
  b.setAttribute('aria-label', label);
  b.title = label;
  const icon = document.createElement('span');
  icon.className = `carousel-controls-icon ${kind}`;
  b.append(icon);
  return b;
}

function onTrigger(el, ratio, fn) {
  const check = () => {
    if (el.getBoundingClientRect().top <= window.innerHeight * ratio) {
      window.removeEventListener('scroll', check);
      fn();
    }
  };
  window.addEventListener('scroll', check, { passive: true });
  check();
}

// arrow links: the source draws the arrow as an element after a space (span.cta-arrow);
// an empty presentational span inside the anchor — the authored text is untouched
function addArrows(root) {
  root.querySelectorAll('a.button.secondary, a.button.accent').forEach((a) => {
    if (a.querySelector('.cta-arrow')) return;
    // the source's label span (presentation refinement inside the authored link, EW2)
    const name = document.createElement('span');
    name.className = 'cta-name';
    name.append(...a.childNodes);
    a.append(name);
    const arrow = document.createElement('span');
    arrow.className = 'cta-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .news-carousel-viewport')) return; // re-entrant
  const track = document.createElement('ul');
  track.className = 'news-carousel-track';
  let head = null;
  [...block.children].forEach((row) => {
    if (!head && !track.children.length && !row.querySelector('img, a[href]')
      && row.querySelector('h1, h2, h3, h4, h5, h6')) {
      head = document.createElement('div');
      head.className = 'news-carousel-heading';
      [...row.children].forEach((cell) => head.append(...cell.children));
      return;
    }
    const slide = buildSlide(row);
    if (slide) track.append(slide);
  });
  const slides = [...track.children];
  const viewport = document.createElement('div');
  viewport.className = 'news-carousel-viewport';
  viewport.append(track);

  const controls = document.createElement('div');
  controls.className = 'carousel-controls counter';
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Carousel controls');
  const pauseBtn = button('pause', 'Pause carousel');
  const prevBtn = button('prev', 'Previous slide');
  const nextBtn = button('next', 'Next slide');
  const nav = document.createElement('div');
  nav.className = 'carousel-controls-nav';
  const count = document.createElement('div');
  count.className = 'carousel-controls-count';
  const current = document.createElement('span');
  current.className = 'carousel-controls-current';
  current.textContent = '1';
  const total = document.createElement('span');
  total.textContent = String(slides.length);
  count.append(current, '/', total);
  const buttons = document.createElement('div');
  buttons.className = 'carousel-controls-buttons';
  buttons.append(prevBtn, nextBtn);
  nav.append(count, buttons);
  controls.append(pauseBtn, nav);
  block.replaceChildren(...(head ? [head] : []), viewport, controls);
  addArrows(block);
  if (slides.length < 2) {
    controls.hidden = true;
    return;
  }

  let i = 0;
  let timer = 0;
  let paused = false;
  let started = false;
  const pitch = () => slides[0].getBoundingClientRect().width
    + parseFloat(getComputedStyle(track).columnGap || 0);
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    track.style.transition = 'transform 1s ease-in-out';
    track.style.transform = `translateX(${-i * pitch()}px)`;
    current.textContent = String(i + 1);
  };
  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!paused) go(i + 1);
    }, 6000);
  };
  const stopAuto = () => {
    clearInterval(timer);
    timer = 0;
  };
  const pause = (p) => {
    paused = p;
    controls.classList.toggle('paused', p);
    const label = p ? 'Play carousel' : 'Pause carousel';
    pauseBtn.setAttribute('aria-label', label);
    pauseBtn.title = label;
  };
  onTrigger(block, 0.7, () => {
    started = true;
    start();
  });
  track.addEventListener('mouseover', stopAuto);
  track.addEventListener('mouseout', () => {
    if (started && !paused) start();
  });
  pauseBtn.addEventListener('click', () => {
    pause(!paused);
    if (!paused && started) start();
  });
  nextBtn.addEventListener('click', () => {
    pause(true);
    go(i + 1);
  });
  prevBtn.addEventListener('click', () => {
    pause(true);
    go(i - 1);
  });
  window.addEventListener('resize', () => {
    track.style.transition = 'none';
    track.style.transform = `translateX(${-i * pitch()}px)`;
  });
}
