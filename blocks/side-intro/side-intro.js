/**
 * side-intro — page intro: h1 title, description copy and a pair of buttons side by side
 * at >= 1440 (source cmp "side by side text with CTA"). Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-clients-retail-ecommerce.json (section "side-intro").
 *
 * Authoring (one cell; extra rows/cells are read in order): the heading (h1), copy
 * paragraphs (a U+200B paragraph is a deliberate blank line), then the CTA paragraphs —
 * bold link = primary (filled) button, italic link = secondary (outlined) button.
 * @variants block class: pad-b | pad-t (listing archetype insights) | lead — the listing
 *   template's description led by an h4 (source .text-typography h4: 18 / 24 px bold, its bold
 *   run black weight) and the copy paragraph on the source 24 / 27 px line box (CSS only).
 *   Schema: stardust/eds-schema/insights.json (section "side-intro").
 *   | follow — h2 title with only the bold CTA under it; italic arrow links and the
 *   "Follow us" line + :social-*: icon links side by side in the copy column (engineering).
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
const isCta = (el) => el.tagName === 'P' && el.querySelector('a[href]')
  && el.textContent.trim() === el.querySelector('a[href]').textContent.trim();

export default function decorate(block) {
  if (block.querySelector(':scope > .side-intro-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const title = wrap('side-intro-title');
  const desc = wrap('side-intro-desc');
  const ctas = wrap('side-intro-ctas');
  // variant `follow` (cluster-static-hubs, /en-us/engineering "Books by Thoughtworkers"): only
  // the bold (primary) link sits under the title; the italic arrow links and the "Follow us"
  // line + icon links stay in the copy column, grouped side by side
  const follow = block.classList.contains('follow');
  const links = wrap('side-intro-links');
  const social = wrap('side-intro-follow');
  els.forEach((el) => {
    if (isHeading(el) && !title.children.length) title.append(el);
    else if (follow && isCta(el) && !el.querySelector('strong, a.button.primary')
      && el.textContent.trim()) links.append(el);
    else if (isCta(el) && !(follow && !el.textContent.trim())) ctas.append(el);
    else if (follow && links.children.length) social.append(el);
    else desc.append(el);
  });
  if (links.children.length || social.children.length) {
    desc.append(wrap('side-intro-more', links, social));
    // the source's arrow links: a Material Symbols chevron (ligature, presentational EW4) on
    // site links, a pop-out glyph on external ones
    links.querySelectorAll('a[href]').forEach((a) => {
      if (a.querySelector('.side-intro-icon')) return;
      const external = new URL(a.href, window.location).hostname.replace(/^www\./, '')
        !== 'thoughtworks.com' && new URL(a.href, window.location).origin !== window.location.origin;
      const icon = document.createElement('span');
      icon.className = external ? 'side-intro-popout' : 'side-intro-icon';
      icon.setAttribute('aria-hidden', 'true');
      if (!external) icon.textContent = 'chevron_right';
      a.append(icon);
    });
  }
  const inner = wrap('side-intro-inner');
  if (title.children.length) inner.append(title);
  if (desc.children.length) inner.append(desc);
  if (ctas.children.length) inner.append(ctas);
  block.replaceChildren(inner);
}
