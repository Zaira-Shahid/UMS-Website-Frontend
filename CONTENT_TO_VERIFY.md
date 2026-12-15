# Client checklist — what UMS still has to supply or approve

The site is built and live. Nothing below is shown as fact until you confirm it. Tick each item as it is done and send the
details to the developer, or edit the named file yourself. (Last updated: v1.5.1.)

## Please approve or supply first (five items)

- [ ] **(a) Project years and order.** The Projects page and Featured Projects list the most recent project first, but no
      project has a year yet, so they keep their old order. Send the completion year of each of the 39 projects (and, for two
      in the same year, which finished later). The list is in section 4.
- [ ] **(b) The four "More About UMS" texts** on the About page (Mission & Values, Capabilities, Quality, Safety & Delivery,
      Industries), in `content/about.ts`.
- [ ] **(c) The Mission & Values page.** It now shows our mission, vision and six core values (Trust, Integrity, Excellence,
      Honesty, Hard Work, Transparency) in our own voice, with the same facts as the company profile. Please confirm the wording.
- [ ] **(d) The three keyword blog articles** (`content/articles-seo.ts`): fire sprinkler systems, fire hose reels vs
      hydrants, concealed plumbing fixtures. An engineer should check the references to NFPA 13, NFPA 25, EN 671 and the fire
      safety provisions of the Building Code of Pakistan.
- [ ] **(e) Choose the next blog articles** from these seven keywords: VRF vs chiller system; fire alarm system cost factors
      (no prices); water booster pump; storm water drainage design; dancing fountain design; swimming pool filtration system;
      HVAC maintenance checklist for commercial buildings.

Everything else below is the longer list of what is still open.

> **Top item: WhatsApp number.** The header and footer WhatsApp buttons open a chat with +92 333 1811113, the office mobile number
> published on umss.pk, used as a placeholder. Please confirm that number is on WhatsApp, or give the right one
> (`contact.whatsapp` in `content/site.ts`, international format).

## 1. Company contact details (`content/site.ts`, the `contact` object)

All of these are empty today and appear on the site only once filled.

- [x] **Islamabad and Lahore offices:** the street addresses, the phone number (0333) 1811113 and the emails (info@umss.pk for
      both, plus ums.isb@gmail.com for Islamabad) were taken from the company's website https://umss.pk ("Get in Touch").
      Please confirm they are still current
- [ ] **Both offices:** opening hours and a map link (Google Maps "share" link)
- [ ] **Company phone and emails:** `phone`, `email.general`, `email.tenders`, `email.careers`
- [ ] **WhatsApp number** in international format: currently +92 333 1811113 (see the top note)
- [ ] **Social profiles:** the footer icons currently link to each platform's home page as temporary placeholders. Send UMS's real LinkedIn, Facebook, Instagram, YouTube, X and TikTok URLs to replace them (`content/site.ts`, `social`)
- [ ] **Domain:** set `NEXT_PUBLIC_SITE_URL` to the real address (default `https://umss.pk`)

## 2. Email for the forms (Vercel environment variables)

- [ ] `RESEND_API_KEY` and `MAIL_FROM` (a sender verified in Resend)
- [ ] `RFQ_TO_EMAIL`, `CONTACT_TO_EMAIL`, `CAREERS_TO_EMAIL`: who receives each form
- [ ] Decide on BOQ/drawing uploads (`NEXT_PUBLIC_ENABLE_UPLOADS=true`)

Until these are set, the forms tell visitors to contact UMS directly instead of pretending to send.

## 3. Optional: smarter chatbot

- [ ] Add `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` to let a model write the answers. Without one, a rule-based assistant answers
  from the site's content. Approve the wording of its replies for prices, certifications and "I don't know"
  (`lib/chat/knowledge.ts`).

## 4. Projects (`content/projects.ts`)

The 37 projects, their pictures, places, clients, consultants and contractors come from the company profile (UMS Profile.pdf,
"Our Projects"). Each project's sector was set from what its name says (a hospital, a mall, apartments, an embassy, a school, a
court); six projects whose names do not say (SEE 3, BEE 3 and SEE 2 Development, Trust One Diplomatic Enclave, Grand Hyat Towers,
Jazz Destiny) are listed under "More Projects".

