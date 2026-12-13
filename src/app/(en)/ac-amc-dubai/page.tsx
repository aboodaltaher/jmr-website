import { MidPageCta } from "@/components/MidPageCta";
import { JobPhoto } from "@/components/JobPhoto";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { buildMetadata } from "@/lib/metadata";
import Link from "next/link";
import { RelatedServices } from "@/components/RelatedServices";
import { Check, Phone, MessageCircle } from "lucide-react";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { ReviewsSection } from "@/components/ReviewCards";
import { GOOGLE_REVIEWS, reviewsAbout } from "@/lib/reviews";
import { AmcForm } from "@/components/AmcForm";
import { AmcEstimator } from "@/components/AmcEstimator";
import { BreadcrumbBand } from "@/components/Breadcrumbs";
import { PHONE, whatsappUrl } from "@/lib/contact";
import { prices, maintenanceRows, GAS_RANGE, ONE_OFF_SUMMARY, orJoin, visibleTiers, PRICE_FOOTNOTE, isConfirmed, VRF_AMC_LINE } from "@/data/prices";

import { PHONE_DISPLAY } from "@/lib/company";
const SITE_URL = "https://agec.ae";
const ROUTE = "/ac-amc-dubai";

export const metadata = buildMetadata({
  title: `AC AMC Dubai | Annual Contracts from AED ${prices.amcPlans[0].from}/Unit | AGEC`,
  description:
    "AC AMC in Dubai for villas, apartments and commercial buildings: scheduled visits, planned plant maintenance, photo reports and priority repairs.",
  path: ROUTE,
  languages: {
    "en-AE": `${SITE_URL}${ROUTE}`,
    "ar-AE": `${SITE_URL}/ar/ac-amc-dubai`,
    "x-default": `${SITE_URL}${ROUTE}`,
  },
});

// Owner-supplied values. Empty values are hidden on the live page (never shown
// as [BRACKETS]). Fill these in to reveal the matching lines/rows.
const amcConfig = {
  visitsPerYear:
    "2, 4 or 6 per year depending on your plan; we recommend every 3 months (4 visits a year)",
  included: [
    "Scheduled visits",
    "Filter and coil cleaning",
    "Drain flushing",
    "Refrigerant pressure check",
    "Electrical and control check",
    "Performance test",
    "Service report with photos after every visit",
  ],
  excluded: [
    "Spare parts and components",
    "Refrigerant top-ups and gas refills",
    "Compressor and other major component replacement",
    "Repairs caused by misuse, damage or work by other contractors",
    "Faults that cannot be reached or tested because of access issues (blocked units, locked roofs or ceilings)",
    "Duct cleaning (quoted separately)",
  ],
  // Prices live in src/data/prices.ts (the one price config).
  plans: prices.amcPlans.map((p) => ({
    name: p.name,
    visits: p.visits,
    price: `AED ${p.from}`,
    response: p.response,
    partsDiscount: p.partsDiscount,
    reports: p.reports,
    popular: p.popular,
  })),
  fromPrice: `${Math.min(...prices.amcPlans.map((p) => p.from))} per machine per visit`,
  responsePromise: true,
  partsAndGasAnswer:
    "Routine servicing is included in your visit price. Spare parts and refrigerant top-ups are not included, but we quote them in writing before any work starts, and AMC customers get a discount on parts according to their plan.",
  cancellationTerms:
    "Contracts run for 12 months. You can add or remove units in writing at any time, and either side can end the contract with 30 days' written notice. Visits already completed are charged at the plan rate.",
};

const eyebrow = "text-sm font-semibold uppercase tracking-widest text-primary";

