# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.thoughtworks.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `0672e960-ebfc-4d35-9282-95d501a3a4c1`
- **Model `per-tag`:** the source loads the tag manager ungated and gates each tag inside it by consent group. Keep it: leave every route `category` null.
- **Categories** (default rule set of 5 geo rule sets — the CMP applies them, nothing to port): `C0001` Strictly Necessary Cookies (always active) · `C0002` Performance Cookies (inactive) · `C0003` Functional Cookies (inactive) · `C0005` Social Media Cookies (inactive) · `C0004` Targeting Cookies (inactive)

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/84cc8abb68ee/66379ea41ec7/launch-05a268c45e15.min.js` | — | false |
| google-tag-manager-1 | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-P97X8B` | — | false |
| google-tag-manager-2 | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-5FFKSW68` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · analytics: session replay · marketing: Marketo Munchkin · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- rule `RL0ff0219fba814126b68b8f0d3f0d94e1` Third Party|Custom Code|DW - GAds - Xconf Singapore Clicks _update — selectors `#aboutxconf > div > div > div.cmp-image-and-text__container__text > div.cta.aem-GridColumn.aem-GridColumn--medium--3 > a > span`
- rule `RL1a5cae63fcd744f5ad369215f778082c` Third Party|Custom Code|Linkedin|Radar PDF Download  — selectors `a`
- rule `RL5c56b2656b6f4266a775cc726bbec29a` Splash|linkclick — selectors `.button-link.custom-button`
- rule `RL82a495cdf6d9464fb59a474e9afca016` Prefill marketo fields — selectors `form`, `form`
- rule `RLe0d12997be2f4c4eb056e41e4e4c3132` Third Party|Custom Code|Facebook|DW - FB - Vapasi (Register Your Interest) — selectors `a`
- rule `RLf08f893ebf0d4510927bfa575565508a` Third Party|Custom Code|DW - FB - Xconf Singapore|DW - Linkedin - Xconf Singapore|DW - GAds - Xconf Singapore Clicks copy — selectors `#aboutxconf > div > div > div.cmp-image-and-text__container__text > div.cta.aem-GridColumn.aem-GridColumn--medium--3 > a > span`

## Data layer

The source pages expose `adobeDataLayer`, `dataLayer`, `digitalData`; keep the same global names.
Adobe Launch rules fire on data-layer pushes; the migrated pages must push the same events: `form submit` (53) · `link click` (7) · `video start` (3) · `video 60 seconds` (1) · `animation interaction` (1) · `social media click` (1) · `search results` (1) · `office location view` (1) · `radar interaction` (1) · `dfm step` (1) · `initializePlugins` (1) · `looking glass interaction` (1) · `video 25` (1) · `navigation interaction` (1) · `popular search results` (1) · `content view` (1) · `global organic result` (1) · `search selection` (1) · `video 75` (1) · `dfm start` (1) · `form start` (1) · `video complete` (1) · `most searched results` (1) · `dfm complete` (1) · `page view` (1) · `form error` (1) · `slider interaction` (1) · `video 50` (1) · `global search by filter` (1) · `search filter` (1).
Data elements read these data-layer paths: `search.num_results`, `formDetails.keyword`, `lookingGlassDetails.prevalence`, `socialMedia.actionType`, `contentDetails.persona`, `page.errorDetails.error404`, `videoDetails.videoDuration`, `eventAction`, `search.resultName`, `contentDetails.title`, `dfmDetails.fluencyLevel`, `search.filterCity`, `blipDetail.blipPublishedDate`, `radarDetails.blipTopic`, `page.category.pageTemplateType`, `search.term`, `page.pageInfo.country`, `formDetails.formTeamField`, `formDetails.formLocationField`, `content.eventAction`, `content.interactionType`, `search.filterRole`, `contentDetails.primaryTopic`, `dfmDetails.stepNumber`, `blipDetail.blipRing`, `search.resultType`, `page.category.sitesection3`, `radarDetails.quadrant`, `content.journeyStage`, `formDetails.formErrorFields`, `search.type`, `search.filterCountry`, `contentDetails.publishDate`, `page.errorDetails.errorCode`, `content.eventDestination`, `lookingGlassDetails.volume`, `officeDetails.locationRegion`, `search.filterName`, `lookingGlassDetails.trendName`, `search.resultNumOther`, `videoDetails.videoName`, `page.pageInfo.server`, `videoDetails.videoType`, `dfmDetails.stepName`, `dfmDetails.dfmReport`, `eventDestination`, `contentDetails.industry`, `page.category.sitesection1`, `formDetails.formType`, `eventLabel`, `blipDetail.blipUpdatedDate`, `lookingGlassDetails.strategicResponse`, `radarDetails.contentDate`, `contentDetails.secondaryTopic`, `radarDetails.interactionType`, `page.category.serviceLine`, `search.resultLink`, `search.searchText`, `page.category.sitesection2`, `page.pageInfo.pageName`, `search.filterValue`, `page.errorDetails.errorName`, `content.eventCategory`, `page.category.subServiceLine`, `socialMedia.platformName`, `search.numOfResults`, `blipDetail.blipName`, `radarDetails.ring`, `officeDetails.locationType`, `lookingGlassDetails.lensName`, `page.pageInfo.language`, `contentDetails.contentFreshness`, `blipDetail.blipQuadrant`, `contentDetails.authorName`, `radarDetails.parentBlipTopic`, `lookingGlassDetails.interactionType`, `search.resultPosition`, `search.nullResult`, `eventCategory`, `content.eventLabel`, `contentDetails.region`, `contentDetails.contentType`.
Rules in Google Tag Manager were not parsed. Read each library listed in `martech/tags.json` and record its rules and data elements in the contract's `tagNotes`, keyed by tag manager, each citing where it was read (`from`); until then their triggers and events come from the tagging plan.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

