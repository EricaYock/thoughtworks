/**
 * back-row — parent-page back link under the hero (canon back row); turns fixed under the
 * header once scrolled past (desktop) / hides with the header on scroll down (< 1200).
 * Decode tier: template-slotted.
 * Schema: stardust/eds-schema/en-us-what-we-do-software-engineering.json (hero back row).
 *
 * Authoring (one cell): link paragraph (desktop label = link text), optional plain paragraph
 * = the mobile label ("Back").
 * @variants fixed — fixed under the header from the start, a flow spacer holds its box, and it
 *   follows the header on scroll (down: up by the header height, up: back) — industry template
 *   (source site.js translateElementOnScroll; schema en-us-clients-retail-ecommerce.json)
 * @variants flush (with fixed; cluster-static-company en-us-careers, source no-default-margin
 *   sub-navigation bar without a back link): no margin under the bar (CSS only).
 * Optional list in the cell (industry siblings, source cmp "sub navigation"): the in-page
 *   links, inline after the back link from 1200 px; below that a label shows the first link
 *   (@ew-exempt presentational copy of the first label; the list stays the authored one).
 */

function sticky(block) {
  const header = () => document.querySelector('header .site-header') || document.querySelector('header');
  const spacer = document.createElement('div');
  spacer.className = 'back-row-spacer';
  block.after(spacer);
  let trigger = null;
  let lastY = window.scrollY;
  const update = () => {
    const desktop = window.innerWidth >= 1200;
    const h = header() ? header().offsetHeight : 54;
    if (trigger === null) trigger = block.getBoundingClientRect().top + window.scrollY - h;
    const y = window.scrollY;
    if (y > trigger) {
      if (!block.classList.contains('sticky')) {
        spacer.style.height = `${block.offsetHeight + parseFloat(getComputedStyle(block).marginBottom)}px`;
        block.classList.add('sticky');
      }
      if (!desktop) block.style.transform = y > lastY ? `translateY(-${h}px)` : 'translateY(0px)';
    } else if (block.classList.contains('sticky')) {
      block.classList.remove('sticky');
      block.style.removeProperty('transform');
      spacer.style.height = '0';
      trigger = null;
    }
    lastY = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => {
    trigger = null;
    update();
  });
}

function fixed(block) {
  const header = () => document.querySelector('header .site-header');
  const spacer = document.createElement('div');
  spacer.className = 'back-row-spacer';
  block.after(spacer);
  const headerHeight = () => {
    if (window.innerWidth < 1200) return 54;
    return header() && header().classList.contains('shrink-header') ? 96 : 120;
  };
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY) block.style.transform = `translateY(-${headerHeight()}px)`;
    else if (y < lastY) block.style.transform = 'translateY(0px)';
    lastY = y;
  }, { passive: true });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .back-row-inner')) return; // re-entrant
  const els = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => els.push(...cell.children));
  });
  const inner = document.createElement('div');
  inner.className = 'back-row-inner';
  const list = els.find((el) => el.tagName === 'UL');
  const linkPara = els.find((el) => el !== list && el.querySelector('a[href]'));
  if (linkPara) {
    const a = linkPara.querySelector('a[href]');
    const label = document.createElement('span');
    label.className = 'back-row-text';
    label.append(...a.childNodes);
    a.append(label);
    els.filter((el) => el !== linkPara && el !== list && el.textContent.trim()).forEach((el) => {
      const mobile = document.createElement('span');
      mobile.className = 'back-row-text-mobile';
      mobile.append(el);
      a.append(mobile);
    });
    if (!a.getAttribute('aria-label')) a.setAttribute('aria-label', label.textContent);
    inner.append(linkPara);
  }
  if (list) {
    const nav = document.createElement('nav');
    nav.className = 'back-row-subnav';
    nav.setAttribute('aria-label', 'sub menu navigation');
    const first = list.querySelector('a');
    if (first) {
      const current = document.createElement('span');
      current.className = 'back-row-subnav-current';
      current.setAttribute('aria-hidden', 'true');
      current.textContent = first.textContent;
      nav.append(current);
    }
    nav.append(list);
    inner.append(nav);
  }
  block.replaceChildren(inner);
  if (block.classList.contains('fixed')) fixed(block);
  else sticky(block);
}
