import { buildMetadata } from "@/lib/metadata";
import { PROJECTS_DELIVERED } from "@/lib/company";
import {
  PenLine,
  Package,
  Wrench,
  Settings,
  ClipboardCheck,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { ServiceDetailLayout } from "@/components/ServiceDetailLayout";
import { getProjectBySlug } from "@/data/projects";
import { VRF_AMC_LINE } from "@/data/prices";
import { ProcessSteps, Checklist } from "@/components/ServiceSections";

export const metadata = buildMetadata({
  title: "VRF Installation in Dubai | VRV Design & Supply | AGEC",
  description:
    "VRF installation in Dubai: design, supply and installation of VRF/VRV systems for villas, offices and buildings, commissioned before handover.",
  path: "/services/vrf-vrv-systems",
});

const linkClass = "text-primary underline underline-offset-2 hover:text-primary-dark";

const faq = [
  {
    q: "Is this page about VRF maintenance?",
    a: `No. This page covers designing and installing a new VRF or VRV system. For a system that is already installed (servicing, error codes, breakdowns and maintenance contracts) see VRF maintenance in Dubai. VRF maintenance is priced per indoor unit: ${VRF_AMC_LINE}.`,
  },
  {
    q: "How long does a VRF installation take?",
    a: "A VRF villa typically takes 3 to 6 weeks, excluding approvals, which take 1 to 4 weeks depending on the authority. The first fix (refrigerant piping, drain and cabling before ceilings close) is the longest stage at 2 to 3 weeks.",
  },
  {
    q: "Which VRF brands do you install?",
    a: "We install VRF and VRV systems from manufacturers including Daikin, Mitsubishi Electric and Carrier, selected for the project's requirements and budget. The 224 TR system at Basil Mall, Ajman is an LG VRF installation.",
  },
  {
    q: "How do you test the refrigerant piping?",
    a: "The piping is brazed with nitrogen purging, then nitrogen pressure tested and held for 24 hours, and evacuated to below 500 microns before the system is charged to the manufacturer's specification.",
  },
  {
    q: "Can the indoor units add up to more than the outdoor capacity?",
    a: "Yes, where the manufacturer signs off the combination. At Basil Mall the connected indoor units total 224 TR on approx. 166 TR of outdoor capacity, a 135% combination ratio signed off by LG, because not every zone of a mall needs full cooling at the same time.",
  },
];

export default function VrfVrvSystems() {
  // Case studies referenced in the maintenance section. Names and capacities come from the case-study data.
  const mamzar = getProjectBySlug("vrf-villa-al-mamzar-dubai");
  const basil = getProjectBySlug("basil-mall-ajman");

  return (
    <ServiceDetailLayout
      slug="services/vrf-vrv-systems"
      ctaBar
      title="VRF / VRV Systems"
      h1="VRF Installation in Dubai"
      heroImage="/projects/daikin-vrv-x-business-bay-dubai-rooftop-installation.jpg"
      heroImageAlt="Daikin VRV-X variable refrigerant volume system installation on rooftop in Business Bay Dubai by AGEC"
      intro="VRF and VRV design and installation for new systems in villas, offices and buildings: refrigerant piping design, equipment selection, installation and a commissioned handover. This page is for new systems; a system that is already installed is covered by VRF maintenance."
      crossLink={
        <>
          Already have a VRF system that needs servicing or repair? See{" "}
          <Link href="/vrf-maintenance-dubai" className="font-semibold text-primary hover:underline">
            VRF maintenance
          </Link>{" "}
          &rarr;
        </>
      }
      overview={
        <>
          <p>
            Variable Refrigerant Flow (VRF) systems — also known as Variable
            Refrigerant Volume (VRV) — are the most advanced approach to
            multi-zone air conditioning. Unlike conventional systems that operate
            at fixed capacity, VRF technology modulates compressor speed and
            refrigerant flow to match the exact cooling demand across multiple
            indoor zones simultaneously.
          </p>
          <p>
            In Dubai&apos;s climate, where cooling loads fluctuate significantly
            between perimeter and interior zones, VRF systems deliver measurable
            efficiency gains. Each indoor unit operates independently, allowing
            precise temperature control — a boardroom, a server room, and an
            open-plan office can all maintain different setpoints from a single
            outdoor unit.
          </p>
          <p>
            AGEC designs and installs VRF systems from major manufacturers
            including Daikin, Mitsubishi Electric, and Carrier. We handle the
            full engineering scope: refrigerant piping layout, branch selector
            sizing, control system programming, and final commissioning with
            capacity verification. For heat recovery applications, we specify
            3-pipe VRF systems that can simultaneously cool one zone while
            heating another — common in buildings with mixed-use floors or
            north/south exposure variation.
          </p>
        </>
      }
      whenYouNeedIt={[
        "Multi-story office buildings requiring independent zone control",
        "Luxury villas with multiple living areas and bedrooms at different setpoints",
        "Retail spaces with varying occupancy and solar exposure throughout the day",
        "Hotels and serviced apartments requiring individual room temperature control",
        "Renovation projects where ductwork space is limited or unavailable",
        "Mixed-use buildings with simultaneous heating and cooling requirements",
      ]}
      whatWeDo={[
        {
          icon: PenLine,
          name: "System Design & Engineering",
          description:
            "Refrigerant piping layout, branch selector sizing, and capacity calculations for Dubai's peak cooling loads. Full design documentation for consultant approval.",
        },
        {
          icon: Package,
          name: "Equipment Selection",
          description:
            "Manufacturer-neutral selection from Daikin, Mitsubishi Electric, Carrier, and other tier-one brands based on project requirements and budget.",
        },
        {
          icon: Wrench,
          name: "Installation & Piping",
          description:
            "Brazed copper piping with nitrogen purging, standing vacuum tests, electronic leak detection, and refrigerant charging to manufacturer specifications.",
        },
        {
          icon: Settings,
          name: "Controls & Integration",
          description:
            "Zone controllers, centralized management systems, BMS integration, scheduling, and remote monitoring setup.",
        },
        {
          icon: ClipboardCheck,
          name: "Commissioning & Handover",
          description:
            "Full capacity testing per zone, refrigerant charge verification, airflow balancing, and comprehensive handover documentation.",
        },
        {
          icon: Shield,
          name: "Warranty & Support",
          description:
            "Manufacturer-backed warranties with AGEC as the installation partner on record. AMC options available from day one.",
        },
      ]}
      whyAgec={[
        `Engineers experienced with Daikin, Mitsubishi Electric and Carrier VRF/VRV — including a ${getProjectBySlug("basil-mall-ajman")?.facts.capacity ?? "224 TR"} VRF system at Basil Mall, Ajman`,
        `${PROJECTS_DELIVERED} HVAC projects delivered across Dubai, Sharjah, Ajman and Abu Dhabi`,
        "ASHRAE 111 and SMACNA compliant installation and commissioning practices",
        "Proper refrigerant piping: nitrogen-purged brazing, standing vacuum tests, and electronic leak detection on every joint",
      ]}
      faq={faq}
      relatedProjectSlugs={["basil-mall-ajman", "vrf-villa-al-mamzar-dubai"]}
      extraSection={
        <>
          {/* PROCESS (stage durations from the owner-confirmed timeline on /services/hvac-installation-dubai) */}
          <ProcessSteps
            id="vrf-installation-process"
            heading="How a VRF installation runs"
            intro="The same stages on every job, from the heat load to the handover. Durations are typical for a VRF villa."
            steps={[
              { name: "Site survey and heat load", detail: "Review the drawings and the room-by-room heat load.", duration: "1–2 days" },
              { name: "Design, drawings and quotation", detail: "Equipment selection, refrigerant piping and branch layout, and a written quote.", duration: "2–5 working days" },
              { name: "Approvals and NOCs (where needed)", detail: "We prepare the drawings and submit and follow up on approvals.", duration: "1–4 weeks, depending on the authority" },
              { name: "First fix", detail: "The concealed work: refrigerant piping, drain and cabling, before ceilings close.", duration: "2–3 weeks for a VRF villa" },
              { name: "Second fix", detail: "Indoor and outdoor units, grilles and controllers.", duration: "2–5 days" },
              { name: "Pressure test and vacuum", detail: "Nitrogen pressure test of the refrigerant piping, then vacuum to below 500 microns before charging.", duration: "1–2 days, including the 24-hour hold" },
              { name: "Commissioning and balancing", detail: "Airflow, temperatures, pressures, amps and controls checked against the design.", duration: "1–2 days" },
              { name: "Handover", detail: "Walk-through, controller operation, warranty documents and the commissioning sheet.", duration: "Same day" },
            ]}
            note="A VRF villa typically takes 3 to 6 weeks in total, excluding approvals."
          />

          {/* HANDOVER (from the handover FAQ on /services/hvac-installation-dubai) */}
          <Checklist
            id="vrf-handover"
            soft
            heading="What you receive at handover"
            items={[
              "A commissioned system, with airflow, temperatures, pressures, amps and controls checked against the design",
              "A walk-through with you and how to operate the controllers",
              "The warranty documents",
              "The commissioning sheet: supply and return air temperatures, pressures, amps and voltage",
              "Equipment details and as-built information, so a consultant or a future maintainer knows exactly what was installed",
            ]}
          />

          {/* DESIGN EXAMPLE (facts from the Basil Mall case study) */}
          {basil && !basil.draft && (
            <Checklist
              id="vrf-design-example"
              heading={`VRF design in practice: ${basil.name}`}
              intro={
                <>
                  An example of the design decisions behind a VRF installation, from our{" "}
                  <Link href={`/projects/${basil.slug}`} className={linkClass}>
                    {basil.name} case study
                  </Link>
                  :
                </>
              }
              items={[
                "224 TR of connected indoor capacity on approx. 166 TR of outdoor capacity: a 135% combination ratio, coordinated with LG and signed off by them, sized for the diversity of a mall where not every zone needs full cooling at once.",
                "The electrical supply was the tight point: 200 kW available, against 260 kW at 100% combination. The system was commissioned and operates within the 200 kW allocation.",
                "The longest refrigerant piping route is 75 m, and Refnet positions were optimised to suit restricted site conditions.",
              ]}
            />
          )}

          {/* VRF & FCU MAINTENANCE */}
          <section id="vrf-fcu-maintenance" className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                VRF &amp; FCU Maintenance
              </h2>
              <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-text-muted">
                <p>
                  VRF maintenance in Dubai is part of the same engineering team&apos;s
                  scope. VRF/VRV systems, fan coil units (FCUs) and the rest of
                  your HVAC plant can sit under one annual maintenance contract:
                  scheduled visits covering filter and coil cleaning, drain
                  flushing, refrigerant pressure checks, electrical and control
                  checks and a performance test, plus a service report with
                  photos after every visit. Filters on FCUs and indoor units are
                  cleaned quarterly under the AMC.
                </p>
                <p>
                  For offices, retail and whole buildings, see{" "}
                  <Link href="/ac-amc-dubai#commercial-amc" className={linkClass}>
                    commercial and building AMC (HVAC maintenance)
                  </Link>
                  .
                </p>
                {/* TODO(owner): a VRF-specific PPM checklist (outdoor unit, branch/BS boxes, controllers), if you want it listed. None is stated on the site, so none is shown. */}
              </div>

              <h3 className="mt-10 font-heading text-xl font-semibold">
                VRF projects across the UAE
              </h3>
              <ul className="mt-4 max-w-3xl space-y-3 text-text-muted">
                {mamzar && !mamzar.draft && (
                  <li>
                    <Link href={`/projects/${mamzar.slug}`} className={linkClass}>
                      {mamzar.name}
                    </Link>{" "}
                    — a private villa in {mamzar.location.emirate}: HVAC
                    installation and commissioning with a {mamzar.facts.capacity} VRF
                    system.
                  </li>
                )}
                {basil && !basil.draft && (
                  <li>
                    <Link href={`/projects/${basil.slug}`} className={linkClass}>
                      {basil.name}
                    </Link>{" "}
                    — a {basil.facts.capacity} VRF installation for a commercial mall in{" "}
                    {basil.location.emirate}, UAE.
                  </li>
                )}
              </ul>
            </div>
          </section>
        </>
      }
    />
  );
}
