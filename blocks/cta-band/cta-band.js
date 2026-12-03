/**
 * cta-band — navy closing call-to-action band: one statement heading and a button
 * (canon "Navy closing CTA band"). Decode tier: template-slotted.
 * Schema: stardust/eds-schema/index.json (section "cta-band").
 *
 * @variants sans — Inter statement on the program grid (program template)
 * Authoring (one cell; extra rows/cells read in order): h2 statement, then the CTA
 * paragraph(s) (bold link = primary button). Any other paragraph joins the statement.
 */

const isCta = (el) => {
  if (el.tagName !== 'P') return false;
  const a = el.querySelector('a[href]');
  return !!a && el.textContent.trim() === a.textContent.trim();
};

export default function decorate(block) {
  if (block.querySelector(':scope > .cta-band-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const inner = document.createElement('div');
  inner.className = 'cta-band-inner';
  const title = document.createElement('div');
  title.className = 'cta-band-title';
  const cta = document.createElement('div');
  cta.className = 'cta-band-cta';
  els.forEach((el) => {
    if (isCta(el)) cta.append(el);
    else title.append(el);
  });
  if (title.children.length) inner.append(title);
  if (cta.children.length) inner.append(cta);
  block.replaceChildren(inner);
}
