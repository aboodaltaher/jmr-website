import { MidPageCta } from "@/components/MidPageCta";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { RelatedServices } from "@/components/RelatedServices";
import { InlineLeadForm } from "@/components/InlineLeadForm";
import { BreadcrumbBand } from "@/components/Breadcrumbs";
import { DeepCleanVideo } from "@/components/DeepCleanVideo";
import { Check, Phone, MessageCircle, Wind, AlertCircle } from "lucide-react";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { PHONE, whatsappUrl } from "@/lib/contact";
import { PriceTable } from "@/components/PriceTable";
import { JobPhoto } from "@/components/JobPhoto";
import { prices, visibleRows, offersFor, formatPrice, withVat, money } from "@/data/prices";
import { business } from "@/data/business";
import { isPublished } from "@/data/new-pages";

import { PHONE_DISPLAY } from "@/lib/company";
const SITE_URL = business.url;
const ROUTE = "/ac-duct-cleaning-dubai";

export const metadata = buildMetadata({
  title: `AC Duct Cleaning Dubai | AED ${prices.ductCleaning[0].from} per Machine | AGEC`,
  description: `AC duct cleaning in Dubai: AED ${prices.ductCleaning[0].from} per machine, excl. VAT. Grilles, ducts, coils, blower and drain cleaned and disinfected, with a written report.`,
  path: ROUTE,
  languages: {
    "en-AE": `${SITE_URL}${ROUTE}`,
    "ar-AE": `${SITE_URL}/ar/ac-duct-cleaning-dubai`,
    "x-default": `${SITE_URL}${ROUTE}`,
  },
});

const eyebrow = "text-sm font-semibold uppercase tracking-widest text-primary";

const whatIsCleaned = [
  "Full area protection and plastic covering before we start",
  "Supply and return grilles dismantled and deep cleaned",
  "Ducts cleaned and disinfected",
  "Coils, fan motor and blower deep cleaned",
  "Drain tray and pipe cleaned and flushed",
  "Cavity area cleaned",
  "Professional disinfection treatment",
  "Written service completion report",
];

const signs = [
  "Dust or black marks around the supply grilles",
  "A musty or stale smell when the AC runs",
  "Weak airflow from the vents",
  "More dust in the rooms, or worse allergies",
  "Visible mould on grilles or diffusers",
  "After renovation, or before moving into a property",
];

const packages = [
  {
    id: "premium-duct-cleaning",
    name: "Premium Duct Cleaning",
    for: "The complete package — full duct system for villas and offices",
    includes: [
      "Return and supply grilles dismantled and deep cleaned",
      "Ducts cleaned and disinfected",
      "Coils, fan motor and blower",
      "Drain tray and pipe flushed",
      "Cavity cleaning and full disinfection",
    ],
  },
  {
    id: "full-ac-cleaning",
    name: "Full AC Cleaning",
    for: "Scheduled annual clean for split, ducted and concealed systems",
    includes: [
      "Supply grilles dismantled and cleaned",
      "Ducts cleaned and disinfected",
      "Filter cleaning",
      "Coils, fan motor and blower",
      "Cavity cleaning and disinfection",
    ],
  },
  {
    id: "split-ac-cleaning",
    name: "Split AC Cleaning",
    for: "Targeted clean for wall-mounted split units",
    includes: [
      "Indoor panel and filter cleaning",
      "Evaporator coil treatment and disinfection",
      "Drain line flush",
      "Outdoor condenser cleaning",
      "Performance verification after cleaning",
    ],
  },
  {
    id: "coil-cleaning",
    name: "Coil Cleaning",
    for: "The single most impactful clean for cooling performance",
    includes: [
      "Evaporator and condenser coil cleaning",
      "Fin straightening where required",
      "Coil disinfection and drain flush",
      "Pre and post-clean temperature readings",
      "Performance verification report",
    ],
  },
];

// The visit, in order. Every step restates an item already listed under "What is cleaned" or in the report list.
const visitSteps: { title: string; desc: string }[] = [
  { title: "Protect the area", desc: "We cover the floor and surroundings with plastic before any work starts." },
  { title: "Dismantle and clean the grilles", desc: "Supply and return grilles come off and are deep cleaned." },
  { title: "Clean and disinfect the ducts", desc: "The ducts are cleaned, then disinfected." },
  { title: "Clean the coils, fan motor and blower", desc: "The parts the air passes through next are deep cleaned." },
  { title: "Flush the drain", desc: "The drain tray and pipe are cleaned and flushed." },
  { title: "Clean the cavity", desc: "The cavity area around the unit is cleaned." },
  { title: "Disinfect", desc: "A professional disinfection treatment finishes the clean." },
  { title: "Write the report", desc: "You receive the written completion report with before and after photos." },
];

