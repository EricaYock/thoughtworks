/**
 * sub-header — black band under the site header naming the page family, with an optional
 * primary button on the right (source cmp "subheader": "Technology Radar Vol 35" + Download,
 * "P/S:HLWD"). Decode tier: template-slotted.
 * Encoder: stardust/.work/rollout/cluster-static-radar/encode.mjs (static siblings).
 *
 * Authoring (one cell): the title paragraph, then optionally a bold-link paragraph (button).
 */

function wrap(className, ...nodes) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...nodes);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .sub-header-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const title = wrap('sub-header-title');
  const cta = wrap('sub-header-cta');
  els.forEach((node) => {
    if (node.querySelector('strong a, em a, a.button')) cta.append(node);
    else title.append(node);
  });
  const inner = wrap('sub-header-inner', title);
  if (cta.children.length) inner.append(cta);
  block.replaceChildren(inner);
}
