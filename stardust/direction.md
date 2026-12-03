---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-30T20:35:31Z
  againstInput: https://www.thoughtworks.com/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.thoughtworks.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-30T20:35:31Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-11-30T20:35:31Z by the invocation (`--hands-off`). Interactive gates auto-resolve; quality gates unchanged.

Roster: fixed by the run's site plan — 43 pages (stardust/.labs/site-plan.json), no volume caps applied, no page added.
Breakpoints: source breakpoints kept (no --target-breakpoints); gate widths 1440 and 360 (run.json "desktop,mobile").
First page first: collapsed — the full-scope prep finished before a separate first-page track could start; the home page is the first archetype of Phase 3.
Publish decision: publish (all delivered pages, redirects sheet, nav/footer documents go live on aem.live).
Martech: keep the source's analytics, tags and consent — carried over with every contract part disabled (owner turns parts on).
Named deviations: none so far.

## Link-audit decision (E2, 2026-12-01)

Internal targets outside the fixed 43-page plan (about 800 distinct source URLs: other insights articles, client
stories, partnership, careers and global-locale pages) are SCOPE EXTENSION by the run's fixed page plan: they stay
absolute links to www.thoughtworks.com. Every in-scope target is root-relative on the new origin.
