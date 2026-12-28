import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { isPublished } from "@/data/new-pages";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { ReviewCards, RatingLink } from "@/components/ReviewCards";
import { CallOrWhatsApp } from "@/components/CallOrWhatsApp";
import { EmergencyStrip } from "@/components/EmergencyStrip";
import { ServiceAreas } from "@/components/ServiceAreas";
import { ProofStrip } from "@/components/ProofStrip";
import { HeroQuoteForm } from "@/components/HeroQuoteForm";
import {
  Gauge,
  Snowflake,
  Thermometer,
  Wind,
  Settings,
  ClipboardCheck,
  Wrench,
  Award,
  RefreshCw,
  ShieldCheck,
  Target,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Layers,
  Building2,
} from "lucide-react";
import { PHONE, PHONE_DISPLAY } from "@/lib/contact";
import { PROJECTS_DELIVERED, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, EMAIL, FOUNDER, LARGEST_PROJECT_TR, LICENCE_LABEL } from "@/lib/company";
import { maintenanceRows } from "@/data/prices";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { BrandStrip } from "@/components/BrandStrip";
import { HomeLinkBlocks } from "@/components/HomeLinkBlocks";
import { GOOGLE_REVIEWS, MAPS_URL, REVIEW_URL, reviewStats } from "@/lib/reviews";

// Image for the "Why AGEC" panel: an AGEC villa project photo (the old balometer photo showed the former JMR
// name and is archived under archive/jmr-branded-photos). Point this at another path under /public to change it.
// TODO(owner): replace with an AGEC commissioning photo when you have one. The panel is a tall column cropped to fill.
const WHY_AGEC_IMAGE = "/projects/agec-stone-villa-hvac-dubai-elevation.jpg";

export const metadata = buildMetadata({
  title: "Engineer-Led HVAC Contractor in Dubai & the UAE | AGEC",
  description:
    `Engineer-led HVAC contractor in Dubai — installation, maintenance, AMC, testing and commissioning. Established 2022, ${GOOGLE_RATING}★ from ${GOOGLE_REVIEW_COUNT} Google reviews.`,
  path: "",
  languages: {
    "en-AE": "https://agec.ae/",
    "ar-AE": "https://agec.ae/ar",
    "x-default": "https://agec.ae/",
  },
});

