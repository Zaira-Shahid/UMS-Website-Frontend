import type { Industry, ServiceSlug } from "@/types";
import { photo } from "./images";

/**
 * One entry per sector on /industries. Each sector has its own introduction, challenges and disciplines; nothing is shared
 * between sectors. This is general engineering knowledge about the building type, not a claim about UMS or its projects.
 * Related projects are not listed here: the page takes them from content/projects.ts by sector.
 */
type Entry = Omit<Industry, "services">;

const entries: Entry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "A hospital never closes, and many of the people in it cannot move or defend themselves against a failure. Its services have to protect patients as much as they keep the building running.",
    challenges: [
      { title: "Operating theatre air", text: "Theatres and other clean rooms need HEPA-filtered supply air, high air-change rates and unidirectional flow over the operating table, with temperature and humidity held in a narrow band." },
      { title: "Pressure regimes", text: "Isolation rooms are kept negative and protective rooms and theatres positive, so air moves from clean to less clean. Pressures need monitoring and doors, ducts and extract fans designed around them." },
      { title: "Infection control", text: "Water systems are laid out to avoid dead legs and stagnant, lukewarm water where Legionella can grow, and contaminated drainage and exhaust are kept away from clinical areas and air intakes." },
      { title: "Medical gases", text: "Oxygen, vacuum and medical air pipelines call for dedicated design, cleaned pipework, zone valves, alarms and certification. They are usually a specialist package that must be coordinated with everything around it." },
      { title: "Fire zoning for people who cannot leave", text: "Wards are divided into compartments so patients can be moved sideways to safety. Fire and smoke dampers, sprinklers and detection have to respect those lines." },
      { title: "Power that must not drop", text: "Theatres, intensive care and life-support loads need standby generation and uninterruptible supplies, with earthing arrangements suited to patient areas." },
    ],
    disciplines: [
      { slug: "hvac", why: "Filtration, pressure control and humidity are part of clinical safety." },
      { slug: "electrical-elv", why: "Essential and uninterruptible supplies, nurse call and alarm systems." },
      { slug: "plumbing", why: "Safe hot water, clinical sanitary fittings and segregated drainage." },
      { slug: "fire-fighting", why: "Protection that holds while patients are moved in stages." },
    ],
    image: photo("wavyRoof"),
  },
  {
    slug: "commercial-retail",
    name: "Commercial & Retail",
    summary:
      "Malls and office buildings are designed before most of their occupants are known. The base services have to cope with changing tenants, crowds that swell at weekends and fit-outs that go on for years.",
    challenges: [
      { title: "Tenant fit-outs", text: "Capped branches, spare capacity in risers and boards, and clear landlord and tenant boundaries let a unit be fitted out without disturbing its neighbours." },
      { title: "Variable cooling loads", text: "Glazed fronts, lighting and weekend crowds move the load sharply through the day, which favours zoned systems and plant that runs efficiently at part load." },
      { title: "Food courts and kitchens", text: "Kitchen extract carries grease and heat: it needs its own ducts with cleaning access, make-up air, grease traps on the drainage and gas shut-off linked to the alarm." },
      { title: "Atria and smoke", text: "Open voids let smoke travel between floors, so smoke extract, curtains and detection are designed together with the escape strategy." },
      { title: "Basement parking", text: "Car parks need ventilation controlled by carbon monoxide levels, sprinklers and drainage sumps with duty and standby pumps." },
      { title: "Metering", text: "Separate electrical, water and cooling meters allow each tenant to be billed for what it uses." },
    ],
    disciplines: [
      { slug: "hvac", why: "Usually the largest energy user and the one tenants notice first." },
      { slug: "fire-fighting", why: "Crowds, retail stock and open atria raise the life-safety demands." },
      { slug: "electrical-elv", why: "Tenant distribution, metering, CCTV, public address and BMS." },
    ],
    image: photo("glassTower", "center 30%"),
  },
  {
    slug: "residential-mixed-use",
    name: "Residential & Mixed-Use",
    summary:
      "In an apartment building the same risers, tanks and pumps serve hundreds of households. Residents expect water at the shower, quiet at night and bills they can understand.",
    challenges: [
      { title: "Pressure on every floor", text: "Tall blocks are split into pressure zones with booster sets or pressure-reducing valves, so the top floor is not starved and the bottom floor is not hammered." },
      { title: "Stacked bathrooms", text: "Repeating wet areas make soil and vent stacks, floor traps and sleeve positions critical: one error is copied on every floor and leaks into the flat below." },
      { title: "Acoustic separation", text: "Pipes, pumps and outdoor units must not carry noise into bedrooms, which affects routes, supports and lagging." },
      { title: "Maintenance without entering homes", text: "Isolation valves, meters and access panels belong in common corridors and shafts wherever possible." },
      { title: "Shared and private costs", text: "Individual meters and a clear split between common plant and flat services avoid disputes after handover." },
    ],
    disciplines: [
      { slug: "plumbing", why: "Water supply, drainage and hot water are what residents use every hour." },
      { slug: "fire-fighting", why: "Sleeping occupants and shared stairs need risers, pumps and early warning." },
      { slug: "electrical-elv", why: "Metered supplies, common-area lighting, intercom and access control." },
    ],
    image: photo("highRise"),
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary:
      "A hotel sells comfort around the clock. Guests judge it by the temperature of the room, the noise at night and whether hot water arrives quickly, while kitchens and laundries work hard behind the walls.",
    challenges: [
      { title: "Room-by-room comfort", text: "Each guest room needs its own control, quick response and a setback mode when it is empty, often tied to the key card." },
      { title: "Noise control", text: "Fan-coil units, ducts and drainage passing bedrooms are selected and isolated to low noise levels; plant is kept away from quiet floors." },
      { title: "Hot water at peak", text: "Morning showers, kitchens and laundry peak together, so storage, recovery and return circulation are sized for that hour." },
      { title: "Pools, spas and fountains", text: "Guest pools and water features need filtration, chemical dosing, heating where required and plant rooms that are safe to work in." },
      { title: "Odour and humidity", text: "Pool halls, spas and kitchens are kept at negative pressure so smell and moisture do not drift into lobbies and corridors." },
    ],
    disciplines: [
      { slug: "hvac", why: "Quiet, individually controlled comfort is the product guests pay for." },
      { slug: "plumbing", why: "Large hot-water demand, kitchens, laundry and grease drainage." },
      { slug: "pools-fountains", why: "Pools and arrival fountains are part of the guest experience." },
    ],
    image: photo("poolFountain"),
  },
  {
    slug: "education-institutional",
    name: "Education & Institutional",
    summary:
      "Schools, courts, embassies and other public buildings are built to last for decades, fill and empty on a timetable, and are often maintained on a fixed budget with security requirements of their own.",
    challenges: [
      { title: "Timetabled occupancy", text: "Lecture rooms, halls and courtrooms go from empty to full in minutes; ventilation driven by schedules or carbon dioxide sensors follows them without wasting energy." },
      { title: "Laboratories and workshops", text: "Fume extract, emergency showers, acid-resistant drainage and local isolation of gas and power are needed where students or technicians experiment." },
      { title: "Durable, simple plant", text: "Robust fittings and standard parts that a small maintenance team can service matter more than complicated controls." },
      { title: "Security and communications", text: "Access control, CCTV, public address and structured cabling are often planned in layers, with restricted areas kept separate." },
      { title: "Building while in use", text: "Extensions on a working campus or office need phased shutdowns, temporary services and noisy work fitted around term or sitting dates." },
    ],
    disciplines: [
      { slug: "electrical-elv", why: "Campus distribution, security, public address and data." },
      { slug: "hvac", why: "Fresh air and comfort in rooms that fill quickly." },
      { slug: "plumbing", why: "Heavy peak use of washrooms and drinking water, plus laboratory services." },
    ],
    image: photo("facade", "center 40%"),
  },
  {
    slug: "industrial-warehousing",
    name: "Industrial & Warehousing",
    summary:
      "In a factory or warehouse the services follow the process. Loads are large, spaces are tall and open, hazards are specific to what is made or stored, and downtime costs production.",
    challenges: [
      { title: "Process cooling", text: "Machines and production lines may need chilled or cooling water at their own temperatures and flows, separate from comfort cooling and available whenever the line runs." },
      { title: "Heavy power", text: "HT supply, transformers, LT switchboards and motor control centres are sized for starting currents and future lines, with attention to power factor." },
      { title: "Dust, fumes and heat", text: "Local extraction at the source, general ventilation and filtration protect workers and equipment; combustible dust needs equipment rated for it." },
      { title: "Large sprinkler and hydrant networks", text: "High-piled storage can demand in-rack or high-flow sprinklers, with yard hydrant ring mains, large water tanks and dedicated fire pumps." },
      { title: "Effluent and run-off", text: "Process wastewater may need treatment before discharge, and large roofs and yards call for generous storm-water drainage." },
    ],
    disciplines: [
      { slug: "electrical-elv", why: "Production depends on reliable high and low tension distribution." },
      { slug: "fire-fighting", why: "Stored goods and processes set the fire hazard and the water demand." },
      { slug: "hvac", why: "Ventilation, extraction and process cooling for people and machines." },
    ],
    image: photo("redPipes"),
  },
];

export const industries: Industry[] = entries.map((e) => ({ ...e, services: e.disciplines.map((d): ServiceSlug => d.slug) }));