- rule `RL03e1ad3666d94324a8d8fe3ecb583a9f` Third Party|Custom Code|Facebook lead code|Career Access form fill — listens for `form submit`
- rule `RL042c35a7cf604a67b2aa74376a1d5cec` Third Party|Custom Code|Vatic AI Video 60s pixel — listens for `video 60 seconds`
- rule `RL063bba9b804f4328999b1b2a441bf050` Third Party|Custom Code| Vatic AI Google Adwords | All Pdfs View — listens for `link click`
- rule `RL0811fa84153f4399a0ef534b08579317` Rule: Third Party|Custom Code|Google Adwords Conversion DE - Submit a Contact Us Form Test 3 — listens for `form submit`
- rule `RL0aade6d6d12e4a49b0c9395a6cef8258` Third Party|Custom Code|Google Adwords Conversion EN - Event Sign Up — listens for `form submit`
- rule `RL0ae98763f4054f78bb257b72a54c0376` Third Party|Custom Code| Vatic AI PDF download form submit pixel — listens for `form submit`
- rule `RL0b3730b6fd6940e6ab41182961336e39` Third Party| Custom Code| Facebook Jobs Submit Application - Thailand — listens for `form submit`
- rule `RL0e294d316e994f69a51f9d0d3de881e1` Third Party|Custom Code|Google Adwords Conversion PT - Submit Lead Form - Ebooks — listens for `form submit`
- rule `RL0eb5c743a6cc4179a9168fcf3015d359` AA|ACDL|Animation Interaction — listens for `animation interaction`
- rule `RL14dbc04c2e1e4532b82f24c44ed6fb77` Third Party|Custom Code|Google Adwords Conversion PT - Event Sign Up — listens for `form submit`
- rule `RL19d04619cd6047d6b1135c9b14d70469` AA|ACDL|Social Media Interactions — listens for `social media click`
- rule `RL1b42be3eb8354654a63a640c5d748c9e` AA|ACDL|Search Results — listens for `search results`
- rule `RL1b8de079323040b0a53f159112bdd327` AA|ACDL|Office Location — listens for `office location view`
- rule `RL2213759ca6bc47f4a2cc339ab789986e` Third Party|Custom Code|Google Adwords Conversion PT - Subscribe - Access Thoughtworks — listens for `form submit`
- rule `RL22eaf44cca7148adb37343ab8607e166` Rule: Third Party|Custom Code|Google Adwords Conversion ZH - Submit a Contact Us Form — listens for `form submit`
- rule `RL269a53404d594af5966450c8e58af5d2` Rule: Third Party|Custom Code|Google Adwords Conversion ES - Submit a Contact Us Form — listens for `form submit`
- rule `RL2b2d664ade764fb8bba461c3e44adf6d` AA|ACDL|Radar Interactions — listens for `radar interaction`
- rule `RL2bfff557f02340b998c20a194f7449d5` Third Party|Custom Code|Linkedin|Xandr|Twitter|FormFills(except jobs/access) — listens for `form submit`
- rule `RL2ec377ad43b8455c9ac73b3ac6596157` Third Party|Custom Code| Vatic AI Google Ads Conversion DV 360  Jul 25 - subscribe podcast — listens for `link click`
- rule `RL3449dcc7e8164c78af2deac5344f3fc9` AA|ACDL|Form Submit — listens for `form submit`
- rule `RL3477721f9c10421aa27bcf4bc2bcfcfa` Third Party|Custom Code|Facebook|DW - FB - Contact  — listens for `form submit`
- rule `RL34789b6683e34072987b6c9dcf38f542` Third Party| Custom Code| Google Jobs Submit Application — listens for `form submit`
- rule `RL3678590f51674dd6839e62527e91cc36` AA|ACDL|DFM Step — listens for `dfm step`
- rule `RL391d5d9f362242338537f693e991b186` Rule: Third Party|Custom Code|Google Adwords Conversion India - XConf India 2024 Form — listens for `form submit`
- rule `RL39bdef4d2b004390941d3a3bed453677` Third Party|Custom Code|Google Adwords Conversion EN - Subscribe - Access Thoughtworks — listens for `form submit`
- rule `RL3a190c4240b74a8abcb7f24fb9cfcef9` Third Party|Custom Code|Facebook|DW - FB - Subscribe — listens for `form submit`
- rule `RL3b64701f89754e7399a1e2572f17b2be` Third Party|Custom Code|Facebook lead code|Career form submit — listens for `form submit`
- rule `RL3c55c98cb4944aebae49435ffc878128` AA|Plugins|Initialize — listens for `initializePlugins`
- rule `RL3e059a27e5dd4722b4a833e49c8fb263` Third Party|Custom Code|Google Adwords Conversion PT - Submit Lead Form - Reports — listens for `form submit`
- rule `RL427c608d0b4a4fbe891db64c808d5296` AA|ACDL|Looking Glass Interactions — listens for `looking glass interaction`
- rule `RL44fffe08f2f143dd8bd8f068e1e06520` AA|ACDL|Video 25 — listens for `video 25`
- rule `RL46385ac1a47a4c07bf007b4e13ac0370` Third Party|Custom Code| Vatic AI Google Ads Conversion Jul 25 - Order Book (Amazon) — listens for `link click`
- rule `RL4f080ae7953d483faac0996b9c1f7513` Third Party|Custom Code| Vatic AI DV360 Activity Format | All Pdfs View — listens for `link click`
- rule `RL53328e8499b346a6a23e19d2129eccc1` Third Party| Custom Code| LinkedIn Jobs Submit Application - Brazil | Facebook Jobs Submit Application - Brazil — listens for `form submit`
- rule `RL58349045854d4df5aaa83966cc44baa3` Third Party|Custom Code| Vatic AI DV360 Activity Format Conversion video view or start  — listens for `video start`
- rule `RL5b43a1fcb5a94b70a79f7492fb953230` Third Party|Custom Code|Google Adwords Conversion EN - Submit Lead Form - Ebooks — listens for `form submit`
- rule `RL5cf0a98e7ef14471b4eb5f86433755d1` Third Party| Custom Code| LinkedIn Jobs Submit Application - India — listens for `form submit`
- rule `RL5f825d35f7dd4202998db6aeb8d37ba7` Third Party|Custom Code|Google Adwords Conversion ES - Subscribe - Technology Radar — listens for `form submit`
- rule `RL61b7d176c88f4dbdac5da2a4668e346c` AA|ACDL|Navigation Interaction — listens for `navigation interaction`
- rule `RL61dac66b26e54d4087cf48da3d1bcfe3` Third Party|Custom Code|Facebook|DW - FB - FormFill  — listens for `form submit`
- rule `RL61f16ead2a47479cb04857e8d183fc6b` Third Party|Custom Code|Google Adwords Conversion EN - Subscribe - XConf Newsletter — listens for `form submit`
- rule `RL64d8031824ed447a9a31d1bfc58a91b8` Third Party|Custom Code|Google Adwords Conversion EN - Submit a Contact Us Form Test 3 — listens for `form submit`
- rule `RL6989604842634844845da6bfd1ec4831` Third Party|Custom Code|Google Adwords Conversion EN - Tech Horizon 2024 Individual Registration — listens for `form submit`
- rule `RL6afad022c31a4a8b9b44f2b0e7ceb5dd` AA|ACDL|Popular Search Results — listens for `popular search results`
- rule `RL6d425ca1e8fd44a8beb6be0181492ecb` AA|ACDL|Content View — listens for `content view`
- rule `RL76975f15373e49f48fe912306f2c40ef` Third Party|Custom Code|Google Adwords Conversion EN - Submit Lead Form - Interactive Tool - Digital Fluency — listens for `form submit`
- rule `RL76e09a17cb0f44dbbf69f96b53ab264c` AA|ACDL|Search Selection — listens for `global organic result`, `search selection`
- rule `RL78f98e5ca23a4a5fa6c0adb1716c19b0` Third Party|Custom Code|Google Adwords Conversion PT - Subscribe - Perspectives — listens for `form submit`
- rule `RL7c78c78626e44b0099a724f2466d9d70` AA|ACDL|Video 75 — listens for `video 75`
- rule `RL7e83096ab08240539580196066d4c564` Third Party|Custom Code|DW - LinkedIn - FormFill-2| — listens for `form submit`
- rule `RL8099d3db1edf40708ad6f323984d7141` Third Party|Custom Code|DW - LinkedIn - Vapasi BA — listens for `form submit`
- rule `RL80ea3a48c0014422aa541e9173945bff` AA|ACDL|DFM Start — listens for `dfm start`
- rule `RL87b3099631504c8a822a92c79de8a210` Third Party|Custom Code|Google Adwords Conversion EN - Subscribe - Perspectives — listens for `form submit`
- rule `RL8f4ab043cb6e4241bd6efa7d8e9280b7` Third Party|Custom Code| Vatic AI DV360 Activity Format Conversion Jul 25 - Order Book (Amazon) — listens for `link click`
- rule `RL8fa9da49e1044463b95e904e128a1731` AA|ACDL|Form Start — listens for `form start`
- rule `RL8ff1081509f941f396708c6c73a31846` AA|ACDL|Video Complete — listens for `video complete`
- rule `RL91f6c517ed434df3ad9724605c9ebcf6` AA|ACDL|Video Start — listens for `video start`
- rule `RL9509f3986a5d45798a316fe1fb5249ff` AA|ACDL|Most Searched Results — listens for `most searched results`
- rule `RL9b349cf3ab9d4d60acb5f5408517133c` Third Party|Custom Code|Google Adwords Conversion DE - Subscribe - Perspectives — listens for `form submit`
- rule `RL9bc879938f9048e5b66cb59ef689ed46` AA|ACDL|DFM Complete — listens for `dfm complete`
- rule `RL9c1e50fbbb5d4a44a32f020e237924f7` Rule: Third Party|Custom Code|Google Adwords Conversion India - google-cloud next us 2025Form — listens for `form submit`
- rule `RL9cc5766b392f41f7bc0bbbd560b9e3ac` Third Party|Custom Code|Google Adwords Conversion EN - Subscribe - Technology Radar — listens for `form submit`
- rule `RLa013b71284524f0d8b43092d9ff2e2bb` Third Party|Custom Code|DW - LinkedIn - XConf India Lead|DW - GAds - XConf India Lead — listens for `form submit`
- rule `RLa46b345ed72f4b008845d659d34a759f` AA|ACDL|Page View — listens for `page view`
- rule `RLa877ea9591bb48a1a688cc447a469658` Third Party|Custom Code|Google Adwords Conversion EN - Submit Lead Form - Reports — listens for `form submit`
- rule `RLa934e85996fa471ea13bde11607c572e` Third Party|Custom Code|Google Adwords Conversion EN - Submit Lead Form - Whitepapers — listens for `form submit`
- rule `RLac642ccbf29541679df5c782dafc88a8` Third Party|Custom Code|Google Adwords Conversion EN - Event Sign Up (with dietary restrictions) — listens for `form submit`
- rule `RLb1d7408cd6834fc78e816a7127018388` Third Party|Custom Code| Vatic AI Google Adwords Conversion video view or start — listens for `video start`
- rule `RLb43804ca2699428886c852317cc98178` Third Party| Custom Code| Linkedin Jobs Submit Application — listens for `form submit`
- rule `RLb5118fd34eef4dd483bdb49c81f3903b` Third Party|Custom Code| Vatic AI DV360 Activity Format Submit a Contact Us Form — listens for `form submit`
- rule `RLb63120a5867b48d68eb77b807a35ae1d` Third Party|Custom Code|Forrester Webinar Google Conversions|Forrester Webinar LinkedIn Conversion — listens for `form submit`
- rule `RLb790f2121c47422289b8dea446a4d1b0` Third Party|Custom Code|Google Adwords Conversion PT - Submit Lead Form - Whitepapers — listens for `form submit`
- rule `RLb7c33b5a09ef479b80f0bc130b1c3026` Third Party|Custom Code|Facebook|DW - FB - Submit Application — listens for `form submit`
- rule `RLbf8aa78744e4481b85cd209e2062ca64` AA|ACDL|Form Error — listens for `form error`
- rule `RLc032c70433054ec8a1b0b23608221915` Third Party|Custom Code|Google Adwords Conversion PT - Subscribe - XConf Newsletter — listens for `form submit`
- rule `RLc243e32cbc1a41f58d6165132814fbb4` Third Party|Custom Code| Vatic AI Google Adwords Conversion Submit a Contact Us Form — listens for `form submit`
- rule `RLc2af14f564194fb2915d70094ad764c4` Third Party|Custom Code|Google Adwords Conversion - Career Access (En & ES) — listens for `form submit`
- rule `RLc31e65b0942f454f85efd1acf89c000c` Third Party|Custom Code|Google Adwords Conversion PT - Subscribe - Technology Radar — listens for `form submit`
- rule `RLca7aa02bb3094ebeb431cea62d10efdd` Third Party|Custom Code|Google Adwords Conversion EN - Signup Form — listens for `form submit`
- rule `RLcd29b8a1b7df49218e4c797e26cad66b` Third Party|Custom Code|Google Adwords Conversion PT - Submit a Contact Us Form — listens for `form submit`
- rule `RLd67095f36bcb41b68e6bdf6d19cd8fb7` AA|ACDL|Slider Interaction — listens for `slider interaction`
- rule `RLdd79ad58c8514e62883c8181255c646d` AA|ACDL|Video 50 — listens for `video 50`
- rule `RLe222730eff9d497a8586b71b1da1b234` Third Party|Custom Code|LinkedIn Conversion - Career Access (En & ES)|Facebook lead code (Career Access Form Fills)|Twitter Conversion - Career Access (En & ES) — listens for `form submit`
- rule `RLf30130254c384a2b8c085268829a5a6a` AA|ACDL|Click Tracking — listens for `link click`
- rule `RLf62a4b91235940d68a612017f96f3f08` Third Party|Custom Code|DW - LinkedIn - FormFill — listens for `form submit`
- rule `RLf7b3f03174a749c3aba7e16dbcee7279` AA|ACDL|Search Filter — listens for `global search by filter`, `search filter`
- rule `RLf8b1d7aeae1348858e589dc6e47f9429` Third Party|Custom Code| Google Adwords | All Pdfs — listens for `link click`
- rule `RLf8db5b30612b411fbc7605d301656489` Third Party|Custom Code|DW - LinkedIn - XConf Thailand Lead|DW - GAds - XConf Thailand Lead — listens for `form submit`

## Personalization (Target)

Target runs on at.js (Launch extension `adobe-target-v2`). Launch loads late on the migrated site, so above-the-fold activities apply late or flicker. `aem-martech` renders Target only through the Web SDK: moving the activities to the Web SDK is an owner project.
`target` stays off until then.