// Order: maintenance-led first, installation (VRF/Chillers/DX) last. (Audit task 9)
const services = [
  {
    icon: Wrench,
    name: "Maintenance",
    href: "/ac-amc-dubai",
    image: "/projects/trane-packaged-unit-rooftop-dubai.jpg",
    alt: "Packaged rooftop air conditioning unit and insulated pipework at a Dubai project",
    description:
      "Preventive and corrective maintenance contracts to keep systems running at peak performance.",
  },
  {
    icon: Wind,
    name: "Ventilation & Fresh Air",
    href: "/services/ventilation-fresh-air",
    image: "/projects/fresh-air-handling-unit-fahu-dubai-agec.jpg",
    alt: "Fresh Air Handling Unit (FAHU) installation by AGEC in Dubai commercial project",
    description:
      "Mechanical ventilation and fresh air systems designed to ASHRAE 62.1 for healthy indoor air.",
  },
  {
    icon: ClipboardCheck,
    name: "Testing, Commissioning & Balancing",
    href: "/services/tab-testing-adjusting-balancing-dubai",
    image: "/projects/trane-hvac-controls-commissioning-dubai.jpg",
    alt: "Trane wired controller at a Dubai project during commissioning",
    description:
      "System verification, airflow balancing, and performance testing against design specifications.",
  },
  {
    icon: Settings,
    name: "HVAC Design & Consultancy",
    href: "/services/hvac-design",
    image: "/projects/multiple-ahu-installation-hvac-design-dubai.jpg",
    alt: "HVAC design and engineering scale at Dubai commercial project by AGEC",
    description:
      "Heat load calculations, duct sizing, equipment selection, and coordination with the other building trades.",
  },
  {
    icon: Gauge,
    name: "VRF / VRV Systems",
    href: "/services/vrf-vrv-systems",
    image: "/projects/daikin-vrv-x-business-bay-dubai-rooftop-installation.jpg",
    alt: "Daikin VRV-X variable refrigerant volume system installation in Dubai by AGEC",
    description:
      "Multi-zone climate control with variable refrigerant flow technology for maximum efficiency.",
  },
  {
    icon: Snowflake,
    name: "Chiller Installation & Maintenance",
    href: "/services/chiller-maintenance-dubai",
    image: "/projects/chiller-installation-dubai-agec.jpg",
    alt: "Chiller plant installation by AGEC for commercial project in Dubai",
    description:
      "Air-cooled and water-cooled chiller systems sized and installed for commercial and large-scale residential projects.",
  },
  {
    icon: Thermometer,
    name: "DX Units",
    href: "/services/dx-units",
    image: "/projects/indoor-ahu-installation-refrigerant-piping-dubai.jpg",
    alt: "Indoor air handling unit installation in Dubai by AGEC",
    description:
      "Direct expansion split and packaged units for targeted cooling in offices, retail, and server rooms.",
  },
  ...(isPublished("mep")
    ? [
        {
          icon: Building2,
          name: "HVAC for MEP Projects",
          href: "/mep-contractors-dubai",
          image: "/projects/insulated-rooftop-ductwork-hvac-dubai.jpg",
          alt: "Insulated rooftop ductwork installed by AGEC on a Dubai project",
          description:
            "The HVAC package on MEP projects: design, shop drawings, installation and commissioning, coordinated with the other trades.",
        },
      ]
    : []),
];

const reasons = [
  {
    icon: Award,
    name: "Engineer-Led Delivery",
    description:
      "Heat load calculations, duct sizing, and system balancing done by qualified engineers — not just installers.",
  },
  {
    icon: RefreshCw,
    name: "Full Lifecycle Support",
    description:
      "From design and installation through testing, commissioning, and AMC — one accountable partner throughout.",
  },
  {
    icon: ShieldCheck,
    name: "Quality Equipment Partners",
    description:
      "Leading brands, manufacturer-rated equipment, and proper warranties on every system we install.",
  },
  {
    icon: Target,
    name: "Performance Verified",
    description:
      "Every system tested and commissioned against specification. We don't leave until it's working as designed.",
  },
];

const glance = [
  { label: "What we do", text: "design, installation, repair and maintenance of air conditioning and ventilation" },
  { label: "Where", text: "based in Al Quoz, Dubai, and serving all seven emirates" },
  { label: "Started", text: "2022" },
  { label: "Led by", text: `${FOUNDER}, founder and lead HVAC engineer, with more than 10 years of UAE experience` },
  { label: "Projects", text: `${PROJECTS_DELIVERED} completed, the largest at ${LARGEST_PROJECT_TR} tons of cooling` },
  { label: "Google rating", text: `${GOOGLE_RATING} from ${GOOGLE_REVIEW_COUNT} reviews` },
  { label: "Brands we work on", text: "Daikin, Trane, O General, Midea and LG" },
  { label: "Hours", text: "open 24 hours, every day" },
  { label: "Licence", text: LICENCE_LABEL },
];