// Only visible FAQs are built here, and the same list feeds the FAQPage schema.
const faqs: { q: string; a: string }[] = [
  {
    q: "How often should a villa AC be serviced in Dubai?",
    a: "Every 3 months (4 visits a year) is our recommendation, with the heaviest use between May and October.",
  },
  {
    q: "What is the difference between an AMC and a one-off service?",
    a: "A one-off service fixes today's problem. An AMC schedules the visits for the year, gives you a named engineer and reports, and puts your repairs first in line.",
  },
  {
    q: "What is an AC annual maintenance contract in Dubai?",
    a: `An AC annual maintenance contract (AMC) is a 12-month agreement under which AGEC services your air conditioning on a schedule: ${orJoin(prices.amcPlans.map((p) => p.visits))} visits a year depending on the plan, a service report with photos after every visit, and a response time set by the plan. Spare parts, gas top-ups and major component replacement are not part of the visit price; we quote them in writing before any work starts.`,
  },
  {
    q: "How much does an AC maintenance contract cost in Dubai?",
    a: `AMC visits are priced per machine, per visit, excl. VAT: ${prices.amcPlans.map((p) => `${p.name} (${p.visits} visits a year) AED ${p.from}`).join(", ")}. The final price depends on the number and type of units and is confirmed in a written proposal. VRF systems are priced separately: ${VRF_AMC_LINE}.`,
  },
  {
    q: "Which AMC plan should I choose?",
    a: `The ${prices.amcPlans[0].name} plan's ${prices.amcPlans[0].visits} visits suit low-use or single-split homes. For year-round villa and office use we recommend every 3 months (4 visits a year), which is the ${prices.amcPlans.find((p) => p.popular)?.name} plan, the most popular. ${prices.amcPlans[2].name} adds 6 visits a year and the fastest response.`,
  },
  ...(amcConfig.partsAndGasAnswer
    ? [{ q: "Are spare parts and gas included?", a: amcConfig.partsAndGasAnswer }]
    : []),
  {
    q: "Do you take over from my current contractor?",
    a: "Yes. We start with a baseline audit of your units, then agree the scope in writing.",
  },
  ...(amcConfig.cancellationTerms
    ? [{ q: "Can I cancel or change the scope?", a: amcConfig.cancellationTerms }]
    : []),
  {
    q: "Can you cover a whole building or multiple units under one contract?",
    a: "Yes. For offices, retail, hotels and managed estates we put all your HVAC plant — split and ducted units, VRF/VRV, chillers, AHUs, FCUs and ventilation — under one maintenance contract, with a response SLA and documented reports for the facilities team.",
  },
  {
    q: "What does a building AMC in Dubai cover?",
    a: "All the HVAC plant in the building under one contract: split and ducted units, VRF/VRV, chillers, AHUs and FAHUs, FCUs and ventilation. Planned preventive maintenance visits follow the plant type, for example quarterly for split and ducted DX units, monthly for AHUs and FAHUs, and monthly plus an annual major service for chillers. Breakdowns follow the SLA tiers (emergency within 4 hours, urgent the same day, routine within 48 hours), and you receive a service report with photos after every visit.",
  },
  {
    q: "How is commercial AMC priced?",
    a: `Residential plans start from AED ${Math.min(...prices.amcPlans.map((p) => p.from))} per machine per visit. Commercial and building cover is quoted after a site survey, based on the number and type of units and the response level you need — scheduled visits are fixed, with parts and major works quoted in writing first.`,
  },
  {
    q: "What do building managers receive after each visit?",
    a: "A service report with photos after every visit, documented for the facilities team. It is the record facility managers need for audits and budgeting.",
  },
  {
    q: "Who do we contact if a unit fails in the building?",
    a: "You can reach us 24/7 by call or WhatsApp. Commercial AMC response tiers are: emergency within 4 hours, urgent the same day, and routine within 48 hours.",
  },
  {
    q: "Do you survey the building before quoting a commercial AMC?",
    a: "Yes. We start with a site survey and baseline audit of your current system, then send a written proposal. Commercial cover is priced on the number and type of units and the response level you need.",
  },
  {
    q: "Do you cover my emirate?",
    a: `Yes. We serve all 7 emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Our completed projects so far are in Dubai, Sharjah, Ajman and Abu Dhabi. Call or WhatsApp ${PHONE_DISPLAY}.`,
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AC Annual Maintenance Contract",
  serviceType: "HVAC annual maintenance contract",
  description:
    "Residential and commercial AC annual maintenance contracts (AMC) in Dubai — scheduled preventive visits, service reports with photos and priority repairs for villas, apartments, offices and whole buildings.",
  provider: {
    "@type": "Organization",
    name: "AGEC Technical Services",
    url: SITE_URL,
  },
  offers: prices.amcPlans.map((p) => ({
    "@type": "Offer",
    name: `${p.name} AMC plan (${p.visits} visits a year)`,
    price: String(p.from),
    priceCurrency: "AED",
  })),
  areaServed: "United Arab Emirates",
};

const steps = [
  "Site survey and baseline audit of your current system.",
  "Written proposal.",
  "Signed agreement.",
  "Scheduled visits.",
  "Service report with photos after every visit.",
];

// Owner-confirmed PPM frequencies and tasks for building plant.
const ppmSchedule: { plant: string; visits: string; tasks: string }[] = [
  { plant: "Split and ducted DX", visits: "Quarterly", tasks: "Filters, coils, drains, electrical and a performance check." },
  { plant: "FCUs (chilled water)", visits: "Quarterly, with filters monthly", tasks: "Filters, coils, drain pans, valves and motors." },
  { plant: "AHUs and FAHUs", visits: "Monthly", tasks: "Filters, belts, bearings, coils, dampers and drain." },
  { plant: "VRF", visits: "Quarterly", tasks: "Per the VRF maintenance checklist." },
  { plant: "Package units", visits: "Quarterly", tasks: "Coils, compressors, fans, electrical and refrigerant." },
  { plant: "Chillers", visits: "Monthly, plus an annual major service", tasks: "Log readings, condenser and evaporator checks, oil and refrigerant analysis, and annual tube cleaning." },
  { plant: "Exhaust and ventilation fans", visits: "Quarterly", tasks: "Belts, bearings, motor amps and cleaning." },
  { plant: "Chilled-water pumps", visits: "Monthly", tasks: "Seals, vibration, amps and strainers." },
];

export default function AcAmcPage() {
  const waHref = whatsappUrl(ROUTE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <FaqJsonLd items={faqs} />

      {/* Breadcrumb (single trail + BreadcrumbList JSON-LD) */}
      <BreadcrumbBand
        items={[
          { name: "Services", href: "/services" },
          { name: "AC AMC Dubai", href: "/ac-amc-dubai" },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#13212E] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(1100px 560px at 82% -10%, rgba(212,118,46,.32), transparent)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className={eyebrow}>Dubai &amp; the UAE</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.05] md:text-6xl">
            AC AMC in Dubai — Annual Maintenance Contracts
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            An AC AMC in Dubai keeps your air conditioning serviced on a schedule,
            with a named engineer, a service report with photos after every visit, and
            priority response when something fails. It puts HVAC maintenance in Dubai on
            one annual contract for villas, apartments and buildings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#amc-form"
              className="rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Get My AMC Quote
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors"
            >
              WhatsApp an Engineer
            </a>
            <a
              href={`tel:${PHONE}`}
              className="rounded-md border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Call Now
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/80">
            <GoogleReviewsBadge className="text-white/90" />
            <span className="text-white/30">|</span>
            <span>Serving all 7 emirates</span>
            <span className="text-white/30">|</span>
            <span>24/7 call or WhatsApp</span>
          </div>
        </div>
      </section>

      {/* THE CONTRACT, IN PLAIN TERMS */}
      <section id="annual-maintenance-contract" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>How it works</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            AC annual maintenance contract in Dubai: how it works
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            An AC annual maintenance contract is a 12-month agreement. Instead of calling for a service when
            something goes wrong, you agree the visits for the year, and an engineer services every unit on that
            schedule. Each visit follows the same checklist, ends with a service report with photos, and the plan
            sets how fast we respond when a unit fails and what discount you get on spare parts.
          </p>
          <ul className="mt-6 space-y-3 text-text-muted">
            {prices.amcPlans.map((p) => (
              <li key={p.name} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                <span>
                  <strong className="text-text">{p.name}:</strong> {p.visits} visits a year, from AED {p.from} per
                  machine per visit. {p.response}, {p.partsDiscount} off spare parts.
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-text-muted">
            Prices exclude 5% VAT. The full plan comparison is under{" "}
            <Link href="#plans" className="font-semibold text-primary hover:underline">AMC plans</Link>
            , and what the contract does not cover is listed under{" "}
            <Link href="#not-included" className="font-semibold text-primary hover:underline">what is not included</Link>.
            Only need one visit? A{" "}
            <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">one-off AC service</Link>{" "}
            is the simpler choice.
          </p>
        </div>
      </section>

      {/* WHO AN AMC SUITS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Who It Suits</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Who an AMC suits
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Villa owners, landlords, property managers, offices and shops. One
            contractor looks after every unit on a fixed schedule, so faults are
            caught before the summer peak instead of during it.
          </p>
        </div>
      </section>

      {/* WHAT AN AMC COVERS */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>What&apos;s Included</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            What an AC AMC in Dubai covers
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {amcConfig.included.map((item) => {
              const label =
                item === "Scheduled visits" && amcConfig.visitsPerYear
                  ? `Scheduled visits — ${amcConfig.visitsPerYear}`
                  : item;
              return (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-white p-4"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-text">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* WHAT IS NOT INCLUDED */}
      <section id="not-included" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Transparency</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            What is not included
          </h2>
          {amcConfig.excluded.length > 0 && (
            <ul className="mt-6 list-disc space-y-2 pl-6 text-text-muted">
              {amcConfig.excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-lg text-text-muted">
            Anything outside the contract is quoted in writing before work
            starts. Duct cleaning is quoted separately: see{" "}
            <Link href="/ac-duct-cleaning-dubai" className="font-semibold text-primary hover:underline">
              AC duct cleaning in Dubai
            </Link>
            .
          </p>
        </div>
      </section>

      {/* COMMERCIAL & BUILDING AMC (HVAC MAINTENANCE) */}
      <section id="commercial-amc" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>For buildings &amp; facilities</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Commercial building AMC in Dubai
          </h2>
          <p className="mt-6 text-lg text-text-muted">
            The same contract scales from a villa to a whole building. For
            HVAC maintenance in Dubai across offices, retail, restaurants,
            hotels and managed estates, we put all your HVAC plant under one
            maintenance contract — split and ducted
            units, VRF/VRV, chillers, AHUs, FCUs and ventilation — so one
            engineering team is accountable for the lot, not several separate
            call-outs.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "All plant under one contract — split, ducted, VRF/VRV, chillers, AHUs, FCUs and ventilation",
              "Transparent pricing — scheduled visits are fixed; parts and major works are quoted in writing first",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-text-muted">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-heading text-2xl font-bold">PPM schedule</h3>
          <p className="mt-3 text-text-muted">
            Planned preventive maintenance (PPM) visits by type of plant.
          </p>
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="PPM schedule by plant type">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-text-muted">
                  <th className="py-3 pr-4 font-semibold">Plant</th>
                  <th className="py-3 pr-4 font-semibold">Visits</th>
                  <th className="py-3 font-semibold">Each visit covers</th>
                </tr>
              </thead>
              <tbody className="align-top">
                {ppmSchedule.map((row) => (
                  <tr key={row.plant} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium">{row.plant}</th>
                    <td className="py-3 pr-4 text-text-muted">{row.visits}</td>
                    <td className="py-3 text-text-muted">{row.tasks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-text-muted">
            VRF visits follow the checklist on our{" "}
            <Link href="/vrf-maintenance-dubai" className="font-semibold text-primary hover:underline">
              VRF maintenance
            </Link>{" "}
            page; chillers have a dedicated schedule on{" "}
            <Link href="/services/chiller-maintenance-dubai" className="font-semibold text-primary hover:underline">
              chiller installation &amp; maintenance
            </Link>
            .
          </p>

          <h3 className="mt-10 font-heading text-2xl font-bold">SLA response tiers</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[20rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-text-muted">
                  <th className="py-3 pr-4 font-semibold">Tier</th>
                  <th className="py-3 font-semibold">Response</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Emergency", "Within 4 hours"],
                  ["Urgent", "Same day"],
                  ["Routine", "Within 48 hours"],
                ].map(([tier, response]) => (
                  <tr key={tier} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium">{tier}</th>
                    <td className="py-3 text-text-muted">{response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-text-muted">
            The SLA is matched to how critical each system is, and the response
            level you need is part of the quote after a site survey.
          </p>

          <h3 className="mt-10 font-heading text-2xl font-bold">Reporting for facilities teams</h3>
          <p className="mt-3 text-text-muted">
            A service report with photos after every visit — the record
            facility managers need for audits and budgeting.
          </p>

          <p className="mt-8 text-text-muted">
            Commercial cover is quoted after a site survey, based on the number
            and type of units and the response level you need.
          </p>
        </div>
      </section>

      {/* AMC PLANS */}
      <section id="plans" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Plans</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            AMC plans
          </h2>
          {amcConfig.fromPrice && (
            <p className="mt-4 font-heading text-xl font-bold">
              From AED {amcConfig.fromPrice}
            </p>
          )}
          {amcConfig.plans.length === 0 ? (
            <p className="mt-6 text-lg text-text-muted">
              Plans are tailored to your property. Tell us the number of units
              and we will send a written proposal.
            </p>
          ) : (
            <>
              <div
                className="mt-8 overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label="Maintenance plan comparison"
              >
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-primary text-left text-white">
                    <tr>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Plan
                      </th>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Visits per year
                      </th>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Price per machine per visit
                      </th>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Priority response time
                      </th>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Discount on spare parts
                      </th>
                      <th className="border border-border px-4 py-3 font-semibold">
                        Service report with photos after every visit
                      </th>
                    </tr>
                  </thead>
                  <tbody className="[&>tr:nth-child(even)]:bg-white">
                    {amcConfig.plans.map((p) => (
                      <tr key={p.name}>
                        <td className="border border-border px-4 py-3 font-semibold">
                          {p.name}
                          {p.popular && (
                            <span className="ml-2 inline-block rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                              Most popular
                            </span>
                          )}
                        </td>
                        <td className="border border-border px-4 py-3">
                          {p.visits}
                        </td>
                        <td className="border border-border px-4 py-3">
                          {p.price}
                        </td>
                        <td className="border border-border px-4 py-3">
                          {p.response}
                        </td>
                        <td className="border border-border px-4 py-3">
                          {p.partsDiscount}
                        </td>
                        <td className="border border-border px-4 py-3">
                          {p.reports}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-text-muted">
                Prices are in AED per machine per visit and exclude 5% VAT. Final
                price depends on the number and type of units and is confirmed in
                your written proposal.
              </p>
              <p className="mt-3 text-sm text-text-muted">
                The <strong>Basic</strong> plan&apos;s 2 visits suit low-use or
                single-split homes; for year-round villa and office use we
                recommend every 3 months (4 visits a year). Every plan is AED {Math.min(...prices.amcPlans.map((p) => p.from))} per
                machine per visit; the plans differ in visits a year, response time and parts discount. A one-off
                service for 3 or more units is from AED {maintenanceRows.oneOff.from} per visit (minimum charge;
                written quote by number of units). What the AMC adds is the schedule: visits booked for the year,
                priority response, a discount on spare parts and a service report with photos after every visit.
              </p>
            </>
          )}

          {amcConfig.plans.length > 0 && <AmcEstimator />}

          {/* WHAT EACH PLAN COVERS — every figure comes from prices.ts or amcConfig */}
          {amcConfig.plans.length > 0 && (
            <div className="mt-12">
              <h3 className="font-heading text-2xl font-bold">What each plan covers</h3>
              <p className="mt-3 text-text-muted">
                Every plan has the same visit checklist. The plans differ in how many visits you get a year, how
                fast we respond and how much you save on parts.
              </p>
              <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="What each AMC plan covers">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-primary text-left text-white">
                    <tr>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">Included</th>
                      {amcConfig.plans.map((p) => (
                        <th key={p.name} scope="col" className="border border-border px-4 py-3 font-semibold">{p.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { label: "Scheduled visits a year", cells: amcConfig.plans.map((p) => p.visits) },
                      ...amcConfig.included
                        .filter((i) => i !== "Scheduled visits" && !i.startsWith("Service report"))
                        .map((i) => ({ label: i, cells: amcConfig.plans.map(() => "Every visit") })),
                      { label: "Service report with photos", cells: amcConfig.plans.map(() => "Every visit") },
                      { label: "Response time", cells: amcConfig.plans.map((p) => p.response) },
                      { label: "Spare parts", cells: amcConfig.plans.map((p) => `${p.partsDiscount} discount`) },
                      {
                        label: "Gas top-up",
                        cells: amcConfig.plans.map(
                          () => `Not included. ${GAS_RANGE}, excl. VAT, quoted before work`,
                        ),
                      },
                      {
                        label: "VRF systems",
                        cells: amcConfig.plans.map(() => VRF_AMC_LINE),
                      },
                      {
                        label: "Chiller and DX plant",
                        cells: amcConfig.plans.map(() => "Not priced per machine. Quoted after a site survey"),
                      },
                    ].map((row) => (
                      <tr key={row.label}>
                        <th scope="row" className="border border-border px-4 py-3 text-left font-semibold">{row.label}</th>
                        {row.cells.map((c, i) => (
                          <td key={i} className="border border-border px-4 py-3">{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-text-muted">
                For VRF systems see{" "}
                <Link href="/vrf-maintenance-dubai" className="font-semibold text-primary hover:underline">VRF maintenance</Link>,
                for chillers see{" "}
                <Link href="/services/chiller-maintenance-dubai" className="font-semibold text-primary hover:underline">chiller maintenance</Link>,
                and for restaurant kitchens see{" "}
                <Link href="/kitchen-exhaust-cleaning-dubai" className="font-semibold text-primary hover:underline">kitchen exhaust and hood cleaning</Link>.
                Buildings outside Dubai: see{" "}
                <Link href="/hvac-contractor-sharjah" className="font-semibold text-primary hover:underline">Sharjah</Link>,{" "}
                <Link href="/hvac-contractor-ajman" className="font-semibold text-primary hover:underline">Ajman</Link> and{" "}
                <Link href="/hvac-contractor-abu-dhabi" className="font-semibold text-primary hover:underline">Abu Dhabi</Link>.
              </p>
              {/* TODO(owner): confirm gas top-up is never part of an AMC visit. */}
            </div>
          )}

          {/* By property type — rows appear only once their price is confirmed in prices.ts */}
          {visibleTiers().length > 0 && (
            <div className="mt-12">
              <h3 className="font-heading text-2xl font-bold">AMC by property type</h3>
              <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="AMC comparison by property type">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-primary text-left text-white">
                    <tr>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">Property</th>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">Visits a year</th>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">Response time</th>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">What is included</th>
                      <th scope="col" className="border border-border px-4 py-3 font-semibold">From (AED)</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {visibleTiers().map((t) => (
                      <tr key={t.id}>
                        <th scope="row" className="border border-border px-4 py-3 text-left font-semibold">{t.label}</th>
                        <td className="border border-border px-4 py-3">{t.visitsPerYear.startsWith("[") ? "—" : t.visitsPerYear}</td>
                        <td className="border border-border px-4 py-3">{t.response.startsWith("[") ? "—" : t.response}</td>
                        <td className="border border-border px-4 py-3">{t.includes.length ? t.includes.join(", ") : "—"}</td>
                        <td className="border border-border px-4 py-3">{isConfirmed(t.from) ? `From AED ${t.from}` : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-text-muted">{PRICE_FOOTNOTE}</p>
            </div>
          )}
        </div>
      </section>

      {/* MAINTENANCE VISIT VS AMC — every figure comes from prices.ts or amcConfig */}
      <section id="visit-vs-amc" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Which one?</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Maintenance visit vs AMC
          </h2>
          <p className="mt-4 text-text-muted">
            A{" "}
            <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">one-off AC service</Link>{" "}
            fixes today&apos;s job. An AMC schedules the year.
          </p>
          <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="One-off AC service compared with an AMC">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">One-off AC service compared with an AC annual maintenance contract</caption>
              <thead className="bg-primary text-left text-white">
                <tr>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">One-off AC service</th>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">AMC</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {[
                  ["Price (excl. VAT)", ONE_OFF_SUMMARY, `AED ${Math.min(...prices.amcPlans.map((p) => p.from))} per machine per visit, on every plan`],
                  ["Visits", "When you book", `${orJoin(prices.amcPlans.map((p) => p.visits))} a year, scheduled for the whole year`],
                  ["Report", "Service report handed over", "Service report with photos after every visit"],
                  ["Spare parts", "Quoted in writing before work", `${orJoin(prices.amcPlans.map((p) => p.partsDiscount))} discount, depending on the plan`],
                  ["Response", "Same-day service where possible", prices.amcPlans.map((p) => `${p.name}: ${p.response}`).join(". ") + "."],
                  ["Best for", "One unit, or a single service before summer", "Villas, landlords, property managers, offices and shops with several units"],
                ].map(([label, oneOff, amc]) => (
                  <tr key={label}>
                    <th scope="row" className="border border-border px-4 py-3 text-left font-semibold">{label}</th>
                    <td className="border border-border px-4 py-3 text-text-muted">{oneOff}</td>
                    <td className="border border-border px-4 py-3 text-text-muted">{amc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-text-muted">
            See what a visit includes and the one-off prices on{" "}
            <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">AC maintenance in Dubai</Link>.
            If a unit has already failed, see{" "}
            <Link href="/ac-repair-dubai" className="font-semibold text-primary hover:underline">AC repair in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* Mid-page lead block, directly after the first proof section */}
      <MidPageCta service="AC annual maintenance contract" path="/ac-amc-dubai" />

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>How It Works</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            How it works
          </h2>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 text-text">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SWITCHING */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Switching</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Switching from your current contractor
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            We can take over from your current contractor, starting with a
            baseline audit of your units.
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className={eyebrow}>What Our Customers Say</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Rated by our customers
          </h2>
          <div className="mt-6 flex justify-center">
            <GoogleReviewsBadge className="text-text" />
          </div>
        </div>
      </section>

      {/* REAL JOB PHOTO */}
      <section className="py-14 md:py-16">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-8 px-6">
          <JobPhoto
            src="/projects/al-wasl-ac-maintenance-coil-cleaning.jpg"
            alt="Technician cleaning the condenser coil of a packaged AC unit during an AMC visit in Al Wasl, Dubai"
            width={950}
            height={1600}
          />
          <p className="min-w-[240px] flex-1 text-lg leading-relaxed text-text-muted">
            A technician cleaning the condenser coil of a packaged unit during an AMC visit in Al Wasl.
            See{" "}
            <Link href="/ac-maintenance/al-wasl" className="font-semibold text-primary hover:underline">
              AC maintenance contracts in Al Wasl
            </Link>
            .
          </p>
        </div>
      </section>

      <ReviewsSection title="What contract customers say" reviews={[...reviewsAbout("amc"), ...GOOGLE_REVIEWS.filter((r) => r.name === "Khalid Abdo")]} />

      {/* FAQ */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>FAQ</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            AMC FAQs
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-border bg-white"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none text-primary transition-transform after:content-['+'] group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-text-muted">
            Related reading:{" "}
            <Link
              href="/blog/ac-coil-cleaning-and-amc-dubai"
              className="font-medium text-primary hover:underline"
            >
              AC coil cleaning and AMC in Dubai: why both matter
            </Link>
          </p>
        </div>
      </section>

      {/* AMC FORM */}
      <section id="amc-form" className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className={eyebrow}>Get a Quote</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Get your AMC quote
          </h2>
          <p className="mt-4 text-text-muted">
            Tell us about your property and units and we&apos;ll send a written
            proposal.
          </p>
          <div className="mt-8">
            <AmcForm
              whatsappHref={waHref}
              responsePromise={amcConfig.responsePromise}
            />
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-2xl font-bold">Related reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/ac-maintenance-dubai"
              className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-heading text-lg font-semibold">
                AC maintenance, servicing &amp; repair
              </h3>
              <span className="mt-4 inline-block text-sm font-medium text-primary">
                Read more &rarr;
              </span>
            </Link>
            <Link
              href="/services/chiller-maintenance-dubai"
              className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-heading text-lg font-semibold">
                Chiller installation &amp; maintenance
              </h3>
              <span className="mt-4 inline-block text-sm font-medium text-primary">
                Read more &rarr;
              </span>
            </Link>
            <Link
              href="/smart-thermostat-installation-dubai"
              className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-heading text-lg font-semibold">
                Smart thermostat installation
              </h3>
              <span className="mt-4 inline-block text-sm font-medium text-primary">
                Read more &rarr;
              </span>
            </Link>
            <Link
              href="/blog/ac-maintenance-contracts-dubai-amc-guide"
              className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-heading text-lg font-semibold">
                Why reactive maintenance costs more
              </h3>
              <span className="mt-4 inline-block text-sm font-medium text-primary">
                Read the guide &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      <RelatedServices currentPath="/ac-amc-dubai" />

      {/* CTA */}
      <section className="bg-primary py-14">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white">
            Ready for a proposal?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="#amc-form"
              className="rounded-md bg-white px-7 py-4 font-semibold text-primary hover:bg-white/90 transition-colors"
            >
              Get My AMC Quote
            </Link>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/60 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/60 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
