import { byRecency } from "@/lib/recency";
import type { IndustrySlug, Project } from "@/types";

/** The four sector filters on /projects. `param` is the ?sector= value; `industry` is the matching sector in the data. */
export const projectSectors: { param: string; industry: IndustrySlug; label: string; heading: string }[] = [
  { param: "residential", industry: "residential-mixed-use", label: "Residential", heading: "Residential Projects" },
  { param: "commercial-retail", industry: "commercial-retail", label: "Commercial & Retail", heading: "Commercial & Retail Projects" },
  { param: "healthcare", industry: "healthcare", label: "Healthcare", heading: "Healthcare Projects" },
  { param: "institutional", industry: "education-institutional", label: "Institutional", heading: "Institutional Projects" },
];

/** A project's picture from the company profile (public/images/projects/real/). The pixel size is the real size of the picture. */
const img = (slug: string, width: number, height: number) => ({ src: `/images/projects/real/${slug}.jpg`, width, height });

/** A neutral fountain picture (not of any project), for projects without a picture of their own. */
const fountain = { src: "/images/projects/fountain-illustrative.jpg", width: 240, height: 150 };

const H: IndustrySlug = "healthcare";
const C: IndustrySlug = "commercial-retail";
const R: IndustrySlug = "residential-mixed-use";
const I: IndustrySlug = "education-institutional";

/**
 * The projects in the company profile (UMS Profile.pdf, "Our Projects"): name, place, client, consultant and contractors exactly
 * as the profile gives them, with each project's picture from the profile. A project has a sector only when its name says what
 * kind of building it is (a hospital, a mall, apartments, an embassy, a school, a court). The others are listed under "More
 * Projects". The profile states no completion year, status, services or scope for any project, and one size figure (500 beds),
 * so nothing else is stated about any project: no scope, dates, values or UMS's own role. Add year, status, services and
 * stats only from a written source; the Featured Projects panel shows them as soon as they are here. Page numbers in the
 * "source" comments are the pages of the PDF.
 *
 * ORDER: every view lists the most recently completed project first: by `year`, then by `completionOrder` within a year
 * (higher = completed later). Projects without a year come last and keep the order they have below. Fill in `year` (and
 * `completionOrder` where two share a year) and the whole site re-orders itself.
 */
