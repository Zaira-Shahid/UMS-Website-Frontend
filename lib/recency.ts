import type { Project } from "@/types";

/** Most recently completed first: by year, then by completion order within the year. Without a year: last, order unchanged. */
export const byRecency = <T extends Pick<Project, "year" | "completionOrder">>(list: T[]): T[] =>
  [...list].sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || (b.completionOrder ?? 0) - (a.completionOrder ?? 0));
