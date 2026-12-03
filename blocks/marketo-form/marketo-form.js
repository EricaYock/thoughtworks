/**
 * marketo-form — subscription form band: copy column beside the source's Marketo form (source
 * cmp "marketo form", align-right). The form itself is the source embed (forms2, same
 * munchkin id and form id — stardust/dynamic-features.md row 21, embed-passthrough): it
 * renders here and submits only where Marketo accepts the origin.
 * Decode tier: template-slotted.
 * Encoder: stardust/.work/rollout/cluster-listing/encode.mjs (sibling tier, no prototype schema).
 *
 * Authoring: one cell of copy (h2, paragraphs; blank paragraphs are spacer lines), then
 * key | value rows: Base (Marketo instance URL), Munchkin (id), Form (id), optional Redirect
 * (URL opened after a successful submit) and Anchor (the in-page id the block takes, e.g.
 * "subscription" for a #subscription link). Config rows are read and kept, hidden.
 * @variants pad-t | pad-b — section spacing
 */

const KEYS = ['base', 'munchkin', 'form', 'redirect', 'anchor'];

function el(tag, className, ...nodes) {
  const e = document.createElement(tag);
  e.className = className;
  e.append(...nodes);
  return e;
}

function loadScript(src) {
  window.marketoForms2 = window.marketoForms2 || new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  return window.marketoForms2;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .marketo-form-inner')) return; // re-entrant
  const cfg = {};
  const desc = el('div', 'marketo-form-description');
  // the config rows stay in the DOM (moved, hidden) so authors keep editing them in place
  const config = el('div', 'marketo-form-config');
  config.hidden = true;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const key = cells[0] && cells[0].textContent.trim().toLowerCase();
    if (cells.length === 2 && KEYS.includes(key)) {
      cfg[key] = cells[1].textContent.trim();
      config.append(row);
      return;
    }
    cells.forEach((cell) => desc.append(...cell.children));
  });
  const holder = el('div', 'marketo-form-form');
  const wrapper = el('div', 'marketo-form-wrapper', desc, holder);
  const inner = el('div', 'marketo-form-inner', wrapper, config);
  if (cfg.anchor) block.id = cfg.anchor;
  block.replaceChildren(inner);
  if (!cfg.base || !cfg.munchkin || !cfg.form) return;

  const form = document.createElement('form');
  form.id = `mktoForm_${cfg.form}`;
  holder.append(form);
  const base = cfg.base.replace(/\/$/, '');
  loadScript(`${base}/js/forms2/js/forms2.min.js`).then(() => {
    window.MktoForms2.loadForm(base.replace(/^https?:/, ''), cfg.munchkin, Number(cfg.form), (f) => {
      if (!cfg.redirect) return;
      f.onSuccess(() => {
        window.location.href = cfg.redirect;
        return false;
      });
    });
  }).catch(() => {
    holder.classList.add('is-unavailable');
  });
}
