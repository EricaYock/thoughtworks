<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-11-30T20:24:41Z
  mode:             prep (replica — descriptive snapshot of the current site; every value cites _brand-extraction.json)
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - https://www.thoughtworks.com/etc.clientlibs/thoughtworks/clientlibs/clientlib-site.min.css
  synthesizedInputs: []
  stardustVersion:  0.49.0
-->
---
name: Thoughtworks
description: Global technology consultancy — "AI that works" (current-state snapshot of www.thoughtworks.com)
colors:
  white: "#ffffff"
  black: "#000000"
  mist: "#edf1f3"
  thoughtworks-red: "#bd4257"
  thoughtworks-red-deep: "#9b293c"
  navy: "#163c4d"
  border-grey: "#d5d9db"
  wave: "#003d4f"
  flamingo: "#f2617a"
typography:
  display:
    fontFamily: "Bitter, \"Noto Serif SC\", serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  display-light:
    fontFamily: "Bitter, \"Noto Serif SC\", serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  headline:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  title:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "32px"
    fontWeight: 630
    lineHeight: 1.2
    letterSpacing: "normal"
  subtitle:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  lead:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "18px"
    fontWeight: 360
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "18px"
    fontWeight: 630
    lineHeight: 1.5
    letterSpacing: "normal"
  button:
    fontFamily: "Inter, \"Noto Sans SC\", sans-serif"
    fontSize: "20px"
    fontWeight: 630
    lineHeight: 1.2
    letterSpacing: "0"
rounded:
  none: "0px"
  circle: "50%"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  ml: "20px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  3xl: "48px"
  gutter: "60px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.thoughtworks-red}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "20px 32px"
  button-primary-hover:
    backgroundColor: "{colors.thoughtworks-red-deep}"
    textColor: "{colors.white}"
  button-primary-active:
    backgroundColor: "{colors.flamingo}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "20px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.thoughtworks-red}"
    textColor: "{colors.white}"
  link-cta:
    textColor: "{colors.black}"
    typography: "{typography.label}"
  link-cta-hover:
    textColor: "{colors.thoughtworks-red-deep}"
  chip-filter:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 20px"
  chip-filter-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.none}"
  header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    height: "120px"
    padding: "0 60px"
  cta-band:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    padding: "64px 0"
---

# Design System: Thoughtworks

## Overview

**Creative North Star: "The Engineer's Broadsheet"**

This is a descriptive snapshot of the live site, not a target. Thoughtworks reads like a serious publication run by engineers. Page titles are set in a slab serif (Bitter) and everything else in a neutral grotesque (Inter). Most of the canvas is white or pale mist, and a single red marks every action. Corners are square everywhere in the main chrome: every measured button, card, chip and tab has `border-radius: 0px` (`_brand-extraction.json § motifs.borderRadius`). Depth comes from soft, warm card shadows, never from rounded containers.

Density is editorial. Text sits in long single columns on a 10-of-12 AEM grid with 60px side gutters at 1440. Sections alternate white and mist (`#edf1f3`), photography sits in hard-edged frames, and most pages close on a full-width navy (`#163c4d`) band with a white headline and a red button. The logo's flamingo and dark-teal colours appear only sparingly in the UI: flamingo as an emphasis span and the pressed-button colour, dark teal as the ground of a few feature bands.

**Key Characteristics:**
- Square geometry (0px radius) on every interactive and container element of the AEM chrome.
- One action colour: Thoughtworks red `#bd4257`, hover `#9b293c`, pressed `#f2617a`.
- Bitter 700 serif H1s over Inter 700/630 headings and Inter 360 body.
- Navy closing CTA band on 36 of 43 pages.
- Soft warm-black shadows (`rgba(34,29,31,0.12)`) on cards, a neutral halo on logo tiles.
- Sentence-case headings, never uppercase (1% of 644 headings).

## Colors

A white-and-mist editorial ground with one red action colour, a navy closing band and two logo accents used sparingly.

