# AGEC — Business facts (single source of truth for content work)

Owner-confirmed. Every page, component, metadata field and JSON-LD block must match this file.
In code, these facts live in `src/data/business.ts`; this document is the human-readable reference.

| Fact | Value |
|---|---|
| Display name (matches Google Business Profile) | **AGEC Technical Services** |
| Alternate names | AGEC; Altaher Ghabboun Engineering Contracting |
| Name on the trade licence | **AGEC Technical Services** (owner, 19 Nov 2026) — identical to the display name, so no separate legal name is needed |
| Address (exactly as on the Business Profile) | **AlMasraf Building, Sheikh Zayed Road, Al Quoz Industrial Area 1, Dubai, United Arab Emirates** |
| Maps | https://maps.google.com/maps?cid=14934329653680563760 |
| Phone and WhatsApp | **+971 58 557 5987** (the only number; no landline) |
| Service area | All 7 emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah |
| Trade licence | **Dubai Commercial Licence No. 1221573** — real and current (owner, 19 Nov 2026). Shown as a licence line (footer, legal pages, About, proof strip) |
| Approvals / certifications | **NONE.** No Dubai Municipality, DEWA, Civil Defence, Trakhees or ISO approval/certification claims anywhere |
| Google rating | **5.0 from 47 reviews** (all-time) — verified 27 Nov 2026 |
| Hours | Open 24/7, reply within 1 hour — confirmed true (owner, 19 Nov 2026) |
| Duct cleaning time | About **1 hour per machine** (owner, 29 Nov 2026). Price AED 300 per machine, excl. VAT |
| Emergency / out-of-hours repair | **No extra charge** for emergency or out-of-hours visits; the AED 100 call-out fee is the same at any time (owner, 29 Nov 2026) |
| AMC pricing | Based on the **number of machines**, residential and commercial (owner, 29 Nov 2026) |
| Case studies | 13 exist. No new details: do not invent results, years or photos |

## Pending from the owner

- Resend domain verification for agec.ae (until then the sender stays `onboarding@resend.dev`)
- Google Ads form conversion label
- Search Console data older than 30 days (16 months)
- Vercel preview URL and confirmation that previews are protected / noindex

## Protected redirects — must never be changed or removed

| From | To |
|---|---|
| `/services/maintenance` | `/ac-amc-dubai` |
| `/book` | `/quote` |
| `/services/ac-cleaning/premium-duct`, `/full-ac`, `/split-ac`, `/coil-cleaning` | `/ac-duct-cleaning-dubai` |
| `/google-nest-thermostat-installation-dubai` | `/smart-thermostat-installation-dubai` |
| `/ecobee-thermostat-installation-dubai` | `/smart-thermostat-installation-dubai` |

## Baseline

`docs/seo-baseline.md` (current version, with H1s) is the only baseline for comparison.
