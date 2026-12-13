import Link from "next/link";
import { isPublished } from "@/data/new-pages";
import { buildMetadata } from "@/lib/metadata";
import { PROJECTS_DELIVERED } from "@/lib/company";
import {
  PenLine,
  Fan,
  Ruler,
  Gauge,
  FileText,
  Zap,
} from "lucide-react";
import { ServiceDetailLayout } from "@/components/ServiceDetailLayout";
import { IaqSection } from "@/components/IaqSection";
import { FahuMaintenanceSection } from "@/components/FahuMaintenanceSection";
import { JobPhoto } from "@/components/JobPhoto";

export const metadata = buildMetadata({
  title: "Fresh Air, FAHU & Ventilation Systems Dubai | AGEC",
  description:
    "Ventilation in Dubai: FAHU and fresh-air systems, designed and balanced. Indoor air quality in Dubai: we test CO₂ and airflow, find the cause and fix it.",
  path: "/services/ventilation-fresh-air",
});

export default function VentilationFreshAir() {
  return (
    <ServiceDetailLayout
      extraSection={
        <>
          <FahuMaintenanceSection />
          <IaqSection />
        </>
      }
      slug="services/ventilation-fresh-air"
      title="Fresh Air Ventilation & CO₂ Testing"
      h1="Ventilation in Dubai: Fresh Air, FAHU and Indoor Air Quality Testing"
      heroImage="/projects/fresh-air-handling-unit-fahu-dubai-agec.jpg"
      heroImageAlt="Fresh Air Handling Unit (FAHU) installation by AGEC in Dubai commercial project"
      intro="Mechanical ventilation, fresh air handling, and exhaust systems engineered for Dubai's climate and indoor air quality requirements."
      overview={
        <>
          <p>
            Dubai&apos;s sealed, air-conditioned buildings create a specific
            ventilation challenge: without engineered fresh air supply, indoor
            air quality deteriorates rapidly. CO₂ levels rise, humidity becomes
            difficult to control, and occupants experience discomfort and reduced
            productivity. Mechanical ventilation systems solve this by
            introducing controlled quantities of filtered, treated outdoor air
            while exhausting stale air.
          </p>
          <p>
            The engineering challenge in Dubai is that outdoor air arrives at
            45°C+ and high humidity for much of the year. Introducing untreated
            fresh air directly into a space would overload the cooling system and
            create condensation problems. Fresh Air Handling Units (FAHUs) with
            proper cooling coils, filtration, and humidity control are essential
            for delivering ventilation air at acceptable conditions.
          </p>
          <p>
            AGEC designs and installs complete ventilation systems: fresh air
            supply, general exhaust, kitchen exhaust, toilet exhaust, parking
            garage ventilation, and smoke management systems. We size ductwork
            for proper velocity and pressure drop, select fans for the calculated
            system resistance, and balance every branch to deliver the specified
            airflow. All systems are designed to ASHRAE 62.1 and to the
            requirements that apply to the building.
          </p>
          {isPublished("kitchenExhaust") && (
            <p>
              Commercial kitchens need their exhaust kept clean as well as balanced: see our{" "}
              <Link
                href="/kitchen-exhaust-cleaning-dubai"
                className="text-primary underline underline-offset-2 hover:text-primary-dark"
              >
                kitchen exhaust and hood cleaning
              </Link>
              .
            </p>
          )}
          {isPublished("ducting") && (
            <p>
              Ventilation depends on well-built ducts, so read about our{" "}
              <Link
                href="/ac-ducting-installation-dubai"
                className="text-primary underline underline-offset-2 hover:text-primary-dark"
              >
                ducting installation
              </Link>{" "}
              and duct fabrication in GI and pre-insulated panel.
            </p>
          )}
          <JobPhoto
            src="/photos/projects/palm-jumeirah-inspection/fresh-air-handling-unit-roof-palm-jumeirah-villa.webp"
            alt="Fresh air handling unit on a villa roof on Palm Jumeirah, with corrosion on the base frame and lower panels"
            width={506}
            height={900}
            className="max-w-xs"
            caption={
              <>
                A FAHU on a villa roof, with corrosion on the base frame and lower panels, found during our{" "}
                <Link
                  href="/projects/hvac-inspection-villa-palm-jumeirah"
                  className="text-primary underline underline-offset-2 hover:text-primary-dark"
                >
                  HVAC condition survey of a villa on Palm Jumeirah
                </Link>
                .
              </>
            }
          />
        </>
      }
      whenYouNeedIt={[
        "New building construction requiring complete fresh air and exhaust design",
        "Commercial kitchens needing make-up air systems and grease exhaust",
        "Basement parking garages requiring CO monitoring and ventilation",
        "Office fit-outs where fresh air supply is insufficient or poorly distributed",
        "Spaces with indoor air quality complaints — high CO₂, odor, or humidity issues",
        "Buildings requiring smoke ventilation or stair pressurization systems",
      ]}
      whatWeDo={[
        {
          icon: PenLine,
          name: "Ventilation Design",
          description:
            "Fresh air quantity calculations per ASHRAE 62.1, exhaust system sizing, and ductwork layout with proper velocity and pressure drop analysis.",
        },
        {
          icon: Fan,
          name: "FAHU Installation",
          description:
            "Fresh Air Handling Unit selection, installation, and piping — including cooling coils, filters, and condensate drainage for Dubai's high-humidity outdoor air.",
        },
        {
          icon: Ruler,
          name: "Ductwork & Distribution",
          description:
            "Galvanized steel and pre-insulated duct fabrication and installation, diffuser and grille selection, and proper insulation to prevent condensation.",
        },
        {
          icon: Gauge,
          name: "Air Balancing",
          description:
            "Systematic measurement and adjustment of airflow at every branch, diffuser, and grille to match design specifications using calibrated instruments.",
        },
        {
          icon: FileText,
          name: "Code Compliance",
          description:
            "Design documentation to ASHRAE and the project specification for ventilation, exhaust, and smoke management systems, ready for the consultant's submissions.",
        },
        {
          icon: Zap,
          name: "Energy Recovery",
          description:
            "Heat recovery wheel and plate heat exchanger systems that pre-cool incoming fresh air using exhaust air — reducing cooling energy by up to 40%.",
        },
      ]}
      whyAgec={[
        "Ventilation designs based on calculated outdoor air requirements, not arbitrary air change rates",
        `${PROJECTS_DELIVERED} HVAC projects across the UAE — restaurants, gyms, data centers, and commercial buildings`,
        "ASHRAE 111 and SMACNA compliant ductwork installation and air balancing practices",
        "Full design and test documentation for consultant sign-off",
      ]}
      faq={[
        {
          q: "Why are CO₂ levels rising in my office?",
          a: "CO₂ builds up when the fresh-air supply can't keep pace with the number of people in the space. Common reasons are an undersized or unbalanced fresh-air system, a fresh air handling unit not delivering its design airflow, closed or obstructed intake dampers, or air that is recirculated without enough outdoor air added. We measure CO₂ and the actual outdoor-air quantity to identify which applies.",
        },
        {
          q: "What causes poor fresh-air circulation?",
          a: "Usually ductwork that was never balanced to its design figures, a fresh-air fan or FAHU that wasn't commissioned, clogged filters, blocked diffusers or grilles, or simply no dedicated fresh-air provision for the occupancy. We trace the air path from intake to each room to find the restriction.",
        },
        {
          q: "How do you measure fresh air and CO₂?",
          a: "With calibrated instruments — CO₂ meters for the space, and an anemometer or flow hood to measure airflow at intakes, diffusers and grilles. We compare the delivered outdoor air against the ASHRAE 62.1 requirement for the room's use and occupancy.",
        },
        {
          q: "What does the fresh-air assessment report contain?",
          a: "Measured airflow by area, CO₂ readings, a comparison against the design and the applicable standard, the likely cause of any shortfall, and the recommended corrective actions — so you have a documented basis for the fix and for consultant or landlord sign-off.",
        },
      ]}
      relatedProjectSlugs={[
        "cultural-center-al-barsha",
        "pure-gym-al-barsha",
        "ave-restaurant-business-bay",
      ]}
    />
  );
}
