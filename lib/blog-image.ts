import type { Insight, ServiceSlug } from "@/types";

export interface BlogImage {
  src: string;
  width: number;
  height: number;
  /** Credit for a licensed picture; shown at the foot of the article. */
  credit?: { text: string; href: string };
}

const p = (service: string, file: string, width: number, height: number): BlogImage => ({ src: `/images/services/${service}/${file}`, width, height });

/** The photos available for each service (stock photography, as on the Services pages). */
const pool: Record<ServiceSlug, BlogImage[]> = {
  "integrated-mep": [p("integrated-mep", "card.jpg", 460, 159), p("integrated-mep", "hero.jpg", 948, 233), p("integrated-mep", "app-1.jpg", 459, 146), p("integrated-mep", "app-2.jpg", 458, 146), p("integrated-mep", "included.jpg", 460, 245)],
  hvac: [p("hvac", "card.jpg", 461, 159)],
  "fire-fighting": [p("fire-fighting", "card.jpg", 460, 159)],
  plumbing: [p("plumbing", "card.jpg", 461, 159)],
  "electrical-elv": [p("electrical-elv", "card.jpg", 460, 150)],
  "pools-fountains": [p("pools-fountains", "card.jpg", 461, 150)],
};

/** The picture supplied for one article, saved as public/images/blog/<slug>.jpg. */
const own = (slug: string, width: number, height: number): BlogImage => ({ src: `/images/blog/${slug}.jpg`, width, height });

/**
 * Every article has a picture of its own, so no two cards in the list repeat. Each picture is saved as public/images/blog/<slug>.jpg. A new article without an entry
 * here falls back to a photo of its first service.
 */
const bySlug: Record<string, BlogImage> = {
  "fire-sprinkler-system-types-installation-maintenance": own("fire-sprinkler-system-types-installation-maintenance", 1600, 900),
  "fire-hose-reel-vs-hydrant-installation-testing": own("fire-hose-reel-vs-hydrant-installation-testing", 1600, 800),
  "hvac-solutions-we-provide": own("hvac-solutions-we-provide", 1344, 756),
  "about-ultimate-mechanical-solutions": own("about-ultimate-mechanical-solutions", 1344, 756),
  "our-mission-vision-and-commitment": own("our-mission-vision-and-commitment", 1344, 756),
  "our-core-values": own("our-core-values", 1344, 756),
  "plumbing-solutions-we-provide": own("plumbing-solutions-we-provide", 1344, 756),
  "fire-fighting-works-we-provide": own("fire-fighting-works-we-provide", 1344, 756),
  "electrical-and-elv-solutions-we-provide": own("electrical-and-elv-solutions-we-provide", 1344, 756),
  "fountain-and-swimming-pool-solutions-we-provide": own("fountain-and-swimming-pool-solutions-we-provide", 1344, 756),
  "our-project-portfolio-at-a-glance": own("our-project-portfolio-at-a-glance", 1344, 756),
  "concealed-plumbing-fixtures-pros-cons-installation": own("concealed-plumbing-fixtures-pros-cons-installation", 1344, 756),
  "fire-protection-inspection-records": own("fire-protection-inspection-records", 1493, 640),
  "vrf-and-chilled-water-systems": own("vrf-and-chilled-water-systems", 1493, 640),
  "coordinating-mep-shop-drawings": own("coordinating-mep-shop-drawings", 1493, 640),
  "hvac-maintenance-planning": own("hvac-maintenance-planning", 1493, 640),
  "mep-handover-documentation": own("mep-handover-documentation", 1493, 640),
  "how-our-team-is-organised": own("how-our-team-is-organised", 1493, 640),
  "site-safety-planning-for-mep-works": p("integrated-mep", "hero.jpg", 948, 233),
};

/** The post's own picture; otherwise the first service decides it, and for the general MEP posts the slug picks among the MEP photos. */
export function blogImage(a: Pick<Insight, "slug" | "services">): BlogImage {
  if (bySlug[a.slug]) return bySlug[a.slug];
  const photos = pool[a.services[0] ?? "integrated-mep"];
  let h = 0;
  for (const c of a.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return photos[h % photos.length];
}
