/**
 * faq — heading over an accordion of questions (source cmp "FAQ", module-faq): each item a
 * question bar with a flamingo chevron; one click opens its answer (all closed at load, as
 * the source's dont-expand-first-by-default list). Decode tier: reconstructive.
 * Encoder: stardust/.work/rollout/cluster-static-company/encode.mjs (sibling tier, alumni).
 *
 * Authoring: optional heading row (h2 only), then one row per item: question paragraph |
 * answer (paragraphs, lists, links). Rows are classified by content, never by index.
 * EW7: the question stays the authored <p>, moved into a role=button wrapper (no <button>).
 * @variants pad-t | pad-b — section spacing
 *   | first-open (cluster-static-radar, radar-faq — source list without dont-expand-first):
 *   the first answer is open at load
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function toggle(item, bar) {
  const open = !item.classList.contains('expand');
  item.classList.toggle('expand', open);
  bar.setAttribute('aria-expanded', String(open));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .faq-inner')) return; // re-entrant
  const heading = el('div', 'faq-heading');
  const list = el('ul', 'faq-items');
  [...block.children].forEach((row, i) => {
    const cells = [...row.children].filter((c) => c.children.length || c.textContent.trim());
    if (!cells.length) return;
    const onlyHeading = cells.length === 1 && [...cells[0].children].every((c) => /^H[1-6]$/.test(c.tagName));
    if (onlyHeading && !list.children.length) {
      heading.append(...cells[0].children);
      return;
    }
    const [q, ...rest] = cells;
    const id = `faq-${i}`;
    const bar = el('div', 'faq-question', el('div', 'faq-question-text', ...q.children), el('span', 'faq-arrow'));
    bar.setAttribute('role', 'button');
    bar.setAttribute('tabindex', '0');
    bar.setAttribute('aria-expanded', 'false');
    bar.setAttribute('aria-controls', id);
    const answer = el('div', 'faq-answer');
    answer.id = id;
    rest.forEach((c) => answer.append(...c.children));
    const item = el('li', 'faq-item', bar, answer);
    bar.addEventListener('click', () => toggle(item, bar));
    bar.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(item, bar);
    });
    list.append(item);
  });
  const inner = el('div', 'faq-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(list);
  block.replaceChildren(inner);
  const first = list.querySelector('.faq-item');
  if (first && block.classList.contains('first-open')) {
    toggle(first, first.querySelector('.faq-question'));
  }
}
