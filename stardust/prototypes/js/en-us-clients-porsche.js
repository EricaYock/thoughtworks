/* Case-study page behaviour (on top of js/chrome.js, js/motion.js and the industry layer).
   - Social share: the share button toggles the service panel (live: shareaholic overlay,
     .overlay-container.hide/.show); links carry the page URL and title.
   - Back navigation: fixed under the header once the banner has scrolled by (live
     .backNavigation.sticky), then follows the header like the industry back row. */
(() => {
  const share = document.querySelector('.share');
  if (share) {
    const btn = share.querySelector('.share__btn');
    const panel = share.querySelector('.share__panel');
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    const hrefs = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      mastodon: `https://mastodonshare.com/?url=${url}&text=${title}`,
      email: `mailto:?subject=${title}&body=${url}`,
    };
    share.querySelectorAll('.share__link').forEach((a) => {
      const svc = a.dataset.service;
      if (hrefs[svc]) {
        a.href = hrefs[svc];
        if (svc !== 'email') { a.target = '_blank'; a.rel = 'noopener'; }
      } else if (svc === 'copy') {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
        });
      }
    });
    // live: open = button.hide + panel .show (slideFromRight); close = panel
    // .show-hiding-animation (slideFromLeft), then .hide and the button returns
    let open = false;
    const setOpen = (next) => {
      if (next === open) return;
      open = next;
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        panel.hidden = false;
        panel.classList.remove('hide', 'show-hiding-animation');
        panel.classList.add('show');
        btn.classList.add('hide');
        return;
      }
      panel.classList.add('show-hiding-animation');
      panel.addEventListener('animationend', () => {
        panel.classList.remove('show', 'show-hiding-animation');
        panel.classList.add('hide');
        panel.hidden = true;
        btn.classList.remove('hide');
      }, { once: true });
      if (!window.matchMedia('(min-width: 768px)').matches) panel.dispatchEvent(new Event('animationend'));
    };
    btn.addEventListener('click', () => setOpen(!open));
    const close = share.querySelector('.share__close');
    if (close) close.addEventListener('click', () => setOpen(false));
    window.addEventListener('scroll', () => setOpen(false), { passive: true });
  }

  const row = document.querySelector('.back-nav--share');
  const banner = document.querySelector('.story-banner, .hero-banner');
  const header = document.querySelector('.site-header');
  if (row && banner && header) {
    const holder = document.createElement('div');
    holder.className = 'back-row-holder';
    holder.setAttribute('aria-hidden', 'true');
    row.before(holder);
    const headerHeight = () => {
      if (window.innerWidth < 1200) return 54;
      return header.classList.contains('shrink-header') ? 96 : 120;
    };
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const limit = banner.getBoundingClientRect().bottom + y - headerHeight();
      const sticky = y > limit;
      if (sticky !== row.classList.contains('sticky')) {
        const mb = parseFloat(getComputedStyle(row).marginBottom) || 0;
        holder.style.height = sticky ? `${row.offsetHeight + mb}px` : '';
        row.classList.toggle('sticky', sticky);
      }
      if (sticky && y > lastY) row.style.transform = `translateY(-${headerHeight()}px)`;
      else if (y < lastY || !sticky) row.style.transform = '';
      lastY = y;
    };
    window.addEventListener('scroll', update, { passive: true });
  }
})();
