/**
 * radar — the Technology Radar graphic (source cmp "explore radar"): four quadrants of
 * numbered blips on ring arcs, quadrant titles linking to the quadrant pages, ring names
 * under the top row and a legend; below 1024 px only the four quadrant links, as coloured
 * tiles. Decode tier: reconstructive (rows classified by content, never by index).
 * Encoder: stardust/.work/rollout/cluster-static-radar/encode.mjs (static sibling en-us-radar).
 *
 * Authoring — rows, in order:
 *   quadrant row: one cell, a heading holding the quadrant link (Techniques, Platforms,
 *     Tools, Languages & Frameworks — top-left, bottom-left, top-right, bottom-right)
 *   blip rows (after their quadrant): number | link to the blip page (blip name) | ring
 *     (Adopt, Trial, …) | status (New, Moved in, Moved out, No change) | position "x, y"
 *     (the blip's place in the quadrant's 696-unit drawing, as published by the source)
 *   ring-name row: the four ring names, innermost first (no link)
 *   legend row: the three legend labels (new, moved in/out, no change)
 * The ring arcs, blip glyphs and legend icons are drawn here (decorative geometry).
 * @ew-exempt blip ring, status and position cells — rendering data, kept hidden in the blip
 * @ew-exempt second ring-name strip — presentational copy of the authored one (EW4)
 * @ew-exempt quadrant cover link — presentational (no text; the authored quadrant link's
 *   target, named "<quadrant> quadrant" as the source graph link)
 */

const NS = 'http://www.w3.org/2000/svg';
const K = 25 / 34; // source glyph scale: 696-unit drawing → 512 px quadrant
const RINGS = [510, 428, 336, 163]; // ring radii (px) in a 512 px quadrant, outermost first
const RING_PATH = 'M18 36C8.07 36 0 27.93 0 18S8.07 0 18 0c9.92 0 18 8.07 18 18S27.93 36 18 36z'
  + 'M18 3.14C9.81 3.14 3.14 9.81 3.14 18S9.81 32.86 18 32.86S32.86 26.19 32.86 18S26.19 3.14 '
  + '18 3.14z';
// moved-in arc per quadrant (top-left, bottom-left, top-right, bottom-right): faces the centre
const ARCS = [
  'M16.5 34.44c0-.86.7-1.56 1.56-1.56c8.16 0 14.8-6.64 14.8-14.8c0-.86.7-1.56 1.56-1.56c.86 0 '
  + '1.56.7 1.56 1.56C36 27.96 27.96 36 18.07 36C17.2 36 16.5 35.3 16.5 34.44z',
  'M16.5 1.56c0 .86.7 1.56 1.56 1.56c8.16 0 14.8 6.64 14.8 14.8c0 .86.7 1.56 1.56 1.56c.86 0 '
  + '1.56-.7 1.56-1.56C36 8.04 27.96 0 18.07 0C17.2 0 16.5.7 16.5 1.56z',
  'M19.5 34.44c0-.86-.7-1.56-1.56-1.56c-8.16 0-14.8-6.64-14.8-14.8c0-.86-.7-1.56-1.56-1.56S0 '
  + '17.2 0 18.07C0 27.96 8.04 36 17.93 36C18.8 36 19.5 35.3 19.5 34.44z',
  'M19.5 1.56c0 .86-.7 1.56-1.56 1.56c-8.16 0-14.8 6.64-14.8 14.8c0 .86-.7 1.56-1.56 1.56S0 '
  + '18.8 0 17.93C0 8.04 8.04 0 17.93 0C18.8 0 19.5.7 19.5 1.56z',
];
// ring centre (the radar centre) per quadrant, in quadrant px
const CENTRES = [[512, 512], [512, 0], [0, 512], [0, 0]];
// ring-name label centres (px) under the top-left / top-right quadrants, innermost ring first
const LABELS = { left: [442, 269, 133.5, 43], right: [70, 243, 378.5, 469] };

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...nodes);
  return e;
}

