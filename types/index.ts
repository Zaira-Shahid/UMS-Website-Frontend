/**
 * Shared content types. Shapes are CMS-ready (e.g. Sanity). All launch content comes from
 * content/dummy.ts and is replaced with approved UMS content before launch (see TODO.md).
 */

export type ServiceSlug =
  | "integrated-mep"
  | "hvac"
  | "fire-fighting"
  | "plumbing"
  | "electrical-elv"
  | "pools-fountains";

export type IndustrySlug =
  | "healthcare"
  | "commercial-retail"
  | "residential-mixed-use"
  | "hospitality"
  | "education-institutional"
  | "industrial-warehousing";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position used when the image is cropped with object-cover. */
  position?: string;
  /** TODO: replace with approved UMS photography */
  isPlaceholder: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Keys for the lucide icons used by the systems grid (mapped in components/services/SystemIcon). */
export type SystemIconKey =
  | "fan" | "snowflake" | "wind" | "thermometer" | "flame" | "droplets" | "waves" | "zap"
  | "bell" | "megaphone" | "gauge" | "wrench" | "clipboard" | "package" | "hardhat" | "cable"
  | "network" | "siren" | "shower" | "filter" | "cloudrain" | "sprout" | "ruler" | "filesearch"
  | "layers" | "keyround" | "boxes" | "building" | "circuit" | "fuel";

export interface ServiceSystem {
  name: string;
  /** Two-line professional description of what the system is and does. */
  description: string;
  icon: SystemIconKey;
}

export interface ServiceApplication {
  industry: IndustrySlug;
  /** One line on why this sector needs the service. */
  note: string;
}

export interface ScopeItem {
  label: string;
  detail: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  /** Hero-slide label, where it differs from `name` (e.g. "Fire Protection"). */
  shortName: string;
  /** One-line value statement. */
  tagline: string;
  /** Two or three sentences of introduction. */
  summary: string;
  /** Unique meta description (≤ 160 chars). */
  metaDescription: string;
  accent: "cyan" | "fire";
  systems: ServiceSystem[];
  applications: ServiceApplication[];
  scope: ScopeItem[];
  faqs: FaqItem[];
}

export interface Industry {
  slug: IndustrySlug;
  name: string;
  summary: string;
  /** Engineering challenges and requirements specific to this sector. */
  challenges: { title: string; text: string }[];
  /** The disciplines that matter most here, with the reason. */
  disciplines: { slug: ServiceSlug; why: string }[];
  /** The slugs of `disciplines`. */
  services: ServiceSlug[];
  image: ImageAsset;
}

/**
 * A project the owner has confirmed by name. A detail about a project is stored only when a written source (the company
 * profile or the owner) states it.
 */
export interface Project {
  slug: string;
  name: string;
  /** The project category on the Projects page, from the owner’s project sheet. */
  category: ProjectCategory;
  /** The sector, set only when the project's name says what kind of building it is. */
  sector?: IndustrySlug;
  /** The city, where the company profile gives one. */
  city?: string;
  /** A more exact place (a district, a road or an enclave), where the company profile gives one. */
  area?: string;
  /** The people and companies named for this project in the company profile. */
  client?: string;
  consultant?: string;
  civilContractor?: string;
  mepContractor?: string;
  /** A contractor the profile names without saying which kind. */
  contractor?: string;
  /** Completion year, status, services delivered and size figures: set only when a written source states them. */
  year?: number;
  /** Order of completion within one year (a higher number was completed later). Used after `year` when sorting. */
  completionOrder?: number;
  /** Credit for a picture used under a licence that asks for one (for example Creative Commons). */
  photoCredit?: { text: string; href?: string };
  /** True when the picture is not of this project; it is then always labelled "Illustrative imagery". */
  illustrative?: boolean;
  /** Set when the project is not in the company profile but was named by the client. */
  source?: "client";
  status?: "Completed" | "Ongoing";
  services?: ServiceSlug[];
  stats?: { value: string; label: string }[];
  /** Further pictures, in order, when a project has more than one (the first is `image`). The project page shows them as a gallery. */
  images?: { src: string; width: number; height: number }[];
  /** The project's picture from the company profile, at its real pixel size. */
  image: { src: string; width: number; height: number };
}

export type InsightCategory = "company" | "our-work" | "safety-compliance" | "mep-systems" | "maintenance-operations";

export interface InsightSection {
  heading: string;
  /** Paragraphs; internal links may be written as [text](/path). */
  body: string[];
  /** Sub-sections (H3). */
  sub?: { heading: string; body: string[] }[];
}

export interface Insight {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  services: ServiceSlug[];
  readingMinutes: number;
  /** Opening paragraph, shown above the first heading. */
  intro: string;
  sections: InsightSection[];
  /** Meta description, where it differs from the excerpt. */
  metaDescription?: string;
  /** Questions shown at the end of the article and described as an FAQPage. */
  faqs?: FaqItem[];
}

export type CareerType = "Full-time" | "Contract";

export interface Career {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: CareerType;
  /** e.g. "5–8 years". */
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export type ProjectCategory = "healthcare" | "retail-hospitality" | "commercial-corporate" | "residential" | "government-diplomatic" | "education";