const list: Project[] = [
  // Healthcare
  // source: company profile p.12
  { slug: "buch-international-hospital", name: "Buch International Hospital", sector: H, city: "Multan", client: "Buch Villas", consultant: "Simod", civilContractor: "Pro-Health", year: undefined, completionOrder: undefined, images: [img("buch-international-hospital-night-hd", 1600, 899), img("buch-international-hospital-hd", 1600, 899)], image: img("buch-international-hospital-night-hd", 1600, 899) },
  // source: company profile p.13
  { slug: "lady-reading-hospital", name: "Lady Reading Hospital", sector: H, city: "Peshawar", client: "C&W", consultant: "Allied Consultant", civilContractor: "Sarhad Construction", year: undefined, completionOrder: undefined, photoCredit: { text: "Photo: Adnan Photography" }, image: img("lady-reading-hospital-hd", 1600, 1200) },
  // source: company profile p.12
  { slug: "peshawar-general-hospital", name: "Peshawar General Hospital", sector: H, city: "Peshawar", client: "PGH", consultant: "Simode", year: undefined, completionOrder: undefined, image: img("peshawar-general-hospital-hd", 1600, 1066) },
  // source: company profile p.13
  { slug: "mukhtar-a-sheikh-memorial-welfare-hospital", name: "500 Bed Mukhtar A. Sheikh Memorial Welfare Hospital", sector: H, city: "Multan", client: "MASWMH", consultant: "NESPAK", civilContractor: "Banu Mukhtar Constructor Private Limited", stats: [{ value: "500", label: "Beds" }], year: undefined, completionOrder: undefined, image: img("mukhtar-a-sheikh-memorial-welfare-hospital-hd", 1920, 1153) },
  // source: company profile p.11
  { slug: "sahiwal-international-hospital", name: "Sahiwal International Hospital", sector: H, city: "Sahiwal", client: "Sahiwal International Hospital", year: undefined, completionOrder: undefined, image: img("sahiwal-international-hospital-up", 1280, 879) },
  // source: company profile p.25
  { slug: "ajwa-city-hospital-sahiwal", name: "Ajwa City Hospital", sector: H, city: "Sahiwal", client: "Ajwa City", year: undefined, completionOrder: undefined, illustrative: true, image: img("ajwa-city-hospital-sahiwal-hd", 1600, 842) },
  // source: company profile p.21
  { slug: "pakistan-childrens-heart-hospital", name: "Pakistan Children's Heart Hospital & Research Institute", sector: H, client: "PCHF", consultant: "Global Hi-Tech", year: undefined, completionOrder: undefined, illustrative: true, image: img("pakistan-childrens-heart-hospital-hd", 1600, 842) },
  // source: company profile p.24
  { slug: "fauji-foundation-nursing-hospital", name: "Fauji Foundation Nursing Hospital", sector: H, client: "Pro Health", consultant: "Global Hi-Tech", year: undefined, completionOrder: undefined, illustrative: true, image: img("fauji-foundation-nursing-hospital-hd", 1600, 842) },
  // source: company profile p.24
  { slug: "fauji-foundation-private-hospital", name: "Fauji Foundation Private Hospital", sector: H, client: "Pro Health", consultant: "Global Hi-Tech", year: undefined, completionOrder: undefined, illustrative: true, image: img("fauji-foundation-private-hospital-hd", 1600, 843) },
  // source: company profile p.20
  { slug: "fauji-foundation-artificial-limb-centre", name: "Fauji Foundation Artificial Limb Centre", sector: H, client: "Pro Health", consultant: "Global Hi-Tech", year: undefined, completionOrder: undefined, illustrative: true, image: img("fauji-foundation-artificial-limb-centre-hd", 1600, 842) },

  // Commercial & Retail
  // source: company profile p.10
  { slug: "elanza-mall", name: "Elanza Mall", sector: C, city: "Islamabad", area: "Gulberg", client: "Elanza Mall", consultant: "UPDL", year: undefined, completionOrder: undefined, illustrative: true, image: img("elanza-mall-hd", 1600, 840) },
  // source: company profile p.9
  { slug: "mall-of-sargodha", name: "Mall of Sargodha", sector: C, city: "Sargodha", client: "Capital Builder", consultant: "Rahim Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("mall-of-sargodha-hd", 1600, 840) },
  // source: company profile p.10
  { slug: "d8-mall-gulberg", name: "D8 Mall Gulberg", sector: C, city: "Islamabad", area: "Gulberg", client: "D8 Mall", consultant: "HM Consultant", year: undefined, completionOrder: undefined, photoCredit: { text: "Image: Zameen.com" }, image: img("d8-mall-gulberg-hd", 1600, 694) },
  // source: company profile p.11
  { slug: "gulberg-mall-and-signature-living", name: "Gulberg Mall and Signature Living", sector: C, client: "GMSL", consultant: "Sohail Ahmed Associates", year: undefined, completionOrder: undefined, image: img("gulberg-mall-and-signature-living-up", 1280, 913) },
  // source: company profile p.22
  { slug: "centro-commercial-eighteen", name: "Centro Commercial Eighteen", sector: C, city: "Islamabad", area: "Eighteen", client: "Elite Estates", consultant: "Promag", year: undefined, completionOrder: undefined, illustrative: true, image: img("centro-commercial-eighteen-hd", 1600, 842) },
  // source: company profile p.23
  { slug: "cggc-head-office-eighteen", name: "CGGC Head Office at Eighteen", sector: C, city: "Islamabad", area: "Eighteen", client: "CGGC (China Energy)", consultant: "Promag", year: undefined, completionOrder: undefined, illustrative: true, image: img("cggc-head-office-eighteen-hd", 1600, 843) },
  // source: company profile p.18
  { slug: "ubl-tower-karachi", name: "UBL Tower", sector: C, city: "Karachi", client: "UBL", consultant: "S. Mehboob & Company", mepContractor: "Mecatech (Pvt.) Ltd", year: undefined, completionOrder: undefined, photoCredit: { text: "Photo: King Eliot, CC BY-SA 4.0, via Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Ubl_Tower_HQ.jpg" }, image: img("ubl-tower-karachi-hd", 1600, 1200) },
  // source: company profile p.19
  { slug: "eobi-house-g-10-4", name: "EOBI House", sector: C, city: "Islamabad", area: "G-10/4", client: "EOBI", consultant: "NESPAK", civilContractor: "Builder Associate (Pvt.) Ltd.", year: undefined, completionOrder: undefined, illustrative: true, image: img("eobi-house-g-10-4-hd", 1600, 842) },
  // source: company profile p.19
  { slug: "ptet-tele-house-g-10-4", name: "PTET Tele House", sector: C, city: "Islamabad", area: "G-10/4", client: "EOBI", consultant: "Naqvi and Siddique", mepContractor: "Builder Associate (Pvt.) Ltd.", year: undefined, completionOrder: undefined, illustrative: true, image: img("ptet-tele-house-g-10-4-hd", 1600, 842) },

  // Residential
  // source: company profile p.22
  { slug: "the-garden-residencia", name: "The Garden Residencia", sector: R, client: "Arctec Design Consultant", consultant: "Sohail Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("the-garden-residencia-hd", 1600, 844) },
  // source: company profile p.23
  { slug: "cggc-apartment-building-eighteen", name: "CGGC Apartment Building at Eighteen", sector: R, city: "Islamabad", area: "Eighteen", client: "CGGC (China Energy)", consultant: "Promag", year: undefined, completionOrder: undefined, illustrative: true, image: img("cggc-apartment-building-eighteen-hd", 1600, 842) },
  // source: company profile p.17
  { slug: "mint-properties-apartments-lahore", name: "Mint Properties Apartments", sector: R, city: "Lahore", client: "60L Apartment (Pvt.) Ltd", consultant: "Innovative Engineering Services", year: undefined, completionOrder: undefined, illustrative: true, image: img("mint-properties-apartments-lahore-hd", 1600, 843) },
  // source: company profile p.25
  { slug: "rhodium-apartment-building", name: "Rhodium Apartment Building", sector: R, city: "Islamabad", client: "Potohar Builders", consultant: "S. Mehboob & Company", year: undefined, completionOrder: undefined, illustrative: true, image: img("rhodium-apartment-building-hd", 1600, 843) },

  // Institutional
  // source: company profile p.15
  { slug: "islamabad-high-court", name: "Islamabad High Court", sector: I, city: "Islamabad", area: "G-5", client: "PWD", consultant: "Matrix Design", civilContractor: "HRL", year: undefined, completionOrder: undefined, image: img("islamabad-high-court-hd", 1600, 840) },
  // source: company profile p.14
  { slug: "pakistan-cricket-board-house", name: "Pakistan Cricket Board House", sector: I, city: "Lahore", area: "Jail Road", client: "PCB", consultant: "NESPAK", civilContractor: "Shahzaman", year: undefined, completionOrder: undefined, illustrative: true, image: img("pakistan-cricket-board-house-hd", 1600, 840) },
  // source: company profile p.15
  { slug: "prime-minister-house-conference-hall-and-office-block", name: "Conference Hall and Office Block at Prime Minister House", sector: I, city: "Islamabad", client: "PWD", consultant: "NESPAK", civilContractor: "Ch. Mubarak", year: undefined, completionOrder: undefined, illustrative: true, image: img("prime-minister-house-conference-hall-and-office-block-hd", 1600, 843) },
  // source: company profile p.17
  { slug: "philippine-embassy", name: "Philippine Embassy", sector: I, city: "Islamabad", area: "Diplomatic Enclave", client: "Philippine Embassy", consultant: "SEM Engineers", civilContractor: "Gold Roof", year: undefined, completionOrder: undefined, illustrative: true, image: img("philippine-embassy-hd", 1600, 842) },
  // source: company profile p.16
  { slug: "turkish-embassy-staff-lodges", name: "Turkish Embassy Staff Lodges", sector: I, city: "Islamabad", area: "Diplomatic Enclave", client: "Ministry of Foreign Affairs", consultant: "Gürmen Mühendislik Ltd. Şti.", civilContractor: "Siyah Kalem", mepContractor: "Cozmuler", year: undefined, completionOrder: undefined, illustrative: true, image: img("turkish-embassy-staff-lodges-hd", 1600, 842) },
  // source: company profile p.16
  { slug: "jordan-ambassador-residence", name: "Jordan Ambassador Residence", sector: I, city: "Islamabad", area: "Diplomatic Enclave", client: "Jordan Embassy", consultant: "Design Advisor", civilContractor: "Gold Roof", year: undefined, completionOrder: undefined, illustrative: true, image: img("jordan-ambassador-residence-hd", 1600, 842) },
  // source: company profile p.14
  { slug: "lecole-school-lahore", name: "Lecole School", sector: I, city: "Lahore", client: "Lecole School", consultant: "Suhail Ahmed Associates", civilContractor: "EMC", year: undefined, completionOrder: undefined, illustrative: true, image: img("lecole-school-lahore-hd", 1600, 840) },
  // source: company profile p.20
  { slug: "fauji-foundation-nursing-college", name: "Fauji Foundation Nursing College", sector: I, client: "Pro Health", consultant: "Global Hi-Tech", year: undefined, completionOrder: undefined, illustrative: true, image: img("fauji-foundation-nursing-college-hd", 1600, 842) },

  // Named by the client in the feedback notes (not in the company profile): the name, Lahore and fountain works only.
  // source: client feedback notes
  { slug: "lahore-railway-station", name: "Lahore Railway Station", sector: I, city: "Lahore", services: ["pools-fountains"], source: "client", photoCredit: { text: "Photo: Joe mon bkk, CC BY-SA 4.0, via Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Lahore-railway-station.jpg" }, year: undefined, completionOrder: undefined, image: { src: "/images/projects/real/lahore-railway-station-hd.jpg", width: 1600, height: 902 } },
  // source: client feedback notes
  { slug: "neela-gumbad-lahore", name: "Neela Gumbad", sector: I, city: "Lahore", services: ["pools-fountains"], source: "client", illustrative: true, year: undefined, completionOrder: undefined, image: fountain },

  // The name does not say what kind of building these are: listed under "More Projects"
  // source: company profile p.8
  { slug: "see-3-development", name: "SEE 3 Development", sector: C, client: "Arctec Design Consultant", consultant: "Sohail Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("arctec-tower-development-hd", 1600, 840) },
  // source: company profile p.8
  { slug: "bee-3-development", name: "BEE 3 Development", sector: C, client: "Arctec Design Consultant", consultant: "Sohail Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("arctec-tower-development-hd", 1600, 840) },
  // source: company profile p.9
  { slug: "see-2-development", name: "SEE 2 Development", sector: C, client: "Arctec Design Consultant", consultant: "Sohail Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("arctec-tower-development-hd", 1600, 840) },
  // source: company profile p.21
  { slug: "trust-one-diplomatic-enclave", name: "Trust One Diplomatic Enclave", client: "Trust One Diplomatic Enclave", consultant: "Sohail Associate", year: undefined, completionOrder: undefined, illustrative: true, image: img("trust-one-diplomatic-enclave-hd", 1600, 842) },
  // source: company profile p.18
  { slug: "grand-hyatt-towers", name: "Grand Hyatt Towers", city: "Islamabad", area: "One Constitution Avenue", client: "BNP (Pvt.) Ltd", civilContractor: "S. Mehboob & Company", year: undefined, completionOrder: undefined, illustrative: true, image: img("grand-hyatt-towers-hd", 1600, 842) },
  // source: company profile p.26
  { slug: "jazz-destiny", name: "Jazz Destiny", city: "Islamabad", client: "Mobilink Jazz", consultant: "SRDW Design Works", year: undefined, completionOrder: undefined, illustrative: true, image: img("jazz-destiny-hd", 1600, 842) },
];

export const projects: Project[] = byRecency(list);
