import Link from "next/link";
import { isPublished } from "@/data/new-pages";
import { buildMetadata } from "@/lib/metadata";
import { PROJECTS_DELIVERED } from "@/lib/company";
import {
  Calculator,
  PenLine,
  Package,
  FileText,
  Users,
  ClipboardCheck,
} from "lucide-react";
import { ServiceDetailLayout } from "@/components/ServiceDetailLayout";
import { ProcessSteps, Checklist } from "@/components/ServiceSections";
import { getProjectBySlug } from "@/data/projects";

export const metadata = buildMetadata({
  title: "HVAC Design & Heat Load Calculation Dubai | AGEC",
  description:
    "HVAC system design, heat load calculations, duct sizing, and MEP coordination in Dubai. Engineering documentation from concept through construction.",
  path: "/services/hvac-design",
});

const linkClass = "text-primary underline underline-offset-2 hover:text-primary-dark";

const faq = [
  {
    q: "What is the difference between HVAC design and HVAC installation?",
    a: "Design is the engineering on paper: heat load calculations, system selection, duct and piping sizing, equipment schedules and drawings. Installation is building it on site and commissioning it. We do both, as separate services or as one package; this page covers the design.",
  },
  {
    q: "Can you design a system that another contractor will install?",
    a: "Yes. Our design packages are formatted for consultant review and contractor tendering, with manufacturer-neutral equipment schedules that list performance criteria and acceptable alternatives.",
  },
  {
    q: "How do you calculate the heat load?",
    a: "Room by room and as a block load, using HAP, Trace or equivalent software. Each space is modelled for orientation, glazing type and area, wall construction, occupancy schedules, lighting and equipment heat gains, at Dubai's peak ambient conditions, so equipment is matched to the actual load instead of a rule of thumb.",
  },
  {
    q: "How are the ducts sized?",
    a: "By the equal friction or static regain method, with the routing coordinated with the electrical, plumbing and fire protection services so the ducts fit the ceiling space and shafts.",
  },
  {
    q: "Can you review an existing HVAC design?",
    a: "Yes. We review existing designs for value engineering (reducing cost without losing performance) and give second opinions on equipment sizing or system selection from another contractor.",
  },
];

