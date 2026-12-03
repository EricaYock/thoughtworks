/**
 * client-stories — "Explore our client stories": facet sidebar + client-story card grid +
 * pager (source Coveo listing). Static as captured: facets and pager are inert markup, the
 * cards link to the stories (search runs on the source). Decode tier: reconstructive.
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json ("client-stories").
 *
 * Authoring, rows classified by content:
 *   h2-only row = title | row with a list = one facet (h3 facet name, list of options; a bold
 *   option is selected) | row with an image = one story card (image | one paragraph
 *   "*tag* **title** client [Read more](card target)" — italic = tag, bold = title, the link
 *   text is the foot label) | number-only row = total result pages for the pager |
 *   a row with a link but no image = a text-only card (same paragraph, no image) |
 *   a further text row (heading + paragraphs, after the title) = the "Featured topics:" strip,
 *   one paragraph per topic pill (cluster-static-hubs).
 * @ew-exempt listing UI strings (Filter by, Clear, Filter results, n filter(s) applied,
 *   Previous, Next, page numbers) and the selected-facet crumbs (presentational copies)
 */

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

const btn = (className, text, label) => {
  const b = el('button', className, text);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  return b;
};

let uid = 0;

function buildFacet(els, i) {
  const facet = el('div', 'facet');
  const toggle = el('div', 'facet-toggle');
  toggle.setAttribute('role', 'button');
  toggle.tabIndex = 0;
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-controls', `facet-${uid}-${i}`);
  const selected = [];
  els.forEach((e) => {
    if (e.tagName === 'UL' || e.tagName === 'OL') {
      e.classList.add('facet-list');
      e.id = `facet-${uid}-${i}`;
      e.setAttribute('aria-label', 'multiselectable dropdown');
      [...e.children].forEach((li) => {
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.className = 'facet-check';
        check.checked = !!li.querySelector('strong, b');
        check.setAttribute('aria-label', ` ${li.textContent.trim()}.`);
        if (check.checked) selected.push(li.textContent.trim());
        const label = el('label', 'facet-option', check, el('span', '', ...li.childNodes));
        li.append(label);
      });
      facet.append(e);
    } else {
      toggle.append(e);
    }
  });
  const chevron = el('span', 'facet-chevron');
  chevron.setAttribute('aria-hidden', 'true');
  toggle.append(chevron);
  facet.prepend(toggle);
  return { facet, selected };
}

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  const link = row.querySelector('a[href]');
  const li = el('li', 'story-card');
  const card = el(link ? 'a' : 'div', 'story-card-link');
  const image = el('span', 'story-card-image');
  const body = el('span', 'story-card-body');
  els.forEach((e) => {
    const pic = e.tagName === 'PICTURE' || e.tagName === 'IMG' ? e : e.querySelector('picture, img');
    if (pic && !e.textContent.trim()) image.append(pic.closest('picture') || pic);
    else body.append(e);
  });
  // the card paragraph reads "*tag* **title** client [Read more](href)": presentation spans
  // inside the authored paragraph (EW2) — italic run = tag, bold run = title, rest = client
  const para = body.querySelector('p') || body;
  const tag = el('span', 'story-card-tag');
  const title = el('span', 'story-card-title');
  const client = el('span', 'story-card-client');
  const more = el('span', 'story-card-more');
  [...para.childNodes].forEach((n) => {
    if (link && n.contains && n.contains(link)) return;
    if (n.nodeType === 1 && n.tagName === 'EM' && !tag.childNodes.length) tag.append(n);
    else if (n.nodeType === 1 && n.tagName === 'STRONG' && !title.childNodes.length) title.append(n);
    else if (title.childNodes.length) client.append(n);
    else tag.append(n);
  });
  para.prepend(tag, el('span', 'story-card-title-wrap', title), client);
  if (link) {
    card.href = link.getAttribute('href');
    // EW6: the card is the link — the inner anchor's text becomes the foot label
    const label = el('span', 'story-card-more-label', ...link.childNodes);
    const arrow = el('span', 'story-card-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    label.append(arrow);
    label.setAttribute('aria-label', `${label.textContent.trim()} about ${client.textContent.trim()} client story`);
    link.replaceWith(label);
    more.append(label);
  }
  card.append(image, body);
  if (more.childNodes.length) card.append(more);
  li.append(card);
  return li;
}

