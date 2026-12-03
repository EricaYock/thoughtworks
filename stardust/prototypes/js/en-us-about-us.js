/* Static archetype (en-us-about-us) interactions.
   - Horizontal tabs: a pill tab selects its panel (.is-active, aria-selected kept in step).
   - Quote carousel: next / previous move the track one slide (transform 1 s ease-in-out, CSS), the counter
     follows; the source loops (clone slides), so the index wraps.
   - Icon list, six-card carousel: one card per step, the counter names the last visible card
     (1 / 2 / 3 per view below 768 / 1024 / from 1024). Replaces the program layer's below-1024 handler.
   Vertical tabs: the program layer script; logo rail: js/motion.js; View more: the industry layer script. */
(() => {
  document.querySelectorAll('.htabs').forEach((root) => {
    const tabs = [...root.querySelectorAll('.htabs__tab')];
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.classList.toggle('is-active', on);
      });
    }));
  });

  document.querySelectorAll('.quote-carousel').forEach((root) => {
    const track = root.querySelector('.quote-carousel__track');
    const slides = [...track.children];
    const [prevBtn, nextBtn] = root.querySelectorAll('.carousel-controls__buttons button');
    const current = root.querySelector('.carousel-controls__current');
    let i = 0;
    const pitch = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const go = (to) => {
      i = (to + slides.length) % slides.length;
      track.style.transform = `translateX(${-pitch() * i}px)`;
      current.textContent = String(i + 1);
    };
    nextBtn.addEventListener('click', () => go(i + 1));
    prevBtn.addEventListener('click', () => go(i - 1));
  });

  document.querySelectorAll('.icon-list--carousel').forEach((root) => {
    const list = root.querySelector('.icon-list__cards');
    const cards = [...list.children];
    const current = root.querySelector('.carousel-controls__current');
    const buttons = [...root.querySelectorAll('.carousel-controls__buttons button')].map((b) => {
      const fresh = b.cloneNode(true); b.replaceWith(fresh); return fresh;
    });
    const perView = () => (innerWidth >= 1024 ? 3 : innerWidth >= 768 ? 2 : 1);
    let i = 0;
    const go = (to) => {
      i = Math.max(0, Math.min(cards.length - perView(), to));
      list.style.transform = i ? `translateX(${-(cards[1].offsetLeft - cards[0].offsetLeft) * i}px)` : '';
      current.textContent = String(i + perView());
    };
    buttons[0].addEventListener('click', () => go(i - 1));
    buttons[1].addEventListener('click', () => go(i + 1));
    go(0);
    window.addEventListener('resize', () => go(i));
  });
})();