export default function HvacDesign() {
  const basil = getProjectBySlug("basil-mall-ajman");
  return (
    <ServiceDetailLayout
      relatedProjectSlugs={[
        "basil-mall-ajman",
        "mbz-ai-server-room-abu-dhabi",
        "zain-solution-data-center-abu-dhabi",
        "private-villa-sharjah-flagship",
      ]}
      slug="services/hvac-design"
      title="HVAC Design & Consultancy"
      heroImage="/projects/multiple-ahu-installation-hvac-design-dubai.jpg"
      heroImageAlt="Multiple air handling unit installation showing HVAC design and engineering scale at Dubai commercial project by AGEC"
      intro="HVAC design in Dubai: heat load calculations, system selection, duct and piping sizing, equipment schedules and construction drawings, delivered as a design package. Installing the system on site is a separate service, HVAC installation for projects."
      crossLink={
        <>
          Need the designed system installed and commissioned as well? See{" "}
          <Link href="/services/hvac-installation-dubai" className="font-semibold text-primary hover:underline">
            HVAC installation for projects
          </Link>{" "}
          &rarr;
        </>
      }
      overview={
        <>
          <p>
            Proper HVAC design is the difference between a system that performs
            efficiently for decades and one that struggles from day one. In
            Dubai, where cooling accounts for 60–70% of a building&apos;s energy
            consumption, design decisions made on paper directly impact operating
            costs, occupant comfort, and equipment lifespan.
          </p>
          <p>
            AGEC provides complete HVAC design services: heat load calculations
            using industry-standard software, system type selection, equipment
            specification, duct and piping layout, controls design, and
            construction documentation. We work on projects ranging from single
            villas to multi-floor commercial fit-outs, delivering design packages
            that meet consultant requirements and the project specification.
          </p>
          <p>
            Our design approach starts with accurate load calculations — not
            rules of thumb. We model each space considering orientation, glazing
            type and area, wall construction, occupancy schedules, lighting
            loads, and equipment heat gains. This produces equipment selections
            that match the actual load, avoiding the chronic oversizing that
            plagues the Dubai market and leads to short-cycling, humidity
            problems, and wasted capital expenditure.
          </p>
          {isPublished("mep") && (
            <p>
              Where design is part of a wider package, see how we run{" "}
              <Link
                href="/mep-contractors-dubai"
                className="text-primary underline underline-offset-2 hover:text-primary-dark"
              >
                the HVAC package on MEP projects
              </Link>{" "}
              with the other trades&apos; interfaces coordinated.
            </p>
          )}
        </>
      }
      whenYouNeedIt={[
        "New construction projects requiring HVAC design from scratch",
        "Commercial fit-out or tenant improvement projects needing system design within an existing building",
        "Renovation or system upgrade projects where the existing design is outdated or inadequate",
        "Value engineering — reviewing an existing HVAC design to reduce cost without sacrificing performance",
        "Second opinion on equipment sizing or system selection from another contractor",
      ]}
      whatWeDo={[
        {
          icon: Calculator,
          name: "Heat Load Calculations",
          description:
            "Room-by-room and block load calculations using HAP, Trace, or equivalent software. Accounts for Dubai's peak ambient conditions, solar exposure, and internal gains.",
        },
        {
          icon: PenLine,
          name: "Duct & Piping Design",
          description:
            "Duct sizing by equal friction or static regain method, piping layout with hydraulic calculations, and routing coordination with other MEP disciplines.",
        },
        {
          icon: Package,
          name: "Equipment Specification",
          description:
            "Manufacturer-neutral equipment schedules with performance criteria, electrical data, physical dimensions, and acceptable alternatives.",
        },
        {
          icon: FileText,
          name: "Construction Documentation",
          description:
            "AutoCAD and Revit deliverables including floor plans, sections, details, equipment schedules, and specifications for tender and construction.",
        },
        {
          icon: Users,
          name: "MEP Coordination",
          description:
            "Coordination with electrical, plumbing, and fire protection disciplines to resolve routing conflicts and ensure adequate ceiling space and shaft sizing.",
        },
        {
          icon: ClipboardCheck,
          name: "Code Compliance Review",
          description:
            "Verification against ASHRAE standards, the project specification, and the green-building requirements that apply to the project.",
        },
      ]}
      faq={faq}
      extraSection={
        <>
          <ProcessSteps
            id="design-process"
            heading="How an HVAC design runs"
            steps={[
              { name: "Brief and drawings", detail: "We review the architectural drawings, the use of each space and the project specification." },
              { name: "Heat load calculations", detail: "Room-by-room and block loads in HAP, Trace or equivalent software, at Dubai's peak ambient conditions." },
              { name: "System selection", detail: "Choosing the system type for the building, for example DX, VRF or chilled water, sized to the calculated load." },
              { name: "Duct and piping design", detail: "Duct sizing by equal friction or static regain, piping layout with hydraulic calculations." },
              { name: "MEP coordination", detail: "Routing coordinated with the electrical, plumbing and fire protection services, with ceiling space and shaft sizes checked." },
              { name: "Documentation", detail: "Equipment schedules, specifications and AutoCAD or Revit drawings, formatted for consultant review and tender." },
            ]}
          />
          <Checklist
            id="design-deliverables"
            soft
            heading="What you receive"
            items={[
              "Heat load calculations, room by room and as a block load, with the assumptions documented",
              "Duct and piping layouts, sized by calculation",
              "Manufacturer-neutral equipment schedules: performance criteria, electrical data, physical dimensions and acceptable alternatives",
              "Construction drawings (floor plans, sections, details) and specifications for tender and construction",
              "A check of the design against ASHRAE standards, the project specification and the green-building requirements that apply",
            ]}
          />
          {basil && !basil.draft && (
            <Checklist
              id="design-example"
              heading={`Design in practice: ${basil.name}`}
              intro={
                <>
                  Design decisions behind a 224 TR VRF installation, from our{" "}
                  <Link href={`/projects/${basil.slug}`} className={linkClass}>
                    {basil.name} case study
                  </Link>
                  :
                </>
              }
              items={[
                "The VRF equipment configuration was optimised and a 135% combination ratio (224 TR indoor on approx. 166 TR outdoor) was coordinated with LG and signed off by them.",
                "The configuration was coordinated against the 200 kW electrical supply, compared with 260 kW at 100% combination; the system operates within the 200 kW allocation.",
                "The piping design was evaluated for the 75 m refrigerant route, and Refnet positions were optimised for site conditions.",
              ]}
            />
          )}
        </>
      }
      whyAgec={[
        `Design based on calculated loads with documented assumptions — ${PROJECTS_DELIVERED} projects designed and delivered across the UAE`,
        "Engineers who also install and commission systems, bringing practical construction knowledge into the design phase",
        "ASHRAE 111, SMACNA, and CIBSE compliant design documentation",
        "Design packages formatted for consultant review, authority submissions made by the consultant, and contractor tendering",
      ]}
    />
  );
}
