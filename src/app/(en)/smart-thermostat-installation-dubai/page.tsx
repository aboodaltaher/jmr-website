import { buildMetadata } from "@/lib/metadata";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import Image from "next/image";
import Link from "next/link";
import { RelatedServices } from "@/components/RelatedServices";
import { DeepCleanVideo } from "@/components/DeepCleanVideo";
import { PRICE_FOOTNOTE } from "@/data/prices";
import { NEST_VIDEO, nestVideoSchema } from "@/data/nest-video";
import { InlineLeadForm } from "@/components/InlineLeadForm";
import { BreadcrumbBand } from "@/components/Breadcrumbs";
import { GOOGLE_REVIEWS, MAPS_URL, reviewStats } from "@/lib/reviews";
import { ReviewCards, RatingLink } from "@/components/ReviewCards";
import { THERMOSTAT_SAVINGS, EMAIL, PHONE, PHONE_DISPLAY } from "@/lib/company";
import { whatsappUrl } from "@/lib/contact";
import {
  PRICE_NEST_SUPPLY,
  PRICE_ECOBEE_SUPPLY,
  PRICE_INSTALLATION,
  PRICE_DROP_AIR_ADAPTOR,
  PRICE_NEST_SUPPLY_INSTALL,
  PRICE_ECOBEE_SUPPLY_INSTALL,
  PRICE_NOTE,
} from "@/lib/pricing";
import {
  ShieldCheck,
  BadgeCheck,
  Zap,
  Clock,
  Wifi,
  Smartphone,
  CalendarClock,
  Brain,
  MapPin,
  Plane,
  Droplets,
  BarChart3,
  BellRing,
  Target,
  Lightbulb,
  Phone,
  MessageCircle,
  Check,
  Cpu,
  type LucideIcon,
} from "lucide-react";

const WA = whatsappUrl("/smart-thermostat-installation-dubai");
const CANONICAL = "/smart-thermostat-installation-dubai";

export const metadata = buildMetadata({
  title: "Smart Thermostat Installation Dubai – Nest & ecobee | AGEC",
  description:
    "Google Nest and ecobee smart thermostat installation and AC thermostat replacement in Dubai. Free compatibility check and C-wire installation.",
  path: CANONICAL,
});

/* ----------------------------- CONTENT DATA ----------------------------- */

const trustBadges = [
  "Nest & ecobee Installation",
  "Engineer-Led Installation",
  "Free Compatibility Check",
  "Same-Day Service Available",
  "Workmanship Guarantee",
];

const whyCards: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Engineer-Led Installation",
    desc: `Installations by trained technicians led by an HVAC engineer and following ASHRAE standards — not general handymen.`,
  },
  {
    icon: BadgeCheck,
    title: "Free Compatibility Check",
    desc: "We confirm your wiring and HVAC control system are ready — and advise on any C-wire or interface needed — before you commit to anything.",
  },
  {
    icon: Zap,
    title: "Genuine, Warrantied Devices",
    desc: "Authentic Google Nest and ecobee thermostats supplied with full manufacturer warranty plus our workmanship guarantee.",
  },
  {
    icon: Clock,
    title: "Same-Day & UAE-Wide",
    desc: "Fast response across the UAE, with same-day installation available for standard, compatible systems in Dubai.",
  },
  {
    icon: BarChart3,
    title: "Real Energy Savings",
    desc: "Correct configuration for UAE cooling loads — scheduling, geofencing and eco modes tuned to actually reduce your DEWA bill.",
  },
  {
    icon: Wifi,
    title: "Smart Home Integration",
    desc: "We connect your thermostat to Wi-Fi, Google Home, Alexa and your wider smart-home setup, then train you to use it.",
  },
];

type Product = {
  name: string;
  brand: string;
  tag: string;
  badge?: string;
  image: string;
  alt: string;
  fit: "cover" | "contain";
  desc: string;
  chips: string[];
  features: string[];
  details: { label: string; value: string }[];
};

