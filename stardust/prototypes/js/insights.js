/* Listing archetype (insights) interactions.
   - Topic index (tag list): an alphabet group button selects its panel (.is-active on button and panel,
     aria-selected kept in step), as the source tagList script toggles .active.
   Carousel: js/motion.js (news carousel); vertical tabs: the program layer script. */
(() => {
  document.querySelectorAll('.topic-index').forEach((root) => {
    const groups = [...root.querySelectorAll('.topic-index__group')];
    groups.forEach((btn) => btn.addEventListener('click', () => {
      groups.forEach((g) => {
        const on = g === btn;
        g.classList.toggle('is-active', on);
        g.setAttribute('aria-selected', String(on));
        const panel = document.getElementById(g.getAttribute('aria-controls'));
        if (panel) panel.classList.toggle('is-active', on);
      });
    }));
  });
})();
