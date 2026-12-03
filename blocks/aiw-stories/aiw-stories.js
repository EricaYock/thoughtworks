/**
 * aiw-stories — the AI/works client stories (source cmp "stacked-card-slider"): a heading,
 * then a stack of story cards (image | white panel with title, summary, big metric, metric
 * label); the active card sits in front, the next two peek out below it, dots and arrows
 * cycle the stack. Each card links to its story.
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite AIW branch).
 *
 * Authoring: a heading row (h2; an emphasised first line is the pink kicker), then one row per
 * story: image | h3, summary paragraph, bold metric paragraph, metric label paragraph, link
 * paragraph (the story URL). Rows are classified by content.
 */
const TONES = ['wave-blue', 'sapphire-blue', 'jade-green'];

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .aiw-stories-stack')) return; // re-entrant
  const head = el('div', 'aiw-stories-head');
  const cards = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length === 1 && cells[0].querySelector('h2') && !cells[0].querySelector('h3')) {
      head.append(...cells[0].children);
      return;
    }
    const media = cells.find((c) => c.querySelector('picture, img') && !c.querySelector('h3'));
    const text = cells.find((c) => c.querySelector('h3'));
    if (!text) return;
    const link = text.querySelector('a[href]');
    const card = el(link ? 'a' : 'div', 'aiw-stories-card');
    if (link) {
      card.href = link.href;
      const p = link.closest('p');
      link.remove();
      if (p && !p.textContent.trim()) p.remove();
    }
    const metric = text.querySelector('p > strong');
    if (metric) {
      const mp = metric.parentElement;
      mp.className = 'aiw-stories-metric';
      const label = mp.nextElementSibling;
      const rowEl = el('div', 'aiw-stories-metric-row', mp);
      if (label && label.tagName === 'P') rowEl.append(label);
      text.append(rowEl);
    }
    text.className = 'aiw-stories-content';
    if (media) media.className = 'aiw-stories-image';
    card.append(...[media, text].filter(Boolean));
    cards.push(card);
  });

  const stack = el('div', 'aiw-stories-stack', ...cards);
  const dots = el('div', 'aiw-stories-dots');
  const prev = el('button', 'aiw-stories-nav prev');
  const next = el('button', 'aiw-stories-nav next');
  prev.type = 'button';
  next.type = 'button';
  prev.setAttribute('aria-label', 'Previous card');
  next.setAttribute('aria-label', 'Next card');
  let active = 0;
  const show = (n) => {
    active = (n + cards.length) % cards.length;
    cards.forEach((c, i) => {
      const pos = (i - active + cards.length) % cards.length;
      c.dataset.pos = String(Math.min(pos, 3));
      c.dataset.tone = TONES[i % TONES.length];
      c.setAttribute('aria-hidden', String(pos !== 0));
      c.tabIndex = pos === 0 ? 0 : -1;
    });
    [...dots.children].forEach((d, i) => d.classList.toggle('active', i === active));
  };
  cards.forEach((c, i) => {
    const d = el('button', `aiw-stories-dot ${TONES[i % TONES.length]}`);
    d.type = 'button';
    d.setAttribute('aria-label', `Story ${i + 1} of ${cards.length}`);
    d.addEventListener('click', () => show(i));
    dots.append(d);
  });
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  const controls = el('div', 'aiw-stories-controls', dots, el('div', 'aiw-stories-navs', prev, next));
  block.replaceChildren(head, stack, controls);
  show(0);
}
