/**
 * rl-hero — the AI Research Labs hero (research.thoughtworks.com, served at
 * /en-us/clients/engineering-research; source cmp "herobanner", media-video): a section label,
 * an h1 whose emphasised first word is teal, and a subtitle over the mist band, with the
 * looping illustration video filling the band behind them (wide screens only). The block also
 * paints the microsite's mist page surface on <main> (rl-hero.css).
 * Encoder: stardust/.work/rollout/cluster-static-hubs/encode.mjs (microsite RL branch).
 *
 * Authoring: one row — text (label paragraph, h1, subtitle paragraph) | optional link to the
 * background .mp4 (muted, looped, decorative). Classified by content.
 * @ew-exempt video link — a media reference, rendered as the background video (not text)
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const text = cells.find((c) => c.querySelector('h1'));
  const vcell = cells.find((c) => c !== text && c.querySelector('a[href$=".mp4"]'));
  if (text) {
    text.className = 'rl-hero-text';
    const h1 = text.querySelector('h1');
    const before = h1 && h1.previousElementSibling;
    if (before && before.tagName === 'P') before.className = 'rl-hero-label';
    const after = h1 && h1.nextElementSibling;
    if (after && after.tagName === 'P') after.className = 'rl-hero-subtitle';
  }
  if (vcell) {
    const a = vcell.querySelector('a[href$=".mp4"]');
    const video = document.createElement('video');
    video.className = 'rl-hero-video';
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    video.preload = 'auto';
    const source = document.createElement('source');
    source.src = a.href;
    source.type = 'video/mp4';
    video.append(source);
    vcell.className = 'rl-hero-media';
    vcell.replaceChildren(video);
  }
}