const reportItems = [
  "What was cleaned: grilles, ducts, coils, blower, drain and cavity",
  "The condition of the system before and after cleaning",
  "The disinfection treatment used",
  "Before and after photos",
  "Recommendations for follow-up work",
];

// TODO(owner): a sample before/after photo pair to show on this page (none supplied yet, so none is shown).
// Left out on purpose (conflicts with docs/business-facts.md, no approval or certification claims): the "cleaning certificate" wording, the Dubai Municipality FAQ and the 2 to 3 year frequency (main says once a year) — owner to decide.
const faqs: { q: string; a: string }[] = [
  {
    q: "How often should ducts be cleaned?",
    a: "For most Dubai villas and offices, once a year keeps airflow and air quality in good shape. Clean more often if you are near construction or heavy dust, have pets, or anyone in the home has allergies or respiratory issues.",
  },
  {
    q: "How long does a villa take?",
    a: "A duct clean takes about 1 hour per machine, so the total depends on how many machines you have: a single apartment is much quicker than a multi-system villa. We confirm the expected time when we quote, after we know your system.",
  },
  {
    q: "Is duct cleaning different from AC servicing?",
    a: "Yes. Servicing keeps the unit running — filters, gas, electrical checks. Duct cleaning targets the air path itself: the grilles, ducts, coils, blower and drain, where dust, mould and smells build up. Many properties need both.",
  },
  {
    q: "How much does AC duct cleaning cost in Dubai?",
    a: `${formatPrice(prices.ductCleaning[0])}, excl. VAT (AED ${money(withVat(prices.ductCleaning[0].from as number))} including 5% VAT). We confirm the total in a written quote based on the number of machines, and every written quote shows VAT on a separate line.`,
  },
  {
    q: "Will duct cleaning make a mess in my home?",
    a: "We protect the area before we start: full area protection and plastic covering go down first, and the floors stay protected throughout the work. The supply and return grilles are taken off and deep cleaned.",
  },
  {
    q: "Which package do I need: duct cleaning, full AC cleaning, split AC cleaning or coil cleaning?",
    a: "Premium Duct Cleaning is the complete package for a full duct system in a villa or office. Full AC Cleaning is the scheduled annual clean for split, ducted and concealed systems. Split AC Cleaning is the targeted clean for wall-mounted splits, and Coil Cleaning is the clean that matters most for cooling performance. If you are not sure, send photos of your vents on WhatsApp for a fast estimate.",
  },
  {
    q: "Can duct cleaning get rid of a musty smell from my AC?",
    a: "A musty smell usually comes from dust and moisture on the coil, in the drain tray or in the ductwork, and those are the parts a duct clean covers, followed by disinfection. If the unit is also not cooling or is leaking, that is a repair job: see AC repair in Dubai.",
  },
  {
    q: "What does the report show?",
    a: "You get a written completion report listing what was cleaned, the condition before and after, the disinfection used and any recommendations, with before and after photos. It is useful for landlords, handovers and your own records.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AC Duct Cleaning",
  serviceType: "AC Duct Cleaning",
  description:
    "Full duct, coil and drain cleaning with disinfection and a written completion report for villas, apartments and offices in Dubai.",
  url: `${SITE_URL}${ROUTE}`,
  ...(offersFor(prices.ductCleaning).length ? { offers: offersFor(prices.ductCleaning) } : {}),
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  // One LocalBusiness per page: the site-wide block in SiteSchema (@id #business) is referenced here.
  provider: { "@id": `${SITE_URL}/#business` },
};


export default function AcDuctCleaningPage() {
  const waHref = whatsappUrl(ROUTE);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <FaqJsonLd items={faqs} />

      {/* Breadcrumb (single trail + BreadcrumbList JSON-LD) */}
      <BreadcrumbBand
        items={[
          { name: "Services", href: "/services" },
          { name: "AC Duct Cleaning Dubai", href: "/ac-duct-cleaning-dubai" },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#13212E] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(1100px 560px at 82% -10%, rgba(212,118,46,.32), transparent)" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className={eyebrow}>Dubai &amp; UAE · Villas, Apartments &amp; Offices</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] md:text-6xl">
              AC Duct Cleaning in Dubai With a Completion Report
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              AC duct cleaning in Dubai means full duct, coil and drain cleaning with disinfection,
              and a written report of what we cleaned and found. For villas, apartments and offices across the UAE.
              The{" "}
              <Link href="#prices" className="font-semibold text-primary hover:underline">
                AC duct cleaning price in Dubai
              </Link>{" "}
              is {formatPrice(prices.ductCleaning[0])}, excl. VAT.
            </p>
            {isPublished("ducting") && (
              <p className="mt-4 max-w-xl text-sm text-white/70">
                Looking for new ductwork? See our{" "}
                <Link href="/ac-ducting-installation-dubai" className="font-semibold text-primary hover:underline">
                  ducting installation
                </Link>{" "}
                and fabrication service &rarr;
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">
                Get a Quote
              </Link>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">
                <MessageCircle className="h-4 w-4" /> WhatsApp Photos of Your Vents
              </a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-md border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/photos/agec-ac-grille-cleaning-dubai.jpg"
              alt="AGEC technician removing an AC supply grille for cleaning, with the floor protected"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHAT THE SERVICE IS */}
      <section id="duct-cleaning-dubai" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>The service</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Duct cleaning in Dubai: what it is and who needs it
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Duct cleaning in Dubai means cleaning the whole path the air takes through your AC system, not only the
            part you can see. In a ducted villa or office the air passes through the return grille, the coil and
            blower, the ducts and the supply grilles before it reaches the room. Dust, moisture and mould can build
            up at any point along that path, and the dust or smell you notice at the vent is often the last
            symptom, not the first.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            Our duct cleaning covers each part in one visit: grilles, ducts, coils, blower, drain and cavity,
            followed by disinfection and a written completion report. It suits villas with ducted or concealed
            units, apartments and offices. For wall-mounted splits there is a smaller package, Split AC Cleaning,
            described under{" "}
            <Link href="#packages" className="font-semibold text-primary hover:underline">cleaning packages</Link>.
          </p>
        </div>
      </section>

      {/* WHAT IS CLEANED */}
      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>What is cleaned</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Grilles, ducts, coils, blower, drain and cavity
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {whatIsCleaned.map((item) => (
              <li key={item} className="flex gap-3 text-text-muted">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mid-page lead block, directly after the first proof section */}
      <MidPageCta service="AC duct cleaning" path="/ac-duct-cleaning-dubai" />

      {/* VIDEO */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: "AC Deep Cleaning in Dubai: What We Found Inside the Unit",
                description:
                  "A real AC deep clean in Dubai — a clogged mesh filter and coil build-up cleaned at ceiling level, with floors protected throughout.",
                uploadDate: "2026-11-01",
                duration: "PT27S",
                thumbnailUrl: "https://i.ytimg.com/vi/iKbH5yohkNw/hqdefault.jpg",
                embedUrl: "https://www.youtube-nocookie.com/embed/iKbH5yohkNw",
                contentUrl: "https://www.youtube.com/shorts/iKbH5yohkNw",
              }),
            }}
          />
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            See a real AC deep clean
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-text-muted">
            A clogged mesh filter and coil build-up, cleaned at ceiling level.
          </p>
          <p className="mx-auto mt-1 max-w-xl text-text-muted">
            The work is done from the ceiling with floors protected throughout.
          </p>
          <div className="mt-8">
            <DeepCleanVideo
              videoId="iKbH5yohkNw"
              title="AC Deep Cleaning in Dubai: What We Found Inside the Unit"
              alt="Preview of an AC deep clean in a Dubai home"
              playLabel="Play video: a real AC deep clean"
            />
          </div>
          <div className="mt-8">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Need your AC checked? Get a quote
            </Link>
          </div>
        </div>
      </section>

      {/* SIGNS */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Signs your ducts need cleaning</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            When to book a duct clean
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {signs.map((item) => (
              <li key={item} className="flex gap-3 text-text-muted">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-muted">
            Dust and smells at the vent point to the air path. A smell usually comes from dust and moisture on the
            coil, in the drain tray or in the ducts: read{" "}
            <Link href="/blog/why-does-my-ac-smell-bad-dubai" className="font-semibold text-primary hover:underline">
              why an AC smells bad in Dubai
            </Link>
            . If the AC is instead not cooling, leaking or tripping, that is a fault rather than a cleaning job:
            see{" "}
            <Link href="/ac-repair-dubai" className="font-semibold text-primary hover:underline">
              AC repair in Dubai
            </Link>
            .
          </p>
        </div>
      </section>

      {/* HOW OFTEN */}
      <section id="how-often" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>How often</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            How often duct cleaning is needed in Dubai
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            For most Dubai villas and offices, once a year keeps airflow and air quality in good shape. AC runs for
            most of the year in the UAE, so the system moves a large volume of air, and the dust in it, through the
            same filters, coils and ducts. Between cleans, the filters and coils are looked after by regular{" "}
            <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">
              AC maintenance in Dubai
            </Link>
            , which does not replace a duct clean.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            Clean more often if you live near construction or heavy dust, keep pets, or if anyone in the home has
            allergies or respiratory issues. Clean after a renovation, and before you move into a property. There
            is no single interval that suits every building, so if you are unsure, send photos of your vents on
            WhatsApp for a fast estimate.
          </p>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrow}>Cleaning packages</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            AC duct cleaning in Dubai: our packages
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Every package includes professional disinfection and a written completion report.
            Pricing depends on the number of units and the system, so we quote after we know
            your setup — send photos of your vents on WhatsApp for a fast estimate.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div key={pkg.name} id={pkg.id} className="flex scroll-mt-24 flex-col rounded-xl border border-border bg-white p-7">
                <Wind className="h-9 w-9 text-primary" strokeWidth={1.5} />
                <h3 className="mt-4 font-heading text-lg font-bold">{pkg.name}</h3>
                <p className="mt-1 text-sm text-text-muted">{pkg.for}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex gap-2 text-sm text-text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link href="/quote" className="mt-5 text-sm font-semibold text-primary hover:underline">
                  Get a Quote &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROCESS, STEP BY STEP */}
      <section id="process" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>The process</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            How a duct cleaning visit works, step by step
          </h2>
          <p className="mt-4 text-text-muted">
            The same order on every job, from protecting the floor to the written report. Allow about 1 hour per
            machine.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_16rem] md:items-start">
            <ol className="space-y-4">
              {visitSteps.map((st, i) => (
                <li key={st.title} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-text">
                    <span className="font-semibold">{st.title}.</span>{" "}
                    <span className="text-text-muted">{st.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
            <JobPhoto
              src="/images/ac-maintenance-duct-cleaning-dubai.jpg"
              alt="AGEC technician in a hi-vis vest holding a plastic-wrapped duct cleaning brush beside the duct cleaning machine in a Dubai apartment"
              width={864}
              height={1080}
              caption="AGEC duct cleaning equipment on site in a Dubai apartment."
            />
          </div>
        </div>
      </section>

      {/* WHAT THE REPORT INCLUDES */}
      <section id="cleaning-report" className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>The report</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            What our cleaning report includes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            Every clean ends with a written completion report. It is useful for landlords, handovers and your own records.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {reportItems.map((item) => (
              <li key={item} className="flex gap-3 text-text-muted">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-muted">
            The coil cleaning package adds pre- and post-clean temperature readings and a performance verification report.
          </p>
          <JobPhoto
            className="mt-8"
            src="/photos/gbp/agec-ac-coil-cleaning-before-after.jpg"
            alt="Before and after photo of an AC coil: on the left a coil covered in orange deposits, on the right a clean coil"
            width={1372}
            height={1200}
            caption="An AC coil before and after cleaning."
          />
        </div>
      </section>

      {/* DUCT CLEANING VS SERVICING */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Duct cleaning vs AC cleaning vs AC maintenance</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Duct cleaning vs AC cleaning vs AC maintenance
          </h2>
          <p className="mt-4 text-text-muted">
            They are not the same job. Most properties need more than one of them over a year.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">Duct cleaning</h3>
              <p className="mt-3 text-text-muted">
                Cleans the air path itself — grilles, ducts, coils, blower and drain — where
                dust, mould and smells collect. Book this for air quality, odours and visible
                dust from the vents.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">AC cleaning</h3>
              <p className="mt-3 text-text-muted">
                A targeted clean of the unit itself. Split AC Cleaning covers the indoor panel and filter, the
                evaporator coil, the drain line and the outdoor condenser; Coil Cleaning covers the evaporator
                and condenser coils.
              </p>
              <Link href="#packages" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                See the cleaning packages &rarr;
              </Link>
            </div>
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">AC servicing / maintenance</h3>
              <p className="mt-3 text-text-muted">
                Keeps the unit running well — filters, refrigerant, electrical and drain
                checks, and performance. Book this regularly to protect the equipment and
                your DEWA bill.
              </p>
              <Link href="/ac-maintenance-dubai" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                AC maintenance in Dubai &rarr;
              </Link>
            </div>
          </div>
          <p className="mt-6 text-text-muted">
            Not sure which you need? Read{" "}
            <Link href="/blog/ac-maintenance-vs-duct-cleaning-dubai" className="font-semibold text-primary hover:underline">
              AC maintenance vs duct cleaning: which one do you actually need?
            </Link>
          </p>
          {isPublished("ducting") && (
            <p className="mt-4 text-text-muted">
              Building or changing ductwork instead of cleaning it? That is{" "}
              <Link href="/ac-ducting-installation-dubai" className="font-semibold text-primary hover:underline">
                ducting installation
              </Link>
              , a separate service.
            </p>
          )}
          {isPublished("kitchenExhaust") && (
            <p className="mt-6 text-text-muted">
              Running a commercial kitchen? Hood and grease-duct cleaning is a separate job:{" "}
              <Link href="/kitchen-exhaust-cleaning-dubai" className="font-semibold text-primary hover:underline">
                see kitchen exhaust cleaning &rarr;
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* PRICES — rows appear only once their price is confirmed in src/data/prices.ts */}
      {visibleRows(prices.ductCleaning).length > 0 && (
        <section id="prices" className="bg-bg-soft py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <p className={eyebrow}>Pricing</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">AC duct cleaning price in Dubai</h2>
            <PriceTable rows={prices.ductCleaning} caption="AC duct cleaning price" />
            <h3 className="mt-8 font-heading text-xl font-bold">What the price includes</h3>
            <p className="mt-3 text-text-muted">
              The full duct clean described above, per machine: area protection, supply and return grilles
              dismantled and deep cleaned, ducts cleaned and disinfected, coils, fan motor and blower deep cleaned,
              drain tray and pipe flushed, the cavity cleaned, a disinfection treatment and the written completion
              report.
            </p>
            <p className="mt-4 text-text-muted">
              A duct clean takes about 1 hour per machine. The total is confirmed in a written quote based on the
              number of machines, with VAT on a separate line. Want the units serviced on a schedule as well? See{" "}
              <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">
                AC maintenance in Dubai
              </Link>{" "}
              or an{" "}
              <Link href="/ac-amc-dubai" className="font-semibold text-primary hover:underline">
                AC annual maintenance contract
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-heading text-lg font-semibold">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-text-muted">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <GoogleReviewsBadge className="text-text-muted" />
          </div>
        </div>
      </section>

      {/* Inline quick quote */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            Get a duct cleaning quote
          </h2>
          <p className="mt-3 text-center text-text-muted">
            Tell us about your property and we&apos;ll come back with a price.
          </p>
          <div className="mt-8 rounded-xl border border-border bg-white p-6 md:p-8">
            <InlineLeadForm
              requestType="AC duct cleaning"
              whatsappPath="/ac-duct-cleaning-dubai"
              detailsLabel="Property type, units and area (optional)"
              detailsPlaceholder="e.g. 3-bed villa, 4 AC units, Jumeirah."
            />
          </div>
        </div>
      </section>

      <RelatedServices currentPath="/ac-duct-cleaning-dubai" />

      {/* CTA BAND */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-4xl font-bold text-white">
            Book a duct clean with a written report
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-md bg-white px-8 py-4 font-semibold text-primary hover:bg-white/90 transition-colors">
              Get a Quote
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-8 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">
              <MessageCircle className="h-4 w-4" /> WhatsApp Photos of Your Vents
            </a>
          </div>
          <p className="mt-4 text-sm text-white">
            Or call{" "}
            <a href={`tel:${PHONE}`} className="font-semibold text-white hover:underline">
              {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
