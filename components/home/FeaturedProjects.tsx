"use client";

import Image from "@/components/ui/StaticImage";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SlantedButton, SlantedTab } from "@/components/ui/Slanted";
import { featuredGallery, featuredSectors } from "@/content/home";
import { projects } from "@/content/projects";
import { useScrollRow } from "@/lib/use-scroll-row";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Projects shown per sector: one wide (open) panel and up to four narrow ones. */
const MAX_PANELS = 5;

/** Only sectors that have projects get a tab. */
const sectors = featuredSectors
  .map((s) => ({ ...s, list: projects.filter((p) => p.sector === s.industry).slice(0, MAX_PANELS) }))
  .filter((s) => s.list.length > 0);

/** The sharpest picture there is for a project: its stock photo where the home page has one (labelled), otherwise its profile picture. */
function photoOf(p: Project) {
  const stock = featuredGallery[p.slug]?.[0];
  return { ...(stock ?? p.image), illustrative: !!stock };
}

/**
 * H4 Featured Projects: slanted sector tabs and one row of slanted photo panels. One panel is wide (the project's tag, name,
 * place, client and a case-study button), the others are narrow (number, name, city). Hovering, focusing or tapping a narrow panel
 * opens it in the first position and the open one folds into its place; the last one opened stays open. On phones the open
 * project is one full-width card with a row of small chips under it.
 * Only facts from content/projects.ts are shown: a field the data does not have (year, status, services, key figures,
 * description) is left out, never made up (see CONTENT_TO_VERIFY.md).
 */
