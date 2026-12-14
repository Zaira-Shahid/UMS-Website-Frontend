"use client";

import Image from "@/components/ui/StaticImage";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "@/components/ui/lucide";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SlantedButton, SlantedTab } from "@/components/ui/Slanted";
import { featuredGallery, featuredSectors } from "@/content/home";
import { projects } from "@/content/projects";
import { serviceLabel } from "@/content/service-labels";
import { useScrollRow } from "@/lib/use-scroll-row";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Projects shown per sector: one wide (open) panel and up to four narrow ones. */
const MAX_PANELS = 5;

/** Flex-grow of the open strip; every other strip has 1. */
const OPEN_GROW = 5;
/** A mouse must rest on a strip this long before it opens, so sweeping across the row does not open every strip. */
const HOVER_DELAY = 120;

/** Only sectors that have projects get a tab. */
const sectors = featuredSectors
  .map((s) => ({ ...s, list: projects.filter((p) => p.sector === s.industry).slice(0, MAX_PANELS) }))
  .filter((s) => s.list.length > 0);

/** The sharpest picture there is for a project: its stock photo where the home page has one (labelled), otherwise its profile picture. */
function photoOf(p: Project) {
  const stock = featuredGallery[p.slug]?.[0];
  return { ...(stock ?? p.image), illustrative: !!stock || !!p.illustrative };
}

/**
 * H4 Featured Projects: slanted sector tabs and one row of slanted photo panels. One panel is wide (the project's tag, name,
 * place, client and a case-study button), the others are narrow (number, name, city). Hovering, focusing or tapping a narrow panel
 * widens it where it stands and the open one narrows: the order never changes. The last one opened stays open. On phones the open
 * project is one full-width card with a row of small chips under it.
 * Only facts from content/projects.ts are shown: service chips, status, year and up to three key figures appear when the
 * data has them; a missing field is left out, never made up (see CONTENT_TO_VERIFY.md).
 */
