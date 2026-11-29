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
import { prices, visibleRows, offersFor } from "@/data/prices";
import { business } from "@/data/business";
import { isPublished } from "@/data/new-pages";

import { PHONE_DISPLAY } from "@/lib/company";
const SITE_URL = business.url;
const ROUTE = "/ac-duct-cleaning-dubai";

export const metadata = buildMetadata({
  title: "AC Duct Cleaning Dubai | Villas, Apartments & Offices | AGEC",
  description:
    "AC duct cleaning in Dubai: grilles, ducts, coils, blower and drain cleaned and disinfected, with a written report of what we found. Request a quote.",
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
    a: "It depends on the number of units, the number of grilles and the duct layout. We confirm the expected time when we quote, after we know your system — a single apartment is much quicker than a multi-system villa.",
  },
  {
    q: "Is duct cleaning different from AC servicing?",
    a: "Yes. Servicing keeps the unit running — filters, gas, electrical checks. Duct cleaning targets the air path itself: the grilles, ducts, coils, blower and drain, where dust, mould and smells build up. Many properties need both.",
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
            </p>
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

      {/* WHAT IS CLEANED */}
      <section className="py-16 md:py-20">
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
        </div>
      </section>

      {/* DUCT CLEANING VS SERVICING */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Duct cleaning vs AC servicing</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            They are not the same job
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">AC servicing / maintenance</h3>
              <p className="mt-3 text-text-muted">
                Keeps the unit running well — filters, refrigerant, electrical and drain
                checks, and performance. Book this regularly to protect the equipment and
                your DEWA bill.
              </p>
              <Link href="/ac-maintenance-dubai" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                See AC Maintenance &rarr;
              </Link>
            </div>
            <div className="rounded-xl border border-border bg-white p-7">
              <h3 className="font-heading text-lg font-bold">Duct cleaning</h3>
              <p className="mt-3 text-text-muted">
                Cleans the air path itself — grilles, ducts, coils, blower and drain — where
                dust, mould and smells collect. Book this for air quality, odours and visible
                dust from the vents.
              </p>
            </div>
          </div>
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
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Duct cleaning prices by property size</h2>
            <PriceTable rows={prices.ductCleaning} caption="AC duct cleaning prices by property size" />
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