const products: Product[] = [
  {
    name: "Google Nest Thermostat (4th Generation)",
    brand: "Google Nest",
    tag: "Most Popular",
    image: "/images/google-nest-thermostat-4th-generation-dubai.png",
    alt: "Google Nest Learning Thermostat 4th Generation supplied and installed in Dubai",
    fit: "contain",
    desc: "The smartest way to cool a UAE home. The 4th-gen Nest learns your routine, auto-adjusts with AI and Soli sensing, and lowers your bill — in a premium mirrored finish.",
    chips: ["AI Auto-Schedule", "Google Home", "Works with Alexa"],
    features: [
      "Auto-scheduling that learns your comfort preferences",
      "Nest app energy history & savings tips",
      "Soli motion & presence sensing",
      "Elegant edge-to-edge display",
    ],
    details: [
      { label: "Key Features", value: "AI auto-scheduling, Home/Away routines, Soli presence sensing, remote sensor support, quick-schedule presets." },
      { label: "Benefits", value: "Hands-off comfort, lower DEWA bills, no manual programming, whole-family control." },
      { label: "Ideal For", value: "Villas, apartments & smart homes wanting a premium, automatic experience." },
      { label: "Energy Savings", value: "Lower cooling energy from Eco temperatures & scheduling (actual savings depend on usage)." },
      { label: "Smart Home", value: "Google Home native; supports Matter & leading smart-home platforms." },
      { label: "Voice", value: "Google Assistant + Amazon Alexa." },
      { label: "App", value: "Google Home app (iOS & Android) — remote control, schedules, energy reports." },
      { label: "Warranty", value: "Manufacturer warranty + AGEC installation guarantee." },
      { label: "Pro Install Benefit", value: "Correct wiring, C-wire where needed, and UAE-tuned cooling configuration." },
    ],
  },
  {
    name: "ecobee Smart Thermostat Premium",
    brand: "ecobee",
    tag: "Best Overall",
    image: "/images/ecobee-smart-thermostat-premium-dubai.jpg",
    alt: "ecobee Smart Thermostat Premium supplied and installed in the UAE",
    fit: "cover",
    desc: "The flagship. Built-in Alexa, a premium sensor for room-by-room balancing, plus air-quality monitoring — ideal for larger villas and comfort-focused homes.",
    chips: ["Alexa Built-In", "Smart Sensor", "Air Quality"],
    features: [
      "SmartSensor for room-by-room temperature balancing",
      "Built-in Alexa speaker & voice control",
      "Indoor air-quality monitor",
      "Elegant zinc casing & smudge-resistant glass",
    ],
    details: [
      { label: "Key Features", value: "Included SmartSensor, radar occupancy, air-quality monitor, built-in Alexa, Smart Home/Away." },
      { label: "Benefits", value: "Balanced comfort across rooms, healthier air, voice control without extra speakers." },
      { label: "Ideal For", value: "Large villas, multi-room homes & premium offices." },
      { label: "Energy Savings", value: "ecobee reports up to ~26% annual HVAC savings with eco+ features." },
      { label: "Smart Home", value: "Works with Alexa, Google Assistant, SmartThings, Matter & HomeKit." },
      { label: "Voice", value: "Built-in Alexa + Google Assistant & Siri (via HomeKit)." },
      { label: "App", value: "ecobee app — remote control, schedules, detailed energy reports." },
      { label: "Warranty", value: "Manufacturer warranty + AGEC installation guarantee." },
      { label: "Pro Install Benefit", value: "Optimal sensor placement & multi-zone tuning by HVAC engineers." },
    ],
  },
  {
    name: "ecobee Smart Thermostat Enhanced",
    brand: "ecobee",
    tag: "Great Value",
    image: "/images/ecobee-smart-thermostat-enhanced-dubai.jpg",
    alt: "ecobee Smart Thermostat Enhanced installed on a wall in Dubai",
    fit: "cover",
    desc: "The sweet spot of value and features. Smart sensor support, occupancy detection and eco+ savings, without the built-in speaker — perfect for most UAE homes.",
    chips: ["Sensor-Ready", "eco+ Savings", "Occupancy"],
    features: [
      "Supports optional SmartSensors for hot-spot rooms",
      "Radar-based occupancy detection",
      "eco+ energy-saving automation",
      "Clean, bright touchscreen",
    ],
    details: [
      { label: "Key Features", value: "Occupancy sensing, eco+ optimizations, SmartSensor compatibility, Smart Home/Away." },
      { label: "Benefits", value: "Strong savings and comfort at a mid-range price; expandable with sensors." },
      { label: "Ideal For", value: "Apartments & medium villas wanting great value." },
      { label: "Energy Savings", value: "Meaningful cooling reductions via eco+ & scheduling." },
      { label: "Smart Home", value: "Works with Alexa, Google Assistant, SmartThings, Matter & HomeKit." },
      { label: "Voice", value: "Alexa, Google Assistant & Siri (via HomeKit) using your existing speakers." },
      { label: "App", value: "ecobee app — full remote control & energy reports." },
      { label: "Warranty", value: "Manufacturer warranty + AGEC installation guarantee." },
      { label: "Pro Install Benefit", value: "Correct HVAC configuration & sensor strategy for your layout." },
    ],
  },
  {
    name: "ecobee Smart Thermostat Essential",
    brand: "ecobee",
    tag: "Best Value",
    image: "/images/ecobee-smart-thermostat-essential-dubai.jpg",
    alt: "ecobee Smart Thermostat Essential installed in a Dubai apartment",
    fit: "cover",
    desc: "ecobee's current entry-level smart thermostat. Full app control, scheduling and eco+ energy savings in a bright, modern design — a smart, affordable upgrade for UAE homes.",
    chips: ["App Control", "eco+ Savings", "Alexa & Google"],
    features: [
      "Full smartphone app control over Wi-Fi",
      "Custom & smart scheduling",
      "eco+ automatic energy savings",
      "Bright, modern touchscreen",
    ],
    details: [
      { label: "Key Features", value: "Wi-Fi app control, scheduling, eco+ savings, Smart Home/Away." },
      { label: "Benefits", value: "Affordable entry into smart cooling with genuine savings and simple control." },
      { label: "Ideal For", value: "Apartments, studios, rentals & budget-conscious upgrades." },
      { label: "Energy Savings", value: "Cut waste with schedules & eco+ modes." },
      { label: "Smart Home", value: "Works with Alexa, Google Assistant, SmartThings & Matter." },
      { label: "Voice", value: "Alexa & Google Assistant via your existing speakers." },
      { label: "App", value: "ecobee app — control your AC from anywhere." },
      { label: "Warranty", value: "Manufacturer warranty + AGEC installation guarantee." },
      { label: "Pro Install Benefit", value: "Fast, tidy install with correct wiring & Wi-Fi setup." },
    ],
  },
];