export function FeaturedProjects() {
  const router = useRouter();
  const [sector, setSector] = useState(0);
  // The open project of the current sector.
  const [openSlug, setOpenSlug] = useState(() => sectors[0].list[0].slug);
  // A fixed id, not useId: this section hydrates late (components/ui/Defer.tsx), and useId would not match the server's HTML.
  const id = "featured-projects";
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabList = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const intent = useRef<number | undefined>(undefined);
  // On phones the tabs stay on one row and scroll sideways: the chosen tab is centred and a fade hints at more on the right.
  const moreTabs = useScrollRow(tabList, sector);

  const current = sectors[sector];
  // Service chips need more room than the usual panel has.
  const tall = current.list.some((p) => p.services?.length);
  const bySlug = (slug: string) => current.list.find((p) => p.slug === slug)!;

  const cancelIntent = () => window.clearTimeout(intent.current);
  useEffect(() => () => window.clearTimeout(intent.current), []);

  const open = (slug: string) => {
    cancelIntent();
    setOpenSlug(slug);
  };

  /** Previous and next arrows: the neighbouring project, round the ends. */
  const step = (by: number) => {
    const list = current.list;
    const i = list.findIndex((p) => p.slug === openSlug);
    open(list[(i + by + list.length) % list.length].slug);
  };

  const choose = (to: number) => {
    setSector(to);
    open(sectors[to].list[0].slug);
  };

  /** Hover intent. Leaving a strip (also into the gap beside it) cancels, so only a strip the mouse stays on opens. */
  const onEnter = (slug: string) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch opens on tap
    cancelIntent();
    if (slug !== openSlug) intent.current = window.setTimeout(() => open(slug), HOVER_DELAY);
  };

  const onTabKeyDown = (e: KeyboardEvent) => {
    const n = sectors.length;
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

  /** Arrow keys move between the strips; the one reached opens in place. */
  const onRowKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const items = [...(row.current?.querySelectorAll<HTMLElement>("[data-fp]") ?? [])];
    const i = items.findIndex((el) => el.closest("li")?.contains(e.target as Node));
    if (i < 0) return;
    e.preventDefault();
    const to = items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length];
    to.focus({ preventScroll: true });
    open(to.dataset.fp!);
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
          onKeyDown={onTabKeyDown}
          className={cn(
            "-mx-[var(--wrap-pad)] mt-6 flex snap-x snap-proximity overflow-x-auto px-[var(--wrap-pad)] pb-px [scrollbar-width:none] lg:mx-0 lg:max-w-[60%] lg:overflow-visible lg:border-b lg:border-blue lg:px-0 [&::-webkit-scrollbar]:hidden",
            moreTabs && "max-md:[mask-image:linear-gradient(to_right,black_86%,transparent)]",
          )}
        >
          {sectors.map((s, i) => (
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

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${sector}`} className="mt-8 lg:mt-10">
          {/* Desktop (from 1024px): the row of slanted panels */}
          <ul
            ref={row}
            onKeyDown={onRowKeyDown}
            aria-label={`${current.label} projects`}
            // --open-w is the final width of the open strip: its text is laid out at that width from the start, so it never re-wraps.
            style={{ "--open-w": `calc((100cqw + ${current.list.length - 1} * (var(--sl) - 0.5rem)) * ${OPEN_GROW / (OPEN_GROW + current.list.length - 1)})` } as CSSProperties}
            className={cn("hidden [container-type:inline-size] lg:flex lg:[--sl:3.75rem]", tall ? "h-[440px]" : "h-[380px]")}
          >
            {current.list.map((p, i) => {
              const active = p.slug === openSlug;
              return (
                <li
                  key={p.slug}
                  style={{ flexGrow: active ? OPEN_GROW : 1 }}
                  // The li takes no pointer events: only the slanted shape inside it does, so the gaps between strips trigger nothing.
                  className="pointer-events-none flex min-w-0 basis-0 transition-[flex-grow] duration-[450ms] ease-[ease] motion-reduce:transition-none [&:not(:first-child)]:-ml-[calc(var(--sl)-0.5rem)]"
                >
                  <Panel
                    project={p}
                    number={i + 1}
                    active={active}
                    sectorLabel={current.label}
                    onOpen={() => open(p.slug)}
                    onVisit={() => router.push(`/projects/${p.slug}`)}
                    onPointerEnter={onEnter(p.slug)}
                    onPointerLeave={cancelIntent}
                  />
                </li>
              );
            })}
          </ul>

          {/* Phones and tablets: the open project as one card, and a row of chips to change it */}
          <div className="lg:hidden">
            <Card project={bySlug(openSlug)} sectorLabel={current.label} />
            {current.list.length > 1 && (
              <ul aria-label={`${current.label} projects`} className="-mx-[var(--wrap-pad)] mt-3 flex snap-x gap-2 overflow-x-auto px-[var(--wrap-pad)] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {current.list.map((p, i) => (
                  <li key={p.slug} className="shrink-0 snap-start">
                    <button
                      type="button"
                      aria-pressed={p.slug === openSlug}
                      onClick={() => open(p.slug)}
                      className={cn(
                        "flex max-w-[14rem] items-center gap-2 border px-3 py-2 text-left font-heading text-[0.9375rem] font-bold leading-tight transition-colors",
                        p.slug === openSlug ? "border-blue-700 bg-blue-700 text-white" : "border-blue-700/30 bg-white text-navy",
                      )}
                    >
                      <span aria-hidden className={p.slug === openSlug ? "text-sky-200" : "text-blue-700"}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="line-clamp-2">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Arrows and dots: change the project by clicking. The order of the strips never changes. */}
          {current.list.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button type="button" aria-label="Previous project" onClick={() => step(-1)} className={arrow}>
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <ul className="flex items-center gap-1" aria-label="Choose a project">
                {current.list.map((p) => (
                  <li key={p.slug}>
                    <button type="button" aria-label={`Show ${p.name}`} aria-current={p.slug === openSlug ? "true" : undefined} onClick={() => open(p.slug)} className="group/dot flex size-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-blue">
                      <span aria-hidden className={cn("h-2.5 rounded-full transition-all motion-reduce:transition-none", p.slug === openSlug ? "w-6 bg-blue-700" : "w-2.5 bg-blue-700/30 group-hover/dot:bg-blue-700/60")} />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" aria-label="Next project" onClick={() => step(1)} className={arrow}>
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-center lg:mt-8">
          <SlantedButton href="/projects" variant="outline" className="px-14">
            View All Projects
          </SlantedButton>
        </div>
      </div>
    </section>
  );
}

const arrow = "flex size-10 items-center justify-center rounded-full border border-blue-700 bg-white text-blue-700 transition-colors hover:bg-blue-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

/** What the open project shows: only data the project actually has. */
function Details({ project: p, sectorLabel }: { project: Project; sectorLabel: string }) {
  const place = [p.city, p.client ? `Client: ${p.client}` : ""].filter(Boolean).join(" · ");
  const team = [p.consultant ? `Consultant: ${p.consultant}` : "", p.status, p.year].filter(Boolean).join(" · ");
  const stats = p.stats?.slice(0, 3) ?? [];
  return (
    <>
      <p className="w-fit bg-sky-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy-950">{sectorLabel}</p>
      <h3 className="font-heading text-[clamp(1.75rem,1.1rem+1.6vw,2.75rem)] font-extrabold leading-[1.05] text-white">{p.name}</h3>
      {place && <p className="text-[1.0625rem] text-white/90">{place}</p>}
      {team && <p className="text-[0.9375rem] text-white/80">{team}</p>}
      {!!p.services?.length && (
        <ul aria-label="Services" className="flex flex-wrap gap-1.5">
          {p.services.map((slug) => (
            <li key={slug} className="border border-white/40 px-2 py-0.5 text-xs font-semibold text-white">
              {serviceLabel[slug]}
            </li>
          ))}
        </ul>
      )}
      {stats.length > 0 && (
        <dl className="flex flex-wrap gap-x-6 gap-y-2">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-xs uppercase tracking-[0.1em] text-white/80">{s.label}</dt>
              <dd className="font-heading text-2xl font-extrabold leading-none text-sky-300">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-2">
        <SlantedButton href={`/projects/${p.slug}`} className="py-2.5">
          View Case Study →
        </SlantedButton>
      </div>
    </>
  );
}

function Backdrop({ project: p, sizes, strong }: { project: Project; sizes: string; strong: boolean }) {
  const photo = photoOf(p);
  return (
    <>
      <Image src={photo.src} alt="" fill sizes={sizes} className="-z-20 object-cover" />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-gradient-to-t",
          // Light shading only, darkest at the foot: the pictures stay clear and the text carries its own shadow.
          strong ? "from-navy-950/80 via-navy-950/30 to-transparent" : "from-navy-950/65 via-navy-950/20 to-transparent",
        )}
      />
    </>
  );
}

/** One slanted panel of the row. The whole panel is one button (aria-expanded); the open one also holds the case-study link. */
function Panel({
  project: p,
  number,
  active,
  sectorLabel,
  onOpen,
  onVisit,
  onPointerEnter,
  onPointerLeave,
}: {
  project: Project;
  number: number;
  active: boolean;
  sectorLabel: string;
  onOpen: () => void;
  onVisit: () => void;
  onPointerEnter: (e: PointerEvent) => void;
  onPointerLeave: () => void;
}) {
  const illustrative = photoOf(p).illustrative;
  return (
    <article
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className="pointer-events-auto relative isolate w-full overflow-hidden bg-navy-950 text-white [clip-path:polygon(var(--sl)_0,100%_0,calc(100%-var(--sl))_100%,0_100%)]"
    >
      <Backdrop project={p} sizes={active ? "(min-width: 1024px) 55vw, 60vw" : "(min-width: 1024px) 18vw, 22vw"} strong={active} />
      <button
        type="button"
        data-fp={p.slug}
        aria-expanded={active}
        aria-label={active ? `${p.name}: open the case study` : `Show ${p.name}`}
        onClick={active ? onVisit : onOpen}
        // Keyboard focus only: a tap also focuses, and must not open and then visit in one go.
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && onOpen()}
        className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-300"
      />
      {active ? (
        <div className="fp-in pointer-events-none relative z-20 flex h-full w-[var(--open-w)] [text-shadow:0_1px_8px_rgb(0_0_0/0.75)] shrink-0 flex-col justify-end gap-2.5 py-6 pl-[calc(var(--sl)+1rem)] pr-[calc(var(--sl)+0.5rem)] [&_a]:pointer-events-auto">
          <Details project={p} sectorLabel={sectorLabel} />
          {illustrative && <p className="absolute right-[calc(var(--sl)+0.5rem)] top-3 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]">Illustrative imagery</p>}
        </div>
      ) : (
        // Narrow strip: the name and city run along the slant, the number sits under them.
        <div aria-hidden className="pointer-events-none absolute inset-0 [text-shadow:0_1px_6px_rgb(0_0_0/0.9)]">
          <div className="absolute left-[calc(50%+0.2rem)] top-[calc(50%-1.25rem)] w-[16.5rem] -translate-x-1/2 -translate-y-1/2 -rotate-[81deg]">
            <span className="line-clamp-2 font-heading text-[0.9375rem] font-bold leading-tight text-white">{p.name}</span>
            {p.city && <span className="block truncate text-[0.8125rem] leading-snug text-white/80">{p.city}</span>}
          </div>
          <span className="absolute bottom-4 left-[calc(50%-var(--sl)*0.41)] -translate-x-1/2 font-heading text-sm font-bold text-sky-300">
            {String(number).padStart(2, "0")}
          </span>
        </div>
      )}
    </article>
  );
}

/** The open project as a full-width card (phones). */
function Card({ project: p, sectorLabel }: { project: Project; sectorLabel: string }) {
  const illustrative = photoOf(p).illustrative;
  return (
    <article className="relative isolate overflow-hidden rounded-card bg-navy-950 text-white">
      <Backdrop project={p} sizes="100vw" strong />
      <div className="flex min-h-[22rem] flex-col justify-end gap-3 p-6 [text-shadow:0_1px_8px_rgb(0_0_0/0.75)]">
        <Details project={p} sectorLabel={sectorLabel} />
      </div>
      {illustrative && <p className="absolute right-4 top-3 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]">Illustrative imagery</p>}
    </article>
  );
}