- [ ] **Not written anywhere in the profile (all 37 projects):** completion year, status (completed / ongoing), the services
      or scope UMS delivered, and any size figure (beds, TR, floors, area, kVA). The one exception is "500 Bed" for the Mukhtar
      A. Sheikh Memorial Welfare Hospital (profile PDF p.13), now shown on its panel. All of these stay hidden until you send
      them. 
- [ ] **Project years (needed to order projects from most recent to oldest).** Add `year` to each project in
      `content/projects.ts`, and `completionOrder` where two share a year (higher = completed later). Until then the
      current order is kept. The 2019 website data is not used.
      - Buch International Hospital (`buch-international-hospital`): year needed
      - Lady Reading Hospital (`lady-reading-hospital`): year needed
      - Peshawar General Hospital (`peshawar-general-hospital`): year needed
      - 500 Bed Mukhtar A. Sheikh Memorial Welfare Hospital (`mukhtar-a-sheikh-memorial-welfare-hospital`): year needed
      - Sahiwal International Hospital (`sahiwal-international-hospital`): year needed
      - Ajwa City Hospital (`ajwa-city-hospital-sahiwal`): year needed
      - Pakistan Children's Heart Hospital & Research Institute (`pakistan-childrens-heart-hospital`): year needed
      - Fauji Foundation Nursing Hospital (`fauji-foundation-nursing-hospital`): year needed
      - Fauji Foundation Private Hospital (`fauji-foundation-private-hospital`): year needed
      - Fauji Foundation Artificial Limb Centre (`fauji-foundation-artificial-limb-centre`): year needed
      - Elanza Mall (`elanza-mall`): year needed
      - Mall of Sargodha (`mall-of-sargodha`): year needed
      - D8 Mall Gulberg (`d8-mall-gulberg`): year needed
      - Gulberg Mall and Signature Living (`gulberg-mall-and-signature-living`): year needed
      - Centro Commercial Eighteen (`centro-commercial-eighteen`): year needed
      - CGGC Head Office at Eighteen (`cggc-head-office-eighteen`): year needed
      - UBL Tower (`ubl-tower-karachi`): year needed
      - EOBI House (`eobi-house-g-10-4`): year needed
      - PTET Tele House (`ptet-tele-house-g-10-4`): year needed
      - The Garden Residencia (`the-garden-residencia`): year needed
      - CGGC Apartment Building at Eighteen (`cggc-apartment-building-eighteen`): year needed
      - Mint Properties Apartments (`mint-properties-apartments-lahore`): year needed
      - Rhodium Apartment Building (`rhodium-apartment-building`): year needed
      - Islamabad High Court (`islamabad-high-court`): year needed
      - Pakistan Cricket Board House (`pakistan-cricket-board-house`): year needed
      - Conference Hall and Office Block at Prime Minister House (`prime-minister-house-conference-hall-and-office-block`): year needed
      - Philippine Embassy (`philippine-embassy`): year needed
      - Turkish Embassy Staff Lodges (`turkish-embassy-staff-lodges`): year needed
      - Jordan Ambassador Residence (`jordan-ambassador-residence`): year needed
      - Lecole School (`lecole-school-lahore`): year needed
      - Fauji Foundation Nursing College (`fauji-foundation-nursing-college`): year needed
      - Lahore Railway Station (`lahore-railway-station`): year needed
      - Neela Gumbad (`neela-gumbad-lahore`): year needed
      - SEE 3 Development (`see-3-development`): year needed
      - BEE 3 Development (`bee-3-development`): year needed
      - SEE 2 Development (`see-2-development`): year needed
      - Trust One Diplomatic Enclave (`trust-one-diplomatic-enclave`): year needed
      - Grand Hyatt Towers (`grand-hyatt-towers`): year needed
      - Jazz Destiny (`jazz-destiny`): year needed
- [ ] **Lahore Railway Station and Neela Gumbad, Lahore** (fountain works, named in your feedback notes; not in the profile):
      send photos, year and scope. They show a neutral fountain picture labelled "Illustrative imagery"