// The FAQPage JSON-LD is built from this same list.
const faqs = [
  {
    q: "What does AGEC do?",
    a: "AGEC is an HVAC contractor in Dubai. We design, install, repair and maintain air conditioning and ventilation for homes, offices, shops and buildings.",
  },
  {
    q: "How much does AC maintenance cost in Dubai?",
    a: `With AGEC, one split unit is AED ${maintenanceRows.apartment1.from} and two are AED ${maintenanceRows.apartment2.from} for an apartment visit. A villa with 3 or more units starts from AED ${maintenanceRows.oneOff.from} per visit. Prices exclude VAT.`,
  },
  {
    q: "Do you repair VRF and VRV systems?",
    a: "Yes. We diagnose, repair and maintain VRF and VRV systems, including Daikin, Trane, Midea and LG.",
  },
  {
    q: "Can you inspect a villa’s AC and give me a report?",
    a: "Yes. We survey each unit, record the faults and give you a written report with recommendations. We send you a written quote for the survey first.",
  },
  {
    q: "Do you work for contractors and consultants?",
    a: "Yes. We take on the HVAC package for projects, including design, ducting, installation, testing and air balancing.",
  },
  {
    q: "How fast do you reply?",
    a: "We answer calls and WhatsApp within an hour, day or night, and send written quotes within 24 hours.",
  },
];