export function FeaturedProjects() {
  const router = useRouter();
  const [sector, setSector] = useState(0);
  // Slugs of the current sector; the first is the open (wide) one.
  const [order, setOrder] = useState(() => sectors[0].list.map((p) => p.slug));
  // A fixed id, not useId: this section hydrates late (components/ui/Defer.tsx), and useId would not match the server's HTML.
  const id = "featured-projects";
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabList = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const refocus = useRef<string | null>(null);
  const lastSwitch = useRef({ t: 0, x: -1, y: -1 });
  // On phones the tabs stay on one row and scroll sideways: the chosen tab is centred and a fade hints at more on the right.
  const moreTabs = useScrollRow(tabList, sector);

  const current = sectors[sector];
  const bySlug = (slug: string) => current.list.find((p) => p.slug === slug)!;
  const activeSlug = order[0];

  const choose = (to: number) => {
    setSector(to);
    setOrder(sectors[to].list.map((p) => p.slug));
  };

  /** Open a project: it takes the first position and the one that was open takes its old place. */
  const open = (slug: string) => {
    if (slug === order[0]) return;
    setOrder((o) => {
      const next = [...o];
      const i = next.indexOf(slug);
      [next[0], next[i]] = [next[i], next[0]];
      return next;
    });
  };

  // Moving a panel in the DOM drops keyboard focus; give it back after the change.
  useLayoutEffect(() => {
    if (!refocus.current) return;
    row.current?.querySelector<HTMLElement>(`[data-fp="${refocus.current}"]`)?.focus({ preventScroll: true });
    refocus.current = null;
  }, [order]);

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

  /** Arrow keys move between the panels; the one reached opens (focus opens a panel). */
  const onRowKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const items = [...(row.current?.querySelectorAll<HTMLElement>("[data-fp]") ?? [])];
    const i = items.findIndex((el) => el.closest("li")?.contains(e.target as Node));
    if (i < 0) return;
    e.preventDefault();
    const to = items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length];
    const slug = to.dataset.fp!;
    refocus.current = slug;
    open(slug);
    to.focus({ preventScroll: true });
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
          <ul ref={row} onKeyDown={onRowKeyDown} aria-label={`${current.label} projects`} className="hidden h-[380px] lg:flex lg:[--sl:3.75rem]">
            {order.map((slug, i) => {
              const p = bySlug(slug);
              const active = i === 0;
              return (
                <li
                  key={slug}
                  style={{ flexGrow: active ? Math.max(1, order.length - 1) : 1 }}
                  className="flex min-w-0 basis-0 transition-[flex-grow] duration-[450ms] ease-in-out motion-reduce:transition-none [&:not(:first-child)]:-ml-[calc(var(--sl)-0.5rem)]"
                >
                  <Panel
                    project={p}
                    number={i + 1}
                    active={active}
                    sectorLabel={current.label}
                    onOpen={() => open(slug)}
                    onVisit={() => router.push(`/projects/${slug}`)}
                    onPointerMove={(e) => {
                      // A mouse over a narrow panel opens it, but only when it really moves: the panels shift under a still pointer.
                      const s = lastSwitch.current;
                      if (e.pointerType !== "mouse" || active) return;
                      if (e.clientX === s.x && e.clientY === s.y) return;
                      if (performance.now() - s.t < 500) return;
                      lastSwitch.current = { t: performance.now(), x: e.clientX, y: e.clientY };
                      open(slug);
                    }}
                  />
                </li>
              );
            })}
          </ul>

          {/* Phones and tablets: the open project as one card, and a row of chips to change it */}
          <div className="lg:hidden">
            <Card project={bySlug(activeSlug)} sectorLabel={current.label} />
            {current.list.length > 1 && (
              <ul aria-label={`${current.label} projects`} className="-mx-[var(--wrap-pad)] mt-3 flex snap-x gap-2 overflow-x-auto px-[var(--wrap-pad)] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {current.list.map((p, i) => (
                  <li key={p.slug} className="shrink-0 snap-start">
                    <button
                      type="button"
                      aria-pressed={p.slug === activeSlug}
                      onClick={() => open(p.slug)}
                      className={cn(
                        "flex max-w-[14rem] items-center gap-2 border px-3 py-2 text-left font-heading text-[0.9375rem] font-bold leading-tight transition-colors",
                        p.slug === activeSlug ? "border-blue-700 bg-blue-700 text-white" : "border-blue-700/30 bg-white text-navy",
                      )}
                    >
                      <span aria-hidden className={p.slug === activeSlug ? "text-sky-200" : "text-blue-700"}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="line-clamp-2">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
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

/** What the open project shows: only data the project actually has. */
function Details({ project: p, sectorLabel }: { project: Project; sectorLabel: string }) {
  const place = [p.city, p.client ? `Client: ${p.client}` : ""].filter(Boolean).join(" · ");
  return (
    <>
      <p className="w-fit bg-sky-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy-950">{sectorLabel}</p>
      <h3 className="font-heading text-[clamp(1.75rem,1.1rem+1.6vw,2.75rem)] font-extrabold leading-[1.05] text-white">{p.name}</h3>
      {place && <p className="text-[1.0625rem] text-white/90">{place}</p>}
      {p.consultant && <p className="text-[0.9375rem] text-white/80">Consultant: {p.consultant}</p>}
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
          strong ? "from-navy-950/95 via-navy-950/55 to-navy-950/20" : "from-navy-950/90 via-navy-950/60 to-navy-950/30",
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
  onPointerMove,
}: {
  project: Project;
  number: number;
  active: boolean;
  sectorLabel: string;
  onOpen: () => void;
  onVisit: () => void;
  onPointerMove: (e: PointerEvent) => void;
}) {
  const illustrative = photoOf(p).illustrative;
  return (
    <article className="relative isolate w-full overflow-hidden bg-navy-950 text-white [clip-path:polygon(var(--sl)_0,100%_0,calc(100%-var(--sl))_100%,0_100%)]">
      <Backdrop project={p} sizes={active ? "(min-width: 1024px) 55vw, 60vw" : "(min-width: 1024px) 18vw, 22vw"} strong={active} />
      <button
        type="button"
        data-fp={p.slug}
        aria-expanded={active}
        aria-label={active ? `${p.name}: open the case study` : `Show ${p.name}`}
        onClick={active ? onVisit : onOpen}
        onFocus={onOpen}
        onPointerMove={onPointerMove}
        className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-300"
      />
      {active ? (
        <div className="fp-in pointer-events-none relative z-20 flex h-full flex-col justify-end gap-3 py-8 pl-[calc(var(--sl)+1rem)] pr-[calc(var(--sl)+0.5rem)] [&_a]:pointer-events-auto">
          <Details project={p} sectorLabel={sectorLabel} />
          {illustrative && <p className="absolute right-[calc(var(--sl)+0.5rem)] top-3 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]">Illustrative imagery</p>}
        </div>
      ) : (
        <div aria-hidden className="pointer-events-none relative z-0 flex h-full flex-col justify-end gap-1.5 pb-8 pl-7 pr-[calc(var(--sl)-0.5rem)]">
          <span className="font-heading text-sm font-bold text-sky-300">{String(number).padStart(2, "0")}</span>
          <span className="font-heading text-[0.9375rem] font-bold leading-tight text-white [overflow-wrap:anywhere]">{p.name}</span>
          {p.city && <span className="text-sm text-white/80">{p.city}</span>}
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
      <div className="flex min-h-[22rem] flex-col justify-end gap-3 p-6">
        <Details project={p} sectorLabel={sectorLabel} />
      </div>
      {illustrative && <p className="absolute right-4 top-3 text-xs italic text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]">Illustrative imagery</p>}
    </article>
  );
}
