/**
 * image-tiles — heading over a grid of linked image tiles (source cmp "image tiles";
 * partner badges). Decode tier: reconstructive.
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json ("image-tiles").
 *
 * Authoring: optional h2-only row = heading, then one row per tile: a linked image
 * (link around the image; the image alt names the tile).
 * @variants pad-t (section padding above) | badges — each tile's content sits in a tile box
 *   (source .cmp-image-tile__wrapper; industry template partner badges)
 *   | awards (cluster-static-company, en-us-careers; source image tiles "six-images" in a
 *   navigation track): each row is image [linked] | caption paragraph; one row of 15:13
 *   tiles with captions (2 / 3 / 6 per view), prev / next step a view (transform 1 s
 *   ease-in-out), controls right-aligned under the track.
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function navButton(kind, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'carousel-controls-btn';
  b.setAttribute('aria-label', label);
  b.append(el('span', `carousel-controls-icon ${kind}`));
  return b;
}

// awards: one-row track paged by the visible view (source image tile navigation)
function awards(inner, grid) {
  const viewport = el('div', 'image-tiles-viewport', grid);
  const prev = navButton('prev', 'Previous slide');
  const next = navButton('next', 'Next slide');
  const controls = el('div', 'carousel-controls', el('div', 'carousel-controls-nav', prev, next));
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Image tiles navigation');
  inner.append(viewport, controls);
  let offset = 0;
  const max = () => Math.max(0, grid.scrollWidth - viewport.clientWidth);
  const step = () => {
    const item = grid.querySelector('.image-tiles-item');
    if (!item) return viewport.clientWidth;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const per = Math.max(1, Math.round((viewport.clientWidth + gap) / (item.offsetWidth + gap)));
    return per * (item.offsetWidth + gap);
  };
  const move = (dir) => {
    offset = Math.min(max(), Math.max(0, offset + dir * step()));
    grid.style.transform = `translateX(-${offset}px)`;
    prev.disabled = offset <= 0;
    next.disabled = offset >= max() - 1;
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  window.addEventListener('resize', () => move(0));
  prev.disabled = true;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  const heading = el('div', 'image-tiles-heading');
  const grid = el('ul', 'image-tiles-grid');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (row.querySelector('img')) {
      const li = block.classList.contains('badges')
        ? el('li', 'image-tiles-item', el('div', 'image-tiles-tile', ...els))
        : el('li', 'image-tiles-item', ...els);
      const a = li.querySelector('a[href]');
      const img = li.querySelector('img');
      if (a && img && !a.getAttribute('aria-label')) a.setAttribute('aria-label', img.alt);
      grid.append(li);
    } else if (els.length) {
      heading.append(...els);
    }
  });
  const inner = el('div', 'rgrid');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  block.replaceChildren(inner);
  if (block.classList.contains('awards')) awards(inner, grid);
}
