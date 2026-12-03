/**
 * aiw-milestones — "Fast start, strong finish" (source cmp "milestone-section", /en-us/ai/works):
 * an intro (h2 with a pink emphasised end, paragraph), then a rounded panel of milestone rows —
 * an image band with a big label ("3 Days") beside a dark tab holding the bold step name and
 * its description. Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs.
 *
 * Authoring: an intro row (h2 + paragraph), then one row per milestone: image | label paragraph
 * | paragraph whose bold run is the step name and the rest its description. Classified by
 * content (picture / single short paragraph / paragraph with bold).
 */
function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .aiw-milestones-grid')) return; // re-entrant
  const intro = el('div', 'aiw-milestones-intro');
  const grid = el('div', 'aiw-milestones-grid');
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1 && cells[0].querySelector('h2')) {
      intro.append(...cells[0].children);
      return;
    }
    const media = cells.find((c) => c.querySelector('picture, img'));
    const body = cells.find((c) => c !== media && c.querySelector('strong'));
    const label = cells.find((c) => c !== media && c !== body);
    const image = el('div', 'aiw-milestones-image');
    if (media) image.append(...media.querySelectorAll('picture, img'));
    if (label) {
      const lp = label.querySelector('p') || label;
      lp.classList.add('aiw-milestones-label');
      image.append(lp);
    }
    const text = el('div', 'aiw-milestones-body');
    if (body) {
      const p = body.querySelector('p') || body;
      const strong = p.querySelector('strong');
      // the description after the bold step name gets its own span (6 px gap on the source)
      if (strong) {
        const rest = [...p.childNodes].filter((n) => n !== strong);
        const span = el('span', 'aiw-milestones-desc', ...rest);
        p.append(span);
      }
      text.append(p);
    }
    grid.append(el('div', 'aiw-milestones-card', image, text));
  });
  block.replaceChildren(intro, grid);
}
