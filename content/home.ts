import type { IndustrySlug, ServiceSlug } from "@/types";

/* Homepage content (PROJECT_SPEC.md section 5). Copy is general and makes no factual claims about UMS. */

/** Our Services section: the five discipline cards, in the order shown (Integrated MEP has its own large card above them). */
export const serviceCardOrder: Exclude<ServiceSlug, "integrated-mep">[] = ["hvac", "fire-fighting", "plumbing", "electrical-elv", "pools-fountains"];

/** Titles on the Our Services cards. */
export const sliderTitle: Record<ServiceSlug, string> = {
  hvac: "HVAC Systems",
  "fire-fighting": "Fire Fighting & Protection",
  plumbing: "Plumbing & Public Health",
  "electrical-elv": "Electrical & ELV",
  "pools-fountains": "Pools & Fountains",
  "integrated-mep": "Integrated MEP Solutions",
};

/** The short line under each title. */
export const sliderLine: Record<ServiceSlug, string> = {
  hvac: "Cooling, heating and fresh air for occupied buildings.",
  "fire-fighting": "Life-safety systems, tested and documented to code.",
  plumbing: "Water supply, drainage and treatment for the whole building.",
  "electrical-elv": "Power distribution and low-voltage systems, coordinated.",
  "pools-fountains": "Water features engineered to run reliably for years.",
  "integrated-mep": "One contractor for every building service — one programme, one coordinated set of drawings, one team responsible from design to handover.",
};

/** The four short points listed on each Our Services card. */
export const serviceBullets: Record<Exclude<ServiceSlug, "integrated-mep">, string[]> = {
  hvac: ["Chillers & cooling towers", "VRF / VRV systems", "AHUs & FCUs", "Ductwork & ventilation"],
  "fire-fighting": ["Sprinklers & hydrants", "Fire pump sets", "FM-200 / gas suppression", "Fire alarm & detection"],
  plumbing: ["Water supply & booster pumps", "Drainage & sewerage", "Hot water systems", "Water treatment"],
  "electrical-elv": ["LT panels & distribution", "Lighting & small power", "Earthing & lightning protection", "CCTV, data & BMS"],
  "pools-fountains": ["Swimming pools", "Musical & jet fountains", "Filtration & pump rooms", "Underwater lighting"],
};

/** The large "Our core offer" card: the disciplines it brings together. */
export const integratedChips = ["HVAC", "Fire Fighting", "Plumbing", "Electrical & ELV", "BIM coordination", "Testing & commissioning"];

/** How We Deliver (mockup 03). */
export const deliverySteps = [
  { id: "planning", title: "Planning", text: "Define requirements and develop the system design.", image: "/images/delivery/01-planning.png", width: 310, height: 192 },
  { id: "coordination", title: "Coordination", text: "Align design, stakeholders, and site readiness.", image: "/images/delivery/02-coordination.png", width: 235, height: 192 },
  { id: "installation", title: "Installation", text: "Install mechanical systems safely and to specification.", image: "/images/delivery/03-installation.png", width: 270, height: 207 },
  { id: "testing", title: "Testing", text: "Test, verify, and commission for reliable performance.", image: "/images/delivery/04-testing.png", width: 210, height: 202 },
  { id: "handover", title: "Handover", text: "Provide documentation and a smooth project handover.", image: "/images/delivery/05-handover.png", width: 245, height: 192 },
] as const;

/** Sector tabs on Featured Projects (mockup 04), each mapped to an industry. */
export const featuredSectors: { label: string; industry: IndustrySlug }[] = [
  { label: "Healthcare", industry: "healthcare" },
  { label: "Commercial & Retail", industry: "commercial-retail" },
  { label: "Residential", industry: "residential-mixed-use" },
  { label: "Institutional", industry: "education-institutional" },
];

/**
 * Featured Projects imagery: sharp architectural stock photos (not UMS project photos), cut from larger originals so that no
 * picture is shown larger than it is. Each card crossfades between its photos. They are always labelled "Illustrative imagery".
 * Replace them with real project photos when supplied (see CONTENT_TO_VERIFY.md).
 */
export const featuredGallery: Record<string, { src: string; width: number; height: number }[]> = {
  "buch-international-hospital": [
    { src: "/images/projects/featured/buch-1.jpg", width: 640, height: 892 },
    { src: "/images/projects/featured/buch-2.jpg", width: 640, height: 892 },
  ],
  "lady-reading-hospital": [
    { src: "/images/projects/featured/lady-1.jpg", width: 480, height: 871 },
    { src: "/images/projects/featured/lady-2.jpg", width: 480, height: 871 },
  ],
};

/**
 * Featured Projects panels: the detail lines shown on the open panel. Everything in [square brackets] is a PLACEHOLDER from the
 * design reference (UMS Featured Projects — improved section reference.pdf) and has to be replaced with confirmed details
 * (see CONTENT_TO_VERIFY.md). A project without an entry here shows `featuredDefaults`.
 */
export interface FeaturedDetail {
  year: string;
  tags: string[];
  stats: { value: string; label: string }[];
  /** One line of description, shown on the card view. */
  blurb: string;
}
export const featuredDetails: Record<string, FeaturedDetail> = {
  "buch-international-hospital": {
    year: "[2024]",
    tags: ["HVAC", "Fire Fighting", "Electrical & ELV", "Plumbing"],
    stats: [
      { value: "[250]", label: "Beds" },
      { value: "[600]", label: "TR cooling" },
      { value: "[14]", label: "Months" },
    ],
    blurb: "[Full MEP incl. OT clean-room HVAC and sprinklers.]",
  },
  "lady-reading-hospital": {
    year: "[2023]",
    tags: ["HVAC", "Fire Fighting", "Medical Gases"],
    stats: [
      { value: "[8]", label: "Floors" },
      { value: "[12]", label: "OT clean rooms" },
      { value: "[2,000]", label: "kVA power" },
    ],
    blurb: "[HVAC and fire protection, new surgical block.]",
  },
};
export const featuredDefaults: FeaturedDetail = {
  year: "[Year]",
  tags: [],
  stats: [
    { value: "[00]", label: "Floors" },
    { value: "[00]", label: "Area" },
    { value: "[00]", label: "Months" },
  ],
  blurb: "[Short project description.]",
};

/** Homepage FAQ (mockup 07). The answers describe how the site works and make no claims about UMS. */
export const homeFaqs = [
  { question: "What services does UMS provide?", answer: "UMS provides integrated MEP, HVAC, fire protection, plumbing, electrical & ELV, and pools & fountains services." },
  { question: "How do I request a project quote?", answer: "Use the Request a Quote page. Choose the service, describe the building and your timeline, and attach drawings if you have them." },
  { question: "Can I review projects by sector?", answer: "Yes. The Featured Projects section and the Projects page group work by sector, and the Industries page explains the sectors we serve." },
  { question: "What should I include in my project brief?", answer: "The building type and location, the services you need, your target timeline, and any drawings or specifications you already have." },
] as const;