- [ ] **Please check the sectors** and tell the developer which to change (for example Grand Hyat Towers, Jazz Destiny, Trust One)
- [ ] **UMS's role and scope on each project** (the profile does not say which services UMS delivered): send them and each
      project page can show its scope, dates and values
- [ ] **Wording to confirm:** "Capital Builder" on Mall of Sargodha (the profile also names "Venture Enginring" as
      contractor; it was removed from the site at your request); "Fuji" / "Fauji Foundation" (shown as "Fauji Foundation"); Lecole School (the profile
      says "Khybabn-e Khair ud Din, Lahore" but the company website says "Johar Town, Lahore", so only "Lecole School, Lahore" is
      shown); "Grand Hyatt Towers" (the profile has "Hyat", the company website has "Hyatt")
- [ ] **Status:** the old company website (2019) lists Buch International Hospital, Pakistan Cricket Board House, Islamabad High
      Court, Rehman Medical Institute Extension (Peshawar), PAFSOM Arena Hotel and SAARC Tower as "in hand", and the others as
      "completed". That may be out of date, so no status is shown. Please say which projects are completed today
- [ ] **Projects on the company website but not in the profile:** Pepsico Snacks Green Field (Multan), United Nations High
      Commissioner for Refugees (Peshawar), World Bank IFC Building (Islamabad), PAFSOM Arena Hotel (Islamabad), Rehman Medical
      Institute Extension (Peshawar) and SAARC Tower (Islamabad). They are not on the site; send photos and details to add them
- [ ] **Phone number:** the profile's contact page says 03005360233 and www.ums.pk, while the company website says (0333) 1811113
      and umss.pk. The site uses (0333) 1811113 and umss.pk. Please confirm which phone number is right
- [ ] **Where some projects are:** the profile gives no city for SEE 3 / BEE 3 / SEE 2 Development, Gulberg Mall and Signature
      Living, Trust One, the Fauji Foundation buildings, the Garden Residencia or the Children's Heart Hospital
- [x] **Lady Reading Hospital** uses the photo you supplied (680 px wide, enlarged to 1600 px). It carries the photographer's watermark and is credited "Photo: Adnan Photography": please get the photographer's permission or an original without the watermark.
- [x] **D8 Mall Gulberg** uses the rendering you supplied (840 px wide, enlarged to 1600 px) with the Zameen.com mark in its corner, credited "Image: Zameen.com". The building shows the name D8 Heights, so please confirm it is the D8 Mall Gulberg project, and get the developer's permission or the original file.
- [x] **Jazz Destiny, Rhodium Apartment Building, Ajwa City Hospital, Fauji Foundation Private Hospital, Fauji Foundation Nursing Hospital, CGGC Apartment Building** and **CGGC Head Office** use the pictures you supplied (1600 px), labelled "Illustrative imagery". If the Jazz Destiny picture is a real photo of the building, tell us and the label can go.
- [x] **Centro Commercial Eighteen, The Garden Residencia, Pakistan Children's Heart Hospital, Trust One Diplomatic Enclave** and **Fauji Foundation Artificial Limb Centre** use the pictures you supplied (1600 px), labelled "Illustrative imagery" because they look generated.
- [x] **Fauji Foundation Nursing College, PTET Tele House, EOBI House** and **Grand Hyatt Towers** use the pictures you supplied (1600 px), labelled "Illustrative imagery" because they look generated. UBL Tower keeps its real licensed photo; the generated UBL picture you supplied is not used.
- [x] **Mint Properties Apartments, Philippine Embassy, Jordan Ambassador Residence, Turkish Embassy Staff Lodges** and the **Conference Hall at Prime Minister House** use the pictures you supplied (1600 px), labelled "Illustrative imagery" because they look generated: replace them with real photos when available.
- [x] **SEE 3, BEE 3 and SEE 2 Development** are listed under Commercial & Retail (moved from More Projects at your request); the profile does not say what kind of buildings they are.
- [x] **SEE 3, BEE 3 and SEE 2 Development** (picture) share the tower picture you supplied (the profile also uses one picture for all three), labelled "Illustrative imagery" because it looks generated.
- [x] **Islamabad High Court** uses the rendering you supplied (1600 px). **Pakistan Cricket Board House** and **Lecole School** use pictures you supplied (1600 px), labelled "Illustrative imagery" because they look generated: replace them with real photos when available.
- [x] **Elanza Mall** and **Mall of Sargodha** use the AI-made pictures you supplied (1600 px), labelled "Illustrative imagery" because they are not photos of the real buildings. Replace them with real photos when available.
- [x] **500 Bed Mukhtar A. Sheikh Memorial Welfare Hospital** uses the HD photo you supplied (2560 px wide).
- [x] **Peshawar General Hospital** uses the photo you supplied (680 px wide, enlarged to 1600 px): send the original file if one exists.
- [x] **Buch International Hospital** has two pictures: the night photo of the building (first, 680 px enlarged) and the rendering; the project page shows them as a gallery (click the picture for the next one)
- [x] **Buch International Hospital** rendering: the one you supplied (680 px wide, enlarged to 1600 px, so it is still soft at large sizes): send the original file if one exists.
- [ ] **Sahiwal International Hospital** and **Gulberg Mall and Signature Living** still have only the profile's tiny pictures (about 280 px). They are smoothed and enlarged so they no longer look blocky, but cannot get real detail back: send originals.
- [x] **UBL Tower** and **Lahore Railway Station** now have HD photos from Wikimedia Commons (CC BY-SA 4.0), shown with their credits. No other project has a licensed HD photo yet; Neela Gumbad still shows the neutral fountain picture.
- [ ] **Better pictures:** the profile's pictures are small (about 270 to 330 px wide, and many are artist's renderings), so they look
      soft on large cards. Send the original photos or renderings (at least 1200 px wide) for each project
