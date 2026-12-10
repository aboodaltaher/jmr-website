// Single source for the projects shown on /projects and their case-study pages
// at /projects/[slug].
//
// RULES: name, category, systemSummary, location, systemType and capacity are
// published facts. `overview` and `scope` describe the work in GENERAL, truthful
// terms for the known system type — no invented metrics, dates, named challenges
// or results.
//
// Owner-supplied specifics live in the optional `facts` object (CaseStudyFacts).
// Every field is optional and a section renders ONLY when its field is filled.
// Never fill a field with anything the owner has not confirmed. The fill-in sheet
// for all 13 case studies is docs/case-study-facts-template.md.
//
// Photos: either list them in facts.photos (src under /public + alt text), or drop
// images into public/projects/{slug}/ and the page picks them up
// (src/lib/project-photos.ts). With no photos the gallery is not shown.

export type ProjectCategory = "Residential" | "Commercial" | "Data Center";

/** Owner-supplied case-study facts. Leave a field out until the owner confirms it. */
export interface CaseStudyFacts {
  /** Year completed, e.g. "2025". */
  year?: string;
  /** Overrides the published system type when the owner gives a more exact one, e.g. "Daikin VRV IV". */
  systemType?: string;
  /** Installed capacity with unit, e.g. "109 TR" or "350 kW". */
  capacity?: string;
  /** e.g. "12 outdoor units, 48 indoor units". */
  unitsInstalled?: string;
  /** The owner's own scope description (shown above the general scope list). */
  scope?: string;
  /** The main site or design challenge. */
  challenge?: string;
  /** How it was solved: key design and installation decisions. */
  solution?: string;
  /** A measured result, e.g. commissioning figures. Only real measurements. */
  measuredResult?: string;
  /** Owned photos with permission: src under /public and descriptive alt text. */
  photos?: { src: string; alt: string; /** Shown under the photo. */ caption?: string; /** "contain" shows the whole photo (portrait nameplates, instrument readings). Default "cover". */ fit?: "cover" | "contain"; /** Intrinsic size in px; when given, the img gets width/height attributes. */ width?: number; height?: number }[];
  /** e.g. "Private villa", "Retail mall". */
  clientType?: string;

  // ----- Richer, reusable sections. Optional: each renders only when filled. Any project can use them. -----
  /** Short intro paragraphs shown under "Project overview" (replaces the general `overview` text). */
  intro?: string[];
  /** Static stat cards, e.g. { value: "224 TR", label: "Connected indoor capacity" }. No counters or animation. */
  highlights?: { value: string; label: string }[];
  /**
   * A side-by-side comparison, e.g. an electrical requirement against the available supply.
   * `items` are the compared figures; `difference` is the gap between them; `note` explains how to read it.
   */
  comparison?: {
    title: string;
    items: { label: string; value: string }[];
    difference: { label: string; value: string };
    note?: string;
  };
  /** Challenge cards: a title and the confirmed facts behind it. */
  challenges?: { title: string; points: string[] }[];
  /** What was done about them, as a list. */
  solutions?: string[];
  /** The confirmed outcome in words (use `measuredResult` instead when there is a real measurement). */
  outcome?: string;
  /**
   * Extra narrative sections with their own headings, shown after the challenge: a heading, optional
   * paragraphs, and optional titled groups of bullet points.
   */
  sections?: {
    heading: string;
    paragraphs?: string[];
    /** A point is plain text, or text followed by one inline link (e.g. to a service page). */
    groups?: { title: string; points: (string | { text: string; link: { label: string; href: string } })[] }[];
    /** Optional table, e.g. unit-by-unit findings: column headings and rows of cells. */
    table?: { columns: string[]; rows: string[][] };
  }[];
  /** Replaces the closing call to action (heading + button) and adds a WhatsApp button. `relatedNote` is the line under "Related services". */
  cta?: { heading: string; label: string; href: string; relatedNote?: string };
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** Short scope/system line already published on the site. */
  systemSummary: string;
  location: {
    area?: string;
    emirate?: string;
    label: string;
  };
  /** When false, a full case-study page renders and is listed in the sitemap. */
  draft: boolean;
  /** Content-last-changed date, YYYY-MM-DD. Feeds the sitemap's <lastmod>. */
  updatedAt: string;
  /** Date the case-study page was first published, YYYY-MM-DD. Feeds JSON-LD datePublished. NOT the project date. */
  publishedAt: string;
  /** Optional H1 for the case-study page; defaults to `name`. */
  h1?: string;
  /** <title> and og:title for the case-study page (max 60 chars; keeps the location). */
  metaTitle: string;
  /** Meta + og description for the case-study page (aim 140–155 chars). */
  metaDescription: string;

  // ----- Case-study content -----
  /** One-line project type, e.g. "Commercial HVAC installation". */
  projectType?: string;
  /** System type/capacity, e.g. "224 TR VRF". */
  systemType?: string;
  /** General, truthful overview grounded in the published facts. */
  overview?: string;
  /** Scope of work (general for the system type). */
  scope?: string[];

  /** Owner-supplied facts. All optional; each renders only when filled. */
  facts: CaseStudyFacts;
  /** Related service pages (links). */
  relatedServices: { name: string; href: string }[];
}

/** A record below provides the published facts; facts and relatedServices are filled in by withDefaults. */
type BaseProject = Omit<Project, "facts" | "relatedServices"> & Partial<Pick<Project, "facts" | "relatedServices">>;

const SVC = {
  vrf: { name: "VRF system installation", href: "/services/vrf-vrv-systems" },
  dx: { name: "DX units", href: "/services/dx-units" },
  install: { name: "HVAC installation for projects", href: "/services/hvac-installation-dubai" },
  design: { name: "HVAC design & consultancy", href: "/services/hvac-design" },
  tab: { name: "TAB and commissioning", href: "/services/tab-testing-adjusting-balancing-dubai" },
  commissioning: { name: "TAB and commissioning", href: "/services/tab-testing-adjusting-balancing-dubai" },
  ajman: { name: "HVAC contractor in Ajman", href: "/hvac-contractor-ajman" },
  vent: { name: "Ventilation & fresh air", href: "/services/ventilation-fresh-air" },
  amc: { name: "AC maintenance contracts", href: "/ac-amc-dubai" },
};

/**
 * Per-slug facts ALREADY published on the site (client type, capacity) and the matching
 * service pages. Nothing else is filled: the remaining CaseStudyFacts fields stay empty until
 * the owner supplies them.
 */