const brands = [
  "Daikin", "Mitsubishi Electric", "Mitsubishi Heavy", "O General", "Carrier",
  "Trane", "York", "Lennox", "Rheem", "Goodman", "Samsung", "LG", "Fujitsu",
  "Hitachi", "Gree", "Midea", "AUX", "Toshiba", "Bosch",
];

const steps: { title: string; desc: string }[] = [
  { title: "Contact Us", desc: "Call, WhatsApp or request a callback. Tell us your property type and AC system." },
  { title: "Free Compatibility Check", desc: "We verify your wiring and control system and confirm the right thermostat for you." },
  { title: "Schedule Visit", desc: "Pick a convenient slot — same-day and weekend appointments available." },
  { title: "Professional Installation", desc: "Trained technicians mount and wire your thermostat cleanly and safely." },
  { title: "Testing", desc: "We test heating/cooling calls, fan and modes to confirm flawless operation." },
  { title: "Wi-Fi Setup", desc: "Your thermostat is connected to your home network and cloud account." },
  { title: "App Configuration", desc: "We set up the Nest/ecobee app, schedules, geofencing and eco modes." },
  { title: "Customer Training", desc: "A hands-on walkthrough so you and your family get the most from day one." },
];

const benefits: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Lightbulb, title: "Reduce Electricity Bills", desc: "Stop cooling empty rooms and cut DEWA costs with smart scheduling and eco modes." },
  { icon: Smartphone, title: "Remote Control", desc: "Adjust your AC from your phone — from the office, the mall or another country." },
  { icon: CalendarClock, title: "Smart Scheduling", desc: "Automatic temperature routines for work, sleep and weekends." },
  { icon: Brain, title: "AI Learning", desc: "Nest learns your habits and adjusts automatically for effortless comfort." },
  { icon: MapPin, title: "Geofencing", desc: "Cools your home as you head back and eases off when everyone leaves." },
  { icon: Plane, title: "Vacation Mode", desc: "Save energy while you travel, then return to a perfectly cool home." },
  { icon: Droplets, title: "Humidity Monitoring", desc: "Track and manage humidity for healthier, more comfortable indoor air." },
  { icon: BarChart3, title: "Energy Reports", desc: "See exactly where your energy goes with clear monthly usage insights." },
  { icon: BellRing, title: "Smart Alerts", desc: "Get notified about extreme temperatures or system issues before they cost you." },
  { icon: Target, title: "Comfort Optimization", desc: "Room-balancing sensors keep every space at your ideal temperature." },
];

const areas = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Umm Al Quwain", "Fujairah"];

// Real Google reviews (verbatim; none mention thermostats, so general service reviews are shown).
const reviews = GOOGLE_REVIEWS.filter((r) => ["Khalid Abdo", "Nima Amini", "Mohammad Al ashek"].includes(r.name));

