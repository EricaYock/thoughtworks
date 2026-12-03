/* Industry page behaviour — only what fired on live (stardust/replica/motion/en-us-clients-retail-ecommerce-live.json).
   - Recommended reading "View more" / "View less": below 768 px the list shows one card; View more reveals
     the rest and swaps to View less.
   - Back navigation: follows the header (source site.js translateElementOnScroll): scrolling down moves it
     up by the header's current height (120 full / 96 shrunk at >= 1200 px, 54 below), scrolling up resets it
     to 0; transform .2s ease-in-out (CSS).
   - Image + text 50/50: the image fades in when it finishes loading (opacity .6s, CSS). */
(() => {
  document.querySelectorAll('.content-cards').forEach((root) => {
    root.querySelectorAll('.content-cards__toggle').forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        root.classList.toggle('is-expanded');
      });
    });
  });

  const nav = document.querySelector('.back-row--fixed');
  const header = document.querySelector('.site-header');
  if (nav && header) {
    const headerHeight = () => {
      if (window.innerWidth < 1200) return 54;
      return header.classList.contains('shrink-header') ? 96 : 120;
    };
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > lastY) nav.style.transform = `translateY(-${headerHeight()}px)`;
      else if (y < lastY) nav.style.transform = 'translateY(0px)';
      lastY = y;
    }, { passive: true });
  }

  document.querySelectorAll('.media-text__media img').forEach((img) => {
    if (img.complete && img.naturalWidth) return;
    img.classList.add('is-loading');
    img.addEventListener('load', () => img.classList.remove('is-loading'), { once: true });
  });
})();
