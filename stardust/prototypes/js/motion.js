/* Shared motion layer — only behaviours observed firing on the live site
   (stardust/replica/motion/index-live.json); values lifted from the source's clientlib-site JS.
   - Logo rail marquee: 0.5 px per animation frame, starts once when the rail's top crosses 70 % of the
     viewport, loops at half the track, pauses on pointer-over, pause/play toggle, prev/next step a page of
     tiles with transform 1 s ease-in-out (manual step stops the marquee).
   - News carousel: auto-advance every 6 s once its top crosses 70 % of the viewport; next/prev slide with
     transform 1 s ease-in-out; a manual step or the pause toggle pauses it (cmp-content-carousel--paused).
   - Promo banner reveal: GSAP timeline in the source, 0.9 s, power1.out (its "ease-in-out" string is not a
     GSAP ease, so GSAP's default applies), panel from y = panelH + (bannerH - panelH) / 2 and, on desktop,
     background from scale 1.5; plays when the banner's 22 % line crosses the viewport centre, reverses on
     leave / leave-back.
   - Lazy image fade: opacity 0.6 s when a split-module image finishes loading. */
(() => {
  const onTrigger = (el, ratio, fn) => {
    const check = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * ratio) { window.removeEventListener('scroll', check); fn(); }
    };
    window.addEventListener('scroll', check, { passive: true });
    check();
  };
  const setPauseLabel = (btn, paused) => {
    const label = paused ? 'Play carousel' : 'Pause carousel';
    btn.setAttribute('aria-label', label); btn.setAttribute('title', label);
  };

  // ---- Logo rail marquee
  document.querySelectorAll('.logo-rail').forEach((rail) => {
    const track = rail.querySelector('.logo-rail__track');
    const controls = rail.querySelector('.carousel-controls');
    const [pauseBtn, prevBtn, nextBtn] = controls.querySelectorAll('button');
    const originals = [...track.children];
    originals.forEach((li) => { // presentational loop clones: no text, no link, no name
      const c = document.createElement('li');
      c.setAttribute('aria-hidden', 'true');
      const box = document.createElement('span');
      box.className = 'logo-rail__clone';
      const img = li.querySelector('img').cloneNode();
      img.alt = ''; img.removeAttribute('title'); img.removeAttribute('loading');
      box.append(img); c.append(box); track.append(c);
    });
    let pos = 0; let raf = 0; let paused = false; let started = false;
    const step = () => {
      pos = Math.min(pos - 0.5, 0);
      if (pos + 10 <= -track.scrollWidth / 2) pos = -5;
      track.style.transform = `translateX(${pos}px)`;
      raf = requestAnimationFrame(step);
    };
    const run = () => { if (!paused && !raf) { track.style.transition = 'none'; raf = requestAnimationFrame(step); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    onTrigger(rail, 0.7, () => { started = true; run(); });
    track.addEventListener('mouseover', stop);
    track.addEventListener('mouseout', () => { if (started) run(); });
    pauseBtn.addEventListener('click', () => {
      paused = !paused; controls.classList.toggle('cmp-carousel-controls--paused', paused); setPauseLabel(pauseBtn, paused);
      if (paused) stop(); else run();
    });
    const page = () => { const w = innerWidth; return w < 768 ? 2 : w < 1024 ? 4 : w < 1440 ? 5 : 6; };
    const tile = () => originals[0].getBoundingClientRect().width + 20;
    const move = (dir) => {
      paused = true; stop(); controls.classList.add('cmp-carousel-controls--paused'); setPauseLabel(pauseBtn, true);
      const hidden = Math.floor(Math.abs(pos) / tile());
      const n = Math.max(0, Math.min(originals.length - page(), hidden + dir * page()));
      pos = -n * tile();
      track.style.transition = 'transform 1s ease-in-out';
      track.style.transform = `translateX(${pos}px)`;
    };
    prevBtn.addEventListener('click', () => move(-1));
    nextBtn.addEventListener('click', () => move(1));
  });

  // ---- News carousel
  document.querySelectorAll('.news-carousel').forEach((root) => {
    const track = root.querySelector('.news-carousel__track');
    const slides = [...track.children];
    const controls = root.querySelector('.carousel-controls');
    const [pauseBtn, prevBtn, nextBtn] = controls.querySelectorAll('button');
    const current = controls.querySelector('.carousel-controls__current');
    let i = 0; let timer = 0; let paused = false; let started = false;
    const pitch = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transition = 'transform 1s ease-in-out';
      track.style.transform = `translateX(${-i * pitch()}px)`;
      current.textContent = String(i + 1);
    };
    const start = () => { clearInterval(timer); timer = setInterval(() => { if (!paused) go(i + 1); }, 6000); };
    const stopAuto = () => { clearInterval(timer); timer = 0; };
    const pause = (p) => { paused = p; root.classList.toggle('cmp-content-carousel--paused', p); setPauseLabel(pauseBtn, p); };
    onTrigger(root, 0.7, () => { started = true; start(); });
    track.addEventListener('mouseover', stopAuto);
    track.addEventListener('mouseout', () => { if (started && !paused) start(); });
    pauseBtn.addEventListener('click', () => { pause(!paused); if (!paused && started) start(); });
    nextBtn.addEventListener('click', () => { pause(true); go(i + 1); });
    prevBtn.addEventListener('click', () => { pause(true); go(i - 1); });
    window.addEventListener('resize', () => { track.style.transition = 'none'; track.style.transform = `translateX(${-i * pitch()}px)`; });
  });

  // ---- Promo banner reveal
  document.querySelectorAll('.promo-banner').forEach((banner) => {
    const panel = banner.querySelector('.promo-banner__panel');
    const bg = banner.querySelector('.promo-banner__bg');
    const desktop = window.matchMedia('(min-width: 992px)');
    const DURATION = 900;
    const ease = (t) => 1 - (1 - t) * (1 - t); // power1.out
    let from = 0; let p = 0; let target = 0; let raf = 0; let t0 = 0; let p0 = 0;
    const measure = () => { from = panel.offsetHeight + (banner.offsetHeight - panel.offsetHeight) / 2; };
    const paint = () => {
      const e = ease(p);
      panel.style.transform = `translateY(${(from * (1 - e)).toFixed(2)}px)`;
      panel.style.visibility = p === 0 ? 'hidden' : '';
      bg.style.transform = desktop.matches ? `scale(${(1.5 - 0.5 * e).toFixed(4)})` : '';
    };
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / (Math.abs(target - p0) * DURATION || 1));
      p = p0 + (target - p0) * k; paint();
      raf = k < 1 ? requestAnimationFrame(tick) : 0;
    };
    const play = (to) => { if (to === target) return; target = to; p0 = p; t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const update = () => { const r = banner.getBoundingClientRect(); play(r.top + r.height * 0.22 <= innerHeight / 2 && r.bottom > 0 ? 1 : 0); };
    measure(); paint();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { measure(); paint(); update(); });
    update();
  });

  // ---- Lazy image fade (split modules)
  document.querySelectorAll('.split__media img').forEach((img) => {
    if (img.complete && img.naturalWidth) return;
    img.classList.add('is-loading');
    img.addEventListener('load', () => img.classList.remove('is-loading'), { once: true });
  });
})();
