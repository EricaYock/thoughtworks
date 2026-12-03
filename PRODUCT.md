<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-11-30T20:24:41Z
  mode:             prep (replica — descriptive snapshot of the current site)
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/index.json
    - stardust/current/pages/en-us-about-us.json
    - stardust/current/pages/en-us-what-we-do.json
    - stardust/current/pages/en-us-clients.json
    - stardust/current/_vision-check.json
    - stardust/state.json (read-only: page types)
  synthesizedInputs: []
  stardustVersion:  0.49.0
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — basis: the site's own audience copy ("from scale-ups to global Fortune 500 enterprises", "How Thoughtworks helps every chief deliver", CIO / functional chief / CEO framing on /en-us/what-we-do) and its Careers and Afterworks (alumni) sections.

- **Enterprise technology and business leaders** (CIOs, functional chiefs, CEOs and product leaders) evaluating a consultancy to modernize core systems, adopt AI agents or launch products. Served by the landing, service (program), industry, case-study and insight pages.
- **Technologists** who read the Technology Radar, engineering articles, books and podcasts (`/en-us/radar`, `/en-us/engineering`, `/insights`).
- **Candidates and alumni**: Careers (`/en-us/careers`) and Afterworks (`/en-us/alumni`).

## Product Purpose

A marketing and thought-leadership site for Thoughtworks, a global technology consultancy. Copy on the home page: "Thoughtworks is a global technology consultancy that helps enterprises find where technology will pay off, then build it. We modernize core systems, redesign workflows around AI agents and launch new products." Success on the page means a contact: the main CTA is "Bring us your challenge", and the navy band above the footer ends in "Get in touch" on 24 of the 36 band instances (`_brand-extraction.json § systemComponents[navy-cta-band]`).

## Positioning

From the captured copy (not authored here):
- "AI that works": the home eyebrow, the og:title ("Thoughtworks. AI that works.") and the what-we-do H1.
- "Thoughtworks connects the value to the build": the firm sells the outcome as well as the engineering ("Bring us a problem. Let's work out what solving it is worth.").
- Its own platforms: AI/works™ (Agentic Development Platform) and Agent/works™. "We bring decades of engineering, our own AI platforms and the freedom to use yours."
- Three offers: "Rebuild core systems", "Rewire for agents", "Reimagine for growth".

## Capabilities and Constraints

- AEM-built site (`/etc.clientlibs/thoughtworks/...`, `aem-Grid` responsive grid). Locale-prefixed paths (`/en-us/...`), and a global locale switcher ("Worldwide | English") in the header.
- Site search and filterable listings run on Coveo (`#coveo-engine`). "Ask Tai" is an AI assistant entry point in the header (`/tai`). Forms are Marketo forms2 embeds (`info.thoughtworks.com`). Video is Wistia. Share bars are Shareaholic. Consent is OneTrust.
- Page types (stardust/state.json): landing, program (service pages), industry, case-study, article, listing, static.
- Two crawled URLs sit outside the main chrome. `/en-us/ai/works` is a Next.js microsite with a dark teal palette and its own header and footer. `/en-us/clients/engineering-research` redirects to `research.thoughtworks.com` (AI Labs). `/en-us/how-we-work` redirects to `/en-us`.

## Brand Commitments

- **Name and marks:** "Thoughtworks" wordmark SVG (`assets/logo.svg`) with a flamingo slash `#f2617a` and a dark-teal wordmark `#003d4f`. Sub-brands: AI/works™, Agent/works™, AI Labs, Technology Radar, Afterworks, ParadigmShift.
- **Register:** `brand` (`_brand-extraction.json § register`). Marketing hero, client-logo social proof, case-study statistics, no authentication.
- **Observed personality:** confident, direct and outcome-framed. Headlines are imperative or declarative ("Change the economics of how your business runs and grows", "Rewire for agents"), claims are quantified ("50% faster order verification", "90% cost savings", "429% projected ROI"), and headings are sentence case (1% uppercase). The tone guess is `bold-direct` (inferred).
- **Observed visual identity:** square corners (0px on every measured button and card), Thoughtworks red `#bd4257` for actions, navy `#163c4d` closing bands, mist `#edf1f3` grounds, a Bitter serif for page titles over Inter for everything else.
- **Observed anti-references** (what the site does not do): no rounded or pill buttons in the main chrome, no gradients behind UI chrome (the only gradients are photo scrims and the AI/works ground), no all-caps headings, no drop shadows on buttons.

## Evidence on Hand

- `stardust/current/pages/*.json` and `*.html`: 43 page records with rendered DOM.
- `stardust/current/assets/screenshots/*.png`: full-page captures plus thumbnails.
- `stardust/current/_computed-styles.json`: computed-style census at 1440 and 360 (42 URLs).
- `stardust/current/_brand-extraction.json`: palette, type, motifs, system components, voice.
- `stardust/current/assets/logo.svg`, `assets/favicon.ico`, `assets/favicon-32x32.png`, `assets/apple-touch-icon.png`.
- `stardust/current/assets/fonts/`: Inter 300/300i/600/600i (woff2), Bitter 700 latin and latin-ext (woff), Material Symbols subset `tw-icons.woff2`, FontAwesome 3.1 woff.
- Real proof points in the copy: client logos (Bosch, Foxtel, LATAM, PayPal, Porsche, US Department of Veterans Affairs, Workflow Max, Ritchie Bros, DKatalis), case studies (Porsche, SF Express), and result statistics on the home page.
- **Absent and not to be fabricated:** a monochrome or reversed logo variant; the hero canvas animation driver (unidentified); a container max-width measurement (the cap-probe has not run yet); input radius and focus styles of the Marketo forms.

## Product Principles

_provenance: inferred. Basis: recurring structure and copy across 36+ pages.

1. **Every page ends in a conversation.** A navy band with a contact CTA closes 36 of 43 pages.
2. **Show the result, not the method.** Statistics and case stories lead (home stat cards, "Explore our client stories" on 9 pages).
3. **Engineering credibility is part of the offer.** Technology Radar, Martin Fowler, books, podcasts and an Engineering hub sit in the primary navigation.
4. **AI is framed as practical and governed.** Examples: "AI that works", "Governed to scale…", "keeping people in control".

## Accessibility & Inclusion

_provenance: inferred. Basis: the footer links an "Accessibility statement". No standard is cited in the captured pages.

- 28% of captured images have empty `alt` (427 of 1543). This is below the 30% tension threshold, and many are decorative.
- The hero canvas has explicit pause/play controls.
- Body text is black on white (21:1).
