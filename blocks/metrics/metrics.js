/**
 * metrics — side-by-side copy and a list of headline figures (source "text with metrics").
 * Decode tier: reconstructive (the figures are the repeat group).
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json (section "metrics").
 *
 * Authoring: a one-cell row of copy paragraphs (an empty paragraph is a deliberate spacer
 * line), then one row per figure: value | description. Figure colours cycle flamingo,
 * turmeric, jade.
 * @variants titled (static archetype en-us-about-us, source sideBySideTextWithMetrics
 *   titled; schema stardust/eds-schema/en-us-about-us.json, sections "side-metrics"):
 *   the copy cell starts with an h2 title (kept above both columns); a bold-link paragraph
 *   in the copy is the CTA button (under the copy from 1024 px, under the figures below
 *   it); a one-cell row after the figures is the italic caption under them; the 4th
 *   figure is amethyst.
 *   `plain` (with `titled`): ink figure values. | pad-t | pad-b — section spacing.
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

const contentOf = (cell) => (cell.children.length ? [...cell.children] : [...cell.childNodes]);

const isCta = (el) => el.tagName === 'P'
  && !!el.querySelector('a.button.primary, strong a[href], b a[href]')
  && el.textContent.trim() === el.querySelector('a[href]').textContent.trim();

// presentational copy of an authored CTA (the source renders the button twice)
function stripInstrumentation(el) {
  [el, ...el.querySelectorAll('[data-prose-index], [data-image-index]')].forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return el;
}

function decorateTitled(block) {
  const title = wrap('metrics-title');
  const text = wrap('metrics-text');
  const list = wrap('metrics-list');
  const caption = wrap('metrics-caption');
  const cta = wrap('metrics-cta desktop');
  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((c) => c.textContent.trim() || c.children.length);
    if (cells.length >= 2) {
      const item = wrap('metrics-item', wrap('metrics-value', ...contentOf(cells[0])), wrap('metrics-desc'));
      cells.slice(1).forEach((c) => item.lastChild.append(...contentOf(c)));
      list.append(item);
    } else if (cells.length === 1 && list.children.length) {
      caption.append(...contentOf(cells[0]));
    } else if (cells.length === 1) {
      contentOf(cells[0]).forEach((el) => {
        if (/^H[1-6]$/.test(el.tagName) && !title.children.length) title.append(el);
        else if (el.nodeType === 1 && isCta(el)) cta.append(el);
        else text.append(el);
      });
    }
  });
  list.setAttribute('role', 'list');
  [...list.children].forEach((item) => item.setAttribute('role', 'listitem'));
  const aside = wrap('metrics-aside', list);
  if (caption.childNodes.length) aside.append(caption);
  if (cta.children.length) {
    text.append(cta);
    const mobile = wrap('metrics-cta mobile', stripInstrumentation(cta.firstElementChild.cloneNode(true)));
    mobile.setAttribute('aria-hidden', 'true');
    mobile.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    aside.append(mobile);
  }
  const inner = wrap('metrics-inner');
  if (title.children.length) inner.append(title);
  inner.append(wrap('metrics-wrap', text, aside));
  block.replaceChildren(wrap('rgrid', inner));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  if (block.classList.contains('titled')) {
    decorateTitled(block);
    return;
  }
  const text = wrap('metrics-text');
  const list = wrap('metrics-list');
  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((c) => c.textContent.trim() || c.children.length);
    if (cells.length >= 2) {
      const item = wrap('metrics-item', wrap('metrics-value', ...contentOf(cells[0])), wrap('metrics-desc'));
      cells.slice(1).forEach((c) => item.lastChild.append(...contentOf(c)));
      list.append(item);
    } else if (cells.length === 1) {
      text.append(...contentOf(cells[0]));
    }
  });
  list.setAttribute('role', 'list');
  [...list.children].forEach((item) => item.setAttribute('role', 'listitem'));
  block.replaceChildren(wrap('rgrid', wrap('metrics-inner', text, list)));
}
