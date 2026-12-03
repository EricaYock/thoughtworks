/**
 * statement — left-aligned statement copy with a button beside it from 1024 px (source cmp
 * "text with CTA", left aligned). Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (sections "statement").
 *
 * Authoring (one cell; extra rows/cells are read in order): the statement (any heading or
 * paragraph; bold runs stay bold), then the CTA paragraph (bold link = primary button).
 * @variants block class: flush (no bottom padding) | pad-b
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

const isCta = (el) => el.tagName === 'P' && el.querySelector('a[href]')
  && el.textContent.trim() === el.querySelector('a[href]').textContent.trim();

export default function decorate(block) {
  if (block.querySelector(':scope > .statement-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const text = wrap('statement-text');
  const cta = wrap('statement-cta');
  els.forEach((el) => (isCta(el) ? cta : text).append(el));
  const inner = wrap('statement-inner', text);
  if (cta.children.length) inner.append(cta);
  block.replaceChildren(inner);
}
