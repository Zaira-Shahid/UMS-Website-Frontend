import type { ServiceSlug } from "@/types";

/** Short labels used by the hero chips, the mobile service grid and the footer (as in the approved mockups). */
export const serviceLabel: Record<ServiceSlug, string> = {
  "integrated-mep": "Integrated MEP",
  hvac: "HVAC",
  "fire-fighting": "Fire Fighting",
  plumbing: "Public Health",
  "electrical-elv": "Electrical & ELV",
  "pools-fountains": "Pools & Fountains",
};

/** Order of the chips and the mobile grid (mockups 01 and 02). */
export const chipOrder: ServiceSlug[] = ["integrated-mep", "hvac", "fire-fighting", "plumbing", "pools-fountains", "electrical-elv"];

/** Order of the footer's Services column: the same order as everywhere else. */
export const footerServiceOrder: ServiceSlug[] = chipOrder;