const faqs: { q: string; a: string }[] = [
  { q: "Is the Google Nest Thermostat compatible with my AC in Dubai?", a: "Most Dubai homes use 24V ducted or ducted-split HVAC systems, which are compatible with Google Nest. Compatibility ultimately depends on your existing wiring and control system, so we provide a free compatibility check before installation and advise on any wiring modifications, such as adding a C-wire." },
  { q: "What if my AC isn't compatible or runs on 220V?", a: "No problem — even if your system doesn't use standard 24V control, including 220V/240V split and inverter units, we have a solution. Our engineers fit a safe interface module that lets your Google Nest or ecobee control the AC without modifying or damaging the machine, and without depending on or cutting into its internal PCB control board. Your unit keeps working exactly as the manufacturer designed it, with smart control simply added on top." },
  { q: "Can you install a C-wire if my system doesn't have one?", a: "Yes — C-wire (common wire) installation is one of our core services. If your thermostat needs continuous power, our trained technicians run a proper C-wire or fit a compatible power extender kit safely and cleanly." },
  { q: "How much does smart thermostat installation cost in Dubai?", a: "Standard installation is quoted upfront after your free compatibility check. Final cost depends on your HVAC type, whether a C-wire or wiring modification is needed, and the number of zones. You always receive a transparent, no-obligation quote before any work begins." },
  { q: "Can you replace my old AC thermostat in Dubai?", a: `Yes. We replace it with a Google Nest or ecobee smart thermostat after a free compatibility check: Google Nest supplied and installed from AED ${PRICE_NEST_SUPPLY_INSTALL}, ecobee from AED ${PRICE_ECOBEE_SUPPLY_INSTALL}, or AED ${PRICE_INSTALLATION} to install a thermostat you already own. A drop-air adaptor (AED ${PRICE_DROP_AIR_ADAPTOR}) is added only where your system, e.g. VRF/VRV, needs one. All prices excl. VAT.` },
  { q: "Can a smart thermostat really save electricity in the UAE?", a: "Yes. Scheduling, geofencing, AI learning and eco modes all cut wasted cooling — ecobee reports up to ~26% annual HVAC savings with its eco+ features. Actual savings depend on your home, usage and settings, but the potential is significant given the UAE's long, hot cooling season and DEWA tariffs." },
  { q: "Which is better — Google Nest or ecobee?", a: "Both are excellent. Nest offers AI auto-scheduling and a premium minimalist design; ecobee Premium adds built-in Alexa, a room sensor and air-quality monitoring. We recommend the best fit after reviewing your home and HVAC setup." },
  { q: "Do you offer same-day installation in Dubai?", a: "In most cases, yes. For standard, compatible systems within Dubai we offer same-day or next-day installation. Message us on WhatsApp for current availability." },
  { q: "What warranty do I get?", a: "You receive the full manufacturer warranty on your Google Nest or ecobee device (typically 1–3 years depending on model) plus our workmanship guarantee on the installation." },
  { q: "Is a smart thermostat suitable for villas?", a: "Absolutely. Villas often have multiple AC zones, making smart thermostats ideal for room-by-room scheduling and major savings. We handle multi-zone villa installations across Dubai and the UAE." },
  { q: "Can I control the thermostat from my phone?", a: "Yes. Both Google Nest and ecobee offer full mobile app control over Wi-Fi, so you can adjust temperature, set schedules and monitor energy use from anywhere in the world." },
  { q: "Will a smart thermostat void my AC warranty?", a: "No. A correctly installed smart thermostat is a control upgrade and does not affect your AC's warranty. Our professional installation ensures everything is done to standard." },
  { q: "How do I book a free compatibility check?", a: `Simply call or WhatsApp us at ${PHONE_DISPLAY}, or email ${EMAIL}. Tell us your property type and AC system, and we'll arrange your free assessment.` },
];

/* ------------------------------ JSON-LD ------------------------------ */

/* ------------- BRAND SECTIONS (moved from the retired Nest / ecobee pages) ------------- */
// Text below is carried over verbatim from /google-nest-thermostat-installation-dubai
// and /ecobee-thermostat-installation-dubai (now 301-redirected here). Only items that
// were not already on this page were kept; pricing, reviews, process, areas and CTAs
// were duplicates and were dropped.

const nestDoes = [
  "Supply & install genuine Google Nest thermostats — or install-only for a Nest you already own",
  "Full Google Home app setup — Wi-Fi, schedules, geofencing and eco modes, plus a hands-on walkthrough",
];
const nestCompat =
  "Most Dubai homes use 24V ducted or ducted-split systems, which Nest supports. For 220/240V split and inverter units, our engineers fit a safe interface module so Nest can control the AC without modifying or damaging your unit and without depending on its internal control board. For VRF/VRV systems we fit a drop-air adaptor so the Nest can control the indoor unit. We check split, ducted DX, VRF/VRV and chiller FCU setups first — so there's a solution for almost any system. Compatibility depends on your wiring and controls, not just the AC brand, which is why we always start with a free assessment.";
const nestSetup =
  "Google Home setup & training: connected, scheduled and explained so you get value from day one.";
const nestFaqs: { q: string; a: string }[] = [
  { q: "Is Google Nest available in the UAE?", a: "Yes — Google Nest is officially sold in the UAE. We install the model you already have, or supply a genuine unit for you as part of the job." },
  { q: "Does Nest work with VRF/VRV or chiller FCU systems?", a: `Yes — Nest works with VRF/VRV systems using a drop-air adaptor, an interface we fit so the Nest can control the indoor unit (AED ${PRICE_DROP_AIR_ADAPTOR} where required). Chiller FCU and other setups vary, so we confirm your specific system with a free compatibility check first.` },
  { q: "Can you install a Nest I already bought?", a: "Yes — we offer install-only. We check compatibility, wire it correctly (C-wire where needed) and set up Google Home, so a device you sourced yourself is fitted to professional standard." },
];

const ecobeeDoes = [
  "Supply & install ecobee smart thermostats — or install-only for an ecobee you already own",
  "Optimal SmartSensor placement for room-by-room balancing in larger villas",
  "App and Wi-Fi setup, schedules, eco+ modes and a hands-on walkthrough",
];
const ecobeeCompat =
  "We install ecobee on split, ducted DX, VRF/VRV and chiller FCU systems. Most Dubai homes use 24V ducted systems (directly compatible); for 220/240V split and inverter units we fit a safe interface module so the ecobee controls the AC without altering it. For VRF/VRV systems we fit a drop-air adaptor so the ecobee can control the indoor unit. Compatibility depends on your wiring and controls — so we always start with a free check.";
const ecobeeCards = [
  { title: "Multi-Room Sensor Tuning", desc: "ecobee's SmartSensors balance temperature across rooms. We place and configure them for even comfort in larger villas and multi-zone homes." },
  { title: "Backed by Our Guarantee", desc: "Every ecobee we supply is covered by our workmanship guarantee; manufacturer warranty applies where the unit you receive carries one." },
];
const ecobeeSetup =
  "App setup & training: Wi-Fi, schedules, eco+ modes and sensors configured and explained.";
