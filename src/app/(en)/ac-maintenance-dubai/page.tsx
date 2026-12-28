import { MidPageCta } from "@/components/MidPageCta";
import { JobPhoto } from "@/components/JobPhoto";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { RelatedServices } from "@/components/RelatedServices";
import { publishedCommunities, communityPath } from "@/data/community-index";
import { getProjectBySlug } from "@/data/projects";
import { InlineLeadForm } from "@/components/InlineLeadForm";
import { BreadcrumbBand } from "@/components/Breadcrumbs";
import { MAPS_URL, reviewStats, reviewsAbout } from "@/lib/reviews";
import { ReviewCards, RatingLink } from "@/components/ReviewCards";
import {
  ShieldCheck,
  BadgeCheck,
  Clock,
  Wrench,
  FileText,
  Snowflake,
  Wind,
  Droplets,
  Gauge,
  Flame,
  AlertTriangle,
  CalendarClock,
  Phone,
  MessageCircle,
  Check,
  type LucideIcon,
} from "lucide-react";

import { PriceTable } from "@/components/PriceTable";
import { prices, maintenanceRows, ONE_OFF_SUMMARY, GAS_RANGE, orJoin, visibleRows, offersFor, VRF_AMC_LINE } from "@/data/prices";
import { PHONE, PHONE_DISPLAY } from "@/lib/company";
import { whatsappUrl } from "@/lib/contact";
const WA = whatsappUrl("/ac-maintenance-dubai");
const CANONICAL = "/ac-maintenance-dubai";

export const metadata = buildMetadata({
  title: `AC Maintenance & AC Service Dubai | From AED ${maintenanceRows.apartment1.from} | AGEC`,
  description:
    `AC service and maintenance in Dubai for villas and apartments. One split unit AED ${maintenanceRows.apartment1.from}, two units AED ${maintenanceRows.apartment2.from}, excl. VAT. Written report after the visit.`,
  path: CANONICAL,
  languages: {
    "en-AE": `https://agec.ae${CANONICAL}`,
    "ar-AE": "https://agec.ae/ar/ac-maintenance-dubai",
    "x-default": `https://agec.ae${CANONICAL}`,
  },
});

/* ------------------------------ CONTENT ------------------------------ */

const trustBadges = [
  "Engineer-Led Service",
  "All AC Brands Serviced",
  "Same-Day & Emergency Service",
  "Transparent Pricing",
  "Documented Service Reports",
];

const whyCards: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: ShieldCheck, title: "Engineer-Led Service", desc: `Real, trained technicians led by an HVAC engineer and working to ASHRAE standards — not unqualified handymen.` },
  { icon: BadgeCheck, title: "Every AC Brand & Type", desc: "Split, ducted, cassette, VRF/VRV, chillers and package units — Daikin, O General, Carrier, Gree, Midea, LG and more." },
  { icon: Clock, title: "Same-Day & 24/7 Emergency", desc: "Fast response across Dubai and the UAE, with emergency breakdown support when your AC fails in peak summer." },
  { icon: FileText, title: "Documented Reports", desc: "Every visit is logged with before/after condition, work performed and parts used — a full maintenance history for your records." },
  { icon: Gauge, title: "Efficiency-Focused", desc: "We don't just clean filters — we restore cooling performance and cut the energy waste that inflates your DEWA bill." },
  { icon: CalendarClock, title: "Flexible AMC Plans", desc: "Annual Maintenance Contracts with scheduled visits and priority response for villas and apartments. Managing a building? See commercial AMC." },
];

const services: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: CalendarClock, title: "Preventive AC Maintenance", desc: "Scheduled servicing that keeps your AC efficient and reliable — filter cleaning, coil checks, drainage, gas pressure and electrical inspection." },
  { icon: Wrench, title: "AC Repair & Fault Diagnosis", desc: "Weak cooling, breakdowns, tripping, water leaks or strange noises — we diagnose the root cause and fix it properly." },
  { icon: Droplets, title: "Coil & Duct Cleaning", desc: "Deep cleaning of coils, drainage and ductwork to restore airflow, remove odours and improve indoor air quality." },
  { icon: Flame, title: "Gas Top-Up & Leak Repair", desc: "Refrigerant leak detection, repair and recharging to manufacturer specification — so your AC actually cools again." },
  { icon: AlertTriangle, title: "Emergency Breakdown Service", desc: "AC down in the heat? Fast-response emergency callouts across Dubai and the UAE to get you cool again quickly." },
  { icon: Snowflake, title: "Annual Maintenance Contracts (AMC)", desc: "Fixed-price yearly cover with scheduled visits and priority support. See our full AMC options on our maintenance page." },
];

