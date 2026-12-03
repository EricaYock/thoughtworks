/**
 * outcome-cards — section heading over a row of mist cards with accent bars (source cmp
 * "outcome cards"). Decode tier: reconstructive (the cards are the repeat group).
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "outcome-cards").
 *
 * Authoring: an optional one-cell heading row (h2 only), then one row per card: h2 title,
 * optional blank heading line (U+200B), copy paragraph(s). The accent bar colour
 * alternates per card.
 * @variants block class: pad-b
 */

function wrap(tag, className, ...nodes) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(...nodes);
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .outcome-cards-inner')) return; // re-entrant
  const heading = wrap('div', 'outcome-cards-heading');
  const grid = wrap('div', 'outcome-cards-grid');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (!els.length) return;
    const headingOnly = els.length === 1 && /^H[1-6]$/.test(els[0].tagName);
    if (headingOnly && !grid.children.length && !heading.children.length) {
      heading.append(...els);
    } else {
      grid.append(wrap('article', 'outcome-card', wrap('div', 'outcome-card-body', ...els)));
    }
  });
  const inner = wrap('div', 'outcome-cards-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  block.replaceChildren(inner);
}
