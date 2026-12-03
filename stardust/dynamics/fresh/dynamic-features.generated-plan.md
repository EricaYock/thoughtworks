<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-11-30T21:28:56.160Z · input stardust/dynamics/fresh/_dynamics.json (7 pages, 79 findings) · target probe https://main--16f1e0b7--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-pixel-config-reddit-com | A | unknown third-party host pixel-config.reddit.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-alb-reddit-com | A | unknown third-party host alb.reddit.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-api-company-target-com | A | unknown third-party host api.company-target.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-www-shareaholic-net | A | unknown third-party host www.shareaholic.net | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-unknown-third-party-host-t-co | A | unknown third-party host t.co | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-unknown-third-party-host-tag-logger-demandbase-com | A | unknown third-party host tag-logger.demandbase.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 9 | a-unknown-third-party-host-api-claydar-com | A | unknown third-party host api.claydar.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 10 | a-unknown-third-party-host-api-factors-ai | A | unknown third-party host api.factors.ai | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 11 | a-unknown-third-party-host-cdn-metadata-io | A | unknown third-party host cdn.metadata.io | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 12 | a-cms-app-settings-object-digitaldata | A | CMS / app settings object digitalData | 7/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 13 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 7/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 14 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 7/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 15 | a-unknown-third-party-host-id-digitalzoneadops-com | A | unknown third-party host id.digitalzoneadops.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 16 | a-unknown-third-party-host-intentstream-contanuity-com | A | unknown third-party host intentstream.contanuity.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 17 | a-unknown-third-party-host-idx-liadm-com | A | unknown third-party host idx.liadm.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 18 | a-first-party-api-get-rest-navigation-en-us | A | first-party API GET /rest/navigation/en-us | 6/7 (reach 33/43) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 19 | a-first-party-api-get-rest-navigation-en-global | A | first-party API GET /rest/navigation/en-global | 1/7 (reach 8/43) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 20 | f-form-g3df4ckni7a91ep2meqx-no-action-js-wired-1-fields | F | form "G3df4CKNI7A91Ep2meqX" → no action (JS-wired) (1 fields) | 7/7 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 21 | i18n-locale-variants-en-au-en-br-pt-br-en-ca-en-cl-es-cl-en- | I18N | locale variants en-au,en-br,pt-br,en-ca,en-cl,es-cl,en-cn,zh-cn,en-ec,es-ec,en-de,de-de,en-in,en-sg,en-es,es-es,en-th,en-gb,en-us,x-default | 6/7 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 22 | i18n-locale-variants-en-au-en-br-en-ca-en-cl-en-cn-en-ec-en- | I18N | locale variants en-au,en-br,en-ca,en-cl,en-cn,en-ec,en-de,en-in,en-sg,en-es,en-th,en-gb,en-us,x-default | 1/7 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 23 | m-modal-trigger-js-open-wechat-modal-chrome-only-a-content | M | modal trigger js_open_wechat_modal (chrome only) → a:content | 7/7 (reach 43/43) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 24 | m-modal-trigger-aria-haspopup-chrome-only-button-content | M | modal trigger aria-haspopup (chrome only) → button:content | 7/7 (reach 20/43) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 25 | s-first-party-api-get-rest-search-config | S | first-party API GET /rest/search/config | 7/7 (reach 41/43) | data-fed | block | needs-business-decision | pending | off-origin-data | datasource ownership / same-origin routing on production | **dead on target (404)** |
| 26 | s-search-hosted-search-service | S | search: hosted search service | 1/7 | index-backed | widget | self | pending | search-index-backed | replace the hosted search service? |  |
| 27 | t-consent-onetrust | T | consent: OneTrust | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 28 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 29 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-unknown-third-party-host-cdn-shareaholic-net | T | unknown third-party host cdn.shareaholic.net | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-www-redditstatic-com | T | unknown third-party host www.redditstatic.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-marketing-marketo-munchkin | T | marketing: Marketo Munchkin | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-unknown-third-party-host-cdn-openshareweb-com | T | unknown third-party host cdn.openshareweb.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 35 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | t-unknown-third-party-host-cdn-matomo-cloud | T | unknown third-party host cdn.matomo.cloud | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 38 | t-analytics-adobe-analytics-experience-cloud-id-first-party- | T | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 39 | t-unknown-third-party-host-analytics-shareaholic-com | T | unknown third-party host analytics.shareaholic.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 40 | t-unknown-third-party-host-platform-twitter-com | T | unknown third-party host platform.twitter.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 41 | t-unknown-third-party-host-ws-zoominfo-com | T | unknown third-party host ws.zoominfo.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | t-unknown-third-party-host-static-ads-twitter-com | T | unknown third-party host static.ads-twitter.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 43 | t-unknown-third-party-host-analytics-twitter-com | T | unknown third-party host analytics.twitter.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 44 | t-unknown-third-party-host-tag-demandbase-com | T | unknown third-party host tag.demandbase.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 45 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 7/7 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 46 | t-unknown-third-party-host-s-company-target-com | T | unknown third-party host s.company-target.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 47 | t-unknown-third-party-host-id-rlcdn-com | T | unknown third-party host id.rlcdn.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 48 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 7/7 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 49 | t-unknown-third-party-host-pixel-api-blokid-com | T | unknown third-party host pixel.api.blokid.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 50 | t-unknown-third-party-host-dsum-sec-casalemedia-com | T | unknown third-party host dsum-sec.casalemedia.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 51 | t-unknown-third-party-host-static-claydar-com | T | unknown third-party host static.claydar.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 52 | t-unknown-third-party-host-app-factors-ai | T | unknown third-party host app.factors.ai | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 53 | t-unknown-third-party-host-image2-pubmatic-com | T | unknown third-party host image2.pubmatic.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 54 | t-unknown-third-party-host-pixel-vaudit-com | T | unknown third-party host pixel.vaudit.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 55 | t-unknown-third-party-host-cdn-claydar-com | T | unknown third-party host cdn.claydar.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 56 | t-unknown-third-party-host-segments-company-target-com | T | unknown third-party host segments.company-target.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 57 | t-unknown-third-party-host-adservice-google-com | T | unknown third-party host adservice.google.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 58 | t-unknown-third-party-host-partners-tremorhub-com | T | unknown third-party host partners.tremorhub.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 59 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 60 | t-unknown-third-party-host-reverseads-matomo-cloud | T | unknown third-party host reverseads.matomo.cloud | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 61 | t-analytics-session-replay | T | analytics: session replay | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 62 | t-unknown-third-party-host-c-bing-com | T | unknown third-party host c.bing.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 63 | t-unknown-third-party-host-d-code-liadm-com | T | unknown third-party host d-code.liadm.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 64 | t-unknown-third-party-host-tracking-contanuity-com | T | unknown third-party host tracking.contanuity.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 65 | t-unknown-third-party-host-match-prod-bidr-io | T | unknown third-party host match.prod.bidr.io | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 66 | t-unknown-third-party-host-i-liadm-com | T | unknown third-party host i.liadm.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 67 | t-unknown-third-party-host-track-aws-vaudit-com | T | unknown third-party host track.aws.vaudit.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 68 | t-unknown-third-party-host-rp-liadm-com | T | unknown third-party host rp.liadm.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 69 | t-unknown-third-party-host-rp4-liadm-com | T | unknown third-party host rp4.liadm.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 70 | t-unknown-third-party-host-s7d1-scene7-com | T | unknown third-party host s7d1.scene7.com | 4/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 71 | t-unknown-third-party-host-d3gyzugod9s6e6-cloudfront-net | T | unknown third-party host d3gyzugod9s6e6.cloudfront.net | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 72 | t-unknown-third-party-host-browser-sentry-cdn-com | T | unknown third-party host browser.sentry-cdn.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 73 | t-unknown-third-party-host-id-digitalzoneadops-com | T | unknown third-party host id.digitalzoneadops.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 74 | t-unknown-third-party-host-intentstream-contanuity-com | T | unknown third-party host intentstream.contanuity.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 75 | t-unknown-third-party-host-idx-liadm-com | T | unknown third-party host idx.liadm.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 76 | t-unknown-third-party-host-visitor-creatio-com | T | unknown third-party host visitor.creatio.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 77 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 7/7 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 78 | v-video-hosted-player | V | video: hosted player | 1/7 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 79 | x-sign-in-account-links | X | sign-in / account links | 1/7 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 7 row(s) — read-settings, chrome-interaction, search-index-backed, media-as-url.
- **One owner decision batch:** 69 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production endpoint; interim capture ships now · scope of the locale trees · datasource ownership / same-origin routing on production · CMP domain script reuse on the new host.
- **Already delivered by the capture pipeline:** 2 row(s) — no work.
- **Host-bound on the target:** 3 of 3 probed API paths — the off-origin data work.

## Phases

- **tags** — 50
- **detect** — 17
- **off-origin data** — 3
- **locale wave** — 2
- **interactive** — 2
- **forms** — 1
- **search** — 1
- **embeds** — 1
- **media** — 1
- **register** — 1