export default async function Home() {
  const { rating: GOOGLE_RATING, count: GOOGLE_REVIEW_COUNT } =
    reviewStats;
  return (
    <>
      <FaqJsonLd items={faqs} />
      <EmergencyStrip />
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center">
        <Image
          src="/projects/daikin-vrv-x-business-bay-dubai-rooftop-installation.jpg"
          alt="Daikin VRV-X variable refrigerant volume system installation on rooftop in Business Bay Dubai by AGEC"
          fill
          sizes="100vw"
          quality={60}
          className="object-cover"
          priority
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 to-black/45" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_minmax(0,400px)]">
            {/* Left: headline, value prop and primary actions (unchanged copy) */}
            <div>
              <h1 className="max-w-4xl font-heading text-5xl font-bold leading-tight text-white md:text-7xl">
                HVAC Contractor and AC Maintenance in Dubai
              </h1>
              <p className="mt-6 max-w-2xl text-xl text-white/80">
                Engineer-led HVAC contractor in Dubai and across the UAE:
                installation, maintenance contracts and airflow testing for villas,
                offices and buildings.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <CallOrWhatsApp
                  pathname="/"
                  triggerClassName="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 font-medium text-white hover:bg-primary-dark transition-colors"
                />
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/5 px-8 py-4 font-medium text-white hover:border-white hover:bg-white/10 transition-colors"
                >
                  Get a quote
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/80">
                <Link
                  href="/ac-amc-dubai#amc-form"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  AMC plans
                </Link>
                <Link
                  href="/quote"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  Project enquiries
                </Link>
              </div>
              <p className="mt-8 text-sm text-white/60">
                Established 2022 · {PROJECTS_DELIVERED} Projects · Service across the UAE · Dubai, UAE
              </p>
              <div className="mt-4">
                <GoogleReviewsBadge className="text-white/90" />
              </div>
            </div>

            {/* Right: inline quote card — desktop only (≥1024px) */}
            <div className="hidden lg:block">
              <HeroQuoteForm />
            </div>
          </div>
        </div>
      </section>

      <ProofStrip rating={GOOGLE_RATING} count={GOOGLE_REVIEW_COUNT} />

      {/* Audience entry points */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/ac-maintenance-dubai"
              className="group flex flex-col rounded-lg border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Wrench className="h-10 w-10 text-primary" strokeWidth={1.5} />
              <h2 className="mt-5 font-heading text-xl font-bold">
                Homeowner or tenant
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                AC service, repair and annual maintenance contracts (AMC) for
                villas and apartments.
              </p>
              <span className="mt-5 text-sm font-medium text-primary">
                AC maintenance &amp; repair &rarr;
              </span>
            </Link>
            <Link
              href="/services"
              className="group flex flex-col rounded-lg border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Building2 className="h-10 w-10 text-primary" strokeWidth={1.5} />
              <h2 className="mt-5 font-heading text-xl font-bold">
                Developer, consultant or facility manager
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                HVAC installation, testing and commissioning, and building
                maintenance contracts.
              </p>
              <span className="mt-5 text-sm font-medium text-primary">
                HVAC services &amp; projects &rarr;
              </span>
            </Link>
          </div>
          <p className="mt-6 text-center text-sm text-text-muted">
            AC not cooling or leaking? See{" "}
            <Link href="/ac-repair-dubai" className="font-semibold text-primary hover:underline">
              AC repair in Dubai
            </Link>
            . Need a new unit? See{" "}
            <Link href="/ac-installation-dubai" className="font-semibold text-primary hover:underline">
              AC installation in Dubai
            </Link>
            , supplied and installed.
          </p>
        </div>
      </section>

      <BrandStrip />

      {/* AC Cleaning Packages */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                AC Cleaning Services
              </p>
              <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
                Professional AC cleaning that protects your investment
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-text-muted">
                Scheduled cleaning maintains efficiency, extends equipment life,
                and ensures indoor air quality. Choose the package that fits your
                system.
              </p>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg lg:col-span-2 lg:block">
              <Image
                src="/photos/agec-ac-grille-cleaning-dubai.jpg"
                alt="AGEC technician cleaning an air conditioning return-air grille in Dubai"
                fill
                sizes="(min-width: 1024px) 40vw, 0px"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Wind,
                line1: "Premium AC",
                line2: "Duct Cleaning",
                href: "/ac-duct-cleaning-dubai#premium-duct-cleaning",
                description:
                  "Complete duct system cleaning including supply and return grills, drain pipe flushing, deep coil cleaning, and full disinfection.",
              },
              {
                icon: Sparkles,
                line1: "Full AC",
                line2: "Cleaning",
                href: "/ac-duct-cleaning-dubai#full-ac-cleaning",
                description:
                  "Comprehensive system clean covering grills, ducts, coils, fan motor, blower, and cavity area.",
              },
              {
                icon: Snowflake,
                line1: "Split AC",
                line2: "Cleaning",
                href: "/ac-duct-cleaning-dubai#split-ac-cleaning",
                description:
                  "Targeted cleaning for split unit systems. Filter cleaning, coil treatment, and performance verification.",
              },
              {
                icon: Layers,
                line1: "AC Coil",
                line2: "Cleaning",
                href: "/ac-duct-cleaning-dubai#coil-cleaning",
                description:
                  "Precision coil cleaning to restore heat transfer efficiency and improve cooling performance.",
              },
            ].map((pkg) => (
              <Link
                key={pkg.line1}
                href={pkg.href}
                className="flex flex-col rounded-lg border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <pkg.icon className="h-14 w-14 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-heading text-xl font-bold leading-tight">
                  {pkg.line1}
                  <br />
                  {pkg.line2}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                  {pkg.description}
                </p>
                <span className="mt-5 text-sm font-medium text-primary">
                  View Details &rarr;
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-text-muted">
            All packages include professional disinfection and a service
            completion report. Available for residential villas, apartments,
            commercial buildings, and facilities.
          </p>
          <p className="mt-4 text-center text-sm">
            <Link
              href="/ac-amc-dubai"
              className="font-medium text-primary hover:underline"
            >
              AC annual maintenance from AED 250 per machine per visit.
            </Link>
          </p>
        </div>
      </section>

      {/* Why engineer-led + capacity strip */}
      <section id="why-engineer-led" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why engineer-led
          </p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold md:text-4xl">
            Why choose an engineer-led HVAC contractor in Dubai
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-text-muted">
            An engineer-led contractor sizes the system from the heat load,
            installs it to the design and proves it at commissioning, instead of
            guessing at equipment and finding the problems after handover.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Heat-load first",
                text: "The room-by-room heat load and the project drawings decide the equipment, so it is matched to the space rather than guessed.",
              },
              {
                name: "Engineers on site",
                text: "The people who design and commission the system are the people who sign off the work.",
              },
              {
                name: "Proven and documented",
                text: "Airflow, temperatures and controls are tested against the design, and you receive the test readings and as-built information.",
              },
            ].map((item) => (
              <div key={item.name}>
                <h3 className="font-heading text-lg font-semibold">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            What We Do
          </p>
          <h2 className="mt-3 max-w-3xl font-heading text-4xl font-bold md:text-5xl">
            Complete HVAC solutions, engineered for the Dubai climate
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group overflow-hidden rounded-lg border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <service.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                  <h3 className="mt-3 font-heading text-xl font-semibold">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {service.description}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-primary">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeLinkBlocks />

      {/* Why AGEC */}
      <section className="bg-bg-soft py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why AGEC
          </p>
          <h2 className="mt-3 max-w-3xl font-heading text-4xl font-bold md:text-5xl">
            Engineering-first. From load calculations to long-term performance.
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-5">
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-3">
              {reasons.map((reason) => (
                <div key={reason.name}>
                  <reason.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  <h3 className="mt-4 font-heading text-lg font-semibold">
                    {reason.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative hidden overflow-hidden rounded-lg lg:col-span-2 lg:block">
              <Image
                src={WHY_AGEC_IMAGE}
                alt="Stone-clad classical villa in Dubai with HVAC installation and commissioning by AGEC"
                fill
                sizes="(min-width: 1024px) 40vw, 0px"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Strip */}
      <section className="bg-bg-soft py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Engineering Standards
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-bold">
            We design, install and commission to recognised HVAC engineering
            standards
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {["ASHRAE 111", "SMACNA", "CIBSE"].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-border px-5 py-2 text-sm font-medium uppercase tracking-wider text-text-muted"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Customer Reviews
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Rated {GOOGLE_RATING}★ by Dubai clients
            </h2>
            <RatingLink className="mt-5" />
          </div>
          <ReviewCards reviews={GOOGLE_REVIEWS} />
          <p className="mt-8 text-center text-sm text-text-muted">
            Genuine reviews from our verified Google Business Profile.{" "}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              View on Google Maps →
            </a>
          </p>
          <div className="mt-6 text-center">
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-text hover:border-primary hover:text-primary transition-colors"
            >
              Leave a review
            </a>
          </div>
        </div>
      </section>

      {/* AGEC at a glance + FAQs */}
      <section id="at-a-glance" className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">AGEC at a glance</h2>
            <ul className="mt-8 space-y-3">
              {glance.map((g) => (
                <li key={g.label} className="leading-relaxed text-text-muted">
                  <strong className="font-semibold text-text">{g.label}:</strong> {g.text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
            <div className="mt-8 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-heading text-lg font-semibold">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceAreas />

      {/* CTA Band */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-4xl font-bold text-white">
            Ready to start your project?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white">
            Get a free quotation from our engineering team. WhatsApp reply within
            1 hour. Written quote within 24 hours.
          </p>
          <Link
            href="/quote"
            className="mt-8 inline-block rounded-md bg-white px-8 py-4 font-medium text-primary hover:bg-white/90 transition-colors"
          >
            Get a Quote
          </Link>
          <div className="mt-4">
            <a
              href={`tel:${PHONE}`}
              className="text-sm font-medium text-white hover:underline transition-colors"
            >
              Or call {PHONE_DISPLAY} &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-6 w-6 text-primary" strokeWidth={1.5} />
              <div>
                <p className="font-heading font-semibold">Phone</p>
                <a
                  href={`tel:${PHONE}`}
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-6 w-6 text-primary" strokeWidth={1.5} />
              <div>
                <p className="font-heading font-semibold">Email</p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-6 w-6 text-primary" strokeWidth={1.5} />
              <div>
                <p className="font-heading font-semibold">Location</p>
                <p className="text-text-muted">Dubai, UAE</p>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <p className="font-heading text-lg font-semibold">Prefer to talk?</p>
            <p className="mt-1 text-sm text-text-muted">
              Call or WhatsApp anytime, 24/7. WhatsApp reply within 1 hour.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
