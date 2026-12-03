/**
 * magazine — "What's new on martinfowler.com" (source cmp magazine): a two-column feature.
 * Left: heading, a profile card (portrait | mist panel: name, role, bio, arrow link) and a
 * featured talk (title, copy, Wistia player). Right: a sidebar heading, a short list of
 * external articles (type, title, arrow link) and a navy promo card (title, button).
 * Decode tier: reconstructive. Unit cluster-static-hubs (en-us-engineering).
 *
 * Authoring, rows classified by content:
 *   first heading-only row = the block heading; a later heading-only row = the sidebar heading
 *   row with an image = profile: image | h3 name, role, bio paragraph(s), italic link
 *   row with a https://fast.wistia.com/embed/medias/<id> link = featured talk: h3, copy, the
 *     video link (the player mounts from it; without the script the link stays usable)
 *   row with an h4 = one sidebar article: type paragraph, h4 title, italic link
 *   any other row = the promo card: bold title paragraph, bold link (primary button)
 * @variants pad-t | pad-b — section spacing.
 * @ew-exempt video link — a media reference, rendered as the Wistia player (not text);
 *   prev / next buttons — presentational (aria labels only)
 */

const WISTIA = /^https:\/\/fast\.wistia\.(?:net|com)\/embed\/(?:iframe|medias)\/([a-z0-9]+)/i;

function loadScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  document.head.append(script);
}

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

function mountVideo(p, link) {
  const id = (link.href.match(WISTIA) || [])[1];
  if (!id) return;
  const frame = wrap('magazine-video');
  const embed = wrap(`wistia_embed wistia_async_${id} videoFoam=true`);
  p.replaceWith(frame);
  embed.append(p);
  frame.append(embed);
  loadScript(`https://fast.wistia.com/embed/medias/${id}.jsonp`);
  loadScript('https://fast.wistia.net/assets/external/E-v1.js');
}

// the source's chevron is a Material Symbols ligature inside the link (presentational, EW4)
function addArrows(root) {
  root.querySelectorAll('.magazine-profile a.button.secondary').forEach((a) => {
    if (a.querySelector('.magazine-icon')) return;
    const icon = document.createElement('span');
    icon.className = 'magazine-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = 'chevron_right';
    a.append(icon);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .magazine-inner')) return; // re-entrant
  const left = wrap('magazine-main');
  const right = wrap('magazine-side');
  const list = wrap('magazine-list');
  let headed = false;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const els = [];
    cells.forEach((cell) => els.push(...cell.children));
    const video = [...row.querySelectorAll('a[href]')].find((a) => WISTIA.test(a.href));
    if (!row.querySelector('img, a[href], p') && row.querySelector('h1, h2, h3, h4')) {
      if (!headed) left.append(wrap('magazine-head', ...els));
      else right.prepend(wrap('magazine-side-head', ...els));
      headed = true;
    } else if (row.querySelector('img')) {
      const media = wrap('magazine-profile-image', ...cells[0].children);
      const text = wrap('magazine-profile-text', ...cells.slice(1).flatMap((c) => [...c.children]));
      left.append(wrap('magazine-profile', media, text));
    } else if (video) {
      const feature = wrap('magazine-feature', ...els);
      left.append(feature);
      mountVideo(video.closest('p') || video, video);
    } else if (row.querySelector('h4')) {
      list.append(wrap('magazine-item', ...els));
    } else {
      right.append(wrap('magazine-promo', ...els));
    }
  });
  if (list.children.length) {
    const promo = right.querySelector('.magazine-promo');
    // below 992 the source slides the articles one at a time (presentational prev / next)
    const nav = wrap('magazine-nav');
    let index = 0;
    ['prev', 'next'].forEach((dir) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `magazine-${dir}`;
      b.setAttribute('aria-label', dir === 'prev' ? 'Previous slide' : 'Next slide');
      b.addEventListener('click', () => {
        const n = list.children.length;
        index = Math.max(0, Math.min(n - 1, index + (dir === 'prev' ? -1 : 1)));
        [...list.children].forEach((it) => { it.style.transform = `translateX(${-index * 100}%)`; });
      });
      nav.append(b);
    });
    if (promo) promo.before(list, nav);
    else right.append(list, nav);
  }
  block.replaceChildren(wrap('magazine-inner', left, right));
  addArrows(block);
}