const steps: { title: string; desc: string }[] = [
  { title: "Contact Us", desc: "Call, WhatsApp or book online. Tell us your AC type, property and the issue." },
  { title: "Inspection & Diagnosis", desc: "Our engineer inspects the system and identifies exactly what it needs." },
  { title: "Transparent Quote", desc: "You get a clear, fixed price upfront — no surprises, no pressure." },
  { title: "Service or Repair", desc: "We carry out the work cleanly and to standard, with common parts on hand." },
  { title: "Testing & Report", desc: "We test cooling performance and hand over a documented service report." },
];

const signs: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Snowflake, title: "Weak or No Cooling", desc: "The AC runs but the room won't get cold — often low gas, a dirty coil or a failing compressor." },
  { icon: Gauge, title: "Rising DEWA Bills", desc: "A neglected AC works harder for less cooling, quietly inflating your electricity bill." },
  { icon: Wind, title: "Weak Airflow", desc: "Clogged filters and ducts choke airflow and strain the system." },
  { icon: Droplets, title: "Water Leaks", desc: "Dripping indoor units usually mean a blocked drain line — easy to fix, costly if ignored." },
  { icon: AlertTriangle, title: "Strange Noises or Smells", desc: "Rattles, buzzing or musty odours are early warnings worth acting on." },
  { icon: Wrench, title: "Frequent Tripping", desc: "An AC that keeps cutting out has an electrical or refrigerant problem that needs diagnosis." },
];

const villaFaqs: { q: string; a: string }[] = [
  { q: "How often should a villa's AC be serviced?", a: "Every 3–4 months, three or four times a year, with the most important visits before and during the summer peak. A villa has several units, so it helps to service them together." },
  { q: "How much does villa AC maintenance cost?", a: `A one-off service for 3 or more units starts from AED ${maintenanceRows.oneOff.from} per visit (minimum charge; written quote by number of units), which most villas meet. An AMC is priced per machine per visit from AED ${prices.amcPlans[0].from} (excluding VAT) and sets the visits for you.` },
  { q: "Do you service ducted and concealed units in a villa?", a: "Yes. We service ducted, cassette and concealed units as well as split units and VRF/VRV systems, and we confirm the price once we know the system type and the number of units." },
  { q: "Can I put the whole villa on a yearly contract?", a: "Yes. An AMC schedules the visits for every unit in the villa, with a service report with photos after every visit." },
];

const checklist = [
  "Filters cleaned",
  "Coils cleaned",
  "Drainage line cleared",
  "Refrigerant pressure checked",
  "Electrical connections and controls inspected",
  "Cooling performance tested",
  "Service report handed over",
];

// TODO(owner): per property type, add the typical number of units and how long a visit takes. Not stated anywhere on the site yet.
const propertyTypes: { type: string; system: string; focus: string; fit: string }[] = [
  {
    type: "Villa",
    system: "Several indoor units across floors, often ducted or concealed units, plus outdoor units.",
    focus: "Every unit, its drain line and, where fitted, the ducts and grilles.",
    fit: "A one-off service before summer, or an AMC for scheduled visits.",
  },
  {
    type: "Apartment",
    system: "One to a few split or ducted units.",
    focus: "Filters, coils and drain line, the usual causes of weak cooling and leaks.",
    fit: `A one-off service (AED ${maintenanceRows.apartment1.from} for 1 unit, AED ${maintenanceRows.apartment2.from} for 2) or an AMC.`,
  },
  {
    type: "Office",
    system: "Split, cassette or ducted units that run through the working day.",
    focus: "The same checklist on every unit, with a record of each visit.",
    fit: "Scheduled visits under an AMC. Larger sites: see the AMC page.",
  },
];

// TODO(owner): a maintenance-specific case study (before/after readings, client approval to publish). The published case studies are installations.
const caseStudySlugs = ["vrf-villa-al-mamzar-dubai", "villa-al-barsha-dubai", "g1r-villa-dubai"];

