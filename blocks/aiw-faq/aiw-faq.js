/**
 * aiw-faq — the AI/works FAQ (source cmp "faq-list"): a heading (pink emphasised first word)
 * over rounded question bars with a pink plus; a click opens the answer. The first four items
 * show; a "View more" row reveals the rest. Encoder: stardust/.work/rollout/cluster-static-hubs.
 *
 * Authoring: heading row (h2), one row per item (question paragraph | answer), and an optional
 * last one-cell row holding the "View more" label. Rows are classified by content.
 * EW7: the question stays the authored <p>, moved into a role=button wrapper (no <button>).
 */
const VISIBLE = 4;

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

function toggle(item, bar) {
  const open = !item.classList.contains('open');
  item.classList.toggle('open', open);
  bar.setAttribute('aria-expanded', String(open));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .aiw-faq-items')) return; // re-entrant
  const head = el('div', 'aiw-faq-head');
  const list = el('ul', 'aiw-faq-items');
  let more = null;
  [...block.children].forEach((row, i) => {
    const cells = [...row.children].filter((c) => c.children.length || c.textContent.trim());
    if (!cells.length) return;
    if (cells.length === 1 && cells[0].querySelector('h2')) {
      head.append(...cells[0].children);
      return;
    }
    if (cells.length === 1) {
      more = cells[0].querySelector('p') || cells[0];
      return;
    }
    const [qc, ...rest] = cells;
    const id = `aiw-faq-${i}`;
    const bar = el('div', 'aiw-faq-question', el('div', 'aiw-faq-question-text', ...qc.children), el('span', 'aiw-faq-icon'));
    bar.setAttribute('role', 'button');
    bar.tabIndex = 0;
    bar.setAttribute('aria-expanded', 'false');
    bar.setAttribute('aria-controls', id);
    const answer = el('div', 'aiw-faq-answer');
    answer.id = id;
    rest.forEach((c) => answer.append(...c.children));
    const item = el('li', 'aiw-faq-item', bar, answer);
    bar.addEventListener('click', () => toggle(item, bar));
    bar.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(item, bar);
    });
    list.append(item);
  });
  const parts = [head, list];
  if (more) {
    const extra = [...list.children].slice(VISIBLE);
    extra.forEach((it) => { it.hidden = true; });
    const btn = el('div', 'aiw-faq-more', more);
    btn.setAttribute('role', 'button');
    btn.tabIndex = 0;
    btn.setAttribute('aria-expanded', 'false');
    const reveal = () => {
      extra.forEach((it) => { it.hidden = false; });
      btn.setAttribute('aria-expanded', 'true');
      btn.hidden = true;
    };
    btn.addEventListener('click', reveal);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); }
    });
    parts.push(btn);
  }
  block.replaceChildren(...parts);
}
