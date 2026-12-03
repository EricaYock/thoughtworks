# Dynamics parity check — https://main--16f1e0b7--aemcoder.aem.live — 2026-12-01T11:24:59.925Z

Replayed 12 checks over 10 features · pass 11 · fail 1. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| primary navigation with mega panels | M | done | dom-count | PASS | 8 × header .primary-nav-link (min 8) |  |
| primary navigation with mega panels | M | done | dom-count | PASS | 53 × header .mega-link (min 20) |  |
| locale picker | M | interim | dom-count | PASS | 40 × header .locale-langs a (min 10) |  |
| site search | S | interim | dom-count | PASS | 2 × header form[action*='search'] (min 1) |  |
| WeChat QR dialog in the footer | M | done | click-dialog | FAIL | dialog 1440px · heading "WeChat" · 0 fields · Escape closes: false |  |
| insights and client-story card grids | L | done | dom-count | PASS | 73 × main a[href] (min 30) |  |
| insights and client-story card grids | L | done | dom-count | PASS | 35 × main a[href] (min 20) | fast.wistia.com:200×2 fast.wistia.net:200×10 embed-ssl.wistia.com:200×1 distillery.wistia.com:204×1 |
| news / quote carousels (auto-advance) | M | done | dom-count | PASS | 35 × .news-carousel li, .news-carousel [class*='slide'] (min 3) |  |
| Marketo subscription / contact forms | F | scaffolded-awaiting-owner | dom-count | PASS | 1 × .marketo-form (min 1) | fast.wistia.com:200×2 fast.wistia.net:200×8 embed-ssl.wistia.com:200×1 info.thoughtworks.com:200×6 embed-cloudfront.wistia.com:200×2 distillery.wistia.com:204×1 |
| Wistia video in story bodies | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.80s) · playback requests 14 (ok) | fast.wistia.com:200×1 fast.wistia.net:200×8 embed-ssl.wistia.com:200×1 distillery.wistia.com:204×2 embed-ssl.wistia.com:206×2 |
| analytics, tags and consent (OneTrust, Adobe, Google, Marketo Munchkin, pixels) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (4 gated · 0 cross-site host(s) blocked) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (3 gated · 0 cross-site host(s) blocked) |  |

## Features without checks
