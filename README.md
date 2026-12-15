# UMS — Ultimate Mechanical Solutions

Corporate website for **UMS**, an MEP specialist for complex buildings, with offices in **Islamabad** and **Lahore**.
Five MEP disciplines, one coordinated delivery: **HVAC, Fire Protection, Plumbing & Public Health, Pools & Fountains, and
Electrical (ELV, HT/LT & BMS)**. Integrated MEP is the combined offering of the five, not a sixth discipline.

**Live site:** https://ums-website-frontend.vercel.app/ · deployed on Vercel from `main` · latest release tag `v1.5.1`

![UMS home page: hero with the living building and service chips](docs/screenshots/home-hero.webp)

**Highlights**

- Mockup-driven, mobile-first design: slanted sector tabs and project panels, a core-offer card plus five service cards, an
  enquiry card above a compact footer.
- Fast Home page: server-rendered header and services, sections that hydrate only when needed (Lighthouse mobile about 90,
  accessibility 97, best practices and SEO 100).
- Honest content: only confirmed facts are shown. A field without data is hidden, never invented, and a picture that is not a
  photo of the real building is labelled "Illustrative imagery".
- Built-in AI assistant, quote / contact / careers forms with spam protection, site search (Ctrl+K), a blog with keyword
  articles, sitemap and structured data (JSON-LD, including FAQPage).

---

## Contents