const ecobeeFaqs: { q: string; a: string }[] = [
  { q: "Do you supply and install ecobee in Dubai?", a: "Yes — we supply and professionally install ecobee smart thermostats, and we also offer install-only if you've already sourced your own unit. Either way, we start with a free compatibility check." },
  { q: "Is ecobee officially sold in the UAE?", a: "ecobee isn't as widely available through official UAE channels as Google Nest, so units here are typically imported. It's worth knowing before you buy, as regional warranty terms and app-account requirements can differ. We back every ecobee we supply with our workmanship guarantee, and manufacturer warranty applies where the unit you receive carries one." },
  { q: "Does ecobee work with VRF/VRV or chiller FCU systems?", a: `Yes — for VRF/VRV we fit a drop-air adaptor so the ecobee can control the indoor unit (AED ${PRICE_DROP_AIR_ADAPTOR} where required). Chiller FCU and other setups vary, so we confirm your specific system with a free compatibility check first.` },
];

// One FAQPage schema covers the general FAQs plus the brand FAQs shown in the
// Google Nest / ecobee sections.
const allFaqs = [...faqs, ...nestFaqs, ...ecobeeFaqs];

const videoSchema = nestVideoSchema(
  "How a Google Nest thermostat installed by AGEC in Dubai uses Home/Away routines and geofencing so you stop cooling an empty home.",
);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Smart Thermostat Installation in Dubai",
  serviceType: "Smart Thermostat Supply & Installation",
  provider: { "@id": "https://agec.ae/#business" },
  areaServed: areas,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Smart Thermostat Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Nest Thermostat Installation Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ecobee Thermostat Installation Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "C-Wire Installation Dubai" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Free HVAC Compatibility Check" } },
    ],
  },
};


/* ------------------------------- HELPERS ------------------------------- */

const eyebrow = "text-sm font-semibold uppercase tracking-widest text-primary";
// Same eyebrow for dark (navy) sections — lighter orange to pass contrast.
const eyebrowDark = "text-sm font-semibold uppercase tracking-widest text-primary-light";

/* -------------------------------- PAGE -------------------------------- */

