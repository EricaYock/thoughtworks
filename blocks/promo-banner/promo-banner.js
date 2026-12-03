/**
 * promo-banner — full-width image banner with a white panel (title, copy, chevron link);
 * the panel slides up from y = panelH + (bannerH − panelH) / 2 and, at >= 992px, the
 * background zooms 1.5 → 1, 0.9 s power1.out, when the banner's 22 % line crosses the
 * viewport centre; reversed on leave / leave-back (source GSAP timeline, prototype
 * js/motion.js). Decode tier: template-slotted.
 * Schema: stardust/eds-schema/index.json (section "promo-banner").
 *
 * Authoring (one row, cells classified by content): image (the background) |
 * h2 title, description paragraph(s), link paragraph (plain link — the block appends the
 * source's aria-hidden chevron glyph inside it).
 * @variants platform — program template insets (24 / 40x32 / 64x140 / 64x176 px)
 *   books — static archetype en-us-about-us (title + link, no description): the link
 *   underlines on hover (schema stardust/eds-schema/en-us-about-us.json)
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

function reveal(banner, panel, bg) {
  const desktop = window.matchMedia('(width >= 992px)');
  const DURATION = 900;
  const ease = (t) => 1 - (1 - t) * (1 - t); // power1.out
  let from = 0;
  let p = 0;
  let target = 0;
  let raf = 0;
  let t0 = 0;
  let p0 = 0;
  const measure = () => {
    from = panel.offsetHeight + (banner.offsetHeight - panel.offsetHeight) / 2;
  };
  const paint = () => {
    const e = ease(p);
    panel.style.transform = `translateY(${(from * (1 - e)).toFixed(2)}px)`;
    panel.style.visibility = p === 0 ? 'hidden' : '';
    bg.style.transform = desktop.matches ? `scale(${(1.5 - 0.5 * e).toFixed(4)})` : '';
  };
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / (Math.abs(target - p0) * DURATION || 1));
    p = p0 + (target - p0) * k;
    paint();
    raf = k < 1 ? requestAnimationFrame(tick) : 0;
  };
  const play = (to) => {
    if (to === target) return;
    target = to;
    p0 = p;
    t0 = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };
  const update = () => {
    const r = banner.getBoundingClientRect();
    play(r.top + r.height * 0.22 <= window.innerHeight / 2 && r.bottom > 0 ? 1 : 0);
  };
  measure();
  paint();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => {
    measure();
    paint();
    update();
  });
  update();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .promo-banner-panel')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const bg = document.createElement('div');
  bg.className = 'promo-banner-bg';
  const panel = document.createElement('div');
  panel.className = 'promo-banner-panel';
  const desc = document.createElement('div');
  desc.className = 'promo-banner-desc';
  const cta = document.createElement('div');
  cta.className = 'promo-banner-cta';
  let title = null;
  els.forEach((el) => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (img && !el.textContent.trim()) bg.append(img.closest('picture') || img);
    else if (/^H[1-6]$/.test(el.tagName) && !title) title = wrapNode(el, 'promo-banner-title');
    else if (isLinkPara(el)) cta.append(el);
    else desc.append(el);
  });
  const link = cta.querySelector('a[href]');
  if (link && !link.querySelector('.promo-banner-icon')) {
    // the source's chevron is a Material Symbols ligature inside the link (presentational)
    const icon = document.createElement('span');
    icon.className = 'promo-banner-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = 'chevron_right';
    link.append(icon);
  }
  [title, desc, cta].forEach((part) => {
    if (part && part.children.length) panel.append(part);
  });
  block.replaceChildren(bg, panel);
  reveal(block, panel, bg);
}