1. [Screenshots](#screenshots)
2. [Rules of the project](#rules-of-the-project)
3. [What's on the site](#whats-on-the-site)
4. [Tech stack](#tech-stack)
5. [Quick start](#quick-start)
6. [Environment variables](#environment-variables)
7. [Project structure](#project-structure)
8. [Updating content](#updating-content)
9. [Project pictures](#project-pictures)
10. [Key components](#key-components)
11. [How the Home page stays fast](#how-the-home-page-stays-fast)
12. [The AI assistant](#the-ai-assistant)
13. [Forms](#forms)
14. [Deploying](#deploying)
15. [Quality checklist before a release](#quality-checklist-before-a-release)
16. [Git workflow and releases](#git-workflow-and-releases)
17. [Troubleshooting](#troubleshooting)

---

## Screenshots

Taken from the live site at 1440 px (desktop) and 390 px (phone), with reduced motion on so every part is drawn. They are in
`docs/screenshots/`.

### Home

| Our Services | How We Deliver (six steps) |
| --- | --- |
| ![Our Services heading and the service cards](docs/screenshots/home-services.webp) | ![How We Deliver, from Designing to Handover](docs/screenshots/home-delivery.webp) |

| Featured Projects (click, hover, arrows and dots) | Enquiry card and footer |
| --- | --- |
| ![Featured Projects: slanted sector tabs and expanding panels](docs/screenshots/home-projects.webp) | ![Enquiry card above the footer](docs/screenshots/home-footer.webp) |

### Inner pages

| About | Services |
| --- | --- |
| ![About page](docs/screenshots/about.webp) | ![Services overview](docs/screenshots/services.webp) |

| Service detail (HVAC) | Industries |
| --- | --- |
| ![HVAC service page](docs/screenshots/service-detail.webp) | ![Industries page](docs/screenshots/industries.webp) |

| Projects | Project detail (picture gallery) |
| --- | --- |
| ![Projects page with sector filters](docs/screenshots/projects.webp) | ![Project page with a picture gallery](docs/screenshots/project-detail.webp) |

| Blog | Request a Quote |
| --- | --- |
| ![Blog index](docs/screenshots/blog.webp) | ![Request a quote form](docs/screenshots/quote.webp) |

| Phone (390 px): Featured Projects |
| --- |
| <img src="docs/screenshots/mobile-home.webp" alt="Home page on a phone" width="260"> |

---

## Rules of the project

- **Design source of truth:** [`PROJECT_SPEC.md`](PROJECT_SPEC.md), with the approved mockups in `docs/reference/mockups/`.
  Section 12 applies everywhere: **match the mockups, keep it simple, neat and clean.** Where the owner has since given a newer
  direction (the footer and enquiry card, the hero wording), the spec was updated to match.
- **Content honesty:** nothing about the company is shown as fact until the owner has confirmed it. No invented contact details,
  clients, people, numbers or project facts. [`CONTENT_TO_VERIFY.md`](CONTENT_TO_VERIFY.md) starts with a short list of what the
  client must approve now, followed by the longer list of everything still open.
- **Capitals:** every heading (h1 to h6) and the main navigation are set in capitals by one rule in `app/globals.css`; descriptions and
  body text keep their case. Remove that rule to go back.
- **Company voice:** visitor-facing text speaks as UMS ("we", "our"), never as a report about a source document. Source
  notes belong in code comments only.
- **Public repository:** never commit client-confidential material (company profile PDF, design packs, raw photo drops) or any
  `.env*` file other than `.env.example`. The root `.gitignore` already blocks the usual suspects.

## What's on the site

| Area | Routes |
| --- | --- |
| Home | `/` — hero with a living building and service chips, Our Services (core offer + five cards), How We Deliver (six steps), Featured Projects, Clients & Project Partners, Credentials, FAQ, enquiry card |
| About | `/about` (who we are, what we do, more about UMS), `/about/mission-values`, `/about/capabilities`, `/quality-safety-delivery` |
| Services | `/services` and one page per service, `/services/[slug]` (Integrated MEP and the five disciplines) |
| Industries | `/industries` — six sectors, each with its own challenges, key disciplines and related projects |
| Projects | `/projects` (filter by sector, "More Projects" list) and `/projects/[slug]` for each of the 39 projects |
| Blog | `/blog`, `/blog/category/[category]` and `/blog/[slug]` (19 articles; `/insights` redirects here) |
| Get in touch | `/contact`, `/request-a-quote`, `/careers`, floating AI assistant on every page |
| Utility | `/search` (also Ctrl+K), `/privacy-policy`, sitemap, robots, share image, structured data (JSON-LD) |

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · react-hook-form + zod · Fuse.js (search) ·
class-variance-authority · ESLint. Icons are per-icon SVGs generated from lucide (`components/ui/lucide.tsx`, no icon pack in the
bundle). Fonts through `next/font`: **Barlow Semi Condensed** (headings) and **Inter** (body). Deployed on **Vercel**.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you need (see below)
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

Before every push run lint, the type check and a build into a separate folder, so a running dev server is not disturbed:

```bash
npm run lint
NEXT_DIST_DIR=.next-test npm run build
npx tsc --noEmit
NEXT_DIST_DIR=.next-test npx next start -p 3101   # test the production build on a free port
```

`.next-test` is git-ignored.

## Environment variables

Copy `.env.example` to `.env.local`. Server-side keys must never start with `NEXT_PUBLIC_`.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The real domain, used for canonical URLs, the sitemap and structured data (default `https://umss.pk`) |
| `RESEND_API_KEY`, `MAIL_FROM` | Resend API key and a verified sender, for the forms' email |
| `RFQ_TO_EMAIL`, `CONTACT_TO_EMAIL`, `CAREERS_TO_EMAIL` | Who receives each form (comma-separated for several people) |
| `NEXT_PUBLIC_ENABLE_UPLOADS` | `true` turns on BOQ and drawing uploads on the quote form (rebuild after changing) |
| `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` | Optional. Lets a model write the assistant's answers (still limited to the site's own content). Without a key, a rule-based responder answers |
| `CHAT_MODEL` | Optional model override |

Without the mail variables the forms do not pretend to succeed: in production they answer with an honest error asking the
visitor to contact UMS directly (HTTP 503); in development the message is printed to the server console.

## Project structure

```
app/            routes (App Router), sitemap.ts, robots.ts, opengraph-image.tsx, api/ (rfq, contact, careers, chat)
components/     ui/ (buttons, cards, titles, icons, Defer), home/, layout/ (header, footer, enquiry card, menus), services/,
                projects/ (cards, browser, gallery), forms/, chat/ (assistant), about/, industries/, insights/, quality/,
                search/, seo/
content/        all company content as typed data (edit here, not in components)
lib/            helpers: seo, recency (project order), blog-image, forms (zod schemas), server (mail, rate limit),
                chat (knowledge + model), service-images, hydration-gate, nav-active
public/images/  artwork and photos (projects/real/ holds the project pictures)
public/brand/   the official logo and its light version for dark backgrounds
docs/           reference/mockups (approved designs) and screenshots (used by this README)
```

## Updating content

Everything the company says about itself lives in `content/`. Edit the data, not the components.

- **Contact details and social links — `content/site.ts`.** Office address, phone, email, hours and map link
  (`contact.offices`), company phone and emails, WhatsApp number, and the six social profile URLs. The footer, Contact page,
  About office cards and the assistant all read from this file. A value that is empty renders nothing.
  **Today the social links are placeholders** (each icon points to its platform's home page) and the WhatsApp number is the
  office mobile number published on umss.pk; replace both with the real ones (see `CONTENT_TO_VERIFY.md`).
- **Projects — `content/projects.ts`.** 39 projects: 37 from the company profile and two fountain projects named by the client
  (`source: "client"`). Each has a name, place, client, consultant and contractors, and a picture. A project has a sector only
  when its name says what kind of building it is; the others appear under "More Projects". Optional fields appear on the site
  only when they exist: `year` and `completionOrder`, `status`, `services` (chips), `stats` (up to three figures) and `images`
  (a gallery). **Order:** every view lists the most recently completed project first (`lib/recency.ts`: `year`, then
  `completionOrder`); projects without a year keep their listed order. Fill in the years and the whole site re-orders itself.
  The sitemap, search, assistant and structured data all read this one list.
- **Clients — `content/clients.ts`.** An entry shows only with `verified: true` and a logo file in `public/images/clients/`.
  With no verified clients the whole homepage section is hidden.
- **Services — `content/services.ts` and `content/service-pages.ts`.** Card line, intro, what is included, the Integrated MEP
  handover pack, applications and FAQs. The order of the services array is the order shown everywhere (Integrated MEP, HVAC,
  Fire Fighting & Protection, Plumbing & Public Health, Pools & Fountains, Electrical & ELV); `content/service-labels.ts` holds
  the short labels and the chip and footer order. A project that lists a service in its `services` appears in a "Projects"
  block on that service's page. Photos: save `public/images/services/<slug>/<role>.jpg` with roles `card`, `hero`, `included`,
  `app-1`, `app-2`; a file named like that replaces the stand-in (`lib/service-images.ts`).
- **Industries — `content/industries.ts`.** Each of the six sectors has its own introduction, engineering challenges and the
  disciplines that matter most there, with the reason. Related projects come from the project list by sector. No text is shared
  between sectors.
- **About — `content/about.ts`.** Who We Are, What We Do, the four "More About UMS" paragraphs, and the mission, vision and six
  core values (Trust, Integrity, Excellence, Honesty, Hard Work, Transparency) with their icons.
- **Homepage text — `content/home.ts`.** Service card text, the six delivery steps (`deliverySteps`, with illustrations in
  `public/images/delivery/`), FAQ.
- **Blog — `content/insights.ts`, `content/articles.ts`, `content/articles-company.ts`, `content/articles-seo.ts`.** Company
  posts are written in the company's voice; the SEO posts are keyword articles (H2 and H3 sections, inline `[text](/path)` links,
  an FAQ that is also emitted as FAQPage JSON-LD, and a quote call to action). Each article has its own picture, chosen in
  `lib/blog-image.ts` (a new article without an entry there falls back to a photo of its first service).
- **Team page — `content/team.ts`.** Set `showTeamPage = true` and add people (name, role, photo). Until then the page returns
  404, is not in the sitemap and has no links.
- **Other pages:** quality in `content/quality.ts`; careers in `content/careers.ts`; privacy policy in `content/legal.ts`.
- **Logo.** The official PNG from https://umss.pk at `public/brand/ums-logo-official.png` (header, chat, FAQ, Services intro,
  `app/icon.png` and `app/favicon.ico`, cut from its gear, and `app/opengraph-image.tsx`). On dark backgrounds the same artwork
  is used with its dark parts turned white, `public/brand/ums-logo-official-light.png` (`<LogoMark light />`), with no badge.
  Never redraw the logo; to change it, replace the files.

## Project pictures

Pictures live in `public/images/projects/real/` and are set in `content/projects.ts`.

- **Size:** supply the original, at least 1600 px wide. A smaller picture is enlarged and looks soft at large sizes; say so in
  `CONTENT_TO_VERIFY.md` and replace it when the original arrives.
- **New file name for a new picture** (for example `<slug>-hd.jpg`), never the old name: image optimisers and browsers cache by
  URL, so an overwritten file can keep showing the old picture.
- **Label what is not a photo.** Set `illustrative: true` when the picture is generated or is a stand-in; the card, page and home
  panel then show "Illustrative imagery". Do not call a generated picture a photo of the real building.
- **Credit what needs credit.** Set `photoCredit: { text, href? }` for a licensed picture (for example Creative Commons from
  Wikimedia Commons) or one with a visible photographer's mark; it is shown on the card and the project page. Do not remove a
  photographer's watermark.
- **More than one picture:** list them in `images` (the first is `image`). The project page then shows a gallery: click the
  picture, press Enter, or use the dots to change it (`components/projects/ProjectGallery.tsx`).
- **Home panels** use the project's picture. Stock photos (`featuredGallery` in `content/home.ts`) are only a fallback.

## Key components

- **Header** (`components/layout/Header.tsx`): plain server markup, a larger logo, the WhatsApp button (opens a chat with the
  number in `content/site.ts`), a quote button and search.
- **Hero** (`components/home/Hero.tsx`): "MEP Specialist for Complex [rotating word]", three key points, six service chips
  that highlight a system in the building.
- **Enquiry card and footer** (`components/layout/CTABand.tsx`, `Footer.tsx`, `FooterColumn.tsx`): a light-blue card above a
  navy footer with the logo (larger, no badge, a light sweep and a hover glow) with the building illustration beside it, the company
  name, larger social icons, and Islamabad Office, Lahore Office and Contact Us columns divided by cyan lines. The bottom bar holds
  only the Privacy Policy link. Below 1024 px the columns are accordions. A social icon
  appears only when its URL is set. The bottom bar carries `data-footer-bar`, which the chat button uses to lift itself above it.
- **Our Services** (`components/home/ServicesSection.tsx`): plain server HTML, one "Our core offer" card (Integrated MEP) and five
  discipline cards. Text lives in `sliderTitle`, `sliderLine`, `serviceBullets` and `integratedChips` in `content/home.ts`.
- **How We Deliver** (`components/home/HowWeDeliver.tsx`): six steps, Designing to Handover. One row on desktop, three and three on
  tablets, one column on phones.
- **Featured Projects** (`components/home/FeaturedProjects.tsx`): slanted sector tabs and a row of slanted panels (up to five per
  sector, most recent first). The strips never change order: hovering (after a short delay), focusing, clicking or tapping a strip
  widens it where it stands; arrows and dots under the row change the open one. The wide panel shows the sector, name, place,
  client, consultant and a case-study button, plus year, status, service chips and figures when the data has them. On phones
  it is one card with a row of chips.
- **Clients** (`components/home/Clients.tsx`): a looping row of logo cards, each with the company name under the logo.
- **Project gallery** (`components/projects/ProjectGallery.tsx`): see [Project pictures](#project-pictures).
- **Chat** (`components/chat/ChatWidget.tsx`): the header is the logo alone; the dialog keeps its accessible name.

## How the Home page stays fast

The goal is that the headline and hero picture paint without waiting for JavaScript, and that little script runs while the page loads.

- **Server-rendered header.** The header, nav and both dropdown panels are plain server markup. `HeaderBehavior` is a tiny client
  component that renders nothing until search or the mobile menu opens; it wires the dropdowns (hover, click, keyboard), search
  (also Ctrl+K) and the mobile menu. `lib/nav-active.ts` is a small inline script that marks the current page before first paint.
- **Hydrate when needed.** Interactive sections go through `components/ui/Defer.tsx`: they hydrate when about to scroll into
  view, or on the first click, tap or key press, never on a timer. (A page change cannot finish while a section React still has
  to hydrate is held back, which is why a press also opens them.) The chat assistant loads on the first scroll, tap, mouse move or
  key press (`lib/hydration-gate.ts`), so it is not in the page until then.
- **Paint first.** Every hero part starts at 1% opacity, never 0. The hero image is eager with `fetchPriority=high` and correct
  `sizes`. The rotating headline word and the hero effects start after load.
- **Light bundle.** No animation library and no icon pack; per-icon SVGs only. `package.json` `browserslist` targets modern
  browsers, so Next ships no polyfills for them. Only the heading font is preloaded; Inter loads from the CSS.
- **Measure** with a production build on a spare port (`NEXT_DIST_DIR=.next-test`) and with PageSpeed Insights on the live site.
  Scores on a slow laptop run lower than on Google's servers, so compare before and after on the same machine (run each side
  a few times and take the median).

### The hero building

- **Highlight chips** (`components/home/HeroStage.tsx`): the six service chips under the hero highlight a system inside the
  building. The overlays are pre-cut transparent PNGs in `public/images/hero/masks/` (`<service>.png` for the desktop artwork,
  `<service>-mobile.png` for the mobile artwork), cut by colour from the two hero images.
- **Living effects** (`components/home/HeroFx.tsx`): light flowing through each system, pulsing junction nodes, fountain droplets,
  faint rooftop glints and a slow float. Positions are percentages in `content/hero-fx.ts` (separate sets for desktop and
  mobile). Effects start after the page has loaded, pause off-screen and in hidden tabs, and are off with reduced motion.
- **If the hero artwork is replaced,** re-cut the masks and re-detect the node positions.

## The AI assistant

A floating chat button opens a panel (`/api/chat`). Answers come only from the site's own content (`lib/chat/knowledge.ts`); it
never gives prices, timelines, certifications or contact details, and it says so and links to `/contact` or `/request-a-quote`
when it does not know. It describes UMS as five MEP disciplines plus the Integrated MEP package. Quote questions get a button to
`/request-a-quote?service=<service>`. With an API key a model writes the answers (streamed); without one a rule-based responder
answers. Limits: 30 requests per IP per 10 minutes, 500 characters per message, nothing is logged or stored. Esc closes the
panel, focus is trapped inside it, and new messages are announced.

## Forms

The quote, contact and careers forms post to `/api/rfq`, `/api/contact` and `/api/careers`. Each route checks the request origin,
caps the body size, rate-limits per IP, drops honeypot hits and validates with the same zod schemas the browser uses
(`lib/forms/schemas.ts`). The in-memory rate limiter is per server instance; on multi-instance or serverless hosting swap
`lib/server/rate-limit.ts` for a shared store.

## Deploying

Vercel builds and deploys every push to `main` (usually in about a minute). To check a deployment: `vercel ls` shows the latest
ones with their status, and `vercel inspect <deployment-url> --logs` shows a failed build's log.

A build occasionally fails only because Google Fonts could not be downloaded on the host (`next/font/google ... module not found`).
Nothing in the code is wrong: push an empty commit (`git commit --allow-empty -m "chore: redeploy"`) to build again.

## Quality checklist before a release

- [ ] `npm run lint`, `npx tsc --noEmit` and `NEXT_DIST_DIR=.next-test npm run build` all pass
- [ ] Link crawl: zero 404s, the sitemap lists every new page, post and project
- [ ] No horizontal overflow at 360, 390, 768, 1024, 1440 and 1920 px
- [ ] Header dropdowns, mobile menu, search, assistant (open, quick reply, Esc) and form validation work
- [ ] Keyboard and reduced motion: Featured Projects arrows and dots, the project gallery, no animation with reduced motion
- [ ] Home Lighthouse mobile: Performance, Accessibility ≥ 95, CLS under 0.05, compared with the previous release
- [ ] Hero and key sections compared with the mockups at 1440 and 390 px
- [ ] `CONTENT_TO_VERIFY.md` is up to date; no client-confidential file is staged

## Git workflow and releases

Work on `main`, pull with rebase before each push, and commit after every logical piece once lint, type check and build pass
(Conventional Commits: `feat`, `fix`, `docs`, `refactor`, `perf`, `chore`, `style`). Never force-push, never move a published tag.
No AI or tool attribution in commits, tags or files. Releases are tagged `vX.Y.Z` (latest: `v1.5.1`); the original build
phases are tagged `final-phase-F1` to `final-phase-F6`.

## Troubleshooting

- **The page on `localhost:3000` still shows an old picture or old text after a change:** the dev server missed the change.
  Stop it (Ctrl+C), start `npm run dev` again and hard-refresh the browser (Ctrl+F5). The live site is not affected.
- **Internal Server Error in dev, or "Parsing ecmascript source code failed" in `node_modules`:** the install is corrupted. Delete
  `node_modules` and run `npm install` again.
- **Stale pages or odd `ENOENT` errors under `.next`:** stop the dev server, delete `.next` and start again.
- **Builds fail at random while a dev server runs:** they share `.next`. Build into `.next-test` as shown above.
- **Never run two dev servers in the same folder**, and check that port 3000 is free first.
- **A section looks static for a moment after load:** by design, it hydrates when it nears the screen or on the first press.
- **A new picture does not show on the live site:** use a new file name (see [Project pictures](#project-pictures)) and check the
  deployment finished (`vercel ls`).
