"use client";

import { useSearchParams } from "next/navigation";
import { projectSectors } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { SectorPills } from "./SectorPills";

export interface BrowserProject {
  slug: string;
  name: string;
  /** "Gulberg, Islamabad" or "Multan", where the company profile gives a place. */
  place?: string;
  client?: string;
  illustrative?: boolean;
  /** Credit text for a licensed picture. */
  credit?: string;
  /** A short line on what was done, where it is known. */
  note?: string;
  /** The ?sector= value of the project's sector, only when its sector is set. */
  sectorParam?: string;
  image: { src: string; width: number; height: number };
}

/**
 * Filter pills and the projects (mockup 19). "All Projects" is one list in the owner's overall sequence; a pill filters to one
 * category through ?sector=… so the back button works. `ProjectsView` is the plain view; `ProjectsBrowser` reads the URL.
 */
export function ProjectsView({ projects, sector }: { projects: BrowserProject[]; sector: string }) {
  const sectors = projectSectors.filter((s) => projects.some((p) => p.sectorParam === s.param));
  const current = sectors.find((s) => s.param === sector);
  const cards = current ? projects.filter((p) => p.sectorParam === current.param) : projects;

  return (
    <>
      <SectorPills sectors={sectors} active={current?.param ?? "all"} />

      <section aria-labelledby="project-list" className="mt-6">
        <h2 id="project-list" className={current ? "text-[clamp(1.5rem,1.1rem+1.3vw,2.125rem)] font-extrabold text-navy" : "sr-only"}>
          {current?.heading ?? "All Projects"}
        </h2>
        {current && <span aria-hidden className="accent-bar mt-2 block" />}
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((p) => (
            <li key={p.slug} className="relative">
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function ProjectsBrowser({ projects }: { projects: BrowserProject[] }) {
  const sector = useSearchParams().get("sector") ?? "all";
  return <ProjectsView projects={projects} sector={sector} />;
}