### Primary
- **Thoughtworks Red** (#bd4257): every primary button (`.cmp__link-btn--default`), card and link underline accents, and active borders. 1449 census hits across background, border and text (`_brand-extraction.json § palette[primary]`).
- **Thoughtworks Red Deep** (#9b293c): hover state of red buttons and of black text links (census `aggregate.hover`, 51 + 30 + 17 hits).

### Secondary
- **Navy** (#163c4d): the closing CTA band (inline `background-color:#163C4D`, 36 pages), active tab borders, selected filter chips and checkbox borders.

### Tertiary
- **Wave** (#003d4f): the logo wordmark fill. It is also the ground of dark feature bands: the engineering-stack band, the blog-article title band, the AI topic hub, and the whole AI/works microsite (bgArea 30.2M px²).
- **Flamingo** (#f2617a): the logo slash. It appears as an emphasis span in headlines ("AI that works") and as the `:active` colour of red buttons.

### Neutral
- **White** (#ffffff): page body, header, cards.
- **Black** (#000000): all body text, nav links and most headings (11 403 hits). Some headings use a near-black `#151314`.
- **Mist** (#edf1f3): alternating section grounds, the home hero band, stat cards and filter chips (bgArea 204M px², second largest).
- **Border Grey** (#d5d9db): form fields and Coveo facet dividers.

### Named Rules
**The One Red Rule.** Red marks actions only: buttons, CTA links and their hover. It is never used as a section ground.
**The Navy Close Rule.** The last content block before the footer is the navy band with a white headline and a contact CTA.

## Typography

**Display Font:** Bitter (with "Noto Serif SC", serif). It is served at weight 700 only.
**Body Font:** Inter (with "Noto Sans SC", sans-serif). It is served as static 300 and 600 faces, plus italics.
**Label/Mono Font:** none distinct. Labels and buttons use Inter.

**Character:** a sturdy slab serif for page titles over a neutral grotesque gives a publication feel. Inter carries everything else at unusual intermediate weights (360 body, 630 semibold). Those weights resolve to the Light and SemiBold faces (inferred from the served `@font-face` set).

### Hierarchy
- **Display** (Bitter 700, 56px, 67.2px): the H1 on service and industry heroes (11 pages). The home page uses 48px / 57.6px.
- **Display light** (Bitter 400 requested, rendered from the 700 face; 40px; 48px): the H1 on 15 pages, such as profile, article and listing titles.
- **Headline** (Inter 700, 40px, 48px): the section H2, the most common heading (36 pages).
- **Title** (Inter 630–700, 32px, 38.4px): H3 card and feature titles.
- **Subtitle** (Inter 700, 24px, 28.8px): H4. Inter 360 at 24px / 36px is used for H6 intro lines.
- **Lead** (Inter 400, 24px, 36px): intro paragraphs on 8 pages.
- **Body** (Inter 360, 18px, 27px): paragraphs. Articles use Inter 400 at 18px / 32px.
- **Label** (Inter 630, 18px, 27px): eyebrow-size H2s and card labels (40 pages). Buttons use Inter 630 at 20px / 1.2.

The scale is ad-hoc: 56 → 40 → 32 → 24 gives ratios 1.4, 1.25 and 1.333 (`§ type.scaleAudit`).

### Named Rules
**The Serif Title Rule.** Bitter is reserved for the page H1 and occasional editorial H2s and pull quotes. Section headings and UI are always Inter.

## Layout

The site uses the AEM 12-column responsive grid. Content sits mostly on a 10-column inner grid (`aem-Grid--large--10`). At 1440 the header and sections carry a 60px horizontal gutter. Declared spacing is on a 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 60, 64. The most frequent values are 24, 16 and 32. Bands carry 64px (4rem) vertical padding. The header is fixed, 120px tall, and shrinks to 96px on scroll. The page container max-width has not been measured yet (cap-probe pending); the CSS declares `max-width:1800px` most often. Common layouts:
- 50/50 image-and-text heroes.
- 3-up stat and pillar rows.
- Left-rail tabs (services, industries).
- Filterable Coveo grids with a left filter rail.
- Full-bleed photo bands.

## Elevation & Depth

Depth is a hybrid of tonal layering and soft shadows. White and mist bands layer the page, and the navy band closes it. Cards float on low, warm shadows. Buttons and the header carry no shadow.

### Shadow Vocabulary
- **Logo tile halo** (`box-shadow: rgba(0, 0, 0, 0.16) 0px 0px 8px 2px`): partner and client logo tiles (176 uses).
- **Card lift** (`box-shadow: rgba(34, 29, 31, 0.12) 0px 5px 24px 0px`): link cards such as the home stat cards (112 uses).
- **Story card lift** (`box-shadow: rgba(34, 29, 31, 0.12) 0px 5px 56px 0px`): client-story cards on industry pages (76 uses).

### Named Rules
**The Flat Action Rule.** Buttons are flat colour blocks. Only cards and tiles get shadows.

## Shapes

All corners are square (0px) on buttons, cards, chips, tabs, inputs and image frames throughout the AEM chrome. The only round shape is `50%` circles (6 uses on /en-us/engineering, such as avatar crops). The radii in the census (4px, 12px, 24px, 40px, 60px, 76px) all come from the separate AI/works microsite and Radar video tiles; they are not part of the main system. Text CTAs end in a Material Symbols `chevron_right` glyph.

## Components

### Buttons
- **Shape:** square (0px).
- **Primary:** Thoughtworks red `#bd4257` with white text, Inter 630 20px / 1.2, padding 20px 32px, no border, no shadow. Seen on 31 pages: "Bring us your challenge", "Get in touch", "Subscribe now".
- **Hover / Focus:** background `#9b293c` on hover and `#f2617a` when pressed (`:active`).
- **Primary bordered:** the same red with a 2px red border and 20px 16px padding (15 pages: "See our capabilities", "How can we help you?").
- **Secondary:** white with black text and a 2px `#bd4257` border, padding 20px 16px. On hover it fills red with white text. It pairs with the primary in industry heroes ("How can we help you?" + "Our services").
- **Text CTA:** black Inter text with a trailing `chevron_right` icon. It turns `#9b293c` on hover ("Read the story", "Learn more", "View client work").

### Chips
- **Style:** mist `#edf1f3` ground, navy or black Inter 700 16px text, square, padding 0 20px or 12px 16px.
- **State:** hover adds a navy border. Selected chips are filled navy `#163c4d` with white text (filter rails, A–Z topic tabs).

### Cards / Containers
- **Corner Style:** square (0px).
- **Background:** white on mist bands, or mist on white bands (stat cards).
- **Shadow Strategy:** card lift / story card lift (see Elevation).
- **Border:** none.
- **Internal Padding:** not measured.

### Inputs / Fields
- **Style:** Marketo forms2 embeds with `#d5d9db` field borders and `#333333` labels.
- **Error:** `#bf0000` label text. Focus treatment was not captured.

### Navigation
- The header is fixed white, 120px tall, and shrinks to 96px. It has two rows. The top row holds the logo (136×24) on the left and, on the right, the locale switcher ("Worldwide | English"), Search and "Ask Tai". The second row is the primary nav: What we do, How we work, Who we work with, Insights, Engineering, Careers, About, Contact (Inter 16px, black, hover `#9b293c`).
- Below 1024px the nav collapses to a "Menu" toggle with a FontAwesome bars glyph.
- Interior pages carry a "Back {section}" back-navigation row under the header (30 pages).

### Navy CTA Band (signature)
A full-width `#163c4d` band. A white Inter 40px H2 spans 7 of 10 columns, and a red primary button sits in the remaining 3 ("Get in touch", 24 of 36 instances). Padding is 64px top and bottom. It sits directly above the footer on 36 pages.

### Parallax Promo Band (signature)
A `.cta-banner.large` band: a full-bleed photo (`CTA_Platform_banner_*.jpg`) at scale 1.5 with a white text card that translates in on scroll. The card holds a black H2, a description and a chevron text link. This is the AI/works promo on 9 pages.

### Footer
A four-column link list (Company, Insights, Site info, Connect with us) on white, ending in "© 2026 Thoughtworks, Inc." It appears on 42 pages.

## Do's and Don'ts

### Do:
- **Do** keep every button, card, chip and image frame square (0px). This is the system's main geometric signature.
- **Do** use `#bd4257` for every primary action, with hover `#9b293c` and pressed `#f2617a`.
- **Do** set page H1s in Bitter 700 and everything else in Inter (700 / 630 headings, 360 body at 18px / 27px).
- **Do** close content pages with the navy `#163c4d` band holding a white headline and a red button.
- **Do** alternate white and mist `#edf1f3` section grounds.
- **Do** end text CTAs with the `chevron_right` icon glyph.

### Don't:
- **Don't** introduce rounded or pill buttons. The 4–76px radii belong only to the AI/works microsite.
- **Don't** set headings in uppercase. The site uses sentence case (1% uppercase).
- **Don't** use red as a band or section ground. It marks actions only.
- **Don't** put shadows on buttons or the header.
- **Don't** use flamingo or wave as large UI fills in the main chrome. Outside the logo they appear only as emphasis or as feature-band grounds.
