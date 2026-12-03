
## 2026-12-01 — thoughtworks replica, C-final → H

- aem.live serves code with `Cache-Control: max-age=7200` and no purge without a token: a published-origin gate
  row taken within 2 h of a CSS push measures the OLD code. Gate fresh code on .aem.page, or wait for `Age` to
  roll over; one 360 override (ai/works) had been calibrated against stale CSS.
- A passing `gate-all --only` run deletes the page's PNGs; a later `--compare-only` on a different host or after a
  shared-code change cannot reuse the pass ("missing capture") — re-capture those rows with `--only` first.
- `--` in a source path: AEM reserves it; deliver at the single-dash path, add a redirects-sheet row, and point the
  coverage row's `path` at the delivered URL (done-check and assemble compare the served path).
- Microsite footer fragments are published documents: they need `Robots | noindex` like /nav and /footer or the
  served sitemap lists them.
- The EDS pipeline renders a `JSON-LD` metadata row as a head `<script type="application/ld+json">` itself (it
  re-serialises the JSON: `<`/`>` in strings become `&#x3c;`/`&#x3e;`) — no client injection needed.