export default async function SmartThermostatPage() {
  const { rating: GOOGLE_RATING, count: GOOGLE_REVIEW_COUNT } =
    reviewStats;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <FaqJsonLd items={allFaqs} />

      {/* Breadcrumb (single trail + BreadcrumbList JSON-LD) */}
      <BreadcrumbBand
        items={[
          { name: "Services", href: "/services" },
          { name: "Smart Thermostats", href: "/smart-thermostat-installation-dubai" },
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#13212E] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(1100px 560px at 82% -10%, rgba(212,118,46,.32), transparent)" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className={eyebrow}>Dubai &amp; UAE · Same-Day Installation</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.03] md:text-6xl">
              Smart Thermostat Installation in Dubai —{" "}
              <span className="text-primary">Google Nest &amp; ecobee</span> Experts
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Supplier and professional installer of Google Nest and ecobee smart
              thermostats across Dubai and the UAE. Cut your DEWA cooling bill, control your AC
              from your phone, and let our engineer-led team handle everything — including
              C-wire installation and a <strong className="text-white">free compatibility check</strong>.
              Replacing an old AC thermostat? We fit and set up the smart replacement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">
                Book Free Compatibility Check
              </Link>
              <a href={WA} className="rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">
                WhatsApp Us
              </a>
              <a href={`tel:${PHONE}`} className="rounded-md border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors">
                Call Now
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {trustBadges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85">
                  <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} /> {b}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="relative flex min-h-[240px] items-center justify-center">
              <div
                className="pointer-events-none absolute h-64 w-64 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(212,118,46,.5), transparent 62%)" }}
              />
              <span className="absolute right-1 top-1 z-10 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
                23° · Eco
              </span>
              <Image
                src="/images/google-nest-thermostat-4th-generation-dubai.png"
                alt="Google Nest Learning Thermostat 4th Generation professionally installed in a Dubai home"
                width={300}
                height={300}
                priority
                fetchPriority="high"
                className="relative max-h-[250px] w-auto object-contain drop-shadow-2xl"
              />
            </div>
            <div className="mt-4 flex justify-between gap-3 border-t border-white/10 pt-5 text-center">
              <div className="flex-1">
                <b className="block font-heading text-2xl text-white">{THERMOSTAT_SAVINGS}</b>
                <span className="text-xs uppercase tracking-wide text-white/50">HVAC Saving*</span>
              </div>
              <div className="flex-1">
                <b className="block font-heading text-2xl text-white">&lt;90min</b>
                <span className="text-xs uppercase tracking-wide text-white/50">Install Time</span>
              </div>
              <div className="flex-1">
                <b className="block font-heading text-2xl text-white">UAE</b>
                <span className="text-xs uppercase tracking-wide text-white/50">Coverage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>Why Choose AGEC</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Dubai&apos;s Trusted Smart Thermostat Specialists
            </h2>
            <p className="mt-5 text-lg text-text-muted">
              As an HVAC contractor (air conditioning, ventilation and air filtration), we understand UAE cooling
              systems from the ductwork up — so your Nest or ecobee is installed right, first time.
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

      {/* PRODUCTS */}
      <section id="products" className="bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>Smart Thermostats We Supply &amp; Install</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Google Nest &amp; ecobee — Supplied, Installed &amp; Configured
            </h2>
            <p className="mt-5 text-lg text-text-muted">
              Every device includes professional installation, Wi-Fi setup, app configuration and hands-on training.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="#google-nest" className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">
                Google Nest installation &rarr;
              </Link>
              <Link href="#ecobee" className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">
                ecobee installation &rarr;
              </Link>
            </div>
          </div>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <article key={p.name} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
                <div className="relative aspect-[4/3] bg-bg">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#13212E] px-2.5 py-1 text-xs font-semibold text-white">{p.brand}</span>
                  {p.tag && <span className="absolute right-3 top-3 z-10 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-white">{p.tag}</span>}
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width:1024px) 50vw, 25vw"
                    className={p.fit === "contain" ? "object-contain p-4" : "object-cover"}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-heading text-lg font-semibold leading-tight">{p.name}</h3>
                  <p className="text-sm text-text-muted">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.chips.map((c) => (
                      <span key={c} className="rounded-full border border-border bg-bg px-2.5 py-1 text-xs font-medium text-text">{c}</span>
                    ))}
                  </div>
                  <ul className="mt-1 space-y-1.5 text-sm text-text">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={3} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <details className="mt-auto border-t border-border pt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-primary">Full specs &amp; benefits</summary>
                    <div className="mt-3 space-y-2 text-sm">
                      {p.details.map((d) => (
                        <p key={d.label} className="text-text-muted">
                          <span className="font-semibold text-text">{d.label}:</span> {d.value}
                        </p>
                      ))}
                    </div>
                  </details>
                  <Link href="/quote" className="mt-2 rounded-md bg-primary px-5 py-3 text-center font-semibold text-white hover:bg-primary-dark transition-colors">
                    Get a Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE NEST */}
      <section id="google-nest" className="scroll-mt-24 bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className={eyebrow}>Brand guide</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">Google Nest thermostat installation in Dubai</h2>
          <div className="mt-8 grid items-start gap-8 sm:grid-cols-2">
            <div className="mx-auto w-full max-w-[280px]">
              <Image
                src="/photos/thermostat/google-nest-learning-thermostat-dubai.jpg"
                alt="Google Nest Learning Thermostat with Nest Temperature Sensor, supplied and installed by AGEC in Dubai"
                width={900}
                height={1600}
                sizes="(max-width: 640px) 70vw, 280px"
                loading="lazy"
                className="h-auto w-full rounded-xl border border-border"
              />
            </div>
            <DeepCleanVideo
              videoId={NEST_VIDEO.id}
              title={NEST_VIDEO.title}
              alt="Preview of a video about Google Nest thermostat installation in Dubai"
            />
          </div>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-heading text-xl font-semibold">What we do for Google Nest</h3>
              <ul className="mt-4 space-y-3">
                {nestDoes.map((d) => (
                  <li key={d} className="flex gap-3 text-text-muted">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-text-muted">{nestSetup}</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold">Does Nest work with my AC?</h3>
              <p className="mt-4 leading-relaxed text-text-muted">{nestCompat}</p>
            </div>
          </div>
          <div className="mt-10 space-y-3">
            {nestFaqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-border bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span className="text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ECOBEE */}
      <section id="ecobee" className="scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className={eyebrow}>Brand guide</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">ecobee Thermostat Installation</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-heading text-xl font-semibold">What we do for ecobee</h3>
              <ul className="mt-4 space-y-3">
                {ecobeeDoes.map((d) => (
                  <li key={d} className="flex gap-3 text-text-muted">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-text-muted">{ecobeeSetup}</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold">Does ecobee work with my AC?</h3>
              <p className="mt-4 leading-relaxed text-text-muted">{ecobeeCompat}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {ecobeeCards.map((c) => (
              <div key={c.title} className="rounded-lg border border-border bg-bg-soft p-6">
                <h3 className="font-heading text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 space-y-3">
            {ecobeeFaqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-border bg-bg-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span className="text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>Pricing</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Transparent Smart Thermostat Pricing
            </h2>
            <p className="mt-5 text-lg text-text-muted">
              Simple, itemised pricing — and the compatibility check is always free.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-primary/40 bg-bg-soft p-7 ring-1 ring-primary/20">
              <h3 className="font-heading text-base font-semibold">Google Nest — supply &amp; install</h3>
              <p className="mt-1 text-sm text-text-muted">Genuine Nest (AED {PRICE_NEST_SUPPLY}) + installation.</p>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                from AED {PRICE_NEST_SUPPLY_INSTALL}<span className="align-super text-sm">*</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-bg-soft p-7">
              <h3 className="font-heading text-base font-semibold">ecobee — supply &amp; install</h3>
              <p className="mt-1 text-sm text-text-muted">ecobee (AED {PRICE_ECOBEE_SUPPLY}) + installation.</p>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                from AED {PRICE_ECOBEE_SUPPLY_INSTALL}<span className="align-super text-sm">*</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-bg-soft p-7">
              <h3 className="font-heading text-base font-semibold">Installation only</h3>
              <p className="mt-1 text-sm text-text-muted">We fit a thermostat you already own.</p>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                AED {PRICE_INSTALLATION}<span className="align-super text-sm">*</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-bg-soft p-7">
              <h3 className="font-heading text-base font-semibold">Drop-air adaptor</h3>
              <p className="mt-1 text-sm text-text-muted">For VRF/VRV or where required.</p>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                AED {PRICE_DROP_AIR_ADAPTOR}
              </p>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-text-muted">*{PRICE_NOTE}</p>
          <p className="mt-2 text-center text-sm text-text-muted">{PRICE_FOOTNOTE}</p>
          <div className="mt-8 text-center">
            <Link href="/quote" className="inline-block rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">
              Get My Fixed Quote
            </Link>
          </div>
        </div>
      </section>

      {/* AC THERMOSTAT REPLACEMENT */}
      <section id="thermostat-replacement" className="scroll-mt-24 bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className={eyebrow}>Replacement</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">AC thermostat replacement in Dubai</h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            If your AC thermostat is failing, or you simply want control from your phone, we replace it with a
            Google Nest or ecobee smart thermostat. We start with a free compatibility check of your wiring and
            control system, add a C-wire where the thermostat needs one, then fit, test and set up the new
            thermostat and its app. The prices are in the table above: from AED {PRICE_NEST_SUPPLY_INSTALL} for
            Google Nest supplied and installed, from AED {PRICE_ECOBEE_SUPPLY_INSTALL} for ecobee, or AED{" "}
            {PRICE_INSTALLATION} to install one you already own, all excl. VAT.
          </p>
          <p className="mt-4 text-text-muted">
            Not sure it needs replacing yet? Read{" "}
            <Link href="/blog/when-to-replace-ac-thermostat-dubai" className="font-semibold text-primary hover:underline">
              when to replace your AC thermostat
            </Link>
            . Booking an{" "}
            <Link href="/ac-maintenance-dubai" className="font-semibold text-primary hover:underline">
              AC service in Dubai
            </Link>{" "}
            at the same time? We can fit the thermostat during the visit.
          </p>
        </div>
      </section>

      {/* COMPATIBILITY */}
      <section id="compatibility" className="bg-[#13212E] py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrowDark}>HVAC Compatibility</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white md:text-5xl">
              Compatible With Most HVAC Systems in the UAE
            </h2>
            <p className="mt-5 text-lg text-white/70">
              Nest and ecobee work with the vast majority of ducted, ducted-split and conventional
              24V systems used across the Emirates. For 220/240V units we fit a safe interface
              module, so there&apos;s a solution for almost any setup.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {brands.map((b) => (
              <div key={b} className="rounded-lg border border-white/10 bg-white/5 px-4 py-4 text-center font-semibold text-white/90">
                {b}
              </div>
            ))}
          </div>

          {/* What decides compatibility (moved from the retired compatibility blog post, Dec 2026) */}
          <div id="what-decides-compatibility" className="mt-12">
            <h3 className="font-heading text-2xl font-semibold text-white">What decides compatibility: the control system, not the logo</h3>
            <p className="mt-3 max-w-3xl text-white/75">
              A &ldquo;Daikin thermostat&rdquo; does not only work with Daikin. Nest and ecobee talk to the
              low-voltage control side of your system, and most ducted and ducted-split systems in the UAE use a
              similar 24-volt control interface, whatever the brand. Two things decide whether yours is ready:
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h4 className="font-semibold text-white">1. The control wiring and the C-wire</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Standard 24V systems are the easy case. The common catch is the C-wire (common wire), which many
                  smart thermostats need for continuous power. Many UAE homes don&apos;t have one at the thermostat;
                  we run one or fit a compatible adapter. See{" "}
                  <Link href="/blog/what-is-a-c-wire-dubai" className="font-semibold text-primary hover:underline">
                    what a C-wire is and whether you need one
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h4 className="font-semibold text-white">2. 24V, or 220V, inverter or proprietary control</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Some systems don&apos;t use standard 24V control: 220V/240V line-voltage splits, common in
                  apartments and older setups; inverter units with their own controllers; and VRF/VRV and chiller
                  fan-coil systems with manufacturer control protocols. For VRF/VRV and chiller systems we assess the
                  controller and recommend the right interface or thermostat type. See{" "}
                  <Link href="/blog/does-nest-work-with-vrf-dubai" className="font-semibold text-primary hover:underline">
                    does Google Nest work with VRF
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Not natively compatible? We still have a solution */}
          <div className="mt-8 flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
              <Cpu className="h-6 w-6 text-primary" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold text-white">
                Not natively compatible? We still have a solution.
              </h3>
              <p className="mt-2 text-white/75">
                Even if your AC doesn&apos;t use standard 24V control — including{" "}
                <strong className="text-white">220V / 240V split and inverter systems</strong> — our engineers
                can still make it smart. We fit a dedicated, safe interface module that lets your Google Nest or
                ecobee operate the unit <strong className="text-white">without modifying or damaging your machine</strong>,
                and <strong className="text-white">without depending on or cutting into its internal PCB control board</strong>.
                Your AC keeps running exactly as the manufacturer intended — it simply gains smart control on top.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-primary/40 bg-primary/10 p-7">
            <p className="max-w-2xl text-white/85">
              <strong className="text-white">Compatibility depends on your existing wiring and HVAC control system</strong> —
              not just the AC brand. Some inverter, VRF/VRV or proprietary controllers need a simple
              interface, and some systems require a C-wire (which we install). That&apos;s why we start
              with a <strong className="text-white">free compatibility assessment</strong>.
            </p>
            <Link href="/quote" className="rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">
              Check My System — Free
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>How It Works</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Our 8-Step Professional Installation Process
            </h2>
            <p className="mt-5 text-lg text-text-muted">
              A smooth, transparent experience from first call to final training — usually under 90 minutes.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-xl border border-border bg-bg-soft p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary font-heading text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAVINGS BAND */}
      <section className="bg-primary py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 text-center sm:grid-cols-4">
          {[[THERMOSTAT_SAVINGS, "HVAC energy saved*"], ["<90 min", "Standard install time"], ["UAE", "Coverage"], ["1–3 yr", "Manufacturer warranty"]].map(([n, l]) => (
            <div key={l}>
              <b className="block font-heading text-4xl font-bold">{n}</b>
              <span className="text-white">{l}</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl px-6 text-center text-xs text-white">
          *Manufacturer-reported figure (ecobee, eco+ features). Actual savings
          depend on your home, usage and settings.
        </p>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="bg-bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>The Benefits</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Why a Smart Thermostat Pays for Itself in the UAE
            </h2>
            <p className="mt-5 text-lg text-text-muted">
              In a climate where AC runs most of the year, smart control is one of the fastest ways
              to cut your electricity bill and live more comfortably.
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3 xl:grid-cols-5">
              {benefits.map((b) => (
                <div key={b.title} className="flex gap-4 rounded-xl border border-border bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <b.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold">{b.title}</h3>
                    <p className="mt-1 text-sm text-text-muted">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS (real, from Google Business Profile) */}
      <section id="reviews" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className={eyebrow}>Customer Reviews</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Rated {GOOGLE_RATING}★ by Our Customers
            </h2>
            <RatingLink className="mt-5" />
          </div>
          <ReviewCards reviews={reviews} />
          <p className="mt-8 text-center text-sm text-text-muted">
            Genuine reviews from our verified Google Business Profile.{" "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
              Read all {GOOGLE_REVIEW_COUNT} on Google →
            </a>
          </p>
        </div>
      </section>

      {/* MID CTA */}
      <section className="bg-[#13212E] py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className={eyebrowDark}>Free · No Obligation</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white md:text-4xl">
            Book Your Free Compatibility Check Today
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Find out whether your AC is smart-ready, which thermostat suits you best, and get a
            transparent fixed quote — with zero pressure.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 font-semibold text-white hover:bg-primary-dark transition-colors">
              <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
            <a href={WA} className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className={eyebrow}>FAQ</p>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-5xl">
              Smart Thermostat Installation — Your Questions Answered
            </h2>
          </div>
          <div className="mt-12 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-border bg-bg-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-text marker:content-none">
                  {f.q}
                  <span className="text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className={eyebrow}>Service Areas</p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            Smart Thermostat Installation Across the UAE
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {areas.map((a) => (
              <span key={a} className="rounded-full border border-border bg-white px-6 py-3 font-semibold text-text shadow-sm">{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Inline quick quote */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            Book a free compatibility check
          </h2>
          <p className="mt-3 text-center text-text-muted">
            Tell us your AC brand and we&apos;ll confirm whether Nest or ecobee
            fits — no obligation.
          </p>
          <div className="mt-8 rounded-xl border border-border bg-white p-6 md:p-8">
            <InlineLeadForm
              requestType="Smart thermostat installation"
              whatsappPath="/smart-thermostat-installation-dubai"
              detailsLabel="AC brand / model and area (optional)"
              detailsPlaceholder="e.g. Daikin ducted split, villa in Arabian Ranches."
              formName="thermostat"
            />
          </div>
        </div>
      </section>

      <RelatedServices currentPath="/smart-thermostat-installation-dubai" />

      {/* FINAL CTA */}
      <section className="bg-primary py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Ready to Make Your AC Smart?
          </h2>
          <p className="mt-5 text-lg text-white">
            Cut your cooling bill with professionally installed Google Nest and
            ecobee thermostats, set up for UAE homes and businesses.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${PHONE}`} className="rounded-md bg-white px-7 py-4 font-semibold text-primary hover:bg-white/90 transition-colors">
              Call Now
            </a>
            <a href={WA} className="rounded-md bg-[#13212E] px-7 py-4 font-semibold text-white hover:bg-[#0f1a24] transition-colors">
              WhatsApp Us
            </a>
            <Link href="/quote" className="rounded-md border border-white/60 px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors">
              Book Free Check
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
