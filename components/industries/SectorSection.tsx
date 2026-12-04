import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { Button } from "@/components/ui/Button";
import { ServiceIcon, serviceColor } from "@/components/ui/ServiceIcon";
import { quoteHref } from "@/content/navigation";
import { projects } from "@/content/projects";
import { serviceBySlug } from "@/content/services";
import { placeOf, sectorOf } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Industry } from "@/types";

/** Related projects shown per sector; the sector's own project view lists them all. */
const MAX_PROJECTS = 6;

/**
 * One anchored sector (/industries#<slug>): its introduction, its own challenges and requirements, the disciplines that
 * matter most there, and the real projects recorded in that sector (none are shown for a sector that has none).
 */
export function SectorSection({ industry: i, index }: { industry: Industry; index: number }) {
  const inSector = projects.filter((p) => p.sector === i.slug);
  const sector = inSector[0] ? sectorOf(inSector[0]) : undefined;

  return (
    <section id={i.slug} aria-labelledby={`${i.slug}-title`} className={cn("scroll-mt-32 py-10 md:py-14", index % 2 === 0 ? "bg-white" : "bg-[#f2f7fb]")}>
      <div className="wrap">
        <div className="max-w-4xl">
          <span aria-hidden className="accent-bar" />
          <h2 id={`${i.slug}-title`} className="mt-4 text-[clamp(1.75rem,1rem+2.2vw,2.75rem)] font-extrabold leading-tight text-navy">
            {i.name}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy md:text-lg">{i.summary}</p>
        </div>

        <h3 className="mt-8 font-heading text-xl font-bold text-navy">Challenges and requirements</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {i.challenges.map((c) => (
            <li key={c.title} className="rounded-card border border-blue/30 bg-white p-4 shadow-card">
              <h4 className="font-heading text-lg font-bold leading-tight text-navy">{c.title}</h4>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>

        <div className={cn("mt-8 grid gap-8", inSector.length > 0 && "lg:grid-cols-2 lg:gap-12")}>
          <div>
            <h3 className="font-heading text-xl font-bold text-navy">Disciplines that matter most</h3>
            <ol className="mt-3 grid gap-3">
              {i.disciplines.map((d) => {
                const s = serviceBySlug(d.slug);
                if (!s) return null;
                const color = serviceColor(s.slug);
                return (
                  <li key={d.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex gap-3 rounded-card border border-blue/50 bg-white p-3 transition-colors hover:border-blue">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg" style={{ background: `color-mix(in srgb, ${color} 14%, white)`, color }}>
                        <ServiceIcon slug={s.slug} className="size-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1 font-heading font-bold text-navy group-hover:text-blue-700">
                          {s.name}
                          <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                        </span>
                        <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{d.why}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>

          {inSector.length > 0 && sector && (
            <div>
              <h3 className="font-heading text-xl font-bold text-navy">Related projects</h3>
              <ul className="mt-3 divide-y divide-line rounded-card border border-line bg-white px-4">
                {inSector.slice(0, MAX_PROJECTS).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/projects/${p.slug}`} className="group block py-2.5">
                      <span className="block font-semibold leading-snug text-navy group-hover:text-blue-700">{p.name}</span>
                      {placeOf(p) && <span className="block text-sm text-muted">{placeOf(p)}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/projects?sector=${sector.param}`} className="mt-3 inline-flex items-center gap-1.5 font-heading font-bold text-blue-700 hover:text-navy">
                All {sector.label} projects
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          )}
        </div>

        <Button href={quoteHref({ sector: i.slug, service: i.services.join(",") })} size="lg" className="mt-8 h-auto min-h-12 whitespace-normal py-3 text-center">
          Request a quote for {i.name}
        </Button>
      </div>
    </section>
  );
}
