/**
 * profiles — heading over a grid of people cards (source cmp "collection of profiles":
 * portrait, name with arrow, designation; the whole card links to the profile page).
 * Decode tier: reconstructive (classified by content, never by row index).
 *
 * Authoring: optional heading row (h2), then one row per person: portrait image | name
 * paragraph (linked to the profile) + designation paragraph.
 * Card-as-link (EW6): the name link's href moves to the card anchor; the inner anchor is
 * unwrapped so its authored text stays in place.
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .profiles-inner')) return; // re-entrant
  const heading = el('div', 'profiles-heading');
  const grid = el('ul', 'profiles-grid');
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    const pic = els.find((e) => e.querySelector('img') || e.tagName === 'PICTURE');
    if (!pic) {
      heading.append(...els);
      return;
    }
    const text = els.filter((e) => e !== pic);
    const link = text.map((e) => e.querySelector('a[href]')).find(Boolean);
    const name = text.find((e) => e.querySelector('a[href]')) || text[0];
    const rest = text.filter((e) => e !== name);
    const card = el(link ? 'a' : 'div', 'profiles-card');
    if (link) {
      card.href = link.href;
      link.replaceWith(...link.childNodes);
    }
    const arrow = el('span', 'profiles-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    const nameBox = el('div', 'profiles-name');
    if (name) nameBox.append(name, arrow);
    card.append(
      el('div', 'profiles-image', pic),
      el('div', 'profiles-details', el('div', 'profiles-upper', nameBox, el('div', 'profiles-role', ...rest))),
    );
    grid.append(el('li', 'profiles-item', card));
  });
  const inner = el('div', 'profiles-inner');
  if (heading.children.length) inner.append(heading);
  inner.append(grid);
  block.replaceChildren(inner);
}
