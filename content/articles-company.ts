import type { Article } from "./articles";
import { projects } from "./projects";

/**
 * Blog posts about UMS itself, written in the company's own voice ("we"). Every statement is a fact from the company profile
 * (UMS Profile.pdf); nothing is added to it. There are no figures, dates, prices or certificate numbers, and no promises
 * beyond the profile's own words. Attribution is the constant `insightAuthor` in content/insights.ts.
 */

/** The profile's own projects (not the ones the client named later). */
const profile = projects.filter((p) => p.source !== "client");
const inSector = (sector: string) => profile.filter((p) => p.sector === sector);
const names = (list: { name: string }[], n: number) => list.slice(0, n).map((p) => p.name).join(", ");

const portfolio = {
  healthcare: inSector("healthcare"),
  commercial: inSector("commercial-retail"),
  residential: inSector("residential-mixed-use"),
  institutional: inSector("education-institutional"),
};
const unsorted = profile.filter((p) => !p.sector);

export const companyArticles: Article[] = [
  {
    slug: "about-ultimate-mechanical-solutions",
    title: "About Ultimate Mechanical Solutions",
    category: "company",
    excerpt: "UMS is an MEP contractor working in fire fighting and suppression, electrical, plumbing and HVAC, with offices in Islamabad and Lahore.",
    services: ["integrated-mep"],
    intro:
      "Ultimate Mechanical Solutions (UMS) is an MEP contractor with expertise in MEP works, including fire fighting and fire suppression systems, electrical works, plumbing works and HVAC services.",
    sections: [
      {
        heading: "How we work with clients",
        body: [
          "We take a distinct approach to each client, catering to their specific needs and meeting their expectations exactly. Our crew is skilled, experienced and professional, and dedicated to providing the best possible MEP services.",
        ],
      },
      {
        heading: "Our team",
        body: [
          "Our engineers and technicians are highly qualified and technically proficient, which allows us to capture a large share of the market. We strive to supply the very best of MEP installation, working with clients to develop the right scope of work.",
        ],
      },
      {
        heading: "Where we work",
        body: [
          "We are executing a number of projects in commercial, residential and industrial premises. We have offices in Islamabad and Lahore; their addresses and contact details are on the Contact page, and our projects are on the Projects page.",
        ],
      },
    ],
  },
  {
    slug: "our-mission-vision-and-commitment",
    title: "Our Mission, Vision and Commitment",
    category: "company",
    excerpt: "Our mission, our vision and our commitment to our clients: three short statements on what we are here for.",
    services: ["integrated-mep"],
    intro: "Three short statements set out what we are here for: our mission, our vision and our commitment to our clients.",
    sections: [
      {
        heading: "Mission",
        body: ["Our mission is to provide superior specialty contracting services by building mutually rewarding relationships in a safe, honest and open environment."],
      },
      {
        heading: "Vision",
        body: ["Our vision is to be a platform that delivers ultimate and precise solutions for MEP projects."],
      },
      {
        heading: "Commitment",
        body: [
          "Our dedication and commitment to our clients and companions has played an important role in our success. In a short time we have completed a wide variety of projects, and we will not rest until we have produced even more ground-breaking projects that offer great value to our clients and customers.",
          "Client satisfaction and our team's commitment to excellence are our top priorities.",
        ],
      },
    ],
  },
  {
    slug: "our-core-values",
    title: "Our Core Values",
    category: "company",
    excerpt: "Trust, integrity, excellence, honesty, hard work and transparency: our six core values.",
    services: ["integrated-mep"],
    intro: "We hold six core values. This is what each one means to us.",
    sections: [
      { heading: "Trust", body: ["We value the trust our clients place in us, and we work diligently to maintain it."] },
      { heading: "Integrity", body: ["We stand by our word and always keep our commitments."] },
      { heading: "Excellence", body: ["We passionately pursue the highest standards and always strive to excel."] },
      {
        heading: "Honesty",
        body: ["We recognise the importance of our clients' trust and respect, and we work to maintain a positive atmosphere for everyone."],
      },
      {
        heading: "Hard work",
        body: ["We promise to put 100% into everything we do for our clients, to help make them leaders in their market."],
      },
      {
        heading: "Transparency",
        body: [
          "We are always open and upfront with our clients, with no hidden agendas. We value honesty and our clients' opinions, so that our clients find us completely transparent.",
        ],
      },
    ],
  },
  {
    slug: "how-our-team-is-organised",
    title: "How Our Team Is Organised",
    category: "company",
    excerpt: "Our organisation, from management to the people on site.",
    services: ["integrated-mep"],
    intro: "This is how our organisation is structured.",
    sections: [
      {
        heading: "Management and support",
        body: [
          "We are led by a CEO and a General Manager. Alongside them are Accounts and Administration, QA and QC, a Projects Manager and an HSE Department.",
        ],
      },
      {
        heading: "On site",
        body: ["On site we have site engineers, a site supervisor, technicians and a draftsman."],
      },
      {
        heading: "Quality and safety as their own functions",
        body: ["QA and QC, and HSE (health, safety and environment), are each a department of their own rather than part of another team."],
      },
    ],
  },
  {
    slug: "plumbing-solutions-we-provide",
    title: "Plumbing Solutions We Provide",
    category: "our-work",
    excerpt: "From hot and cold water supply to drainage and sewage treatment: the plumbing work we do.",
    services: ["plumbing"],
    intro: "Our plumbing work is grouped under the heading Plumbing Solutions.",
    sections: [
      {
        heading: "What it covers",
        body: [
          "We provide: hot and cold water supply systems, water filtration systems, irrigation systems, drainage systems, rain water systems, sewage treatment systems and LPG and natural gas systems.",
        ],
      },
      {
        heading: "More on this service",
        body: ["Our Plumbing & Public Health page describes this discipline in more detail."],
      },
    ],
  },
  {
    slug: "hvac-solutions-we-provide",
    title: "HVAC Solutions We Provide",
    category: "our-work",
    excerpt: "Central plant, VRF systems, ductwork, chilled water piping and boilers: the HVAC work we do.",
    services: ["hvac"],
    intro: "Our heating, ventilation and air-conditioning work is grouped under the heading HVAC Solutions.",
    sections: [
      {
        heading: "What it covers",
        body: ["We provide: central plant heating and cooling systems, VRF systems, duct work, chilled water piping and boiler installation."],
      },
      {
        heading: "More on this service",
        body: ["Our HVAC Systems page describes this discipline in more detail."],
      },
    ],
  },
  {
    slug: "fire-fighting-works-we-provide",
    title: "Fire Fighting Works We Provide",
    category: "our-work",
    excerpt: "Sprinklers, hydrants, hose reels and cabinets, pump rooms and suppression: the fire fighting work we do.",
    services: ["fire-fighting"],
    intro: "Our fire protection work is grouped under the heading Fire Fighting Works.",
    sections: [
      {
        heading: "What it covers",
        body: [
          "We provide: fire sprinkler systems, fire hydrant systems, fire hose reels, fire hose cabinets, fire fighting pump rooms and fire suppression systems.",
        ],
      },
      {
        heading: "More on this service",
        body: ["Our Fire Fighting & Protection page describes this discipline in more detail."],
      },
    ],
  },
  {
    slug: "electrical-and-elv-solutions-we-provide",
    title: "Electrical and ELV Solutions We Provide",
    category: "our-work",
    excerpt: "Transmission, extra low voltage, fire alarm, public address and LT panels: the electrical work we do.",
    services: ["electrical-elv"],
    intro: "Our electrical work is grouped under the heading Electrical Solutions.",
    sections: [
      {
        heading: "What it covers",
        body: [
          "We provide: high transmission line works, extra low voltage (ELV) systems, fire alarm systems, public address systems and low tension (LT) panels.",
        ],
      },
      {
        heading: "More on this service",
        body: ["Our Electrical & ELV page describes this discipline in more detail."],
      },
    ],
  },
  {
    slug: "fountain-and-swimming-pool-solutions-we-provide",
    title: "Fountain and Swimming Pool Solutions We Provide",
    category: "our-work",
    excerpt: "Swimming pool systems, fountains and water falls: the water feature work we do.",
    services: ["pools-fountains"],
    intro: "Our water feature work is grouped under the heading Fountain & Swimming Pool Solutions.",
    sections: [
      {
        heading: "What it covers",
        body: ["We provide: swimming pool systems, fountains and water falls."],
      },
      {
        heading: "More on this service",
        body: ["Our Pools & Fountains page describes this discipline in more detail."],
      },
    ],
  },
  {
    slug: "our-project-portfolio-at-a-glance",
    title: "Our Project Portfolio at a Glance",
    category: "our-work",
    excerpt: `Our projects: hospitals, malls and offices, apartments, and institutional buildings.`,
    services: ["integrated-mep"],
    intro: `Our projects include these ${profile.length}. Each has its own page, with its client, consultant and contractors. They are grouped here by the kind of building.`,
    sections: [
      {
        heading: `Healthcare (${portfolio.healthcare.length})`,
        body: [`Hospitals and medical buildings, including ${names(portfolio.healthcare, 5)}.`],
      },
      {
        heading: `Commercial and retail (${portfolio.commercial.length})`,
        body: [`Malls, offices and commercial buildings, including ${names(portfolio.commercial, 5)}.`],
      },
      {
        heading: `Residential (${portfolio.residential.length})`,
        body: [`Apartment buildings and residences: ${names(portfolio.residential, 4)}.`],
      },
      {
        heading: `Institutional (${portfolio.institutional.length})`,
        body: [`Courts, embassies, schools and public buildings, including ${names(portfolio.institutional, 5)}.`],
      },
      {
        heading: `More projects (${unsorted.length})`,
        body: [`Projects whose names do not say what kind of building they are: ${names(unsorted, unsorted.length)}.`],
      },
    ],
  },
];
