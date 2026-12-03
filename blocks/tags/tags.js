/**
 * tags — the story's topic tags as grey pills (source cmp "tags", aria "Secondary navigation").
 * Decode tier: template-slotted. Schema: stardust/eds-schema/en-us-clients-porsche.json.
 *
 * Authoring (one cell): a bulleted list of links, one per tag. Link paragraphs instead of a
 * list are gathered into one list (the paragraphs move as authored).
 * @variants flush — directly under the back row, no top padding (article template; CSS only).
 */

export default function decorate(block) {
  if (block.querySelector(':scope > nav.tags-list')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const nav = document.createElement('nav');
  nav.className = 'tags-list';
  nav.setAttribute('aria-label', 'Secondary navigation');
  const list = els.find((e) => e.tagName === 'UL');
  if (list) nav.append(list);
  const loose = els.filter((e) => e !== list && e.querySelector('a[href]'));
  if (loose.length) {
    const ul = list || document.createElement('ul');
    loose.forEach((p) => {
      const li = document.createElement('li');
      li.append(p);
      ul.append(li);
    });
    if (!list) nav.append(ul);
  }
  block.replaceChildren(nav);
}