function pager(total) {
  const p = el('div', 'pager');
  const status = el('div', 'visually-hidden', 'Showing page 1');
  status.setAttribute('role', 'alert');
  const prev = btn('pager-step prev', '', 'Previous page');
  prev.disabled = true;
  const pa = el('span', 'pager-arrow');
  pa.setAttribute('aria-hidden', 'true');
  prev.append(pa, 'Previous');
  const next = btn('pager-step next', 'Next', 'Next page');
  const na = el('span', 'pager-arrow');
  na.setAttribute('aria-hidden', 'true');
  next.append(na);
  const pages = el('ul', 'pager-pages');
  for (let i = 1; i <= Math.min(5, total); i += 1) {
    const b = btn(`pager-page${i === 1 ? ' is-current' : ''}`, String(i), `Page ${i} out of ${total} pages`);
    if (i === 1) b.setAttribute('aria-current', 'page');
    pages.append(el('li', '', b));
  }
  p.append(status, prev, pages, next);
  return p;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rgrid')) return; // re-entrant
  uid += 1;
  const title = el('div', 'client-stories-title');
  const filters = el('div', 'client-stories-filters');
  const grid = el('ul', 'client-stories-grid');
  const featured = el('div', 'client-stories-featured');
  const selected = [];
  let total = 0;
  let facets = 0;
  [...block.children].forEach((row) => {
    const els = [];
    [...row.children].forEach((cell) => els.push(...cell.children));
    if (row.querySelector('img')) {
      grid.append(buildCard(row));
    } else if (row.querySelector('a[href]') && !row.querySelector('ul, ol, h1, h2, h3')) {
      // additive (cluster-static-hubs, /en-us/engineering "Explore all"): a text-only card —
      // "*tag* **title** [Read more](href)", no image
      const li = buildCard(row);
      li.classList.add('story-card-text');
      block.classList.add('text-cards');
      grid.append(li);
    } else if (row.querySelector('ul, ol')) {
      const f = buildFacet(els, facets);
      facets += 1;
      selected.push(...f.selected);
      filters.append(f.facet);
    } else if (/^\s*\d+\s*$/.test(row.textContent)) {
      total = parseInt(row.textContent, 10);
    } else if (title.childNodes.length && row.querySelector('p')) {
      // additive (cluster-static-hubs, /en-us/clients): a second text row is the source's
      // "Featured topics:" strip — h3 label, one paragraph per topic pill (EW7: no button)
      featured.append(...els);
    } else {
      title.append(...els);
    }
  });
  const head = el('div', 'filter-head', el('span', 'filter-head-title', 'Filter by'), btn('filter-head-clear', 'Clear', 'clear filters'));
  head.firstChild.setAttribute('role', 'heading');
  head.firstChild.setAttribute('aria-level', '3');
  const crumbs = el('ul', 'facet-crumbs');
  crumbs.setAttribute('aria-label', 'breadcrumbs');
  if (selected.length) crumbs.append(el('li', '', ...selected.map((s) => btn('facet-crumbs-item', s, `deselect ${s}`))));
  filters.prepend(head, crumbs);
  const bar = el(
    'div',
    'client-stories-mobile-bar',
    btn('client-stories-filter-btn', 'Filter results'),
    btn('client-stories-applied', `${selected.length} filter(s) applied`),
  );
  const results = el('div', 'client-stories-results', grid);
  if (total) results.append(pager(total));
  block.replaceChildren(el(
    'div',
    'rgrid',
    title,
    el('div', 'client-stories-rule'),
    ...(featured.childNodes.length ? [featured] : []),
    bar,
    el('div', 'client-stories-layout', filters, results),
  ));
}
