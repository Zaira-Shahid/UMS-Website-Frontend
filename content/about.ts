import { dummyMission, dummyValues } from "./dummy";

/** About UMS content. Wording lives in content/dummy.ts and still needs owner approval (CONTENT_TO_VERIFY.md). */

export const mission: { statement: string; vision: string } = dummyMission;

export const values: { title: string; description: string }[] = dummyValues;

/** Engineering & Delivery Capabilities (mockup 15). General wording about how the work is organised; no claims about people or numbers. */
export type CapabilityIcon = "tender" | "coordination" | "install" | "quality";

export const capabilities: { title: string; text: string; icon: CapabilityIcon }[] = [
  { title: "Tender & Planning", text: "We review tender documents, define the scope and plan the work around key project milestones.", icon: "tender" },
  { title: "Design & Coordination", text: "We coordinate drawings, resolve clashes and align building systems before work begins on site.", icon: "coordination" },
  { title: "Procurement & Installation", text: "We source equipment and materials, then coordinate installation with the site team.", icon: "install" },
  { title: "Quality & Commissioning", text: "We inspect installations, test system performance and document results for handover.", icon: "quality" },
];

/** Core values icons (mockup 14), by value title. */
export const valueIcons: Record<string, "ruler" | "hardhat" | "shield" | "handshake" | "layers" | "award"> = {
  Precision: "ruler",
  Safety: "hardhat",
  Integrity: "shield",
  Collaboration: "handshake",
  Reliability: "layers",
  Craft: "award",
};

/** "Who We Are" and "What We Do" on the About page, in the client's wording. */
export const whoWeAre =
  "UMS is a comprehensive MEP service provider. We deliver integrated solutions across HVAC, fire protection, public health, swimming pools and fountains, ELV, HT/LT and BMS, offering both specialised individual services and complete MEP packages.";

export const whatWeDo = "Five disciplines, offered as standalone services or as a fully integrated solution.";

/**
 * The four "More About UMS" points. Each paragraph rests only on the company profile and on what the linked page already says;
 * they await the client's approval (CONTENT_TO_VERIFY.md).
 */
export const moreAbout: { href: string; title: string; text: string }[] = [
  {
    href: "/about/mission-values",
    title: "Mission & Values",
    text: "The UMS company profile states the company's mission as providing superior specialty contracting services by creating mutually rewarding relationships in a safe, honest and open environment. Its vision is to develop a platform that provides ultimate and precise solutions for MEP projects. Client satisfaction and employee commitment to excellence are named as top priorities.",
  },
  {
    href: "/about/capabilities",
    title: "Capabilities",
    text: "Work starts with the tender documents: the scope is defined and the job is planned around the key project milestones. Drawings are then coordinated and clashes resolved before work begins on site. Equipment and materials are sourced and installed with the site team, and installations are inspected, tested and documented for handover.",
  },
  {
    href: "/quality-safety-delivery",
    title: "Quality, Safety & Delivery",
    text: "Quality control, safe working, testing, commissioning and handover run through the life of an MEP package. Material approvals, inspections and test records build up as the work progresses, and safety planning covers tasks such as work at height, hot work and live electrical work. The organisation chart in the company profile includes QA & QC and an HSE department.",
  },
  {
    href: "/industries",
    title: "Industries",
    text: "Each kind of building asks something different of its services, from clean air in a hospital to heavy power in a factory. The projects named in the company profile include hospitals, malls and offices, apartment buildings, and institutional buildings such as courts and embassies. The Industries page sets out the demands of each sector and the disciplines that matter most in it.",
  },
];