const known: Record<string, { facts?: CaseStudyFacts; relatedServices: Project["relatedServices"] }> = {
  "vrf-villa-al-mamzar-dubai": { facts: { clientType: "Private villa", capacity: "109 TR" }, relatedServices: [SVC.vrf, SVC.install, SVC.amc] },
  "basil-mall-ajman": { facts: { clientType: "Commercial — retail mall", capacity: "224 TR" }, relatedServices: [SVC.vrf, SVC.design, SVC.commissioning, SVC.ajman] },
  "private-g4-building-dubai": { facts: { clientType: "Private residential building", capacity: "148 TR" }, relatedServices: [SVC.dx, SVC.install, SVC.amc] },
  "double-twin-villa-sharjah": { facts: { clientType: "Villa development", capacity: "60 TR" }, relatedServices: [SVC.dx, SVC.install, SVC.amc] },
  "g1r-villa-dubai": { facts: { capacity: "45 TR" }, relatedServices: [SVC.dx, SVC.install, SVC.amc] },
  "villa-al-barsha-dubai": { facts: { capacity: "140 TR" }, relatedServices: [SVC.dx, SVC.install, SVC.amc] },
  "18-villas-community": { facts: { clientType: "Community development" }, relatedServices: [SVC.install, SVC.dx, SVC.amc] },
  "private-villa-sharjah-flagship": { facts: { clientType: "Private villa" }, relatedServices: [SVC.design, SVC.install, SVC.amc] },
  "mbz-ai-server-room-abu-dhabi": { facts: { clientType: "AI server room" }, relatedServices: [SVC.design, SVC.install, SVC.amc] },
  "pure-gym-al-barsha": { facts: { clientType: "Commercial — fitness" }, relatedServices: [SVC.vent, SVC.install, SVC.tab] },
  "ave-restaurant-business-bay": { facts: { clientType: "Commercial — restaurant" }, relatedServices: [SVC.vent, SVC.install, SVC.tab] },
  "zain-solution-data-center-abu-dhabi": { facts: { clientType: "Data centre" }, relatedServices: [SVC.design, SVC.vent, SVC.amc] },
  "cultural-center-al-barsha": { facts: { clientType: "Public cultural facility" }, relatedServices: [SVC.install, SVC.vent, SVC.tab] },
};

function withDefaults(p: BaseProject): Project {
  const k = known[p.slug];
  return {
    ...p,
    facts: { ...k?.facts, ...p.facts },
    relatedServices: p.relatedServices ?? k?.relatedServices ?? [SVC.install, SVC.amc],
  };
}

