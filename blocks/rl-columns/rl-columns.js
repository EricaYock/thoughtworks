/**
 * rl-columns — the AI Research Labs two-column text band (source cmp "textblock",
 * research.thoughtworks.com): two columns of h3 + copy split by a hairline on the mist band;
 * variant `dark` is the navy band with white type and no rule.
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite RL branch).
 *
 * Authoring: one row, one cell per column (optional h3, paragraphs; a paragraph holding only
 * U+200B is a deliberate blank line). @variants dark
 */
export default function decorate(block) {
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.classList.add('rl-columns-row');
    [...row.children].forEach((c) => c.classList.add('rl-columns-col'));
  });
}
