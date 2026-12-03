/**
 * byline — the article's author line and publication date (source cmp "authorAndDate"):
 * "By <author link>" over "Published: <date>", on the 80 % / 960 px text column.
 * Decode tier: template-slotted.
 * Schema: stardust/eds-schema/insights-articles-sovereign-ai-practical-approach-to-models-
 * infrastructure-and-control.json (section "byline").
 *
 * Authoring (one cell; extra rows / cells are read in order, classified by content): the
 * author paragraph (the one holding a link, e.g. "By [Liu Shangqi](profile)"; several
 * authors stay in that one paragraph as authored), then the date paragraph
 * ("Published: November 17, 2026"). A paragraph without a link is a date line.
 */

export default function decorate(block) {
  if (block.querySelector(':scope > .byline-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const authors = document.createElement('div');
  authors.className = 'byline-authors';
  const published = document.createElement('div');
  published.className = 'byline-published';
  els.forEach((e) => {
    if (e.querySelector('a[href]') && !published.children.length) authors.append(e);
    else published.append(e);
  });
  const text = document.createElement('div');
  text.className = 'byline-text';
  if (authors.children.length) text.append(authors);
  if (published.children.length) text.append(published);
  const inner = document.createElement('div');
  inner.className = 'byline-inner';
  inner.append(text);
  block.replaceChildren(inner);
}
