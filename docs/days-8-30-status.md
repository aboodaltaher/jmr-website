# Days 8–30 plan: status

Branch `seo/days-8-30`, 9 Dec 2026. The measures come from Windsor (Search Console `sc-domain:agec.ae`, Google Business Profile, GA4) for the **last 28 days**. Impressions are page level, and position is the impression-weighted average for that page.

**Inputs that were not found**
- `seo/t06-offsite` is not on GitHub: there is no remote branch and no PR ever used it. The citations kit and price guide it should hold are therefore **not in `main`**, and nothing from it was rebuilt here.
- #107 (LinkedIn sameAs), #108 (intent pairs) and #109 (T-09 photos and Palm case study) are all merged, so none of their items were skipped.

## Main plan (11 rows)

| # | Item | Status | Evidence | Success measure: value now (28 days) |
|---|---|---|---|---|
| 1 | Upgrade /ac-duct-cleaning-dubai | **Done** (earlier PRs) | 2,097 words, 4 images, `#prices` price table, VideoObject (video), FAQPage | Target avg pos < 25. **Now 39.2** (1,669 impressions). Not met yet |
| 2 | Upgrade /ac-amc-dubai | **Done here** (estimator), plus earlier work. **Sample report: needs owner** | HTML plan table and `#commercial-amc` were already there. New: `AmcEstimator` in `#plans`. No sample report is on the page: the owner needs to supply one real report with client details removed | Target avg pos < 25. **Now 41.8** (1,326 impressions, 5 clicks). AMC leads +50%: **not measurable yet**, because the AMC form sends the shared `form_submit` event (9 in 28 days across all forms) |
| 3 | Upgrade /ac-maintenance-dubai and /ac-repair-dubai | **Done here** (maintenance photos), repair done earlier | Maintenance: 3 own photos added (coil before/after, grille cleaning, Palm FAHU). Repair already has `#emergency-ac-repair` and the `#common-ac-faults` symptom index, so it was not rebuilt | Target: both in the top 20. **Maintenance 22.9** (811 impressions), **repair 24.7** (125 impressions). Not met yet |
| 4 | Resolve cannibalisation | **Done in #108** (intent pairs and anchors) | #108 merged as 5a555b1 | Target: one URL per query. **171 of 1,091 queries (15.7%)** still show more than one URL, covering 40.7% of impressions. Top overlap: "vrv/vrf maintenance dubai" (/vrf-maintenance-dubai vs /) |
| 5 | Dubai hub /areas and the "Dubai" menu link | **Done here** | /areas lists every published community page, grouped by job type, each with its own summary. The mega menu "Dubai" now links to /areas. There is a mobile menu "Areas we serve" link. The footer already linked to /areas, and every community page links back | Target: community impressions ×3. **Now 560** (6 pages) against a baseline of 19 (30 days to 17 Nov; the windows differ). /areas has 35 impressions @ 9.1 |
| 6 | Rewrite 12 thin project pages | **Needs owner** (facts) | `docs/project-facts-requests.md` lists the missing facts and 6 shots per page. Pages are unchanged because nothing can be invented | Target avg > 450 words. **Now 217** (15 published project pages; median 113) |
| 7 | Original photos on pages with 0 images | **Partly done** (T-09 + this PR) | Still without content images (English): /kitchen-exhaust-cleaning-dubai, /areas, the Sharjah, Ajman and Abu Dhabi pages, /ac-maintenance/al-barsha, 12 project pages. There are no own photos for these yet | Target: 0 key pages without images. **Not met**: the owner needs to supply photos |
| 8 | Core citations (Apple, Bing, YP UAE, Connect.ae, 2GIS, Clutch, Dubizzle) | **Needs owner** (off-site) | The citations kit (`seo/t06-offsite`) was not found on GitHub. NAP source of truth: `src/data/business.ts` | Target: 10 live citations. Not measurable from code |
| 9 | Business Profile posts, photos and Q&A | **Needs owner** (off-site) | — | Target GBP impressions +50%. **Now 628** (8 call clicks, 13 website clicks, 30 direction requests). The 30-day baseline to 17 Nov was 378 |
| 10 | Systemise review requests | **Code side done here**, sending needs owner | A6 card PDF and PNG in `public/downloads/` (QR → /review with print UTMs); `docs/review-requests.md` (EN + AR WhatsApp templates); contact form success message now links to the review page. /quote/thank-you already had a review link | Target 8–12 reviews a month. **Now 16 new in 28 days**, 52 in total, average 5.0 |
| 11 | LinkedIn page and socials | **Done** | sameAs in #107 (f83d7e3), LinkedIn icon in the footer added here | LinkedIn live; sameAs added |

## Older audit rows (docs/audit.pdf, section 8)

| # | Item | Status |
|---|---|---|
| 1 | Publish /ac-repair-dubai | Done (live, with emergency block and symptom index) |
| 2 | Rebuild /services/maintenance as a commercial page | Superseded: /services/maintenance is now a protected 301 to /ac-amc-dubai, and the commercial content sits at `#commercial-amc` |
| 3 | Retitle the fresh-air page and add an FAQ | Done in earlier PRs (e.g. #68). The page has FAQPage schema |
| 4 | Optimise GBP and ask for reviews | Needs owner; the review kit is in this PR |
| 5 | Replace stock photos with own photos | Partly done (T-09 + this PR). See row 7 above |

## Notes
- The `/review` redirect happens on the server, so its UTM parameters never reach GA4. QR and WhatsApp scans show up only in the Vercel request logs.
- No URL, redirect, canonical, hreflang, title, H1 or meta changes were made in this branch. The URL diff for all 89 URLs is clean.