function svg(tag, attrs = {}) {
  const e = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

function ringsSvg(qi) {
  const [cx, cy] = CENTRES[qi];
  const s = svg('svg', {
    class: 'radar-rings', viewBox: '0 0 512 512', width: '512', height: '512', 'aria-hidden': 'true',
  });
  const sx = cx === 0 ? 1 : -1;
  const sy = cy === 0 ? 1 : -1;
  RINGS.forEach((r) => {
    const d = `M${cx} ${cy}L${cx + sx * r} ${cy}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * r}Z`;
    s.append(svg('path', { d, class: 'radar-ring' }));
  });
  return s;
}

function glyph(status, qi) {
  const s = svg('svg', { class: 'radar-glyph', viewBox: '-6 -6 48 48', 'aria-hidden': 'true' });
  const st = status.toLowerCase();
  let d = '';
  if (st.startsWith('new')) d = RING_PATH;
  else if (st.startsWith('moved')) d = ARCS[qi];
  if (d) s.append(svg('path', { d, transform: 'scale(1.25) translate(-3.5 -3.5)' }));
  s.append(svg('circle', { r: '15', cx: '18', cy: '18' }));
  return s;
}

const text = (cell) => (cell ? cell.textContent.trim() : '');

export default function decorate(block) {
  if (block.querySelector(':scope > .radar-graph')) return; // re-entrant
  const quadrants = [];
  let rings = null;
  let legend = null;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading && cells.length === 1) {
      quadrants.push({ heading, blips: [] });
    } else if (cells.length >= 5 && cells[1].querySelector('a') && quadrants.length) {
      quadrants[quadrants.length - 1].blips.push(cells);
    } else if (!rings && cells.length === 4) {
      rings = cells;
    } else if (!legend) {
      legend = cells;
    }
  });

  const graph = el('div', 'radar-graph');
  quadrants.slice(0, 4).forEach((quad, qi) => {
    const q = el('div', `radar-quadrant radar-quadrant-${qi + 1}`);
    q.append(ringsSvg(qi));
    const title = el('div', 'radar-title', quad.heading);
    // the source quadrant graph is itself a link to the quadrant page, named
    // "<quadrant> quadrant": a presentational cover link under the blips (same target)
    const qlink = quad.heading.querySelector('a[href]');
    if (qlink) {
      const slug = new URL(qlink.href).pathname.split('/').filter(Boolean).pop();
      const cover = el('a', 'radar-quadrant-link');
      cover.href = qlink.href;
      cover.setAttribute('aria-label', `${slug} quadrant`);
      q.append(cover);
    }
    const list = el('ul', 'radar-blips');
    quad.blips.forEach((cells) => {
      const [num, name, ring, status, pos] = cells;
      const [x, y] = text(pos).split(',').map((v) => parseFloat(v));
      const li = el('li', 'radar-blip');
      li.style.left = `${((x + 18) * K).toFixed(2)}px`;
      li.style.top = `${((y + 18) * K).toFixed(2)}px`;
      li.append(glyph(text(status), qi));
      li.append(el('div', 'radar-blip-num', ...num.children));
      li.append(el('div', 'radar-blip-name', ...name.children));
      const data = el('div', 'radar-blip-data', ...ring.children, ...status.children, ...pos.children);
      data.hidden = true;
      li.append(data);
      list.append(li);
    });
    q.append(list, title);
    graph.append(q);
  });
  const parts = [graph];
  if (rings) {
    const strip = el('div', 'radar-ring-names radar-ring-names-left');
    rings.forEach((c) => strip.append(el('div', 'radar-ring-name', ...c.children)));
    const copy = strip.cloneNode(true);
    copy.className = 'radar-ring-names radar-ring-names-right';
    copy.setAttribute('aria-hidden', 'true');
    [[strip, LABELS.left], [copy, LABELS.right]].forEach(([s0, xs]) => {
      [...s0.children].forEach((c, i) => { c.style.left = `${xs[i] ?? 0}px`; });
    });
    graph.append(strip, copy);
  }
  if (legend) {
    const ul = el('ul', 'radar-legend');
    const LEGEND = { new: 'New', moved: 'Moved', none: 'No change' };
    ['new', 'moved', 'none'].forEach((k, i) => {
      if (!legend[i]) return;
      const li = el('li', `radar-legend-item radar-legend-${k}`);
      li.append(glyph(LEGEND[k], 0));
      li.append(el('div', 'radar-legend-text', ...legend[i].children));
      ul.append(li);
    });
    parts.push(ul);
  }
  block.replaceChildren(...parts);
}
