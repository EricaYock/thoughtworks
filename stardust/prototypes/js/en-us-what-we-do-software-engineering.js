/* Program page behaviours — observed on the live page (stardust/replica/motion/en-us-what-we-do-software-engineering-live.json)
   and lifted from the source clientlib-site JS (stardust/.work/replica/live-js/site.js):
   - Content cards carousel: track starts on the middle copy (-noOfCards pitches); starts when its top crosses 70 % of the
     viewport (once); first step after PAUSE 4000 ms, then every ANIMATION 1000 + PAUSE 4000 ms; a step moves
     floor(container / pitch) cards with transform 1000ms ease-in-out; loop re-centres into the middle copy on transitionend;
     mouseenter pauses, mouseleave resumes; next/prev pause it; pause/play toggle (cmp-content-cards-with-animation--paused).
   - Content carousel with CTA and banner: manual only; slides move by xPercent, 0.8 s (GSAP default ease power1.out);
     prev disabled on the first slide, next on the last; counter updates.
   - Vertical tabs: click selects the tab and shows its panel (accordion below 1440).
   - Back row: turns fixed (.sticky) when scrolled past the hero (below 1200: hides with the header on scroll down);
     a spacer keeps the flow height. Header morph is js/chrome.js.
   - Hero video pause/play toggle; icon list carousel below 1024 (transform .5s ease-in-out). */
