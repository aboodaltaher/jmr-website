import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JobPhoto } from "@/components/JobPhoto";
import Link from "next/link";
import { isPublished } from "@/data/new-pages";
import {
  Wind,
  Snowflake,
  Thermometer,
  Fan,
  ClipboardCheck,
  Gauge,
  Wrench,
  Cpu,
  Settings,
  Hammer,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "HVAC Services Dubai & UAE | AGEC",
  description:
    "HVAC design, installation, testing and commissioning, and maintenance for villas, offices and commercial buildings across the UAE.",
  path: "/services",
});

const services = [
  {
    icon: Wind,
    name: "VRF / VRV Systems",
    href: "/services/vrf-vrv-systems",
    description:
      "Variable Refrigerant Flow systems for buildings requiring zoned cooling, energy efficiency, and quiet operation. We design, install, and commission VRF systems from leading manufacturers for villas, offices, and mid-rise buildings.",
  },
  {
    icon: Hammer,
    name: "HVAC Installation",
    href: "/services/hvac-installation-dubai",
    description:
      "Complete air-conditioning installation for new builds and fit-outs — ductwork, refrigerant and chilled-water piping, equipment set, controls and commissioning, handed over with test sheets and as-built information.",
  },
  {
    icon: Snowflake,
    name: "Chiller Installation & Maintenance",
    href: "/services/chiller-maintenance-dubai",
    description:
      "Air- and water-cooled chiller plant designed, installed and commissioned, then maintained and repaired — piping, pumps, cooling towers, scheduled servicing and logged reports under an AMC.",
  },
  {
    icon: Thermometer,
    name: "DX Units",
    href: "/services/dx-units",
    description:
      "Direct Expansion systems including split units, ducted splits, cassettes, and concealed units for residential and small commercial applications. Reliable cooling solutions, properly sized and installed.",
  },
  {
    icon: Cpu,
    name: "Smart Thermostat Installation",
    href: "/smart-thermostat-installation-dubai",
    description:
      "Supply and professional installation of Google Nest and ecobee smart thermostats across the UAE — with free compatibility check, C-wire installation, and smart-home setup for villas, apartments, offices and shops.",
  },
  {
    icon: Fan,
    name: "Ventilation & Fresh Air",
    href: "/services/ventilation-fresh-air",
    description:
      "Mechanical ventilation, fresh air handling units, and exhaust systems engineered for the Dubai climate. We size, balance, and commission ventilation to meet indoor air quality standards.",
  },
  {
    icon: ClipboardCheck,
    name: "HVAC Design & Consultancy",
    href: "/services/hvac-design",
    description:
      "Heat load calculations, duct sizing, equipment selection, and full HVAC system design. Whether you need a single villa or a multi-floor commercial fit-out, we deliver design documentation that meets code and performs in practice.",
  },
  {
    icon: Gauge,
    name: "Testing, Commissioning & Balancing",
    href: "/services/tab-testing-adjusting-balancing-dubai",
    description:
      "Airflow and water flow measured, balanced and proven to design, controls and BMS verified, and the system commissioned — with a documented, signed report for consultant and landlord sign-off.",
  },
  {
    icon: Settings,
    name: "AC Maintenance & Repair",
    href: "/ac-maintenance-dubai",
    description:
      "AC servicing, repair, coil & duct cleaning, gas top-up and emergency callouts for villas, apartments and businesses across Dubai and the UAE. Same-day and 24/7 emergency service.",
  },
  {
    icon: Wrench,
    name: "Annual Maintenance Contracts (AMC)",
    href: "/ac-amc-dubai",
    description:
      "Fixed-price annual maintenance contracts (AMC), reactive servicing, and emergency callouts. Scheduled preventive maintenance extends equipment life and protects warranties — residential and commercial.",
  },
];

