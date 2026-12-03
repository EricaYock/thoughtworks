/**
 * aiw-hero — the AI/works landing hero (source cmp "hero-content", /en-us/ai/works): the
 * AI/works logo beside a five-line h1 and an arrow link. The block also paints the page's
 * dark teal landing background on <main> (aiw-hero.css, main:has(.aiw-hero)).
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite AIW branch).
 *
 * Authoring: one row — logo image | h1 (lines split by line breaks) + link paragraph.
 * Cells are classified by content (picture vs text), never by index.
 */
/** the source's arrow-link chevron: a Material Symbols ligature (presentational) */
function chevron(cls) {
  const icon = document.createElement('span');
  icon.className = cls;
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = 'chevron_right';
  return icon;
}

export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const media = cells.find((c) => c.querySelector('picture, img') && !c.querySelector('h1'));
  const text = cells.find((c) => c.querySelector('h1')) || cells.find((c) => c !== media);
  if (media) media.className = 'aiw-hero-logo';
  if (text) {
    text.className = 'aiw-hero-text';
    text.querySelectorAll('p > a[href]').forEach((a) => {
      a.parentElement.classList.add('aiw-hero-cta');
      if (!a.querySelector('.aiw-hero-icon')) a.append(chevron('aiw-hero-icon'));
    });
  }
}
