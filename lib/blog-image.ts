import { photo, type PhotoKey } from "@/content/images";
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

/** A stock photo from the site's photo list (content/images.ts), as a blog picture. */
const stock = (key: PhotoKey): BlogImage => {
  const p = photo(key);
  return { src: p.src, width: p.width, height: p.height };
};

/**
 * Every article has a picture of its own, so no two cards in the list repeat. Local pictures are the Services photos; the
 * others are the stock photos the site already uses (labelled as illustrative where shown). A new article without an entry
 * here falls back to a photo of its first service.
 */
const bySlug: Record<string, BlogImage> = {
  "fire-sprinkler-system-types-installation-maintenance": {
    src: "/images/blog/sprinkler-valve-room.jpg",
    width: 1600,
    height: 1200,
    credit: { text: "Photo: Kgbo, CC BY-SA 4.0, via Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Automatic_Fire_Sprinkler_Systems,_Brisbane,_2021.jpg" },
  },
  "fire-hose-reel-vs-hydrant-installation-testing": p("fire-fighting", "card.jpg", 460, 159),
  "concealed-plumbing-fixtures-pros-cons-installation": p("plumbing", "card.jpg", 461, 159),
  "fire-protection-inspection-records": stock("breakerPanel"),
  "fire-fighting-works-we-provide": stock("pumpRoom"),
  "plumbing-solutions-we-provide": stock("highRise"),
  "vrf-and-chilled-water-systems": p("integrated-mep", "app-2.jpg", 458, 146),
  "hvac-maintenance-planning": stock("glassTower"),
  "hvac-solutions-we-provide": p("hvac", "card.jpg", 461, 159),
  "electrical-and-elv-solutions-we-provide": p("electrical-elv", "card.jpg", 460, 150),
  "fountain-and-swimming-pool-solutions-we-provide": p("pools-fountains", "card.jpg", 461, 150),
  "site-safety-planning-for-mep-works": p("integrated-mep", "hero.jpg", 948, 233),
  "coordinating-mep-shop-drawings": p("integrated-mep", "included.jpg", 460, 245),
  "mep-handover-documentation": p("integrated-mep", "app-1.jpg", 459, 146),
  "about-ultimate-mechanical-solutions": stock("wavyRoof"),
  "our-mission-vision-and-commitment": stock("facade"),
  "our-core-values": p("integrated-mep", "card.jpg", 460, 159),
  "how-our-team-is-organised": stock("glassReflection"),
  "our-project-portfolio-at-a-glance": stock("poolFountain"),
};

/** The post's own picture; otherwise the first service decides it, and for the general MEP posts the slug picks among the MEP photos. */
export function blogImage(a: Pick<Insight, "slug" | "services">): BlogImage {
  if (bySlug[a.slug]) return bySlug[a.slug];
  const photos = pool[a.services[0] ?? "integrated-mep"];
  let h = 0;
  for (const c of a.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return photos[h % photos.length];
}