const base: BaseProject[] = [
  {
    slug: "vrf-villa-al-mamzar-dubai",
    name: "Villa, Al Mamzar",
    category: "Residential",
    systemSummary: "HVAC Installation & Commissioning, 109 Ton VRF System",
    location: { area: "Al Mamzar", emirate: "Dubai", label: "Al Mamzar, Dubai" },
    draft: false,
    updatedAt: "2026-11-13",
    publishedAt: "2026-11-13",
    metaTitle: "Villa Al Mamzar — 109 TR VRF HVAC Case Study | AGEC",
    metaDescription:
      "109 TR VRF HVAC installation for a villa in Al Mamzar, Dubai — zoned controls, commissioned to design conditions. Get a quote for a similar job.",
    projectType: "Residential HVAC installation",
    systemType: "109 TR VRF",
    overview:
      "HVAC installation and commissioning of a 109-ton VRF system for a private villa in Al Mamzar, Dubai. A VRF system suits a large multi-level villa, giving each room and floor independent, efficient temperature control from a shared system.",
    scope: [
      "VRF outdoor and indoor unit installation",
      "Refrigerant pipework and branch selectors",
      "Zoning and controls setup",
      "Testing and commissioning to design conditions",
    ],
  },
  {
    slug: "basil-mall-ajman",
    name: "Basil Mall, Ajman",
    h1: "Basil Mall, Ajman: 224 TR LG VRF Installation",
    category: "Commercial",
    systemSummary: "HVAC Installation & Commissioning, 224 Ton VRF System",
    location: { emirate: "Ajman", label: "Ajman, UAE" },
    draft: false,
    updatedAt: "2026-11-20",
    publishedAt: "2026-11-04",
    metaTitle: "Basil Mall Ajman | 224 TR LG VRF Project – AGEC",
    metaDescription:
      "How AGEC delivered a 224 TR LG VRF system at Basil Mall, Ajman — 135% manufacturer-approved combination, 75 m piping, operating within a 200 kW supply.",
    projectType: "Commercial HVAC installation & commissioning",
    systemType: "224 TR VRF",
    scope: [
      "VRF outdoor and indoor unit installation",
      "Refrigerant pipework and Refnet installation",
      "Testing and commissioning",
    ],
    // Facts below are the owner's (20 Nov 2026). Year, unit counts and photos were NOT provided: leave them out.
    facts: {
      systemType: "LG VRF",
      intro: [
        "AGEC delivered the LG VRF installation at Basil Mall, a commercial retail mall in Ajman, UAE. The system has 224 TR of connected indoor capacity and approx. 166 TR of outdoor capacity.",
        "A 135% combination ratio means the connected indoor units total 224 TR on approx. 166 TR of outdoor capacity — sized for real diversity in a mall, where not every zone needs full cooling at the same time. LG reviewed and approved the 135% ratio.",
        "The tight point was the electrical supply: 200 kW was available, against 260 kW at 100% combination. The system was commissioned and operates within the 200 kW electrical allocation.",
      ],
      // TODO(owner): the outdoor capacity is DERIVED (224 TR / 135% = approx. 166 TR). Confirm the exact outdoor model
      // capacity and replace "approx. 166 TR" (here, in the intro and in the first challenge) with the real figure.
      highlights: [
        { value: "224 TR", label: "Connected indoor capacity" },
        { value: "approx. 166 TR", label: "Outdoor capacity" },
        { value: "135%", label: "Combination ratio (manufacturer-approved)" },
        { value: "75 m", label: "Longest piping route" },
        { value: "200 kW", label: "Available electrical supply" },
        { value: "LG VRF", label: "System" },
      ],
      comparison: {
        title: "Electrical comparison",
        items: [
          { label: "Requirement at 100% combination", value: "260 kW" },
          { label: "Available electrical capacity", value: "200 kW" },
        ],
        difference: { label: "Gap", value: "60 kW" },
        note: "The 60 kW is the difference between the reference requirement and the available allocation, not a measured reduction in operating consumption.",
      },
      challenges: [
        { title: "Limited electrical capacity", points: ["200 kW available, against 260 kW required at 100% combination."] },
        { title: "High combination ratio", points: ["135% indoor to outdoor: 224 TR of indoor capacity on approx. 166 TR of outdoor capacity."] },
        { title: "Extended refrigerant piping", points: ["The longest refrigerant piping route is 75 m."] },
        { title: "Restricted Refnet positions", points: ["Refnet positions on site were restricted."] },
      ],
      solutions: [
        "Optimised the VRF equipment configuration.",
        "Coordinated the 135% combination ratio with LG and obtained their approval.",
        "Evaluated the piping design for the 75 m refrigerant route.",
        "Optimised Refnet positions to suit site conditions.",
        "Coordinated the system configuration against the 200 kW electrical supply.",
        "Achieved operation within the 200 kW electrical allocation.",
      ],
      outcome: "The system was commissioned and is operating within the 200 kW electrical allocation.",
      cta: {
        heading: "Have a similar HVAC project? Contact AGEC",
        label: "Contact AGEC",
        href: "/contact",
        relatedNote: "AGEC installs and commissions VRF systems for commercial buildings in Ajman and across the UAE.",
      },
    },
  },
  {
    slug: "private-g4-building-dubai",
    name: "Private G+4 Building",
    category: "Residential",
    systemSummary: "HVAC Full Installation, 148 Ton DX System",
    location: { emirate: "Dubai", label: "Dubai, UAE" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Private G+4 Building Dubai — 148 TR HVAC Case Study | AGEC",
    metaDescription:
      "148 TR DX HVAC installation for a private G+4 residential building in Dubai, sized to the cooling load across its floors. Get a quote for a similar job.",
    projectType: "Residential HVAC installation",
    systemType: "148 TR DX",
    overview:
      "Full HVAC installation of a 148-ton DX system for a private G+4 residential building in Dubai, sized and installed to the building's cooling load across its floors.",
    scope: [
      "Condensing units and ducted/concealed indoor units",
      "Ductwork and air distribution",
      "Refrigerant and condensate pipework",
      "Commissioning to design conditions",
    ],
  },
  {
    slug: "double-twin-villa-sharjah",
    name: "Double Twin Villa G+1",
    category: "Residential",
    systemSummary: "HVAC Installation & Commissioning, 60 Ton DX System",
    location: { emirate: "Sharjah", label: "Sharjah, UAE" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Double Twin Villa Sharjah — 60 TR DX HVAC Case Study | AGEC",
    metaDescription:
      "60 TR DX HVAC installation and commissioning for a double twin G+1 villa development in Sharjah, with zoned comfort cooling. Get a quote for a similar job.",
    projectType: "Residential HVAC installation",
    systemType: "60 TR DX",
    overview:
      "HVAC installation and commissioning of a 60-ton DX system for a double twin G+1 villa development in Sharjah, delivering zoned comfort cooling across the villas.",
    scope: [
      "Condensing units and ducted indoor units",
      "Ductwork, diffusers and air distribution",
      "Refrigerant and drainage pipework",
      "Commissioning to design conditions",
    ],
  },
  {
    slug: "g1r-villa-dubai",
    name: "G+1+R Villa",
    category: "Residential",
    systemSummary: "HVAC Installation & Commissioning, 45 Ton DX System",
    location: { emirate: "Dubai", label: "Dubai, UAE" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "G+1+R Villa Dubai — 45 TR DX HVAC Case Study | AGEC",
    metaDescription:
      "45 TR DX HVAC installation and commissioning for a G+1+R villa in Dubai, matched to the home's room-by-room cooling load. Get a quote for a similar job.",
    projectType: "Residential HVAC installation",
    systemType: "45 TR DX",
    overview:
      "HVAC installation and commissioning of a 45-ton DX system for a G+1+R villa in Dubai, matched to the home's room-by-room cooling load.",
    scope: [
      "Condensing units and concealed/ducted indoor units",
      "Ductwork and air distribution",
      "Refrigerant and condensate pipework",
      "Commissioning to design conditions",
    ],
  },
  {
    slug: "villa-al-barsha-dubai",
    name: "Villa, Al Barsha",
    category: "Residential",
    systemSummary: "HVAC Installation, 140 Ton DX System",
    location: { area: "Al Barsha", emirate: "Dubai", label: "Dubai, UAE" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Villa Al Barsha — 140 TR DX HVAC Case Study | AGEC",
    metaDescription:
      "140 TR DX HVAC installation for a villa in Al Barsha, Dubai — a large single-home system sized to the villa's cooling load. Get a quote.",
    projectType: "Residential HVAC installation",
    systemType: "140 TR DX",
    overview:
      "HVAC installation of a 140-ton DX system for a villa in Al Barsha, Dubai — a large single-home system installed to the villa's cooling load.",
    scope: [
      "Condensing units and ducted indoor units",
      "Ductwork and air distribution",
      "Refrigerant and drainage pipework",
      "Commissioning to design conditions",
    ],
  },
  {
    slug: "18-villas-community",
    name: "18 Villas Community Project",
    category: "Residential",
    systemSummary: "Full HVAC works across 18 G+1 villas",
    location: { area: "Al Rgebah / Al Seyouh", label: "Al Rgebah / Al Seyouh" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "18 Villas Al Rgebah / Al Seyouh — HVAC Case Study | AGEC",
    metaDescription:
      "HVAC works across 18 G+1 villas in Al Rgebah / Al Seyouh — one coordinated programme, every villa commissioned to the same standard. Get a quote.",
    projectType: "Residential HVAC — multi-villa community",
    systemType: "HVAC across 18 villas",
    overview:
      "Full HVAC works across 18 G+1 villas in a single community development, delivered as one coordinated, repeatable programme so every villa is installed and commissioned to the same standard.",
    scope: [
      "HVAC installation across all 18 villas",
      "Ductwork and air distribution per villa",
      "Refrigerant and drainage pipework",
      "Commissioning of each villa to design conditions",
    ],
  },
  {
    slug: "private-villa-sharjah-flagship",
    name: "B+G+1 Private Villa",
    category: "Residential",
    systemSummary: "Premium HVAC system, flagship residential project",
    location: { emirate: "Sharjah", label: "Sharjah, UAE" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "B+G+1 Private Villa Sharjah — Premium HVAC Case Study | AGEC",
    metaDescription:
      "Premium HVAC for a B+G+1 private villa in Sharjah — concealed ductwork and zoned controls for quiet, even comfort. Get a quote for a similar job.",
    projectType: "Premium residential HVAC installation",
    systemType: "Premium residential HVAC",
    overview:
      "A premium HVAC installation for a B+G+1 private villa in Sharjah — one of AGEC's flagship residential projects, engineered for quiet, even, zoned comfort throughout the home.",
    scope: [
      "Equipment selection and installation",
      "Concealed ductwork and discreet air distribution",
      "Zoned controls",
      "Commissioning to design conditions",
    ],
  },
  {
    slug: "mbz-ai-server-room-abu-dhabi",
    name: "MBZ-AI Server Room",
    category: "Data Center",
    systemSummary: "Precision cooling for AI server infrastructure",
    location: { area: "Masdar City", emirate: "Abu Dhabi", label: "Masdar City, Abu Dhabi" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "MBZ-AI Server Room Masdar City — Cooling Case Study | AGEC",
    metaDescription:
      "Precision cooling for the MBZ-AI server room in Masdar City, Abu Dhabi — close-control units and rack airflow for a 24/7 load. Get a quote.",
    projectType: "Data-centre precision cooling",
    systemType: "Precision (close-control) cooling",
    overview:
      "Precision cooling for an AI server room in Masdar City, Abu Dhabi. Close-control cooling is engineered for the continuous, high-density heat load of server infrastructure, where stable temperature and airflow matter around the clock.",
    scope: [
      "Close-control cooling units",
      "Airflow management for server racks",
      "Resilience for continuous operation",
      "Commissioning for a 24/7 load",
    ],
  },
  {
    slug: "pure-gym-al-barsha",
    name: "Pure Gym",
    category: "Commercial",
    systemSummary: "HVAC installation and ventilation system",
    location: { area: "Al Barsha", emirate: "Dubai", label: "Al Barsha, Dubai" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Pure Gym Al Barsha — HVAC & Ventilation Case Study | AGEC",
    metaDescription:
      "HVAC and ventilation for Pure Gym in Al Barsha, Dubai — cooling for high-occupancy training floors with fresh-air supply and exhaust. Get a quote.",
    projectType: "Commercial HVAC & ventilation",
    systemType: "HVAC & ventilation",
    overview:
      "HVAC installation and a ventilation system for a Pure Gym in Al Barsha, Dubai. Gyms combine high occupancy with high heat and humidity gains, so cooling and fresh-air ventilation are sized together to keep training floors comfortable.",
    scope: [
      "Cooling for high-occupancy training floors",
      "Fresh-air supply and exhaust ventilation",
      "Air distribution and balancing",
      "Commissioning",
    ],
  },
  {
    slug: "ave-restaurant-business-bay",
    name: "AVE Restaurant",
    category: "Commercial",
    systemSummary: "Kitchen ventilation and dining area cooling",
    location: { area: "Business Bay", emirate: "Dubai", label: "Business Bay, Dubai" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "AVE Restaurant Business Bay — Ventilation Case Study | AGEC",
    metaDescription:
      "HVAC for AVE Restaurant in Business Bay, Dubai — dining-area cooling plus kitchen exhaust and make-up air, balanced and commissioned. Get a quote.",
    projectType: "Restaurant HVAC & kitchen ventilation",
    systemType: "Cooling & kitchen ventilation",
    overview:
      "Kitchen ventilation and dining-area cooling for AVE Restaurant in Business Bay, Dubai — balancing comfortable dining temperatures with the heavy exhaust and make-up-air demands of a commercial kitchen.",
    scope: [
      "Dining-area comfort cooling",
      "Commercial kitchen exhaust and make-up air",
      "Air balancing between kitchen and dining",
      "Commissioning",
    ],
  },
  {
    slug: "zain-solution-data-center-abu-dhabi",
    name: "Zain Solution Data Center",
    category: "Data Center",
    systemSummary: "Precision cooling and ventilation",
    location: { area: "Musaffah", emirate: "Abu Dhabi", label: "Musaffah, Abu Dhabi" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Zain Solution Data Center Musaffah — HVAC Case Study | AGEC",
    metaDescription:
      "Precision cooling and ventilation for the Zain Solution data centre in Musaffah, Abu Dhabi — built for continuous, reliable operation. Get a quote.",
    projectType: "Data-centre precision cooling & ventilation",
    systemType: "Precision cooling & ventilation",
    overview:
      "Precision cooling and ventilation for the Zain Solution data centre in Musaffah, Abu Dhabi — engineered for the continuous, reliable operation that critical IT equipment depends on.",
    scope: [
      "Close-control cooling units",
      "Airflow and containment for equipment",
      "Ventilation provision",
      "Commissioning for continuous operation",
    ],
  },
  {
    slug: "cultural-center-al-barsha",
    name: "Cultural Center",
    category: "Commercial",
    systemSummary: "HVAC works for public cultural facility",
    location: { area: "Al Barsha", emirate: "Dubai", label: "Al Barsha, Dubai" },
    draft: false,
    updatedAt: "2026-11-19",
    publishedAt: "2026-11-04",
    metaTitle: "Cultural Center Al Barsha — HVAC Case Study | AGEC",
    metaDescription:
      "HVAC works for a public cultural facility in Al Barsha, Dubai — cooling and ventilation that hold comfort as crowds come and go. Get a quote.",
    projectType: "Public / cultural facility HVAC",
    systemType: "HVAC works",
    overview:
      "HVAC works for a public cultural facility in Al Barsha, Dubai. Public and exhibition spaces see variable occupancy through the day, so cooling and ventilation are set up to hold comfort as crowds come and go.",
    scope: [
      "Cooling for public and exhibition spaces",
      "Ventilation and air distribution",
      "Controls and zoning",
      "Commissioning",
    ],
  },
  {
    slug: "vrv-diagnosis-villa-al-safa-dubai",
    name: "Villa in Al Safa, Dubai",
    h1: "Daikin VRV Fault Diagnosis – Villa in Al Safa, Dubai",
    category: "Residential",
    systemSummary: "Daikin VRV fault diagnosis, 2 systems (U7 and LC25 errors)",
    location: { area: "Al Safa", emirate: "Dubai", label: "Al Safa, Dubai" },
    draft: false,
    updatedAt: "2026-11-22",
    publishedAt: "2026-11-22",
    metaTitle: "Daikin VRV U7 & LC Fault Diagnosis, Al Safa | AGEC",
    metaDescription:
      "Two Daikin VRV systems in a villa in Al Safa, Dubai: a U7 error and an LC25 fault diagnosed on site, healthy modules kept running, repairs recommended.",
    projectType: "Residential VRV fault diagnosis",
    systemType: "Daikin VRV",
    relatedServices: [
      { name: "VRF maintenance", href: "/vrf-maintenance-dubai" },
      { name: "AC repair in Dubai", href: "/ac-repair-dubai" },
    ],
    // Facts below come from AGEC's own site visit of 16 April 2026 (owner, 22 Nov 2026). The visit recorded a diagnosis and
    // recommendations only: NEVER state that parts were replaced or that the system was repaired. "LC25" is recorded exactly as
    // written on site: do not add a manufacturer definition. Never add the customer's name, the street or villa number, the ticket
    // number or the technician's name, and never publish the service report.
    facts: {
      clientType: "Villa",
      systemType: "Daikin VRV (2 outdoor systems)",
      intro: [
        "On 16 April 2026 AGEC visited a villa in Al Safa, Dubai for a VRV unit inspection. The villa is cooled by two Daikin VRV outdoor systems: model RXYTQ14T7YF (System 1) and model RXYTQ12T7YF (System 2). Each system has a master and a slave outdoor module.",
        "This is a diagnosis case study: it records what we found and what we recommended, not a completed repair.",
      ],
      highlights: [
        { value: "2", label: "Daikin VRV systems in fault" },
        { value: "U7 and LC25", label: "Error codes (LC25 as recorded on site)" },
        { value: "397 V", label: "Supply, measured with a clamp meter" },
        { value: "39 V", label: "Earth to neutral, measured with a clamp meter" },
      ],
      challenge:
        "Two Daikin VRV systems in one villa were in fault at the same time. System 1 showed a U7 error on the controller, and System 2 showed LC25 (as recorded on site). The job was to trace each code to the outdoor module behind it and keep the healthy modules running.",
      sections: [
        {
          heading: "What we found",
          groups: [
            {
              title: "System 1: RXYTQ14T7YF, U7 error",
              points: ["The controller showed a U7 error.", "On checking the outdoor units, slave module (1) had no power."],
            },
            {
              title: "System 2: RXYTQ12T7YF, LC25 (as recorded on site)",
              points: [
                "The controller showed LC25, as recorded on site.",
                "On the outdoor unit, slave (1) fan PCB (1) and (2) were burnt, and fan motor (1) was defective.",
              ],
            },
            {
              title: "Electrical readings",
              points: ["Supply: 397 V.", "Earth to neutral: 39 V.", "Both were measured on site with a clamp meter."],
            },
          ],
        },
        {
          heading: "How we kept the villa cooling",
          paragraphs: ["In both systems we isolated the faulty slave module and ran the healthy modules."],
          groups: [
            { title: "System 1", points: ["Isolated slave (1) and ran the master unit, so the system kept cooling."] },
            { title: "System 2", points: ["Isolated slave (1) and ran the master and slave (2)."] },
          ],
        },
        {
          heading: "Our recommendation",
          groups: [
            { title: "System 1", points: ["The electrical team to check the supply to slave (1)."] },
            { title: "System 2", points: ["Replace fan PCB (1) and (2) and fan motor (1)."] },
            { title: "Both systems", points: ["The electrical team to check the power supply and the earth/neutral connection."] },
          ],
        },
      ],
      photos: [
        {
          src: "/photos/projects/vrv-al-safa/daikin-vrv-burnt-fan-pcb.jpg",
          alt: "Burnt fan PCB found in the slave outdoor module of a Daikin VRV system",
          caption: "Burnt fan PCB found in the slave outdoor module (System 2)",
        },
        {
          src: "/photos/projects/vrv-al-safa/daikin-vrv-nameplate-rxytq14t7yf.jpg",
          alt: "Nameplate of a Daikin RXYTQ14T7YF VRV outdoor unit, System 1, with the serial number pixelated",
          caption: "System 1: Daikin RXYTQ14T7YF nameplate (serial number blurred)",
          fit: "contain",
        },
        {
          src: "/photos/projects/vrv-al-safa/daikin-vrv-nameplate-rxytq12t7yf.jpg",
          alt: "Nameplate of a Daikin RXYTQ12T7YF VRV outdoor unit, System 2, with the serial number pixelated",
          caption: "System 2: Daikin RXYTQ12T7YF nameplate (serial number blurred)",
          fit: "contain",
        },
        {
          src: "/photos/projects/vrv-al-safa/clamp-meter-supply-397v.jpg",
          alt: "AC clamp meter display showing a supply reading of 397 V",
          caption: "Supply: 397 V on the clamp meter",
          fit: "contain",
        },
        {
          src: "/photos/projects/vrv-al-safa/clamp-meter-earth-neutral-39v.jpg",
          alt: "AC clamp meter display showing an earth-to-neutral reading of 39 V",
          caption: "Earth to neutral: 39 V on the clamp meter",
          fit: "contain",
        },
      ],
      cta: {
        heading: "VRV error code or a system in fault? Contact AGEC",
        label: "Contact AGEC",
        href: "/contact",
        relatedNote: "Faults like these are what our VRF maintenance and AC repair services deal with.",
      },
    },
  },
  {
    slug: "hvac-inspection-villa-palm-jumeirah",
    name: "Villa on Palm Jumeirah",
    h1: "HVAC Condition Survey – Villa on Palm Jumeirah",
    category: "Residential",
    systemSummary: "HVAC condition survey: 8 Trane DX split units and 1 FAHU (2005, R-22)",
    location: { area: "Palm Jumeirah", emirate: "Dubai", label: "Palm Jumeirah, Dubai" },
    draft: false,
    updatedAt: "2026-12-09",
    publishedAt: "2026-12-09",
    metaTitle: "HVAC Condition Survey, Villa on Palm Jumeirah | AGEC",
    metaDescription:
      "AGEC surveyed 8 Trane R-22 DX units from 2005 and a FAHU at a villa on Palm Jumeirah: only 1 unit fault-free, 3 compressors and 1 outdoor unit to replace.",
    projectType: "Residential HVAC condition survey",
    systemType: "Trane DX split units and FAHU",
    relatedServices: [
      { name: "AC repair in Dubai", href: "/ac-repair-dubai" },
      { name: "AC maintenance contract in Dubai", href: "/ac-amc-dubai" },
      { name: "AC replacement", href: "/ac-installation-dubai" },
      SVC.vent,
    ],
    // Facts below come ONLY from AGEC's site inspection report of 8 December 2026 (owner, 9 Dec 2026). It records a survey
    // and recommendations: NEVER state that any repair was carried out. PRIVACY: the location is "a villa on Palm Jumeirah"
    // only. Never add the villa number, the frond, the client's name, any serial number, or any price, and never publish
    // the report PDF or an image of its text pages. Nameplate photos have the serial number blurred.
    facts: {
      clientType: "Villa",
      systemType: "8 Trane DX split units (2005, R-22) and 1 FAHU with 2 compressors",
      intro: [
        "On 8 December 2026 AGEC carried out an HVAC condition survey and fault inspection at a villa on Palm Jumeirah, Dubai. The villa is cooled by 8 Trane DX split units, manufactured in 2005 and running on R-22 refrigerant, and has a Fresh Air Handling Unit (FAHU) with 2 compressors. All the DX outdoor units and the FAHU are installed on the roof.",
        "This is an inspection case study: it records what we found and recommended, not a completed repair.",
      ],
      highlights: [
        { value: "8 + 1", label: "Trane DX split units and 1 FAHU" },
        { value: "1 of 8", label: "DX units fault-free (Unit 8)" },
        { value: "3", label: "Compressors to replace" },
        { value: "2005 · R-22", label: "Equipment age and refrigerant" },
      ],
      challenge:
        "Only 1 of the 8 DX units was fault-free: Unit 8 was running well and needs routine service only. The other units and the FAHU need electrical, mechanical or refrigerant repairs before they can run reliably. Most outdoor units were found with service panels off, control wiring exposed and heavy dust build-up on coils and casings.",
      sections: [
        {
          heading: "What we found",
          paragraphs: ["Unit by unit, as recorded in our inspection report. Model numbers are from the nameplates."],
          table: {
            columns: ["Unit and area", "Model", "Condition found", "Repair required"],
            rows: [
              ["DX 1 · Ground floor, maid's room", "2TTB0524AA000FA", "Faulty capacitor and contactor; isolator damaged", "Replace capacitor and contactor; replace isolator"],
              ["DX 2 · First floor, bedrooms 1 and 2", "2TTB0536AA000FA", "Compressor failed; faulty capacitor and contactor; isolator damaged", "Replace compressor, capacitor and contactor; vacuum and recharge refrigerant; replace isolator"],
              ["DX 3 · First floor, master bedroom", "2TTB0524AA000FA", "Outdoor unit dead, not repairable; isolator damaged", "Replace with a new 2 TR outdoor unit matched to the existing indoor unit; nitrogen flush, pressure test, vacuum, charge and commission; replace isolator"],
              ["DX 4 · First floor, hall and corridor", "2TTB0536AA000FA", "Faulty capacitor and contactor; isolator damaged", "Replace capacitor and contactor; replace isolator"],
              ["DX 5 · Ground floor, guest room", "TTB520CA00F0", "Faulty capacitor and contactor; isolator damaged", "Replace capacitor and contactor; replace isolator"],
              ["DX 6 · Ground floor, dining area", "2TTA0040AD000FA", "Compressor failed; condenser fan motor faulty; faulty capacitor and contactor; low refrigerant; isolator damaged", "Replace compressor, condenser fan motor, capacitor and contactor; vacuum and recharge refrigerant; replace isolator"],
              ["DX 7 · Kitchen area", "2TTA0040AD000FA", "Compressor working; condenser fan motor, capacitor and contactor faulty; low refrigerant; pipework contaminated; indoor fan motor noisy; isolator damaged", "Replace condenser fan motor, capacitor and contactor; replace indoor fan motor; chemical flush of copper pipes with nitrogen purge; pressure test, vacuum and recharge refrigerant; replace isolator"],
              ["DX 8 · Ground floor, living room and hall", "Odyssey TTA125BD01EA", "Running in good condition", "Routine service only"],
              ["FAHU · Roof", "—", "Compressor 1 failed; compressor 2 running but has no refrigerant; isolator working", "Replace compressor 1; leak test compressor 2 circuit, repair any leak, vacuum and recharge"],
              ["Thermostats", "—", "1 thermostat faulty; wiring to 4 thermostats defective", "Replace 1 thermostat; rewire 4 thermostats with new 6-core cable"],
            ],
          },
        },
        {
          heading: "Repairs required",
          groups: [
            {
              title: "Summary",
              points: [
                "1 outdoor unit not repairable: Unit 3 needs a new outdoor unit.",
                "3 compressors to replace: Units 2 and 6, and one FAHU compressor.",
                "Capacitor and contactor replacement on 6 units: Units 1, 2, 4, 5, 6 and 7.",
                "Refrigerant recharge on Units 6 and 7 and the second FAHU compressor circuit.",
                "Unit 7: copper pipework chemically flushed with a nitrogen purge.",
                "Condenser fan motors on Units 6 and 7, and the noisy indoor fan motor on Unit 7.",
                "7 weatherproof isolators to replace on the roof (DX 1 to DX 7). The FAHU isolator is working.",
                "Thermostats: replace 1, and rewire 4 with new 6-core cable.",
                "All units: full indoor and outdoor service, including coil cleaning.",
              ],
            },
          ],
        },
        {
          heading: "Our recommendations",
          groups: [
            {
              title: "From the inspection report",
              points: [
                "Approve the repairs so the work can be scheduled. Prioritise the compressor replacements, the Unit 3 outdoor unit and the FAHU, because these units are out of service or running without refrigerant.",
                "Carry out the full service and coil cleaning on all units at the same visit, to restore cooling capacity and reduce energy use.",
                "Leak test all circuits before recharging refrigerant, so the new charge is not lost.",
                "Test and commission every unit after repair, and record operating pressures, amps and air temperatures.",
                "Put the villa on a preventive maintenance contract with quarterly service, to avoid repeat failures.",
              ],
            },
            {
              title: "Equipment age and R-22",
              points: [
                "All the equipment dates from 2005 and runs on R-22 refrigerant, which is being phased out and is becoming more costly and harder to source.",
                "For Units 2 and 6, which both need new compressors, compare the repair cost against replacing them with new R-410A or R-32 systems.",
              ],
            },
          ],
        },
        {
          heading: "Next step",
          paragraphs: [
            "A detailed quotation for the work follows the report under separate cover. We also recommended a preventive maintenance contract with quarterly service, so the units are looked after once they are repaired.",
          ],
        },
      ],
      photos: [
        {
          src: "/photos/projects/palm-jumeirah-inspection/trane-r22-outdoor-unit-nameplate-palm-jumeirah.webp",
          alt: "Nameplate of a Trane TTB520CA00F0 outdoor unit made in 09/2005 for R-22, with the serial number blurred",
          caption: "Unit 5: Trane TTB520CA00F0, manufactured 09/2005, R-22 charge 1.53 kg (serial number blurred)",
          fit: "contain",
          width: 895,
          height: 503,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/trane-odyssey-outdoor-unit-nameplate-palm-jumeirah.webp",
          alt: "Nameplate of a Trane Odyssey TTA125BD01EA unit made in 09/2005 for R-22, with the serial number blurred",
          caption: "Unit 8: Trane Odyssey TTA125BD01EA, manufactured 09/2005, 2 compressors at 11.3 RLA each, R-22, 380–415 V 3-phase (serial number blurred)",
          fit: "contain",
          width: 1600,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/fresh-air-handling-unit-roof-palm-jumeirah-villa.webp",
          alt: "Fresh air handling unit on a villa roof on Palm Jumeirah, with corrosion on the base frame and lower panels",
          caption: "FAHU on the roof, with corrosion on the base frame and lower panels and the isolator box open",
          width: 506,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/fahu-rust-failed-duct-sealant-palm-jumeirah.webp",
          alt: "Dusty fresh air handling unit casing with rust at the panel edges and failed sealant at the duct connection",
          caption: "FAHU: dust build-up, rust at panel edges and failed sealant at the duct connection",
          width: 675,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/outdoor-ac-unit-service-panels-removed-palm-jumeirah.webp",
          alt: "Trane outdoor AC unit on a roof with its service panel removed and control wiring exposed",
          caption: "Service panels removed, control wiring exposed, damaged isolator box and loose debris around the units",
          width: 506,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/outdoor-ac-unit-exposed-wiring-isolator-palm-jumeirah.webp",
          alt: "Outdoor AC unit with wiring hanging out of the control compartment and a taped isolator box",
          caption: "Wiring hanging out of the control compartments; isolator box taped",
          width: 675,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/worn-capacitors-contactors-outdoor-ac-unit.webp",
          alt: "Open control compartment of an outdoor AC unit showing worn, corroded capacitors and contactors",
          caption: "Control compartment: worn and corroded capacitors and contactors due for replacement",
          width: 506,
          height: 900,
        },
        {
          src: "/photos/projects/palm-jumeirah-inspection/outdoor-ac-unit-fan-motor-removed-palm-jumeirah.webp",
          alt: "Outdoor AC unit with the condenser fan motor and control components removed",
          caption: "Outdoor unit with the condenser fan motor and control components removed and motor wires cut at the fan guard",
          width: 481,
          height: 854,
        },
      ],
      cta: {
        heading: "Old AC or units in fault? Ask AGEC for a condition survey",
        label: "Contact AGEC",
        href: "/contact",
        relatedNote: "Faults like these are what our AC repair service deals with; quarterly service is what an AC maintenance contract covers, and AC replacement is the alternative for old R-22 units.",
      },
    },
  },
  {
    slug: "hvac-condition-survey-villa-emirates-hills",
    name: "Villa in Emirates Hills",
    h1: "HVAC Condition Survey – Villa in Emirates Hills",
    category: "Residential",
    systemSummary: "HVAC condition survey: 17 AC units, ventilation and ceiling-void services",
    location: { area: "Emirates Hills", emirate: "Dubai", label: "Emirates Hills, Dubai" },
    draft: false,
    updatedAt: "2026-12-10",
    publishedAt: "2026-12-10",
    metaTitle: "HVAC Condition Survey, Villa in Emirates Hills | AGEC",
    metaDescription:
      "AGEC surveyed 17 AC units at a villa in Emirates Hills: 7 working on test, 5 with no incoming supply, and exposed electrical terminations flagged as a risk.",
    projectType: "Residential HVAC condition survey",
    systemType: "Outdoor condensing units with ducted FCUs",
    relatedServices: [
      { name: "AC repair in Dubai", href: "/ac-repair-dubai" },
      { name: "AC maintenance contract in Dubai", href: "/ac-amc-dubai" },
      { name: "AC duct cleaning", href: "/ac-duct-cleaning-dubai" },
      SVC.vent,
      SVC.tab,
    ],
    // Facts below come ONLY from AGEC's HVAC condition survey and rectification report (survey date 4 September 2026,
    // owner, 10 Dec 2026). It records a survey and recommendations: NEVER state that any repair was carried out.
    // PRIVACY: the location is "a villa in Emirates Hills" only. Never add the plot or villa number, the report reference,
    // the client's name, the engineers' names or any price, and never publish the report PDF or an image of its text
    // pages. Photos 10 (survey sheet), 14 (supplier invoice) and 50–52 (façade) are not used. Unit references are
    // equipment tags. The unit-status summary uses the report's own wording; its figures are not meant to add up
    // (FF-11-22 is both working and due a re-gas), so do not total them.
    facts: {
      clientType: "Villa",
      systemType: "17 AC units (outdoor condensing units with ducted FCUs), exhaust and fresh air ventilation",
      intro: [
        "On 4 September 2026 AGEC carried out an HVAC condition survey at a villa in Emirates Hills, Dubai. Each of the 17 AC units serving the main villa was individually inspected and functionally tested where power was available. The survey also covered the roof plant area, the driver's room, the ground-floor hall and the accessible ceiling voids.",
        "Voltage was checked at the unit isolators with a calibrated digital clamp meter. The survey was visual and functional: closed ceilings, walls and finishes were not opened, and services concealed behind them were not inspected.",
        "This is a survey case study: it records what we found and recommended, not a completed repair.",
      ],
      highlights: [
        { value: "17", label: "AC units surveyed and tested" },
        { value: "7 of 17", label: "Units working on test" },
        { value: "0.00 V", label: "At 4 roof isolators: the fault is upstream, at the distribution board" },
        { value: "3", label: "Findings flagged P1 – Immediate" },
      ],
      challenge:
        "The installation was in generally poor condition and not performing as designed. The defects fell into four groups: units with no electrical supply, units with failed or missing electrical components, concealed services installed below good practice, and a general lack of cleaning and maintenance across the coils, ductwork and air terminals.",
      sections: [
        {
          heading: "What we found",
          paragraphs: ["Unit by unit, as tested on site. Unit references are the tags marked on the equipment."],
          table: {
            columns: ["Unit ref", "Condition found", "Status", "Action required"],
            rows: [
              ["GF-1 (3 Ph)", "Contactor and fan capacitor not fitted; 5 µF fan capacitor required. Compressor to be re-checked once energised.", "Not operational", "Supply and fit contactor and capacitor, then re-test"],
              ["GF-9", "Compressor and fan serviceable. Common control power not reaching the unit.", "Not operational", "Trace the control supply and rectify"],
              ["FF-13", "No incoming power. Breaker or isolator to be checked.", "No supply", "Upstream electrical investigation"],
              ["GF-3", "No incoming power. Breaker or isolator to be checked.", "No supply", "Upstream electrical investigation"],
              ["FF-14", "Unit operating correctly on test.", "Working", "Service and clean only"],
              ["FF-12", "Unit operating correctly on test.", "Working", "Service and clean only"],
              ["FF-14 / RYB-30", "Compressor, fan and contactor present; unit powered off at source.", "Not operational", "Restore supply and re-test"],
              ["FF-17-Y-34", "Unit operating correctly on test.", "Working", "Service and clean only"],
              ["GF-7-RYB", "Compressor not running.", "Faulty", "Compressor and starting circuit investigation"],
              ["GF-6-RYB", "Condenser fan not running; compressor running hot.", "Faulty", "Fan motor and capacitor; verify head pressure"],
              ["GF-5", "Unit operating correctly on test.", "Working", "Service and clean only"],
              ["FF-11-22", "Unit operating; refrigerant charge suspect.", "Working – monitor", "Leak test and re-gas as required"],
              ["FF-16-32", "No incoming power.", "No supply", "Upstream electrical investigation"],
              ["GF-4", "Unit operating correctly on test.", "Working", "Service and clean only"],
              ["GF-2-RYB-4", "Fan and compressor both serviceable.", "Working", "Service and clean only"],
              ["GF-1 (control)", "Contactor present; control power not reaching the unit. Fan and compressor serviceable. Refrigerant charge required.", "Not operational", "Restore control supply; leak test and re-gas"],
              ["FF-10", "Unit operating correctly on test.", "Working", "Service and clean only"],
            ],
          },
        },
        {
          heading: "Unit status in summary",
          paragraphs: [
            "In the report's own summary: 7 units confirmed working, 5 units with no incoming supply, 4 units needing contactor, capacitor, fan motor or compressor attention, and 2 units needing refrigerant charging after leak testing. In addition, 2 outdoor condensing units were assessed as beyond economic repair and recommended for replacement.",
            "These figures overlap and are not meant to be added up: FF-11-22, for example, was working on test but is due a leak test and re-gas. The units with no supply could not be tested, so their internal condition remains to be confirmed once power is restored.",
          ],
        },
        {
          heading: "Safety risks we flagged first",
          paragraphs: ["Three findings were rated P1 – Immediate, to be dealt with before any other work."],
          groups: [
            {
              title: "Exposed electrical terminations",
              points: [
                "Roof isolator enclosures open, unsealed and without proper glanding, with the terminals accessible.",
                "FCU electrical boxes open, with unterminated earth and control conductors.",
                "A concealed junction box in a slab recess with taped cores, no cover and no access for maintenance.",
              ],
            },
            {
              title: "Water heaters above finished ceilings",
              points: [
                "Ceiling-void water heaters installed with no drip tray or safety drain, seated directly on the ceiling framing.",
                "A single leak or pressure-relief discharge would bring down the ceiling below. The report rates this as the highest water-damage risk on site.",
              ],
            },
            {
              title: "No incoming supply to the roof units",
              points: [
                "0.00 V at the isolator terminals of 4 roof-level units, confirmed with a second reading.",
                "The fault is upstream, at the distribution board or in the sub-main, not within the units.",
              ],
            },
          ],
        },
        {
          heading: "Installation and hygiene defects",
          groups: [
            {
              title: "Condensing units",
              points: [
                "Condenser coils heavily fouled on all 17 units.",
                "GF-6-RYB: condenser fan not running and compressor running hot. GF-7-RYB: compressor not running.",
                "Loose, untied control wiring and hanging labels in the control compartments.",
                "2 outdoor units beyond economic repair.",
              ],
            },
            {
              title: "Controls and thermostats",
              points: [
                "One room at 31.0 °C while its unit was calling for cooling.",
                "3 thermostats not working and 2 Honeywell thermostats with failed displays.",
                "Kitchen thermostat faulty, with defective wiring.",
                "Thermostat wiring of mixed type, unlabelled and in poor condition throughout.",
              ],
            },
            {
              title: "Indoor units and condensate drains",
              points: [
                "All 17 FCUs need full internal cleaning: coil, blower wheel, drain pan and filters.",
                "The split unit serving the driver's room was leaking water.",
                "Drain lines taped at the joints, unsupported and running into open slab penetrations.",
                "Drain lines uninsulated or with damaged insulation, hung on tie wire and over-spanned threaded rod.",
                "Staining at several ceiling locations from past leaks.",
              ],
            },
            {
              title: "Refrigerant pipework",
              points: [
                "Insulation torn, gapped and patched with tape, with no canvas cloth finish.",
                "Copper pipes unsupported over long runs and resting on other services.",
              ],
            },
            {
              title: "Ductwork, ventilation and air terminals",
              points: [
                "Flexible ducts crushed and kinked at the take-offs from the main ducts.",
                "Flexible ducts sagging between hangers and joined with tape instead of clamps.",
                "Inline exhaust fans hung on the flexible duct itself and connected with foil tape only.",
                "Exhaust droppers lying loose on the ceiling board with no dropper boxes, and no non-return dampers on the exhaust terminals.",
                "Fresh air ductwork inadequate or incomplete throughout.",
                "Diffusers and grilles heavily soiled, with dust build-up and biological staining; kitchen diffusers grease-laden.",
              ],
            },
            {
              title: "Openings and louvres",
              points: [
                "Many unsealed slab and blockwork penetrations around ducts, drains, copper pipes and conduits, some with broken sleeves and spalled concrete.",
                "External exhaust louvres soiled, blocked and weathered.",
              ],
            },
          ],
        },
        {
          heading: "Rectification plan and priorities",
          paragraphs: ["The report sets out the works in this order."],
          groups: [
            {
              title: "P1 – Immediate: within 7 days",
              points: [
                "Restore supply to the 4 roof units and investigate the distribution board fault.",
                "Enclose and re-terminate every exposed connection, and renew the isolator flexible conduits.",
                "Fit drip trays and safety drains to the ceiling-void water heaters.",
              ],
            },
            {
              title: "P2 – Urgent: within 4 weeks",
              points: [
                "Return the system to full operation: contactors and capacitors, the 2 replacement condensing units, new condensate drainage and the driver's room leak.",
                "Replace the faulty thermostats and renew the control wiring; replace or repair the water heaters.",
              ],
            },
            {
              title: "P3 – Planned: within 8–12 weeks",
              points: [
                "Performance and hygiene: full FCU and condenser cleaning, ductwork and air terminal renewal and cleaning, refrigerant pipe insulation and finish.",
                "New fresh air ductwork, louvre replacement, new diffusers for the ground-floor hall and sealing of penetrations.",
              ],
            },
            {
              title: "On completion",
              points: [
                "Full testing, air balancing and commissioning with documented results, then handover of the records.",
              ],
            },
          ],
        },
        {
          heading: "Our recommendations",
          groups: [
            {
              title: "From the survey report",
              points: [
                "Deal with the P1 electrical and water-damage risks before any other work goes ahead.",
                "Fix the upstream electrical fault first: 5 units cannot be assessed until they are energised, and their condition may change the scope of the works.",
                "Clean the coils and correct the refrigerant charge before balancing. Balancing a system with fouled coils and the wrong charge does not give meaningful results.",
                "Record before and after readings (running currents, supply and return air temperatures, refrigerant pressures) so the improvement can be shown.",
                {
                  text: "After the works, put the villa on a planned preventive maintenance contract with quarterly coil and filter attention and an annual full service. The report puts much of the condition found down to a long period without maintenance.",
                  link: { label: "AC maintenance contracts", href: "/ac-amc-dubai" },
                },
              ],
            },
          ],
        },
      ],
      photos: [
        {
          src: "/photos/projects/emirates-hills-survey/clamp-meter-0v-no-supply-roof-ac-isolator.webp",
          alt: "Technician testing a roof AC isolator with a digital clamp meter that reads 0.00 V",
          caption: "Meter reading 0.00 V at the isolator terminals: no incoming supply at the unit",
          fit: "contain",
          width: 429,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/roof-ac-isolator-open-enclosure-emirates-hills.webp",
          alt: "Open isolator enclosure on a villa roof wall with exposed terminals and flexible conduits below",
          caption: "Isolator enclosure opened for testing: terminals accessible; enclosure not sealed or glanded",
          width: 429,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/condensing-unit-loose-control-wiring-emirates-hills.webp",
          alt: "Outdoor condensing unit with its control panel removed and loose, untied control wiring",
          caption: "Condensing unit control wiring loose and untied; several conductors unterminated",
          width: 429,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/thermostat-31c-room-not-reaching-setpoint.webp",
          alt: "Wall thermostat display showing a room temperature of 31.0 °C",
          caption: "Room thermostat showing 31.0 °C: the served area is not reaching setpoint",
          fit: "contain",
          width: 322,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/crushed-flexible-duct-take-off-ceiling-void.webp",
          alt: "Flexible duct crushed and kinked between an insulated supply duct and the slab in a ceiling void",
          caption: "Flexible connection at the take-off from the insulated duct, crushed and kinked, restricting airflow",
          width: 264,
          height: 352,
        },
        {
          src: "/photos/projects/emirates-hills-survey/inline-exhaust-fan-foil-tape-no-support.webp",
          alt: "Inline exhaust fan in a ceiling void joined to flexible ducting with foil tape and no support",
          caption: "Inline exhaust fan connected with foil tape only: no rigid collar, no anti-vibration mounting, no support",
          width: 322,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/ceiling-void-water-heater-no-drip-tray.webp",
          alt: "Electric water heater in a ceiling void with flexible hoses and no drip tray underneath",
          caption: "Ceiling-void water heater installed without a drip tray or safety drain, seated on the ceiling framing",
          width: 429,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/open-fcu-electrical-box-loose-conductors.webp",
          alt: "Open fan coil unit electrical box with loose earth and control conductors hanging free",
          caption: "FCU electrical box open, with unterminated earth and control conductors hanging free",
          width: 322,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/condensate-drain-taped-open-slab-penetration.webp",
          alt: "uPVC condensate drain pipe with a taped joint running into an open hole in the concrete slab",
          caption: "uPVC drain running into an open slab penetration, with the joint wrapped in tape",
          width: 322,
          height: 572,
        },
        {
          src: "/photos/projects/emirates-hills-survey/soiled-supply-diffuser-biological-staining.webp",
          alt: "Square ceiling supply diffuser with heavy dirt and dark staining on its face and blades",
          caption: "Supply diffuser with heavy soiling and biological staining on the face and blades",
          width: 429,
          height: 572,
        },
      ],
      cta: {
        heading: "Villa AC not cooling or never maintained? Book an HVAC condition survey",
        label: "Contact AGEC",
        href: "/contact",
        relatedNote: "Faults like these are what our AC repair service deals with; regular coil, filter and drain care is what an AC maintenance contract covers, and soiled ducts and diffusers are a job for AC duct cleaning.",
      },
    },
  },
];

export const projects: Project[] = base.map(withDefaults);

export const publishedProjects = projects.filter((p) => !p.draft);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
