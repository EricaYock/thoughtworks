/**
 * hero-video — full-bleed hero with a looping background video, a white gradient and the
 * page title (source herobanner .large-banner.lottie-animation). The stage is fixed under
 * the header; a spacer keeps its height in the flow and the following sections paint over
 * it. Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json (section "hero-video").
 *
 * Authoring (one row, cells classified by content): poster image + a link to the mp4
 * (root-relative /media/… path) | h1 title — an <em> inside it is the source's flamingo
 * accent line, the rest renders ink. Without a video link the poster image alone shows.
 *
 * @ew-exempt video link — a media reference, rendered as the <video> source (not text)
 */

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-video-stage')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const stage = wrap('hero-video-stage');
  const media = wrap('hero-video-media');
  const title = wrap('hero-video-title');
  let poster = null;
  let videoHref = null;
  els.forEach((el) => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    const a = el.querySelector('a[href]') || (el.tagName === 'A' ? el : null);
    if (a && /\.mp4(\?|#|$)/i.test(a.getAttribute('href'))) {
      videoHref = a.getAttribute('href');
    } else if (img && !poster) {
      poster = wrap('hero-video-poster', img.closest('picture') || img);
    } else if (/^H[1-6]$/.test(el.tagName) || el.textContent.trim()) {
      title.append(el);
    }
  });
  if (poster) stage.append(poster);
  stage.append(media);
  if (videoHref) {
    const video = document.createElement('video');
    video.className = 'hero-video-video';
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    const posterImg = poster && poster.querySelector('img');
    if (posterImg) video.poster = posterImg.currentSrc || posterImg.src;
    const source = document.createElement('source');
    source.src = videoHref;
    source.type = 'video/mp4';
    video.append(source);
    media.append(video);
  }
  media.append(wrap('hero-video-gradient'));
  const grid = wrap('rgrid', wrap('hero-video-inner', title));
  stage.append(wrap('hero-video-overlay', grid));
  const scroll = wrap('hero-video-scroll');
  scroll.setAttribute('aria-hidden', 'true');
  stage.append(scroll);
  const video = media.querySelector('video');
  if (video) {
    const btn = document.createElement('button');
    btn.className = 'hero-video-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Pause video');
    btn.title = 'Pause video';
    btn.addEventListener('click', () => {
      const pause = !video.paused;
      if (pause) video.pause();
      else video.play();
      btn.classList.toggle('is-paused', pause);
      const label = pause ? 'Play video' : 'Pause video';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
    stage.append(btn);
    video.play().catch(() => {});
  }
  block.replaceChildren(stage, wrap('hero-video-spacer'));
}