- [ ] **Home page Featured Projects cards** still use stock architecture photos labelled "Illustrative imagery", because the profile
      pictures are too small for those tall cards. Send two or three large photos of Buch International Hospital and Lady Reading
      Hospital to replace them
- [ ] Projects page banner photo (`public/images/projects/projects-banner.jpg`): stock photo by Declan Sun (Unsplash). Replace it
      with a UMS project photo
- [ ] The profile has a PEC certificate page (page 27). It was not copied onto the site; send the certificate details if it should
      appear under Credentials

## 5. Clients and partners (`content/clients.ts`)

- [ ] Confirm the client relationship for BNP, Banu Mukhtar, Mecatech and Gold Roof, and supply their
  logo files. The homepage section stays hidden until at least one is verified.

## 6. Team page (`content/team.ts`)

- [ ] Real names, roles and photos, then switch `showTeamPage` on. The page and its links are hidden until then.
- [ ] Confirm the project-control roles shown in its chart (Site Engineering, QA/QC, HSE, Drafting, Site Delivery)

## 7. Photographs and artwork (`public/images/`)

The Services and circle photos are crops of the approved mockups (about 460 px wide), so they are shown small and soft.

- [ ] Confirm UMS may use the mockup crops (their original photographers are unknown)
- [ ] High-resolution replacements: save as `public/images/services/<slug>/<role>.jpg` (`card`, `hero`, `included`,
  `app-1`, `app-2`); `public/images/projects/circles/circle-1..3.jpg`
- [ ] The five services other than Integrated MEP still need `hero`, `included`, `app-1`, `app-2` (suggestions: HVAC air
  handling unit and ductwork, hospital and hotel exteriors; Fire Fighting sprinkler pipework or pump room; Plumbing water
  pipework; Electrical LT panels and cable trays; Pools fountain pool). No visible brand names or logos.
- [ ] Industry pages and some "What's Included" and application cards use free-licence Unsplash stand-in photos (credits in
  `content/images.ts`). Replace with UMS photography when available.
- [ ] High-resolution versions of the pack artwork: hero building (desktop and mobile), `services/hvac.png`,
  `services/fire-fighting.png`, `delivery/01 to 05`, `sections/*`. The mobile hero has a faint top edge; the
  `wireframe-building-projects.png` has a small artefact at its bottom-left.
