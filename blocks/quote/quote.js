/**
 * quote — pull quote with a jade rule, the speaker's name and role, and an arrow link
 * (source cmp "quote", without image). Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "quote").
 *
 * Authoring (one cell; extra rows/cells are read in order): the quote paragraph (or a
 * blockquote), the speaker's name paragraph, the role paragraph, then the CTA paragraph
 * (italic link = arrow link). Quotation marks are drawn by CSS, not authored.
 * @variants block class: pad-b | image (cluster-article siblings, source quote with image): an
 *   image-only paragraph (the speaker's headshot) is moved into a media cell beside the text,
 *   shown from 992 px (below it the source shows the quote without the image).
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
  if (block.querySelector(':scope > .quote-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const quote = wrap('quote-quote');
  const name = wrap('quote-name');
  const role = wrap('quote-role');
  const cta = wrap('quote-cta');
  const media = wrap('quote-media');
  els.forEach((el) => {
    if (el.querySelector('picture, img') && !el.textContent.trim()) media.append(el);
    else if (isCta(el)) cta.append(el);
    else if (!quote.children.length || el.tagName === 'BLOCKQUOTE') quote.append(el);
    else if (!name.children.length) name.append(el);
    else role.append(el);
  });
  const text = wrap('quote-text', quote);
  const author = wrap('quote-author');
  [name, role].forEach((w) => {
    if (w.children.length) author.append(w);
  });
  if (author.children.length) text.append(author);
  if (cta.children.length) text.append(cta);
  const grid = media.children.length ? wrap('quote-grid', media, text) : wrap('quote-grid', text);
  block.replaceChildren(wrap('quote-inner', grid));
}
