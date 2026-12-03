/**
 * insight-cards — "Latest insights": header copy beside a peek-right card carousel
 * (source cmp "content cards with animation"). The track starts on the middle of three
 * copies; once its top crosses 70 % of the viewport the first step runs after 4 s, then every
 * 1 s step + 4 s pause; a step moves as many cards as fit, 1 s ease-in-out, and re-centres
 * into the middle copy on transitionend. Hover pauses, prev/next pause, pause/play toggle.
 * Decode tier: reconstructive (cards).
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json ("insight-cards").
 *
 * Authoring: a one-cell header row (h2 title, description paragraph), then one row per card:
 * image | one paragraph "tag line [card title](card target)". The card is the link (EW6);
 * an off-site link opens in a new tab with the pop-out glyph.
 * @variants rule-t — a hairline separator above the module (source "separator" component)
 * @ew-exempt live-region hint ("Navigate using the next button …") — carousel UI string
 * Loop copies are linked clones (aria-hidden, tabindex -1, instrumentation stripped — EW4).
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

function span(className) {
  const el = document.createElement('span');
  el.className = className;
  return el;
}

function button(label, icon, extra = '') {
  const b = document.createElement('button');
  b.className = `carousel-controls-btn ${extra}`.trim();
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.title = label;
  const s = document.createElement('span');
  s.className = `carousel-controls-icon ${icon}`;
  b.append(s);
  return b;
}

const isExternal = (href) => {
  try {
    const u = new URL(href, window.location.href);
    return u.origin !== window.location.origin && !/(^|\.)thoughtworks\.com$/.test(u.hostname);
  } catch (e) {
    return false;
  }
};

function buildCard(row) {
  const els = [];
  [...row.children].forEach((cell) => els.push(...cell.children));
  const link = row.querySelector('a[href]');
  const li = document.createElement('li');
  li.className = 'insight-card';
  const card = document.createElement(link ? 'a' : 'div');
  card.className = 'insight-card-link';
  const image = span('insight-card-image');
  const text = span('insight-card-text');
  els.forEach((el) => {
    const pic = el.tagName === 'PICTURE' || el.tagName === 'IMG' ? el : el.querySelector('picture, img');
    if (pic && !el.textContent.trim()) image.append(pic.closest('picture') || pic);
    else text.append(el);
  });
  // the card paragraph reads "tag [title](href)": the copy before the link is the tag line,
  // the link's text the title (presentation spans inside the authored paragraph, EW2)
  const para = link ? link.closest('p') || text : text.querySelector('p') || text;
  const tag = span('insight-card-tag');
  const title = span('insight-card-title');
  if (link) {
    let n = para.firstChild;
    while (n && !n.contains(link)) {
      const next = n.nextSibling;
      tag.append(n);
      n = next;
    }
    const href = link.getAttribute('href');
    card.href = href;
    // EW6: the card is the link — the inner anchor's text moves into the title span
    title.append(...link.childNodes);
    const w = link.closest('em, strong');
    (w && para.contains(w) && w.textContent.trim() === '' ? w : link).replaceWith(title);
    para.prepend(tag);
    if (isExternal(href)) {
      card.target = '_blank';
      card.rel = 'noopener';
      card.setAttribute('aria-label', `${tag.textContent.trim()} ${title.textContent.trim()}. This is an external link. Opens in new tab`);
      const icon = span('pop-out-icon');
      icon.setAttribute('aria-hidden', 'true');
      title.append(icon);
    }
  }
  card.append(image, text);
  li.append(card);
  return li;
}

function cloneCard(li) {
  // loop copies are linked like the source's (aria-hidden, out of the tab order)
  const c = li.cloneNode(true);
  c.classList.add('clone');
  c.setAttribute('aria-hidden', 'true');
  c.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  c.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
  // EW4: the copies carry no editor instrumentation (EW indexes, ids)
  [c, ...c.querySelectorAll('*')].forEach((n) => {
    ['id', 'data-prose-index', 'data-image-index'].forEach((k) => n.removeAttribute(k));
  });
  return c;
}

function motion(root, viewport, track, n, controls, [pauseBtn, prevBtn, nextBtn]) {
  const ANIM = 1000;
  const PAUSE = 4000;
  let pitch = 0;
  let pos = n;
  let paused = false;
  let busy = false;
  let timer = 0;
  const measure = () => {
    const c = track.children[0].getBoundingClientRect().width;
    pitch = c + parseFloat(getComputedStyle(track).columnGap || 0);
  };
  const visible = () => Math.max(1, Math.floor(viewport.offsetWidth / pitch));
  const set = (i, animate) => {
    if (!pitch) measure();
    track.style.transition = animate ? `transform ${ANIM}ms ease-in-out` : 'none';
    track.style.transform = `translateX(${-i * pitch}px)`;
    pos = i;
  };
  const recentre = () => {
    busy = false;
    if (pos >= 2 * n) set(pos - n, false);
    else if (pos < n) set(pos + n, false);
  };
  track.addEventListener('transitionend', recentre);
  const step = (dir) => {
    busy = true;
    if (!pitch) measure();
    set(pos + dir * visible(), true);
  };
  const schedule = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (paused) return;
      if (busy) {
        schedule(100);
        return;
      }
      step(1);
      schedule(ANIM + PAUSE);
    }, ms);
  };
  const setPaused = (p) => {
    paused = p;
    controls.classList.toggle('paused', p);
    const label = p ? 'Play carousel' : 'Pause carousel';
    pauseBtn.setAttribute('aria-label', label);
    pauseBtn.title = label;
    if (p) clearTimeout(timer);
  };
  let started = false;
  const trigger = () => {
    if (started || !viewport.offsetWidth) return;
    if (viewport.getBoundingClientRect().top > window.innerHeight * 0.7) return;
    started = true;
    window.removeEventListener('scroll', trigger);
    measure();
    set(n, false);
    schedule(PAUSE);
  };
  window.addEventListener('scroll', trigger, { passive: true });
  setTimeout(trigger, 0);
  viewport.addEventListener('mouseenter', () => clearTimeout(timer));
  viewport.addEventListener('mouseleave', () => {
    if (started && !paused) schedule(PAUSE);
  });
  nextBtn.addEventListener('click', () => {
    setPaused(true);
    step(1);
  });
  prevBtn.addEventListener('click', () => {
    setPaused(true);
    step(-1);
  });
  pauseBtn.addEventListener('click', () => {
    setPaused(!paused);
    if (!paused) schedule(PAUSE);
  });
  window.addEventListener('resize', () => {
    measure();
    set(pos, false);
  });
  root.classList.add('is-ready');
}

export default function decorate(block) {
  if (block.querySelector(':scope > .insight-cards-peek')) return; // re-entrant
  const header = wrap('insight-cards-header');
  const track = document.createElement('ul');
  track.className = 'insight-cards-track';
  [...block.children].forEach((row) => {
    const hasImg = row.querySelector('img');
    if (!hasImg) {
      const els = [];
      [...row.children].forEach((cell) => els.push(...cell.children));
      els.forEach((el) => {
        if (/^H[1-6]$/.test(el.tagName)) header.append(wrap('insight-cards-title', el));
        else header.append(wrap('insight-cards-desc', el));
      });
    } else {
      track.append(buildCard(row));
    }
  });
  const cards = [...track.children];
  const n = cards.length;
  track.prepend(...cards.map(cloneCard));
  track.append(...cards.map(cloneCard));
  track.style.setProperty('--n', n);
  const live = document.createElement('div');
  live.className = 'visually-hidden';
  live.setAttribute('aria-live', 'polite');
  live.textContent = `Navigate using the next button to view all ${n} cards.Next Button Enabled`;
  const viewport = wrap('insight-cards-viewport', track, live);
  const btns = [button('Pause carousel', 'pause', 'pause'), button('Previous slide', 'prev'), button('Next slide', 'next')];
  const controls = wrap('carousel-controls', btns[0], wrap('carousel-controls-nav', wrap('carousel-controls-buttons', btns[1], btns[2])));
  controls.setAttribute('role', 'toolbar');
  controls.setAttribute('aria-label', 'Content cards carousel controls');
  const parts = [];
  if (block.classList.contains('rule-t')) {
    const hr = document.createElement('hr');
    hr.className = 'rule-hr';
    parts.push(wrap('rule', hr));
  }
  parts.push(
    wrap('insight-cards-peek', wrap('insight-cards-grid', header, viewport)),
    wrap('rgrid insight-cards-controls-wrap', wrap('insight-cards-controls', controls)),
  );
  block.replaceChildren(...parts);
  if (n) motion(block, viewport, track, n, controls, btns);
}
