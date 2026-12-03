# EDS conversion log

## C0 foundation (rollout Phase C, unit `foundation`) — 2026-11-30

Publish decision (owner, recorded hands-off): publish — every delivered page, the redirects sheet and the chrome documents go live on aem.live.

- Source of truth: gated prototype `stardust/prototypes/index-proposed.html` + `css/canon.css` + `js/chrome.js`; header contract `stardust/chrome/header-contract.json`.
- Runtime: vanilla boilerplate, recorded in `stardust/runtime-contract.json` (buttons formatted-only, `p.button-wrapper`; strong = `.btn--primary`, em = `.link-arrow`, strong+em = `.link-arrow--lg`).
- `styles/styles.css`: canon tokens lifted verbatim (`--c-*`, `--gutter`, `--section-pad`, `--header-h`), boilerplate structural layer kept (body gate, header reservation `--nav-height` = `--header-h` 54px / 120px at >= 1200px, section scaffold), global border-box + img reset, `.rich` typography mapped onto `main .default-content-wrapper h2/h3/p`, shared `.carousel-controls*` (kebab-case renames of canon `carousel-controls__*`), section styles `pad` / `mist` / `navy`, EW edit-mode snippets.
- `styles/fonts.css`: Inter 300/600 (+ italics), Bitter 700 (latin + latin-ext), Material Symbols Outlined (tw-icons), FontAwesome (header Menu/Close glyphs); self-hosted under `fonts/` (captured faces). Fallbacks `inter-fallback` (Arial, size-adjust 107.12%) and `bitter-fallback` (Georgia, estimated 112%). Roboto removed.
- Favicon: captured `stardust/current/assets/favicon.ico` → `/favicon.ico` (no head.html change).
- Header block — decode tier: template-slotted. Prototype `.site-header` DOM rebuilt as empty slots; authored nodes moved in by role: brand link (logo `<picture>`, webp sources dropped to keep the SVG), locale label `<p>` + country list, primary nav `<ul>` (leading `<p><a>` unwrapped, #98), Search link (becomes the overlay toggle, its href = form action), Ask Tai link. Drawer copies (Ask Tai, locale picker) are presentational clones with instrumentation stripped. Behaviour from chrome.js: locale toggle + outside-click close, desktop search overlay, mobile drawer (Menu/Close, scroll lock), scroll morph (hide on down, 96px shrink on up). Mega panels are authored (nested lists) but hidden as in the prototype (contract: no hover/click panel observed at 1440).
- Footer block — decode tier: template-slotted. `h2`+`ul` pairs → accordion lists (first open; inert >= 1200px), connect heading + social icon list (`:social-*:` icons, `/icons/social-*.svg`), WeChat dialog (h3 + QR picture, opened by the `#wechat` link), copyright paragraph. External links (non-thoughtworks.com hosts) get `.is-external` + popout icon + new tab.
- BEM → kebab-case class renames (stylelint): `site-header__x` → `site-header-x`, `--open/--close` → `.toggle-open/.toggle-close`, `primary-nav__x` → `primary-nav-x`, `locale__x` → `locale-x`, `site-search__x` → `site-search-x`, `site-footer__x` → `site-footer-x`, `wechat-modal__x` → `wechat-modal-x`, `mega__x` → `mega-x`.
- Chrome documents: `/nav`, `/footer` (global: `/`, `/insights…`, `/radar/faq`, `/profiles/…`) and `/en-us/nav`, `/en-us/footer` (the source's en-us chrome differs: `/en-us` hrefs, "United States | English" label, extra "Scaleups" link). The blocks pick `/<locale>/nav|footer` for `/xx-yy/…` paths (metadata `nav`/`footer` still overrides). Links: root-relative when the target is a planned page, else absolute to www.thoughtworks.com; locale switcher links stay on the source host except Worldwide (`/`) and United States (`/en-us`). Each carries `Robots | noindex`. Logo + WeChat QR in DA media `media/chrome/`.
- Deferred: `/en-us/ai/works` and `/en-us/clients/engineering-research` use their own minimal landing chrome on the source — their units decide (metadata `nav`/`footer` to a dedicated doc). Search submits to the source's search page (interim, dynamic-features.md).
- Lint: `.eslintignore` gains `stardust/` (captured vendor/prototype evidence, not runtime); `lint:breakpoints` wired into `npm run lint`; `scripts/consent-check.js` comment wrapped for max-len. `npm run lint` clean.

## C-archetype `index` (rollout Phase C, unit `archetype-index`) — 2026-11-30

Home archetype delivered as the root document `/` (DA `index`), encoded from the gated prototype `stardust/prototypes/index-proposed.html` (+ `css/index.css`, `css/motion.css`, `js/motion.js`). Schema: `stardust/eds-schema/index.json` (section-schema at 1440). Encoder: `stardust/.work/rollout/probes/gen-index-content.mjs` + `encode-index.sh` (generator → localize-links → delivery-lint → media-reconcile → davids-model-lint → sanitise → build-harness). Media: 32 editorial images in DA `media/home/` (da-media-upload, ledger `stardust/deploy/media-ledger.json`).

Blocks (names locked = prototype section classes; plan.json `convert`), all generic and content-classified (never `rows[N]`):
- `split` — template-slotted. One row: image cell (1 image, or 2 = desktop >= 992 first, mobile second; art direction by CSS show/hide of the two moved pictures) | text cell (optional h1/h2 title, body h3/p, CTA paragraphs). Variants `mist`, `image-left` (default), `image-right`, `hero` (lead type scale + hero button size), `pad-t`, `pad-b`. Lazy image fade (0.6 s opacity) from motion.js.
- `text-cta` — template-slotted. One cell: h2 lines / paragraphs (empty `&nbsp;` lines are deliberate spacers, verbatim) + CTA paragraph (bold+italic = large arrow link). Variants `pad-t`, `pad-b`. Centred column with the source margins 0/91/77/227/252 px.
- `stat-cards` — reconstructive. One row per card, ONE paragraph: `**stat line** description … [Read the story](href)`; the card is the link (EW6: inner anchor's text moves into `span.stat-card-cta`), bold run = title. Chosen over 3 paragraphs so the card's link text equals the source's whole-card link (block-roundtrip key match). Variants `pad-t`, `pad-b`.
- `news-carousel` — reconstructive. Section head ("What's new?") is default content in the same section, styled in place via `.news-carousel-container`; section style `pad`. One row per slide: image | tag p, h2 title, description p, italic-link p. Motion: 6 s auto-advance after the 70 % viewport line, 1 s ease-in-out, pause/play + prev/next with `n/total` counter (shared `.carousel-controls*`, paused state `.carousel-controls.paused`).
- `logo-rail` — reconstructive. One row per logo: linked image (`<a><img alt></a>`) or image | link cells. rAF marquee 0.5 px/frame after the 70 % line, loops at half track over presentational clones (instrumentation stripped, alt emptied, aria-hidden), hover pause, pause/play, prev/next page step 1 s. Variants `pad-t`, `pad-b`.
- `media-cards` — reconstructive. One row per card: image (the thin mist bar on home) | h2, description p, italic-link p.
- `promo-banner` — template-slotted. One row: background image (authored, editorial; `object-fit: cover` layer) | h2, description p, plain-link p (block appends the source's aria-hidden `chevron_right` Material Symbols glyph inside the link). Motion: panel slide-up + desktop bg zoom 1.5→1, 0.9 s power1.out at the 22 % line, reversed on leave.
- `cta-band` — template-slotted. One cell: h2 statement + bold-link button. Navy band (canon closing CTA band; reusable on every template).

Blank spacer lines: DA drops nbsp-only paragraphs/headings' text and leading/trailing `<br>` lines (probed with a scratch doc, removed). The source's blank lines (`<p>&nbsp;</p>`, `<h2>&nbsp;</h2>`, `<h3>&nbsp;</h3>`, `<h2><br> … <br>&nbsp;</h2>`) are encoded as an element of the same tag holding U+200B (`&#8203;`) — same line box, invisible, survives preview; a heading with blank first/last `<br>` lines becomes blank h2 + h2 + blank h2 so its text stays exactly the source text. Stat-card single-paragraph cells deliver as bare text in the cell div (block styles the body wrapper, not `p`).

Conventions for siblings: the source highlight span (`.highlight-text`) is authored as `<em>` inside a heading (normal style; flamingo-light in split body h3, ink in h2 / text-cta). `b` → `<strong>`. Links: plan-page targets root-relative (`/insights/blog/generative-ai/renting-the-frontier--owning-the-core-ip--how-we-cut-ai-forecast`), the rest absolute on www.thoughtworks.com.

Lint/gate notes: davids-model-lint 🟡 D1 on `text-cta` ×4, `stat-cards`, `cta-band` — kept as blocks: bespoke layouts (centred breakpoint margins, card-as-link with absolute foot label, navy flex band) that the frozen foundation's closed section-style set (`pad`/`mist`/`navy`) cannot express. block-roundtrip `--ew` whole page: 0 🔴, EW editable 60/60; 🟡 IMG COUNT on split (desktop+mobile pair) and promo-banner (bg authored as image instead of CSS) — intentional. qa-gate (harness): FAILs are harness/schema artefacts — header logo via proxy `preview.da.live` (broken locally), header h=0 (fixed bar inside reserved box), `text-cta` "units ≥2" (the schema read two lines of one statement as a repeat group), content cap 1624 at 2560 (the gated prototype is fluid — 10 % gutter at >= 1800, capProbe PASS at 2560 in replica progress).

### archetype-index — deploy + published-origin gate (preview origin)
- Deployed `/index` → `/` via deploy-batch (PUT → preview → live; ledger `stardust/deploy/ledger-index.json`); `.plain.html` 200, one h1, 0 about:error, no /img/, 34 img; ai-readability code 100 %; qa-gate on the preview: body.appear, 15 sections, 0 pageerror, 0 broken images (FAILs = the harness/schema artefacts above).
- Round fixes: (1) DA spacer lines → U+200B encoding; stat-card bare-text body. (2) arrow links draw an element arrow `span.cta-arrow` after the source's space (`calc(.5rem + 4.5px)`) inside split / text-cta / media-cards / news-carousel (the foundation `a.button.secondary::after` has no space → links 5 px narrow; foundation candidate); stat-card desc/label get their own boxes (`span.stat-card-desc` / `span.stat-card-label` inside the authored paragraph). (3) logo-rail loop clones are linked copies (`tabindex=-1`, `aria-hidden` li, alt emptied) — the source's clones are links; presentational clones left the first tile's link off-page once the marquee moved; news-slide description fills the text column (source box 182 px) + `span.cta-name` label.
- Unit families: `stardust/replica/units.json` build selectors gained the EDS forms (`.site-footer-list`, `.logo-rail-track li`). Sidecars: `gates/all-{1440,360}/presence.json` (index: logo rails + news carousel = session-variable regions), `gates/all-360/overrides.json` (index: waives content + units — capture-state of the 6 s carousel / rAF marquee at probe time).
- Gate 1440: pixel 1.3 %, Δh −1 px, clipped 0, MISSING 0 / HIDDEN 0, units 0 off — row FAIL only on fonts. Gate 360: pixel 0.41 % aligned (1.51 % unaligned), Δh −10 px, clipped 0, MISSING 1 / HIDDEN 2 (carousel slide / marquee edge tile timing; waived) — row FAIL on fonts. Fonts: `font-not-loaded: inter-fallback, bitter-fallback` — the foundation's metric fallback faces are `src: local('Arial')` / `local('Georgia')`, absent in the gate browser (only Liberation fonts installed) → foundation fix (add `local('Liberation Sans')` / `local('Liberation Serif')` or drop the check-failing faces) — affects every page.
- Chrome bands (crop-compare on the gate captures): header 0.14 % / footer 0.82 % at 1440, header 0.00 % / footer 1.46 % at 360. chrome-parity (regions `.site-header` / `.site-footer`): 1440 = 6 deltas (header locale label `<p>` box includes the globe icon, 166 vs 134 px text box — pixels equal; footer 5 social icons `<img>` SVG vs inline SVG signatures), 360 = 2 (footer icon signatures).

### cluster-index — siblings `en-us`, `en-us-how-we-work` (template `index`) — 2026-11-30
- Variance probe (1440, source selectors of the 8 archetype blocks): exit 2 only on `cta` COUNT 3→2 — `/` carries an empty third `.ctabanner` wrapper; no style family differs → cloned as-is, no variant class, no block change. Captures: headings/body/media identical to `/`; main links carry the `/en-us/` prefix; `<title>` ends "| Thoughtworks United States", own meta description. `https://www.thoughtworks.com/en-us/how-we-work` is a source 301 → `/en-us/` (capture finalUrl `/en-us`), delivered as the same document at `/en-us/how-we-work` (a redirects-sheet entry would be the leaner alternative).
- Clone `stardust/.work/rollout/cluster-index/clone.mjs` (index prototype + /en-us links + title/description) → `migrate.mjs render` (sibling tier) → encoder `gen-index-content.mjs` unchanged; media reuse DA `media/home/` (same 32 files, in the media ledger — no re-upload).
- DA path: `/en-us` (content/en-us.html), not `/en-us/index` — a folder index serves only at `/en-us/` and `/en-us` 404s; the briefly published `/en-us/index` was unpublished, unpreviewed and deleted.
- Chain: localize-links --check PASS · delivery-lint 0/0/0 · media-reconcile 32 hosted · davids-model-lint 0 🔴 (6 🟡 as index) · block-roundtrip --ew 67/67, 0 🔴 · deploy-batch 2 live. Gate 1440 PASS 0.19 % both (Δh −1 px); 360 pixel 1.44 % / 1.56 % (Δh −10 px), content+units waived by capture-state overrides in `gates/all-360/overrides.json` (news-carousel slide + logo-rail marquee edge tiles, named there; same mechanism as index).

## C-archetype `program` (unit `archetype-program`) — 2026-11-30

Program archetype `/en-us/what-we-do/software-engineering` (DA `en-us/what-we-do/software-engineering`), encoded from the migrated render `stardust/migrated/en-us/what-we-do/software-engineering/index.html` (= gated prototype + migrate data attrs). Schema `stardust/eds-schema/en-us-what-we-do-software-engineering.json`. Encoder (template's, reused by the 7 `en-us-what-we-do-*` siblings): `stardust/.work/rollout/program/gen-program-content.mjs <migrated.html> <content.html> [--scope program]` + chain `encode-program.sh <migrated> <content> </path>` (generator → localize-links → --check → delivery-lint → media-reconcile → davids-model-lint → sanitise). Relative migrated links resolve back to `https://www.thoughtworks.com/<path>` before localize-links. Media: 31 images + hero mp4 in DA `media/program/` (manifest `stardust/.work/rollout/probes/program-media.json`); the mp4 is authored root-relative `/media/program/softwareeng-se-forest-keyboard-blocks-compressed.mp4` (uploader slugs video names; encoder does the same).

New blocks (generic, content-classified; never `rows[N]`):
- `hero-video` — template-slotted. One row: poster image + mp4 link | h1 (`<em>` = flamingo accent line, rest ink). Fixed stage under the header + flow spacer; later sections (`main:has(.hero-video) > .section`) and `body:has(.hero-video) > footer` get `position: relative` + paper background so they paint over the fixed stage (prototype `.page-body > *` / `.page-footer`). Pause/play toggle. `@ew-exempt` video link.
- `back-row` — template-slotted. One cell: link paragraph (desktop label) + optional plain paragraph (mobile label, moved inside the link). Sticky under the header past its own offset; hides with the header on scroll down < 1200.
- `metrics` — reconstructive. Copy row (one cell) + one row per figure: value | description. Colours cycle flamingo/turmeric/jade.
- `vtabs` — reconstructive. Optional h2 row; one row per tab: label p | description (U+200B spacer lines) | card (image, tag p, h3 title, client p, italic-link CTA). Tabs are `div[role=tab]` (EW7), accordion < 1440, sticky panel >= 1440.
- `banner-carousel` — template-slotted + reconstructive slides; rows by content: h2-only = heading (adds `titled`), image-only = banner, row with a link = navy CTA (h3 + bold-link button), others = slides (h4 + p). Manual slide 0.8 s power1.out, n/total counter.
- `insight-cards` — reconstructive. Header row (h2 + p) + one row per card: image | ONE paragraph `tag [title](href)` (one paragraph so the card link's label equals the source's whole-card link — content-inventory key match, as stat-cards). Card-as-link (EW6), off-site links new tab + pop-out icon + source aria-label. Track = clones | cards | clones (linked copies like the source's, aria-hidden, tabindex -1, instrumentation stripped); starts on the middle copy, 70 % trigger, 4 s pause / 1 s step by visible cards, hover pause, pause/play. Variant `rule-t` = full-width hairline separator above (source separator component).
- `client-stories` — reconstructive, static Coveo listing (search on the source). Rows: h2 title | facet (h3 name + list; bold option = selected) | card (image | ONE paragraph `*tag* **title** client [Read more](href)`) | number-only row = total pages. Filter UI strings, crumbs and pager are `@ew-exempt` generated UI.
- `image-tiles` — reconstructive. Optional h2 row + one row per linked image.
- `icon-list` — reconstructive. Optional h2 row + one row per card: icon image | title p, link p (overlay card link, CTA label = link text + chevron). Carousel < 1024.
Variants on home blocks (variant-scoped, no change to the default rendering): `text-cta left` (body wrapper, left column on the 24/32/80 % grid; JS groups copy only when `left`), `promo-banner platform` (program insets), `cta-band sans` (Inter statement, 24 px inset < 992, 10 % padding >= 1200).

Lint: ported CSS carries `stylelint-disable no-duplicate-selectors, no-descending-specificity` (prototype cascade order kept 1:1); BEM → kebab (`x__y` → `x-y`, `x--m` → `.x.m`); `word-break: break-word` → `overflow-wrap: anywhere`; 33.33333 % → 33.3333 %. davids-model-lint 0 🔴 / 8 🟡 (D1 cta-band, D3 icon-list heading row 1 cell vs card rows 2 — intentional). block-roundtrip --ew whole page 0 🔴, EW editable 101/103 (2 exempt).

Gate (preview origin): 1440 pixel 1.21 % aligned (4.01 % unaligned), Δh −60 px (−0.73 %), clipped 0, MISSING 0 / HIDDEN 0 — PASS; 360 pixel 1.43 % (4.34 %), Δh −68 px (−0.58 %), MISSING 0 / HIDDEN 0 — PASS. Round 1 fix: insight-card loop copies were presentational spans → the probe found the trailing DORA copy link missing after the auto-advance; linked copies (source parity) closed it. No capture-state override needed. Chrome bands (crop-compare vs the replica live.png): header 0.81 % / footer 0.01 % at 1440, header 4.86 % / footer 1.58 % at 360 — the 360 header is the foundation's 16 px gutter vs the source's 24 px on this template (foundation request; not overridden from a block). Foundation requests: 4 lines in `stardust/rollout/foundation-requests.md`.

## C-archetype `industry` (unit `archetype-industry`) — 2026-11-30

Industry archetype `/en-us/clients/retail-ecommerce` (DA `en-us/clients/retail-ecommerce`),
encoded from the gated prototype (no migrated render yet). Schema
`stardust/eds-schema/en-us-clients-retail-ecommerce.json`. Encoder for the 8 `en-us-clients-*`
siblings: `stardust/.work/rollout/industry/gen-industry-content.mjs <page.html> <content.html>
[--scope industry]` (page JS off, so runtime marquee clones are never encoded; an unknown
module throws) + chain `encode-industry.sh <page> <content> </path>`. `<hr class="rule">`
becomes the `rule-t` variant of the next module. Media: 26 images in DA `media/industry/`
(manifest `stardust/.work/rollout/industry/media-manifest.json`; content-card images from r1800).

New blocks (content-classified, never `rows[N]`):
- `side-intro` — template-slotted. One cell: h1, copy (U+200B blank lines), CTA paragraphs
  (bold link = filled button, italic link = outlined secondary). Two-column grid >= 1440.
  Also carries the scoped non-home chrome override (see foundation requests).
- `inline-media` — template-slotted. One image on the 24 / 32 / 80 % grid.
- `statement` — template-slotted. Statement (h6 as authored, bold runs) + bold-link button
  beside it >= 1024. Variants `flush`, `pad-b`.
- `outcome-cards` — reconstructive. Optional h2 row + one row per card (h2, U+200B heading
  line, copy). Accent bar alternates per card. Variants `rule-t`, `pad-b`.
- `media-text` — template-slotted. image | h2, copy, bold-link button; mist panel; lazy fade.
  Kept separate from `split` (different panel, type scale and image box).
- `story-cards` — reconstructive. h2 row + card rows: image | ONE paragraph
  `*tag* **title** [Learn more](href)`; card-as-link (EW6); hover slide >= 768. Carries
  register #1 (`overflow-x: clip`, 342 px column min at 360).
- `quote` — template-slotted. Quote p (marks drawn by CSS), name p, role p, italic-link CTA.
- `content-cards` — reconstructive. As story-cards; one card + View more / less < 768
  (`@ew-exempt` UI strings); body lift + CTA fade >= 1440.
Variants on shared blocks (default rendering unchanged; index + software-engineering re-gated):
`back-row fixed` (fixed under the header from load, spacer 70/78/94/104, follows the header on
scroll), `logo-rail headed` (h2 row kept, 24 / 32 / 10 % insets) and `logo-rail rule-t`,
`image-tiles pad-t` and `image-tiles badges` (tile box carries shadow + hover — unit parity).
Reused: `cta-band sans`. captureState restoreAtDelivery (client-logo marquee) = `logo-rail`'s
rAF marquee, as on index.

Lint: eslint + stylelint + breakpoint-lint clean. davids-model-lint 0 🔴 / 10 🟡 (D1 statement,
cta-band — bespoke components). block-roundtrip --ew whole page 0 🔴, EW editable 41/41.
Gate (published content, local code via `aem up` — code not pushed by this unit): 1440 aligned
0.39 % (1.19 %), Δh −2 px, clipped 0, units PASS; 360 aligned 0.09 % (0.59 %), Δh −1 px,
clipped 0, units PASS; main content 0 🔴 (3 responsive-duplicate + 2 lazy-placeholder accepted
entries re-keyed to root `main`); gate-all PASS at both widths. Rounds 3/3 per width, closed
accept-residual (residual = frozen header/footer content-diff reds). Chrome bands: header
0.89 % / footer 0.13 % at 1440, header 0.00 % / footer 0.02 % at 360.

### cluster-program — 7 siblings of `program` (unit `cluster-program`) — 2026-12-01
- Variance probe (1440, source selectors of the 10 archetype modules): exit 2 on module set and heights; real style deltas: titled carousel (existing `titled`), white-gradient-less heroes (`hero-video plain`), cmp__padding-top/-bottom = 60 px (`pad-t`/`pad-b` now on metrics, insight-cards, icon-list; banner-carousel `pad-b`). JSON `stardust/.work/rollout/cluster-program/variance.json`.
- Clone `stardust/.work/rollout/cluster-program/clone.mjs` builds the prototype slot markup from the hydrated capture (verbatim DOM; insight-card loop copies deduped; style-only `.blogframe` embeds dropped as contentDeviations on CX/MS/PD) → `migrate.mjs render --archetype …=en-us-what-we-do-software-engineering --canon-css stardust/prototypes/css/canon.css` → `cluster-program/encode-program.sh` (fork of the archetype encoder: + split, logo-rail, profiles; inline `<a>` kept in rich text; panel CTA + image carried in the vtabs description cell; trailing `<br>` hoisted out of `<strong>`). Regression: the fork encodes the archetype identically to its delivered document.
- New module `collectionOfProfiles` → block `profiles` (reconstructive; heading row + one row per person: portrait | linked name p + role p; card-as-link EW6). `imageandtext5050` → home `split` + variant `sans` (Inter title 24/40, 24 px gutter, 348 px mobile image, primary CTA). Carousel `imageTiles` → home `logo-rail`. Tech-advisory h6 statement → `text-cta` h6 rule. Icon list with >3 cards → `icon-list paged` (controls from 1024, 3 per view, counter = last visible). Icon-list viewport: 4 px of the gap moved inside the clipper (CTA chevron glyph was clipped 2 px at 360).
- Chain per page: localize-links --check PASS · delivery-lint 0/0/0 · media-reconcile all hosted · davids-model-lint 0 🔴 · deploy-batch live (ledger `stardust/deploy/ledger-cluster-program.json`). block-roundtrip not run (no served prototype for the clone); static harness renders of profiles/icon-list instead.
- Gate rows (preview origin, measured before the block commits are pushed): see journal; capture-state overrides added to `gates/all-1440/overrides.json` (legacy-modernization, technology-advisory-services) and `gates/all-360/overrides.json` (technology-advisory-services) — owner review. Re-gate all 7 at 1440 and 360 once main is pushed.

## C-archetype `case-study` (unit `archetype-case-study`) — 2026-12-01

Case-study archetype `/en-us/clients/porsche` (DA `en-us/clients/porsche`), encoded from the
gated prototype. Schema `stardust/eds-schema/en-us-clients-porsche.json`. Encoder for the
client-story siblings (e.g. en-us-clients-sf-express):
`stardust/.work/rollout/case-study/gen-case-study-content.mjs <page.html> <content.html>
[--scope case-study]` (page JS off; unknown module throws) + chain `encode-case-study.sh <page>
<content> </path>`. Local gating server: `stardust/.work/rollout/case-study/site/` (symlinked
code, no content/ dir — aem-cli 16.22 otherwise serves local content/ behind DA auth).
Media: 8 images in DA `media/case-study/` (banner renditions 360/768/1024/1440/1800, 3 cards).

New blocks (content-classified, never `rows[N]`):
- `story-banner` — template-slotted. Row: banner image(s) | client name p + h1. Several images =
  the source's art-directed crops: the widest shows, each narrower one becomes a
  `<source media="(max-width: <width>px)">` (lifted rendition model; breakpoint-lint advisory on
  the interpolated query). Carries the scoped non-home chrome override (foundation request).
- `social-share` — template-slotted. One cell: list of share links (text = accessible name,
  href = service endpoint; `#copy-link` copies). Docks into the section's `back-row` (right
  edge, sticks with it); panel `.show` / `.show-hiding-animation` as live; icons /icons/share-*.
  `@ew-exempt` toggle alt + Close.
- `tags` — template-slotted. One cell: list of tag links → floated mist pills (aria
  "Secondary navigation").
- `story-body` — template-slotted. One cell of running text (p, h6 subheads with em, U+200B
  blank lines) on the 80 % / 960 px column.
Reused: `back-row` (default, in flow + sticky — unchanged), `quote pad-b`, `story-cards`,
`cta-band sans`. Additive variant `story-cards gap-t` (the source's empty 2 rem sharing band
below 992 px); retail-ecommerce re-gated unchanged (1440 aligned 0.39 %).

Lint: eslint + stylelint + breakpoint-lint clean. davids-model-lint 0 🔴 / 6 🟡 (D1 quote,
cta-band — bespoke components, as industry). block-roundtrip --ew whole page 0 🔴, EW editable
25/25. Chain: localize-links --check PASS (also localized the home logo-rail link to
/en-us/clients/porsche in en-us + en-us/how-we-work, re-published), delivery-lint 0/0/0,
media-reconcile 8 hosted, deploy-batch live (ledger `stardust/deploy/ledger-case-study.json`).
Gate (published content, local code via aem up — not pushed): gate-all 1440 3.16 % Δh 0, 360
1.35 % Δh 0, clipped 0, MISSING 0 / HIDDEN 0 at both; chrome bands header 0.89 % / footer
0.01 % (1440), 0.00 % / 0.00 % (360). Units not declared (story cards, tags) — advisory.

## C-deliver cluster `industry` siblings (unit cluster-industry) — 2026-12-01

Sibling tier, 8 pages, encoded from source captures through the archetype's module markup
(`stardust/.work/rollout/cluster-industry/clone.mjs`) and the forked encoder (`encode.mjs`, decode
tiers as the archetype). Mappings beyond the archetype: service cards → `stat-cards`
(headed / paper / cols-2 / cols-4), collection of media → `media-cards` (headed / cols-6, person
cards h3 or h4), side-by-side image and text → `media-text boxed` (image-right), sub navigation →
list in the `back-row` cell. Empty ghost / contentHighlight components dropped; travel-transport's
`aem-GridColumn--default--hide` client-stories duplicate dropped (hidden on source).
Blank lines: `text<br>&nbsp;` becomes a following same-tag U+200B element (DA strips the edge
<br>); a bare edge <br> is dropped (renders nothing). Media: public-sector 50-50 image rehosted
from the AEM 1280 rendition (source PNG 21 MB exceeds the preview limit).
Content check (`content-check.mjs`): all headings / body / CTAs present except a reference
artifact (br-joined words in not-for-profit). Gate 1440 r1: pixel 8/8 PASS, units + content
probe FAIL — open.

## C-archetype `article` (unit `archetype-article`) — 2026-12-01

Article archetype, source `/insights/articles/sovereign-ai--practical-approach-to-models-infrastructure-and-control`,
delivered at `/insights/articles/sovereign-ai-practical-approach-to-models-infrastructure-and-control`
(AEM reserves `--`; delivery-lint path-safety; pair recorded in `stardust/redirects.tsv` for Phase D;
coverage row keeps the source path, its deployedUrl names the delivered one). Encoded from the gated
prototype. Schema `stardust/eds-schema/insights-articles-sovereign-ai-practical-approach-to-models-infrastructure-and-control.json`.
Encoder for the article siblings: `stardust/.work/rollout/article/gen-article-content.mjs <page.html>
<content.html> [--scope article]` + chain `encode-article.sh <page> <content> </delivered/path>`
(running-text links kept; `<b>&nbsp;</b>` and edge `<br>` blank lines → U+200B same-tag elements).
Media: 12 images in DA `media/article/` (banner renditions 360…2550, 3 inline figures, 3 cards).

New block (content-classified): `byline` — template-slotted. One cell: the author paragraph (the one
with a link, "By <author>") then the date paragraph.
Additive variants (CSS only unless noted; existing pages unaffected — no variant class on them):
`story-banner hero` (source herobanner: band grows with the overlay, min 300 / 450 px, optional subtitle p),
`tags flush`, `story-body article` (32 px, h2/h3 scale, underlined links, bold 700),
`inline-media column` (80 % / 960 px from 992), `content-cards related` (white band, mist text, all
cards, no toggle — JS skips the toggle for `related`) + `gap-t` / `gap-tb` (sharing spacer below 992).
Reused: `back-row` + `social-share`, `quote`, `cta-band sans`.

Lint: eslint + stylelint + breakpoint-lint clean. davids-model-lint 0 🔴 / 13 🟡 (D1 story-body /
cta-band, as case-study). block-roundtrip --ew: 0 structural 🔴, EW editable 130/130; story-body
reports a harness decorate error (its `loadScript` import from aem.js, added by the `video` variant —
the harness cannot resolve imports; verified on the preview instead). delivery-lint 0/0/0,
media-reconcile 12 hosted, deploy-batch live.
Gate (preview host, pushed code): 1440 1.1 % Δh 0, 360 0.61 % aligned (0.63) Δh 0, clipped 0,
MISSING 0 / HIDDEN 0, units ok at both; chrome bands header 0.25 % / footer 0.01 % (1440),
0.00 % / 0.07 % (360). Fix round 1 (1440): `<b>&nbsp;</b>` blank lines were dropped by DA (Δh 54),
related-card picture boxed at 20 px (units off).

## C-archetype `static` (unit `archetype-static`) — 2026-12-01

Static archetype, source `/en-us/about-us`, delivered at `/en-us/about-us`. Encoded from the gated prototype
(content verbatim from stardust/current/pages/en-us-about-us.json through it; `<p>&nbsp;</p>` spacers → U+200B
paragraphs). Schema `stardust/eds-schema/en-us-about-us.json`. Encoder for the 13 static siblings:
`stardust/.work/rollout/static/gen-static-content.mjs <page.html> <content.html> [--scope static]` + chain
`encode-static.sh <page> <content> </path>`; media via `media-list.mjs <page.html> <manifest.json>` then
`da-media-upload.mjs --scope static --manifest …`. Containers (about-body/page-body/listing-body) are flattened;
unknown modules throw. Media: 34 images in DA `media/static/`.

Decode tier per section:
- side-intro (pad-t pad-b), inline-media, cta-band sans — template-slotted (reused).
- metrics `titled` (+ `plain`): template-slotted — title h2, copy, bold-link CTA (EW4 copy below 1024), figures
  row group reconstructive (value | description), caption row.
- htabs (new): reconstructive — one row per tab (label | copy + italic arrow link | image), `rule-t`.
- quote-carousel (new): reconstructive — one row per slide (portrait | quote, **name**, position), CTA link row.
- vtabs `media`, logo-rail `inset`, icon-list `carousel`, content-cards `news` / `white`: reconstructive.
- promo-banner `books`: template-slotted (background image | h2 + plain link).

Lint: eslint + stylelint + breakpoint-lint clean. davids-model-lint 0 🔴 / 10 🟡 (D3 content-cards image-less
rows, D1 cta-band as earlier templates). block-roundtrip --ew 0 structural 🔴, 102/102 editable (🟡 EXTRA = the
U+200B spacers; promo-banner IMG COUNT = authored background image). delivery-lint 0/0/0, media-reconcile 34
hosted, localize-links --check PASS, deploy-batch live. Gate: 1440 0.23 % Δh 1, 360 0.31 % Δh 0, clipped 0,
units PASS; 360 content override (marquee capture state).

## cluster-static-company (en-us-careers, en-us-alumni, en-us-contact-us, profiles-service-line-leads-joe-murray)
- Encoder: stardust/.work/rollout/cluster-static-company/encode.mjs (capture encoder, fork of cluster-listing) + encode.sh.
- Decode tiers: faq — reconstructive (question | answer rows); menu-list — reconstructive (icon | link rows, head row,
  toggle-label row); contact-us — template-slotted intro/aside + reconstructive tabs/cards/regions (Marketo forms2
  embed-passthrough, config rows hidden for EW); media-text profile/video/paper/subtitle, image-tiles awards,
  story-banner cta, inline-media bleed, back-row flush, text-cta wide, stat-cards service — template-slotted, CSS
  variants (video: default-content Wistia link moved into the block's media column, Wistia async embed).
- davids-model-lint 0 🔴 on all four (🟡 D1/D3 on cta-band, back-row, contact-us: bespoke components, as precedents).