// Gated: shown only once the page is published (src/data/new-pages.ts)
if (isPublished("kitchenExhaust")) {
  services.push({
    icon: Fan,
    name: "Kitchen Exhaust & Hood Cleaning",
    href: "/kitchen-exhaust-cleaning-dubai",
    description:
      "Hood, filter and grease-duct cleaning for restaurants and commercial kitchens, by AGEC's own trained team, with before-and-after photos and a service report.",
  });
}
if (isPublished("ducting")) {
  services.push({
    icon: Wind,
    name: "AC Ducting Installation & Fabrication",
    href: "/ac-ducting-installation-dubai",
    description:
      "GI and pre-insulated duct fabrication, SMACNA-based construction, leakage testing and duct modification for fit-outs.",
  });
}
if (isPublished("vrfMaintenance")) {
  services.push({
    icon: Wrench,
    name: "VRF Maintenance",
    href: "/vrf-maintenance-dubai",
    description:
      "Preventive maintenance, error-code diagnostics, AMC and 24/7 breakdown support for VRF/VRV systems, including Daikin, Trane, O General, Midea and LG.",
  });
}
if (isPublished("airBalancing")) {
  services.push({
    icon: Wind,
    name: "Air Balancing",
    href: "/air-balancing-dubai",
    description:
      "Airflow measured at every diffuser, grille, FCU and AHU, adjusted to design, with a balancing report for consultant approval.",
  });
}
if (isPublished("mep")) {
  services.push({
    icon: ClipboardCheck,
    name: "HVAC for MEP Projects",
    href: "/mep-contractors-dubai",
    description:
      "The HVAC package on MEP projects: design, installation and commissioning in-house, with the other trades' interfaces coordinated.",
  });
}

const steps = [
  { number: "01", name: "Consultation", description: "Understand the project scope and requirements" },
  { number: "02", name: "Design & Quote", description: "Heat load calculations, system design, transparent quote" },
  { number: "03", name: "Procurement", description: "Source manufacturer-rated equipment with proper warranties" },
  { number: "04", name: "Installation", description: "Qualified technicians, on schedule, to specification" },
  { number: "05", name: "Commissioning & Handover", description: "Tested, balanced, documented, and ready" },
];

export default function Services() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Breadcrumbs items={[{ name: "Services", href: "/services" }]} className="mb-6" />
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Services
          </p>
          <h1 className="mt-3 max-w-4xl font-heading text-5xl font-bold md:text-6xl">
            End-to-end HVAC services for every project type
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-text-muted">
            From heat load calculations and design through installation,
            commissioning, and long-term maintenance — AGEC delivers complete
            HVAC solutions.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-lg border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <service.icon className="h-16 w-16 text-primary" strokeWidth={1.5} />
                <h2 className="mt-5 font-heading text-2xl font-bold">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {service.description}
                </p>
                <span className="mt-5 inline-block text-sm font-medium text-primary">
                  Learn more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-bg-soft py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How We Work
          </p>
          <h2 className="mt-3 max-w-3xl font-heading text-4xl font-bold md:text-5xl">
            A clear process, from first call to final commissioning
          </h2>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {steps.map((step) => (
              <div key={step.number}>
                <span className="font-heading text-4xl font-bold text-primary">
                  {step.number}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold">
                  {step.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </div>
            ))}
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

      {/* Where we work */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Where we work
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            HVAC across Dubai and the UAE
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Based in Dubai and delivering across the Emirates. See the work and
            services for each area:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { href: "/hvac-contractor-sharjah", label: "HVAC Contractor in Sharjah" },
              { href: "/hvac-contractor-ajman", label: "HVAC Contractor in Ajman" },
              { href: "/hvac-contractor-abu-dhabi", label: "HVAC Contractor in Abu Dhabi" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-text hover:border-primary hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <JobPhoto
            src="/photos/rooftop/inverter-outdoor-ac-units-dubai-villa-rooftop.webp"
            alt="Inverter outdoor AC units on a Dubai villa rooftop"
            width={900}
            height={1600}
            className="mt-8 max-w-xs"
          />
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-4xl font-bold text-white">
            Not sure which service you need?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Tell us about your project and we&apos;ll recommend the right
            approach.
          </p>
          <Link
            href="/quote"
            className="mt-8 inline-block rounded-md bg-white px-8 py-4 font-medium text-primary hover:bg-white/90 transition-colors"
          >
            Get a Quote
          </Link>
          <div className="mt-4">
            <Link
              href="/contact"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              Or speak to an engineer &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