- [ ] **Hero artwork:** the "click a chip to highlight a system" overlays were cut from the current hero images by colour. If you
      supply new or higher-resolution hero artwork, tell the developer so the overlays can be cut again
- [ ] **Home page Featured Projects panels** show only what `content/projects.ts` holds (sector, name, city, client, consultant);
      a field the data does not have is hidden, never invented. For **every** featured project below these are still missing:
      **completion year, status (completed / ongoing), services provided (tags), up to three key figures (for example beds,
      floors, kVA, months; Mukhtar A. Sheikh already has its 500 beds) and a one-line description.** Extra missing fields per project are listed after its name:
  - Healthcare:
    - Buch International Hospital
    - Lady Reading Hospital
    - Peshawar General Hospital
    - 500 Bed Mukhtar A. Sheikh Memorial Welfare Hospital
    - Sahiwal International Hospital, consultant
  - Commercial & Retail:
    - Elanza Mall
    - Mall of Sargodha
    - D8 Mall Gulberg
    - Gulberg Mall and Signature Living, city
    - Centro Commercial Eighteen
  - Residential:
    - The Garden Residencia, city
    - CGGC Apartment Building at Eighteen
    - Mint Properties Apartments
    - Rhodium Apartment Building
  - Institutional:
    - Islamabad High Court
    - Pakistan Cricket Board House
    - Conference Hall and Office Block at Prime Minister House
    - Philippine Embassy
    - Turkish Embassy Staff Lodges
      Pictures: Buch International Hospital and Lady Reading Hospital show stock photos labelled "Illustrative imagery"; every
      other panel uses the small profile picture (about 270 px wide), which is soft at panel size. Send larger project photos.
- [ ] **Official logo (vector):** the site uses the official PNG that is on https://umss.pk (`img/logo.png`, 668 x 203, now at
      `public/brand/ums-logo-official.png`). Send the original SVG or a larger PNG if one exists, so it stays sharp on large screens
- [ ] Confirm the brand colours: blue `#1BA6E8` (used for accents and large headings; buttons and small text use a deeper
  `#0A78B5` so they pass accessibility contrast) and the navy values sampled from the mockups

## 8. Wording to approve

- [ ] **Industries page** (`content/industries.ts`): new challenges and disciplines for each of the six sectors

- [ ] Home hero line under the headline and the "Planning" line in How We Deliver were lightly reworded

- [ ] Homepage: services slider lines (`content/home.ts`), FAQ answers, "How We Deliver" lines, the Credentials &
  Milestones lines (`components/home/Credentials.tsx`, general wording; replace with real credentials when available)
- [ ] CTA band sentence (`components/layout/CTABand.tsx`)
- [ ] About, Capabilities (`content/about.ts`)
- [ ] Quality, Safety & Delivery (`content/quality.ts`)
- [ ] Services and industries copy (`content/services.ts`, `content/service-pages.ts`, `content/industries.ts`): confirm all six
  disciplines are real UMS offerings
- [ ] Insights articles are general technical pieces attributed to "UMS Engineering Team", with no dates
- [ ] **Privacy policy** (`content/legal.ts`): neutral template; needs a legal review
- [ ] Careers: add real openings in `content/careers.ts` (none are shown)

## 9. Facts from the mockups that are NOT on the site

These appear in the design mockups but are unverified, so they are not used until you confirm them:

- "Islamabad-based" and "operating since 2009"
- The street addresses (Abdullah Plaza, Ghouri Garden; MI Tower Phase 1, Khayaban-e-Jinnah Road)
- Phone, emails and WhatsApp on the Contact mockup, and the map picture
- The Credentials sentences ("We maintain the essential professional qualifications...")
- The people shown as UMS staff on the Capabilities mockup
- The mockup's own mission, vision and values: the site now uses the company profile's mission, vision and six core values
  (`content/about.ts`)
- "across commercial, residential and industrial sectors" on the projects band (the site says "by sector")

## Clients & Project Partners (home page)
- [ ] **Logos:** BNP, Banu Mukhtar, Mecatech and Gold Roof Private Limited are shown as "Clients & Project Partners". The logo images were cropped from the design mockup, so they are low resolution. Please confirm each is a client or partner and send the original logo files
