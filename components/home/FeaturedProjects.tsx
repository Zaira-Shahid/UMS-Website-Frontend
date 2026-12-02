"use client";

import Image from "@/components/ui/StaticImage";
import { useRef, useState, type KeyboardEvent } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SlantedButton, SlantedTab } from "@/components/ui/Slanted";
import { featuredDefaults, featuredDetails, featuredGallery, featuredSectors } from "@/content/home";
import { projects } from "@/content/projects";
import { useScrollRow } from "@/lib/use-scroll-row";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Panels shown per sector: one open, the rest folded. */
const MAX_PANELS = 5;

/**
 * H4 Featured Projects. Slanted sector tabs filter the projects; each sector is a row of slanted photo panels. One panel is open
 * (tags, key figures and the case-study button), the others are folded to a number, a name and a city. Click, tap, focus or
 * (with a mouse) hover a folded panel to open it. Every project is on /projects.
 * The detail lines are placeholders until real figures are supplied (content/home.ts, featuredDetails).
 */
export function FeaturedProjects() {
  const [sector, setSector] = useState(0);
  const [open, setOpen] = useState(0);
  const [view, setView] = useState<"cards" | "panels">("panels");
  // A fixed id, not useId: this section hydrates late (components/ui/Defer.tsx), and useId would not match the server's HTML.
  const id = "featured-projects";
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabList = useRef<HTMLDivElement>(null);
  // On phones the tabs stay on one row and scroll sideways: the chosen tab is centred and a fade hints at more on the right.
  const moreTabs = useScrollRow(tabList, sector);
  const industry = featuredSectors[sector].industry;
  const sectorLabel = featuredSectors[sector].label;
  const inSector = projects.filter((p) => p.sector === industry);
  const shown = inSector.slice(0, MAX_PANELS);

  const choose = (to: number) => {
    setSector(to);
    setOpen(0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const n = featuredSectors.length;
    let to = sector;
    if (e.key === "ArrowRight") to = (sector + 1) % n;
    else if (e.key === "ArrowLeft") to = (sector - 1 + n) % n;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    else return;
    e.preventDefault();
    choose(to);
    tabs.current[to]?.focus();
  };

  return (
    <section aria-labelledby="featured-title" className="relative overflow-hidden bg-[#f2f7fb] py-10 lg:py-14">
      <div className="wrap relative">
        <SectionTitle id="featured-title" lead="Featured Projects" />
        <p className="mt-2 text-[1.0625rem] text-muted lg:text-xl">Explore our work by sector.</p>

        <div
          ref={tabList}
          role="tablist"
          aria-label="Project sectors"
          onKeyDown={onKeyDown}
          className={cn(
            "-mx-[var(--wrap-pad)] mt-6 flex snap-x snap-proximity overflow-x-auto px-[var(--wrap-pad)] pb-px [scrollbar-width:none] lg:mx-0 lg:max-w-[60%] lg:overflow-visible lg:border-b lg:border-blue lg:px-0 [&::-webkit-scrollbar]:hidden",
            moreTabs && "max-md:[mask-image:linear-gradient(to_right,black_86%,transparent)]",
          )}
        >
          {featuredSectors.map((s, i) => (
            <SlantedTab
              key={s.industry}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel`}
              active={i === sector}
              tabIndex={i === sector ? 0 : -1}
              onClick={() => choose(i)}
              className="shrink-0 snap-center whitespace-nowrap px-5 lg:px-9"
            >
              {s.label}
            </SlantedTab>
          ))}
          {/* End spacer so the last tab keeps the page margin when the row is scrolled to the end on phones */}
          <span aria-hidden className="w-[var(--wrap-pad)] shrink-0 lg:hidden" />
        </div>

        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-navy" role="group" aria-label="Layout">
          <span className="text-muted">View:</span>
          {(["panels", "cards"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn("border px-3 py-1 capitalize transition-colors", view === v ? "border-blue-700 bg-blue-700 text-white" : "border-blue-700/40 hover:border-blue-700")}
            >
              {v}
            </button>
          ))}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${sector}`} className="mt-8 lg:mt-10">
          {shown.length === 0 ? (
            <p className="rounded-card border border-border bg-white px-6 py-10 text-center text-muted">
              Projects in this sector will be listed here. See all projects below.
            </p>
          ) : view === "cards" ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {inSector.slice(0, 2).map((p) => (
                <li key={p.slug} className="flex">
                  <ProjectCard project={p} sectorLabel={sectorLabel} />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-2 lg:h-[29rem] lg:flex-row lg:gap-0 lg:[--sl:4rem]">
              {shown.map((p, i) => (
                <li
                  key={p.slug}
                  className={cn(
                    "flex min-w-0 transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none lg:flex-[1_1_0%] lg:[&:not(:first-child)]:-ml-[calc(var(--sl)-0.5rem)]",
                    i === open && "lg:flex-[3.2_1_0%]",
                  )}
                >
                  <ProjectPanel
                    project={p}
                    number={i + 1}
                    active={i === open}
                    sectorLabel={sectorLabel}
                    onOpen={() => setOpen(i)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8 flex justify-center lg:mt-10">
          <SlantedButton href="/projects" variant="outline" className="px-14">
            View All Projects
          </SlantedButton>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, sectorLabel }: { project: Project; sectorLabel: string }) {
  const stock = featuredGallery[p.slug]?.[0];
  const photo = stock ?? p.image;
  const d = featuredDetails[p.slug] ?? featuredDefaults;
  return (
    <article
      aria-label={p.name}
      className="relative isolate flex min-h-[26rem] w-full overflow-hidden bg-navy-950 text-white lg:[clip-path:polygon(2.5rem_0,100%_0,100%_100%,0_100%,0_2.5rem)]"
    >
      <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/10 max-lg:bg-gradient-to-t max-lg:from-navy-950/95 max-lg:via-navy-950/75 max-lg:to-navy-950/30" />
      {stock && <p className="absolute bottom-3 right-4 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]">Illustrative imagery</p>}
      <div className="flex max-w-[34rem] flex-col justify-center gap-3 p-6 lg:pl-12 lg:pr-6">
        <p className="w-fit bg-sky-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy-950">
          {sectorLabel} · Completed {d.year}
        </p>
        <h3 className="font-heading text-[clamp(1.75rem,1.1rem+1.6vw,2.75rem)] font-extrabold leading-[1.05] text-white">{p.name}</h3>
        <p className="text-[1.0625rem] text-white/90">
          {p.city ? `${p.city} · ` : ""}Client: [Name]
        </p>
        {d.tags.length > 0 && (
          <ul aria-label="Services" className="flex flex-wrap gap-2">
            {d.tags.map((t) => (
              <li key={t} className="border border-white/35 bg-white/10 px-2.5 py-0.5 text-[0.8125rem] font-medium">
                {t}
              </li>
            ))}
          </ul>
        )}
        <dl className="mt-1 flex gap-5">
          {d.stats.map((s) => (
            <div key={s.label} className="border-l-[3px] border-blue pl-3">
              <dd className="font-heading text-2xl font-bold leading-none">{s.value}</dd>
              <dt className="mt-1 text-[0.8125rem] text-white/80">{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="text-[0.9375rem] text-white/90">{d.blurb}</p>
        <div className="mt-1">
          <SlantedButton href={`/projects/${p.slug}`} className="py-2.5">
            View Case Study →
          </SlantedButton>
        </div>
      </div>
    </article>
  );
}

function ProjectPanel({
  project: p,
  number,
  active,
  sectorLabel,
  onOpen,
}: {
  project: Project;
  number: number;
  active: boolean;
  sectorLabel: string;
  onOpen: () => void;
}) {
  const stock = featuredGallery[p.slug]?.[0];
  const photo = stock ?? p.image;
  const d = featuredDetails[p.slug] ?? featuredDefaults;
  return (
    <article
      aria-label={p.name}
      className={cn(
        "group relative isolate w-full overflow-hidden rounded-card bg-navy-950 text-white lg:rounded-none lg:[clip-path:polygon(var(--sl)_0,100%_0,calc(100%-var(--sl))_100%,0_100%)]",
        active ? "min-h-[26rem] lg:min-h-0" : "min-h-[4.5rem] lg:min-h-0",
      )}
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes={active ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 15vw, 100vw"}
        className={cn("-z-20 object-cover transition-transform duration-700 ease-out motion-reduce:transition-none", !active && "group-hover:scale-105")}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 transition-colors duration-500",
          active ? "bg-gradient-to-t from-navy-950/95 via-navy-950/55 to-navy-950/20" : "bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-navy-950/25 group-hover:from-navy-950/75",
        )}
      />

      {stock && active && (
        <p className="absolute right-4 top-3 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)] lg:right-[calc(var(--sl)+0.5rem)]">
          Illustrative imagery
        </p>
      )}
      {active ? (
        <div className="flex h-full flex-col justify-end gap-3 p-6 lg:pb-8 lg:pl-[calc(var(--sl)+1.25rem)] lg:pr-[calc(var(--sl)+1rem)]">
          <p className="w-fit bg-sky-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy-950">
            {sectorLabel} · Completed {d.year}
          </p>
          <h3 className="font-heading text-[clamp(1.75rem,1.1rem+1.6vw,2.75rem)] font-extrabold leading-[1.05] text-white">{p.name}</h3>
          <p className="text-[1.0625rem] text-white/90">
            {p.city ? `${p.city} · ` : ""}Client: [Name]
          </p>
          {d.tags.length > 0 && (
            <ul aria-label="Services" className="flex flex-wrap gap-2">
              {d.tags.map((t) => (
                <li key={t} className="border border-white/35 bg-white/10 px-2.5 py-0.5 text-[0.8125rem] font-medium">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <dl className="mt-1 flex gap-5">
            {d.stats.map((s) => (
              <div key={s.label} className="border-l-[3px] border-blue pl-3">
                <dd className="font-heading text-2xl font-bold leading-none">{s.value}</dd>
                <dt className="mt-1 text-[0.8125rem] text-white/80">{s.label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-2">
            <SlantedButton href={`/projects/${p.slug}`} className="py-2.5">
              View Case Study →
            </SlantedButton>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          onFocus={onOpen}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") onOpen();
          }}
          aria-label={`Show ${p.name}`}
          className="absolute inset-0 flex items-center gap-3 px-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-300 lg:flex-col lg:items-start lg:justify-end lg:gap-1.5 lg:pb-8 lg:pl-9 lg:pr-[calc(var(--sl)+0.25rem)]"
        >
          <span aria-hidden className="font-heading text-sm font-bold text-sky-300">
            {String(number).padStart(2, "0")}
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-lg font-bold leading-tight text-white [overflow-wrap:anywhere] lg:text-[0.9375rem]">{p.name}</span>
            {p.city && <span className="mt-1 block text-sm text-white/80">{p.city}</span>}
          </span>
        </button>
      )}
    </article>
  );
}
