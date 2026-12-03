/**
 * aiw-logos — the AI/works partner logos beside a heading and link (source cmp
 * "logo-carousel-with-text"): logos on white tiles, four at a time in a 2 × 2 grid, the dots
 * switch between the sets of four.
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite AIW branch).
 *
 * Authoring: one cell of logo images (any count; grouped by four), one cell with the h2 (an
 * emphasised line is the pink accent line) and the link paragraph. Classified by content.
 */
function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

/** the source's arrow-link chevron: a Material Symbols ligature (presentational) */
function chevron(cls) {
  const icon = document.createElement('span');
  icon.className = cls;
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = 'chevron_right';
  return icon;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .aiw-logos-inner')) return; // re-entrant
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const text = cells.find((c) => c.querySelector('h2, h3')) || el('div');
  const pics = cells.filter((c) => c !== text).flatMap((c) => [...c.querySelectorAll('picture, img')]
    .filter((p) => p.tagName === 'PICTURE' || !p.closest('picture')));
  const grids = [];
  pics.forEach((p, i) => {
    if (i % 4 === 0) grids.push(el('div', 'aiw-logos-grid'));
    grids[grids.length - 1].append(el('div', 'aiw-logos-card', p));
  });
  const dots = el('div', 'aiw-logos-dots');
  const show = (n) => {
    grids.forEach((g, i) => { g.hidden = i !== n; });
    [...dots.children].forEach((d, i) => d.classList.toggle('active', i === n));
  };
  if (grids.length > 1) {
    grids.forEach((g, i) => {
      const d = el('button', 'aiw-logos-dot');
      d.type = 'button';
      d.setAttribute('aria-label', `Go to partnership logo group ${i + 1}`);
      d.addEventListener('click', () => show(i));
      dots.append(d);
    });
  }
  text.className = 'aiw-logos-content';
  text.querySelectorAll('p > a[href]').forEach((a) => {
    a.parentElement.classList.add('aiw-logos-cta');
    if (!a.querySelector('.aiw-logos-icon')) a.append(chevron('aiw-logos-icon'));
  });
  const logos = el('div', 'aiw-logos-group', ...grids, dots);
  block.replaceChildren(el('div', 'aiw-logos-inner', logos, text));
  show(0);
}
