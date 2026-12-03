/**
 * logo-rail — scrolling rail of linked logo tiles (source cmp "image tiles"): rAF marquee
 * 0.5 px/frame once the rail's top crosses 70 % of the viewport, loops at half the track,
 * pauses on pointer-over, pause/play toggle, prev/next step a page of tiles with transform
 * 1 s ease-in-out (values lifted from the source clientlib, prototype js/motion.js).
 * Schema: stardust/eds-schema/index.json (sections "logo-rail"). Decode tier: reconstructive.
 *
 * Authoring: one row per logo — a linked image (image with a link), or two cells
 * image | link. The image alt text is the tile's accessible name.
 * @ew-exempt link text when authored as a separate link cell — only its href is used
 * @variants block class: pad-t | pad-b | headed — a heading row (h2 only, no image) is kept
 *   above the rail on the 24 / 32 px / 10 % industry grid
 *   (schema stardust/eds-schema/en-us-clients-retail-ecommerce.json)
 *   | inset — the rail on that grid without a heading, white control buttons (static
 *   archetype en-us-about-us, schema stardust/eds-schema/en-us-about-us.json)
 */

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.removeAttribute('data-image-index');
  return el;
}

function buildTile(row) {
  const img = row.querySelector('img');
  if (!img) return null;
  const media = img.closest('picture') || img;
  const li = document.createElement('li');
  const wrapping = media.closest('a[href]');
  const link = wrapping || row.querySelector('a[href]');
  if (wrapping) {
    li.append(wrapping);
  } else {
    const a = document.createElement(link ? 'a' : 'span');
    if (link) a.href = link.getAttribute('href');
    a.className = 'logo-rail-tile';
    a.append(media);
    li.append(a);
  }
  const a = li.firstElementChild;
  if (img.alt) a.setAttribute('aria-label', img.alt);
  return li;
}

function button(kind, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'carousel-controls-btn';
  b.setAttribute('aria-label', label);
  b.title = label;
  const icon = document.createElement('span');
  icon.className = `carousel-controls-icon ${kind}`;
  b.append(icon);
  return b;
}

function onTrigger(el, ratio, fn) {
  const check = () => {
    if (el.getBoundingClientRect().top <= window.innerHeight * ratio) {
      window.removeEventListener('scroll', check);
      fn();
    }
  };
  window.addEventListener('scroll', check, { passive: true });
  check();
}

function setPauseLabel(btn, paused) {
  const label = paused ? 'Play carousel' : 'Pause carousel';
  btn.setAttribute('aria-label', label);
  btn.title = label;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .logo-rail-viewport')) return; // re-entrant
  const track = document.createElement('ul');
  track.className = 'logo-rail-track';
  const heading = document.createElement('div');
  heading.className = 'logo-rail-heading';
  const headed = block.classList.contains('headed');
  [...block.children].forEach((row) => {
    const li = buildTile(row);
    if (li) track.append(li);
    else if (headed) [...row.children].forEach((cell) => heading.append(...cell.children));
  });
  const originals = [...track.children];
  const viewport = document.createElement('div');
  viewport.className = 'logo-rail-viewport';
  viewport.append(track);

  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Image tiles navigation');
  const pauseBtn = button('pause', 'Pause carousel');
  const prevBtn = button('prev', 'Previous slide');
  const nextBtn = button('next', 'Next slide');
  const nav = document.createElement('div');
  nav.className = 'carousel-controls-nav';
  nav.append(prevBtn, nextBtn);
  controls.append(pauseBtn, nav);
  block.replaceChildren(viewport, controls);
  if (heading.children.length) block.prepend(heading);
  if (!originals.length) return;

  // loop clones (EW4: instrumentation stripped): copies of the tiles, as the source's track
  // copies — still links so a click on a looped tile navigates, but out of the a11y tree and
  // the tab order
  originals.forEach((li) => {
    const c = document.createElement('li');
    c.setAttribute('aria-hidden', 'true');
    const copy = stripInstrumentation(li.firstElementChild.cloneNode(true));
    copy.classList.add('logo-rail-clone');
    if (copy.tagName === 'A') copy.setAttribute('tabindex', '-1');
    copy.querySelectorAll('img').forEach((im) => {
      im.alt = '';
      im.removeAttribute('title');
      im.removeAttribute('loading');
    });
    c.append(copy);
    track.append(c);
  });

  let pos = 0;
  let raf = 0;
  let paused = false;
  let started = false;
  const step = () => {
    pos = Math.min(pos - 0.5, 0);
    if (pos + 10 <= -track.scrollWidth / 2) pos = -5;
    track.style.transform = `translateX(${pos}px)`;
    raf = requestAnimationFrame(step);
  };
  const run = () => {
    if (!paused && !raf) {
      track.style.transition = 'none';
      raf = requestAnimationFrame(step);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  onTrigger(block, 0.7, () => {
    started = true;
    run();
  });
  track.addEventListener('mouseover', stop);
  track.addEventListener('mouseout', () => {
    if (started) run();
  });
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    controls.classList.toggle('paused', paused);
    setPauseLabel(pauseBtn, paused);
    if (paused) stop();
    else run();
  });
  const page = () => {
    const w = window.innerWidth;
    if (w < 768) return 2;
    if (w < 1024) return 4;
    if (w < 1440) return 5;
    return 6;
  };
  const tile = () => originals[0].getBoundingClientRect().width + 20;
  const move = (dir) => {
    paused = true;
    stop();
    controls.classList.add('paused');
    setPauseLabel(pauseBtn, true);
    const hidden = Math.floor(Math.abs(pos) / tile());
    const n = Math.max(0, Math.min(originals.length - page(), hidden + dir * page()));
    pos = -n * tile();
    track.style.transition = 'transform 1s ease-in-out';
    track.style.transform = `translateX(${pos}px)`;
  };
  prevBtn.addEventListener('click', () => move(-1));
  nextBtn.addEventListener('click', () => move(1));
}
