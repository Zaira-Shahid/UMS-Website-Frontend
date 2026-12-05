/**
 * DUMMY DATA — single source for every placeholder fact on the site (spec §5).
 *
 * Everything here is unverified (the projects now live in content/projects.ts). Company contact details live in
 * content/site.ts (empty until supplied). CONTENT_TO_VERIFY.md tracks what must be confirmed or
 * replaced before launch. Nothing in the UI is labelled "dummy" or "to be confirmed".
 *
 * Article bodies live in ./dummy-articles.ts to keep this file readable; they are
 * re-exported from here.
 */
/* ------------------------------------------------------------ company */

export const company = {
  name: "Ultimate Mechanical Solutions",
  shortName: "UMS",
  tagline: "MEP Specialist for Complex Buildings",
} as const;