const areas = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Umm Al Quwain", "Fujairah"];

// TODO(owner): "How long does an AC service take?" gives no minutes per unit; add the typical time if you want it stated.
const faqs: { q: string; a: string }[] = [
  { q: "How often should I service my AC in Dubai?", a: "Because AC runs almost year-round in the UAE, we recommend servicing every 3–4 months (3–4 times a year), or at minimum before and during the summer peak. Homes with heavy use, pets or dust exposure benefit from more frequent visits. An AMC schedules this automatically." },
  { q: "How much does AC maintenance cost in Dubai?", a: `A one-off service is ${ONE_OFF_SUMMARY}. The exact cost depends on the number and type of units and whether it's a one-off service or an annual contract. We confirm a transparent fixed price upfront after understanding your system — with no hidden charges. Prices exclude 5% VAT. AMC plans reduce the per-visit cost.` },
  { q: "How long does an AC service take?", a: "It depends on the number and type of units. We confirm the expected time when we quote, once we know your system." },
  { q: "Is gas included in an AC service?", a: `A service includes checking the refrigerant pressure. Gas top-up is not part of a standard service and is priced per machine, at ${GAS_RANGE} depending on tonnage and gas type (R410A or R32), excl. VAT. If a unit needs gas, it has a leak, so we check for leaks first and tell you before topping up.` },
  { q: "What does a full AC overhaul include?", a: "A full overhaul includes removing and chemically washing the indoor coil, blower and drain pan; washing the outdoor coil; testing and replacing worn electrical parts (capacitors, contactors); leak testing; correcting the refrigerant charge; checking insulation and the drain line; and running a final performance test (supply air temperature, amps, pressures) with a written report." },
  { q: "Do you service VRF and ducted AC?", a: "Yes. We service ducted, cassette and VRF/VRV systems as well as split units, and we confirm the price once we know the system type and the number of units." },
  { q: "Do you service all AC brands?", a: "Yes. We service every major brand and system type — split, ducted, cassette, VRF/VRV, chillers and package units — including Daikin, O General, Carrier, Gree, Midea, LG, Mitsubishi, Trane and more." },
  { q: "Do you offer same-day or emergency AC repair?", a: "Yes. We provide same-day service where possible and 24/7 emergency breakdown support across Dubai and the UAE — important when your AC fails during peak summer." },
  { q: "What is included in an AC service?", a: "A standard service typically includes cleaning filters and coils, clearing the drainage line, checking refrigerant pressure, inspecting electrical connections and controls, and testing cooling performance — followed by a service report." },
  { q: "What is an AMC (Annual Maintenance Contract)?", a: "An AMC is a yearly agreement covering scheduled preventive visits plus priority response for breakdowns, at a fixed price. It keeps your AC reliable and efficient and spreads the cost. See our maintenance page for AMC options." },
  { q: "My AC isn't cooling — do I just need a gas top-up?", a: "Not always. Low cooling can be low refrigerant, but it can also be a dirty coil, a failing compressor or airflow problems. We diagnose the real cause first — topping up gas without fixing a leak is a temporary and wasteful fix." },
  { q: "Do you do AC coil and duct cleaning?", a: "Yes. We deep-clean coils, drainage and ductwork to restore airflow, remove odours and improve indoor air quality — often a big factor in weak cooling and high bills." },
  { q: "Can regular maintenance lower my electricity bill?", a: "Yes. A clean, well-charged, properly running AC uses noticeably less energy than a neglected one — efficiency can drop 20–30% within two years without maintenance, and that shows up on your DEWA bill." },
  { q: "Do you maintain AC for villas and apartments?", a: `Both, as one-off services or annual contracts. A one-off service is ${ONE_OFF_SUMMARY}, excl. VAT.` },
  { q: "Do you handle commercial AC maintenance?", a: "Yes. We provide AMC and reactive maintenance for offices, shops, restaurants, hotels and buildings — including chillers, AHUs, FCUs and VRF systems, with 24/7 response options." },
  { q: "Are your technicians qualified?", a: `Yes. Our work is engineer-led, and our technicians are trained to work to ASHRAE standards.` },
  { q: "Which areas do you cover?", a: "We serve all 7 emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Our completed projects so far are in Dubai, Sharjah, Ajman and Abu Dhabi." },
  { q: "Can you take over maintenance from my previous contractor?", a: "Yes. We can take over an existing system with a full audit and baseline report, so you have a clear record and a fresh maintenance schedule." },
  { q: "While you're here, can you also upgrade my thermostat?", a: "Yes — many customers add a smart thermostat during a service visit. See our smart thermostat installation page for Google Nest and ecobee options." },
];