(() => {
  // ---- Content cards with animation
  document.querySelectorAll('.insight-cards').forEach((root) => {
    const track = root.querySelector('.insight-cards__track');
    const viewport = root.querySelector('.insight-cards__viewport');
    const [pauseBtn, prevBtn, nextBtn] = root.querySelectorAll('.insight-cards__controls button');
    const n = track.querySelectorAll('.insight-card:not(.insight-card--clone)').length;
    const ANIM = 1000; const PAUSE = 4000;
    let pitch = 0; let pos = 0; let paused = false; let busy = false; let timer = 0;
    const measure = () => {
      const c = track.children[0].getBoundingClientRect().width;
      pitch = c + parseFloat(getComputedStyle(track).columnGap || 0);
    };
    const visible = () => Math.max(1, Math.floor(viewport.offsetWidth / pitch));
    const set = (i, animate) => {
      track.style.transition = animate ? `transform ${ANIM}ms ease-in-out` : 'none';
      track.style.transform = `translateX(${-i * pitch}px)`;
      pos = i;
    };
    const recentre = () => {
      busy = false;
      if (pos >= 2 * n) set(pos - n, false); else if (pos < n) set(pos + n, false);
    };
    track.addEventListener('transitionend', recentre);
    const step = (dir) => { busy = true; set(pos + dir * visible(), true); };
    const schedule = (ms) => { clearTimeout(timer); timer = setTimeout(() => { if (paused) return; if (busy) { schedule(100); return; } step(1); schedule(ANIM + PAUSE); }, ms); };
    const setPaused = (p) => {
      paused = p; root.classList.toggle('cmp-content-cards-with-animation--paused', p);
      const label = p ? 'Play carousel' : 'Pause carousel';
      pauseBtn.setAttribute('aria-label', label); pauseBtn.setAttribute('title', label);
      if (p) clearTimeout(timer);
    };
    measure(); set(n, false);
    let started = false;
    const trigger = () => {
      if (started || viewport.getBoundingClientRect().top > innerHeight * 0.7) return;
      started = true; window.removeEventListener('scroll', trigger); schedule(PAUSE);
    };
    window.addEventListener('scroll', trigger, { passive: true }); trigger();
    viewport.addEventListener('mouseenter', () => clearTimeout(timer));
    viewport.addEventListener('mouseleave', () => { if (started && !paused) schedule(PAUSE); });
    nextBtn.addEventListener('click', () => { setPaused(true); step(1); });
    prevBtn.addEventListener('click', () => { setPaused(true); step(-1); });
    pauseBtn.addEventListener('click', () => { setPaused(!paused); if (!paused) schedule(PAUSE); });
    window.addEventListener('resize', () => { measure(); set(pos, false); });
  });

  // ---- Content carousel with CTA and banner
  document.querySelectorAll('.banner-carousel').forEach((root) => {
    const slides = [...root.querySelectorAll('.banner-carousel__slide')];
    const [prevBtn, nextBtn] = root.querySelectorAll('.carousel-controls__buttons button');
    const current = root.querySelector('.carousel-controls__current');
    let i = 0;
    const ease = (t) => 1 - (1 - t) * (1 - t);
    let from = 0; let raf = 0;
    const paint = (x) => slides.forEach((s) => { s.style.transform = `translateX(${-x * 100}%)`; });
    const go = (to) => {
      if (to < 0 || to >= slides.length) return;
      const x0 = from; const t0 = performance.now();
      cancelAnimationFrame(raf);
      const tick = (now) => { const k = Math.min(1, (now - t0) / 800); from = x0 + (to - x0) * ease(k); paint(from); if (k < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      slides[i].setAttribute('aria-hidden', 'true'); i = to; slides[i].removeAttribute('aria-hidden');
      current.textContent = String(i + 1);
      prevBtn.disabled = i === 0; nextBtn.disabled = i === slides.length - 1;
    };
    prevBtn.disabled = true;
    nextBtn.addEventListener('click', () => go(i + 1));
    prevBtn.addEventListener('click', () => go(i - 1));
  });

  // ---- Vertical tabs
  document.querySelectorAll('.vtabs').forEach((root) => {
    const tabs = [...root.querySelectorAll('.vtabs__tab')];
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-active', on);
      });
    }));
  });

  // ---- Icon list carousel (below 1024)
  document.querySelectorAll('.icon-list').forEach((root) => {
    const list = root.querySelector('.icon-list__cards');
    const cards = [...list.children];
    const [prevBtn, nextBtn] = root.querySelectorAll('.carousel-controls__buttons button');
    const current = root.querySelector('.carousel-controls__current');
    let i = 0;
    const go = (to) => {
      i = Math.max(0, Math.min(cards.length - 1, to));
      list.style.transform = `translateX(${-(cards[0].getBoundingClientRect().width + 16) * i}px)`;
      current.textContent = String(i + 1);
    };
    nextBtn.addEventListener('click', () => go(i + 1));
    prevBtn.addEventListener('click', () => go(i - 1));
  });

  // ---- Hero video toggle
  document.querySelectorAll('.hero-video').forEach((hero) => {
    const video = hero.querySelector('video');
    const btn = hero.querySelector('.hero-video__toggle');
    btn.addEventListener('click', () => {
      const pause = !video.paused;
      if (pause) video.pause(); else video.play();
      btn.classList.toggle('is-paused', pause);
      const label = pause ? 'Play video' : 'Pause video';
      btn.setAttribute('aria-label', label); btn.setAttribute('title', label);
    });
  });

  // ---- Sticky back row
  const row = document.querySelector('.back-row');
  const spacer = document.querySelector('.back-row-spacer');
  const header = document.querySelector('.site-header');
  if (row && spacer) {
    let trigger = null; let lastY = scrollY;
    const update = () => {
      const desktop = innerWidth >= 1200;
      if (trigger === null) trigger = row.getBoundingClientRect().top + scrollY - (desktop ? header.offsetHeight : 0);
      const threshold = desktop ? trigger : document.querySelector('.hero-video__spacer').offsetHeight;
      const y = scrollY;
      if (y > threshold) {
        if (!row.classList.contains('sticky')) {
          spacer.style.height = `${row.offsetHeight + parseFloat(getComputedStyle(row).marginBottom)}px`;
          row.classList.add('sticky');
        }
        if (!desktop) row.style.transform = y > lastY ? `translateY(-${header.offsetHeight}px)` : 'translateY(0px)';
      } else if (row.classList.contains('sticky')) {
        row.classList.remove('sticky'); row.style.removeProperty('transform'); spacer.style.height = '0'; trigger = null;
      }
      lastY = y;
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { trigger = null; update(); });
  }
})();
