/**
 * image-grid — "The faces at the forefront of technology innovation" (source cmp image grid
 * with CTA): a navy title panel set into a grid of square portraits. Desktop: the panel spans
 * three columns beside the first image, the other eight below (4 × 3); mobile: the first three
 * images, the panel, then the rest (3 per row). Decode tier: template-slotted.
 * Unit cluster-static-hubs (en-us-engineering).
 *
 * Authoring: a heading row (h2), then one image per row, in the source order (the first image
 * is the panel's neighbour). Optional link paragraph in the heading row = the panel CTA.
 * @variants pad-t | pad-b — section spacing.
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .image-grid-grid')) return; // re-entrant
  const grid = wrap('image-grid-grid');
  const panel = wrap('image-grid-panel');
  let n = 0;
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    const pic = row.querySelector('picture, img');
    if (pic && !row.textContent.trim()) {
      n += 1;
      grid.append(wrap(`image-grid-item${n <= 3 ? ' image-grid-lead' : ''}`, ...els));
    } else {
      panel.append(...els);
    }
  });
  grid.prepend(panel);
  block.replaceChildren(grid);
}