// Reviews about maintenance, leaks, smells and repairs (verbatim from Google).
const reviews = reviewsAbout("maintenance", "leak", "smell", "repair");

/* ------------------------------ JSON-LD ------------------------------ */

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AC Maintenance in Dubai",
  serviceType: "Air Conditioning Maintenance & Repair",
  provider: { "@id": "https://agec.ae/#business" },
  areaServed: areas,
  ...(offersFor(prices.maintenance).length ? { offers: offersFor(prices.maintenance) } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AC Maintenance Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AC Servicing & Preventive Maintenance Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AC Repair & Fault Diagnosis Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AC Coil & Duct Cleaning Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AC Gas Top-Up & Leak Repair Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Annual Maintenance Contract (AMC) Dubai" } },
    ],
  },
};


const eyebrow = "text-sm font-semibold uppercase tracking-widest text-primary";

/* -------------------------------- PAGE -------------------------------- */

export default async function AcMaintenancePage() {
  const { rating: GOOGLE_RATING, count: GOOGLE_REVIEW_COUNT } =
    reviewStats;
  const areaPages = publishedCommunities();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <FaqJsonLd items={[...faqs, ...villaFaqs]} />

      {/* Breadcrumb (single trail + BreadcrumbList JSON-LD) */}
      <BreadcrumbBand
        items={[
          { name: "Services", href: "/services" },
          { name: "AC Maintenance Dubai", href: "/ac-maintenance-dubai" },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#13212E] text-white">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(1100px 560px at 82% -10%, rgba(212,118,46,.32), transparent)" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
          <div className="flex flex-col">
            <p className={`${eyebrow} order-1`}>Dubai &amp; UAE · Same-Day &amp; Emergency</p>
            <h1 className="order-2 mt-4 font-heading text-4xl font-bold leading-[1.03] md:text-6xl">
              AC Maintenance <span className="text-primary">&amp; AC Service in Dubai</span>
            </h1>
            {/* PRICES — first screen on mobile; rows appear only once their price is confirmed in src/data/prices.ts */}
            {visibleRows(prices.maintenance).length > 0 && (
              <div id="prices" className="order-3 mt-5 max-w-xl rounded-xl bg-white p-4 text-text md:order-5 md:mt-6">
                <h2 className="font-heading text-lg font-bold">AC maintenance prices in Dubai</h2>
                <div className="[&>div]:mt-3">
                  <PriceTable rows={prices.maintenance} caption="AC maintenance prices" />
                </div>
              </div>
            )}
            <p className="order-4 mt-5 max-w-xl text-lg text-white/70 md:order-3 md:mt-6">
              An AC service in Dubai costs AED {maintenanceRows.apartment1.from} for one split unit and
              AED {maintenanceRows.apartment2.from} for two with AGEC, excl. VAT. The visit covers filters, coils, drain
              line, refrigerant pressure, electrical checks and a cooling test, and you get a service report. Gas top-up
              is separate, at AED {maintenanceRows.gas.from} to {maintenanceRows.gas.to} per split unit. We service split,
              ducted, cassette and VRF systems in villas and apartments.
            </p>
            <div className="order-6 mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">Get a Quote</Link>
              <a href={WA} className="rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">WhatsApp Us</a>
              <a href={`tel:${PHONE}`} className="rounded-md border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors">Call Now</a>
            </div>
            <div className="order-7 mt-8 flex flex-wrap gap-2">
              {trustBadges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
                  <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} /> {b}
                </span>
              ))}
            </div>
            <p className="order-8 mt-6 text-sm text-white/70">
              AC not cooling or leaking right now?{" "}
              <Link
                href="/ac-repair-dubai"
                className="font-semibold text-primary hover:underline"
              >
                See AC Repair in Dubai →
              </Link>
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/ac-maintenance-duct-cleaning-dubai.jpg"
              alt="AGEC technician performing AC duct cleaning in a Dubai apartment"
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>Why Choose AGEC</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">Dubai&apos;s Reliable AC Maintenance Company</h2>
            <p className="mt-5 text-lg text-text-muted">
              We&apos;re an HVAC contractor (air conditioning, ventilation and air filtration) — the same engineers who design and install
              major cooling systems also keep your AC running at its best.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyCards.map((c) => (
              <div key={c.title} className="rounded-xl border border-border bg-bg-soft p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <c.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page lead block, directly after the first proof section */}
      <MidPageCta service="AC maintenance" path="/ac-maintenance-dubai" />

      {/* AC SERVICE IN DUBAI + MAINTENANCE VS AMC */}
      <section id="ac-service-dubai" className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <p className={eyebrow}>AC service</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            AC service in Dubai: one-off visit or yearly contract
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-muted">
            AGEC is an AC maintenance company in Dubai that services split, ducted, cassette, VRF/VRV, chiller and
            package units. An AC service in Dubai follows the same checklist on every unit: filters and coils
            cleaned, the drainage line cleared, refrigerant pressure checked, electrical connections and controls
            inspected, cooling performance tested, and a service report handed over. We recommend servicing every 3–4
            months, or at minimum before and during the summer peak. A one-off service is {ONE_OFF_SUMMARY}, excl.
            VAT.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-muted">
            VRF and VRV systems are maintained per indoor unit ({VRF_AMC_LINE}); see{" "}
            <Link href="/vrf-maintenance-dubai" className="font-semibold text-primary hover:underline">
              VRF maintenance in Dubai
            </Link>
            . Looking after a whole building? A{" "}
            <Link href="/ac-amc-dubai#commercial-amc" className="font-semibold text-primary hover:underline">
              commercial building AMC
            </Link>{" "}
            puts every unit on one planned maintenance schedule.
          </p>
          <h3 id="maintenance-vs-amc" className="mt-10 font-heading text-2xl font-bold">Maintenance vs AMC</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">Maintenance visit</h3>
              <p className="mt-3 text-text-muted">
                You book when you need it. Best for one unit, or a single service before summer. Prices are in the
                table above; gas top-up is quoted separately at {GAS_RANGE}, excl. VAT.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">Annual maintenance contract</h3>
              <p className="mt-3 text-text-muted">
                The visits are scheduled for the year ({orJoin(prices.amcPlans.map((p) => p.visits))} a year,
                depending on the plan), with a service report with photos after every visit, a response time set by
                the plan and a discount on spare parts. From AED {Math.min(...prices.amcPlans.map((p) => p.from))} per
                machine per visit, excl. VAT.
              </p>
              <Link href="/ac-amc-dubai" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                AC maintenance contract (AMC) &rarr;
              </Link>
            </div>
          </div>
          <p className="mt-6 text-text-muted">
            Already have a fault? Skip the service and go to{" "}
            <Link href="/ac-repair-dubai" className="font-semibold text-primary hover:underline">AC repair in Dubai</Link>.
            Smells or dust from the vents? That is{" "}
            <Link href="/ac-duct-cleaning-dubai" className="font-semibold text-primary hover:underline">AC duct cleaning in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>What We Cover</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">What&apos;s included</h2>
            <p className="mt-5 text-lg text-text-muted">From a one-off service to a full annual contract — everything your air conditioning needs, done properly.</p>
          </div>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-white p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <s.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-text-muted">
            Need a specific fix? See our dedicated{" "}
            <Link href="/ac-repair-dubai" className="font-semibold text-primary hover:underline">AC repair in Dubai</Link>{" "}
            page. For yearly cover, compare our{" "}
            <Link href="/ac-amc-dubai" className="font-semibold text-primary hover:underline">AC annual maintenance contracts</Link>{" "}
            or{" "}
            <Link href="/ac-amc-dubai#commercial-amc" className="font-semibold text-primary hover:underline">commercial HVAC maintenance &amp; AMC plans</Link>, or add a{" "}
            <Link href="/smart-thermostat-installation-dubai" className="font-semibold text-primary hover:underline">smart thermostat</Link> during your visit.
            If a unit is past servicing, see{" "}
            <Link href="/ac-installation-dubai" className="font-semibold text-primary hover:underline">AC installation in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* VILLAS VS APARTMENTS VS OFFICES */}
      <section id="property-types" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className={eyebrow}>By property type</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Villas vs apartments vs offices</h2>
          <p className="mt-4 max-w-3xl text-lg text-text-muted">
            The checklist is the same. What changes is the number and type of units, and whether a one-off service or scheduled visits fit better.
          </p>
          <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="AC maintenance by property type">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">AC maintenance by property type</caption>
              <thead className="bg-primary text-left text-white">
                <tr>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">Property</th>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">Typical system</th>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">What we focus on</th>
                  <th scope="col" className="border border-border px-4 py-3 font-semibold">Best fit</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {propertyTypes.map((r) => (
                  <tr key={r.type}>
                    <th scope="row" className="border border-border px-4 py-3 text-left font-semibold">{r.type}</th>
                    <td className="border border-border px-4 py-3 text-text-muted">{r.system}</td>
                    <td className="border border-border px-4 py-3 text-text-muted">{r.focus}</td>
                    <td className="border border-border px-4 py-3 text-text-muted">
                      {r.fit}
                      {r.type === "Office" && (
                        <>
                          {" "}
                          <Link href="/ac-amc-dubai" className="font-semibold text-primary hover:underline">AC AMC in Dubai</Link>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* VILLA AC MAINTENANCE */}
      <section id="villa-ac-maintenance" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>For homeowners</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Villa AC maintenance in Dubai</h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            A villa usually has several indoor units across floors, often ducted or concealed, plus
            outdoor units. We service them together: every unit, its drain line and, where fitted,
            the ducts and grilles. Choose a one-off service before summer, or an{" "}
            <Link href="/ac-amc-dubai" className="font-semibold text-primary hover:underline">AC AMC in Dubai</Link>{" "}
            to have the visits scheduled for you.
          </p>
          <div className="mt-8 space-y-3">
            {villaFaqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-border bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none text-primary transition-transform after:content-['+'] group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CHECKLIST */}
      <section id="checklist" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Every visit</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Our service checklist</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {checklist.map((item) => (
              <li key={item} className="flex gap-3 text-text-muted">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-heading text-2xl font-bold">Full AC overhaul</h3>
          <p className="mt-3 max-w-3xl text-text-muted">
            A full overhaul includes removing and chemically washing the indoor coil, blower and drain pan; washing the outdoor coil; testing and replacing worn electrical parts (capacitors, contactors); leak testing; correcting the refrigerant charge; checking insulation and the drain line; and running a final performance test (supply air temperature, amps, pressures) with a written report.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>How It Works</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">Simple, Transparent AC Service</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-xl border border-border bg-bg-soft p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary font-heading text-lg font-bold text-white">{i + 1}</div>
                <h3 className="mt-4 font-heading text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNS YOU NEED SERVICE */}
      <section className="bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>Warning Signs</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">Signs Your AC Needs Attention</h2>
            <p className="mt-5 text-lg text-text-muted">Catching these early is the difference between a quick service and an expensive breakdown in peak summer.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signs.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-xl border border-border bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <s.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className={eyebrow}>Customer Reviews</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">Rated {GOOGLE_RATING}★ by Our Customers</h2>
            <RatingLink className="mt-5" />
          </div>
          <ReviewCards reviews={reviews} />
          <p className="mt-8 text-center text-sm text-text-muted">
            Genuine reviews from our verified Google Business Profile.{" "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">Read all {GOOGLE_REVIEW_COUNT} on Google →</a>
          </p>
        </div>
      </section>

      {/* CASE STUDIES — published villa projects (installation case studies; no maintenance-specific ones yet) */}
      <section id="case-studies" className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrow}>Our work</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Case studies</h2>
          <p className="mt-4 max-w-3xl text-text-muted">
            Villa systems AGEC installed and commissioned. The same engineers service ducted DX and VRF systems like these.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudySlugs.map((slug) => {
              const p = getProjectBySlug(slug);
              if (!p || p.draft) return null;
              return (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">{p.category}</p>
                  <h3 className="mt-2 font-heading text-lg font-semibold group-hover:text-primary">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.systemSummary}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-primary">View case study &rarr;</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className={eyebrow}>FAQ</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">FAQs</h2>
          </div>
          <div className="mt-12 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-border bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none text-primary transition-transform after:content-['+'] group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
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
        <div className="mx-auto mt-10 grid max-w-4xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          <JobPhoto
            src="/photos/gbp/agec-ac-coil-cleaning-before-after.jpg"
            alt="Before and after photo of an AC coil: on the left a coil covered in orange deposits, on the right a clean coil"
            width={1372}
            height={1200}
            caption="An AC coil before and after cleaning."
          />
          <JobPhoto
            src="/photos/agec-ac-grille-cleaning-dubai.jpg"
            alt="AGEC technician wiping a removed AC supply grille by hand, with the floor covered in plastic sheeting and a vacuum hose beside it"
            width={1206}
            height={1310}
            caption="A supply grille taken down for cleaning, with the floor covered."
          />
          <JobPhoto
            src="/photos/projects/palm-jumeirah-inspection/fahu-rust-failed-duct-sealant-palm-jumeirah.webp"
            alt="Dusty fresh air handling unit casing with rust at the panel edges and failed sealant at the duct connection"
            width={675}
            height={900}
            caption={
              <>
                Rust and failed duct sealant on a fresh air handling unit, from our{" "}
                <Link href="/projects/hvac-inspection-villa-palm-jumeirah" className="font-semibold text-primary hover:underline">
                  HVAC condition survey of a villa on Palm Jumeirah
                </Link>
                .
              </>
            }
          />
        </div>
      </section>

      {/* AREAS WE COVER — emirates, plus local pages for published communities */}
      <section id="areas" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className={eyebrow}>Service Areas</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Areas we cover</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {areas.map((a) => (<span key={a} className="rounded-full border border-border bg-white px-6 py-3 font-semibold text-text">{a}</span>))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-text-muted">
            Outside Dubai? See{" "}
            <Link href="/hvac-contractor-sharjah" className="font-semibold text-primary hover:underline">HVAC contractor in Sharjah</Link>,{" "}
            <Link href="/hvac-contractor-ajman" className="font-semibold text-primary hover:underline">HVAC contractor in Ajman</Link> and{" "}
            <Link href="/hvac-contractor-abu-dhabi" className="font-semibold text-primary hover:underline">HVAC contractor in Abu Dhabi</Link>, or{" "}
            <Link href="/areas" className="font-semibold text-primary hover:underline">all areas we serve</Link>.
          </p>
          {areaPages.length > 0 && (
            <>
              <p className="mx-auto mt-10 max-w-2xl text-text-muted">
                What we typically find, which services fit, and how to book, written for each area of Dubai.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {areaPages.map((a) => (
                  <Link
                    key={a.slug}
                    href={communityPath(a.slug)}
                    className="rounded-full border border-border bg-white px-6 py-3 font-semibold text-text transition-colors hover:border-primary hover:text-primary"
                  >
                    {a.name}: {a.job ?? "AC maintenance"}
                  </Link>
                ))}
              </div>
            </>
          )}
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

      {/* Inline quick quote */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            Book AC maintenance in Dubai
          </h2>
          <p className="mt-3 text-center text-text-muted">
            Send your details and we&apos;ll come back with a price. We reply on
            call and WhatsApp, 24/7. Managing a building or portfolio? See our{" "}
            <Link href="/ac-amc-dubai" className="font-medium text-primary hover:underline">
              commercial HVAC maintenance &amp; AMC
            </Link>{" "}
            service.
          </p>
          <div className="mt-8 rounded-xl border border-border bg-white p-6 md:p-8">
            <InlineLeadForm
              requestType="AC service, repair or maintenance"
              whatsappPath="/ac-maintenance-dubai"
              detailsLabel="Units and area (optional)"
              detailsPlaceholder="e.g. 4 split units in a villa in Al Barsha."
            />
          </div>
        </div>
      </section>

      <RelatedServices currentPath="/ac-maintenance-dubai" />

      {/* FINAL CTA */}
      <section className="bg-primary py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">Book Your AC Service Today</h2>
          <p className="mt-5 text-lg text-white">Keep your AC cooling and your bills down. Same-day and emergency service available across Dubai and the UAE.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-4 font-semibold text-primary hover:bg-white/90 transition-colors"><Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}</a>
            <a href={WA} className="inline-flex items-center gap-2 rounded-md bg-[#13212E] px-7 py-4 font-semibold text-white hover:bg-[#0f1a24] transition-colors"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
            <Link href="/quote" className="rounded-md border border-white/60 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors">Get a Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
