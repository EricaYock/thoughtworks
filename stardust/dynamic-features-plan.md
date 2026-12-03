# Dynamic features plan — www.thoughtworks.com

1. **Static first (rollout C):** every page ships as static content; modals (WeChat, locale) and the header drawer are rebuilt natively (self).
2. **Martech (before deploy):** martech-scaffold.mjs writes scripts/martech.js from stardust/martech-contract.json — all parts disabled; dynamics-check verifies nothing loads by default.
3. **Forms:** Marketo embed kept (contact-us); owner allows the new origin.
4. **Search:** interim — header search submits to the source search; owner decides an index-backed search.
5. **Verification:** stardust/dynamics/parity.json replayed by dynamics-check.mjs on the published origin at rollout.
Owner decisions: see dynamic-features.md § Decision batch.
