import type { Article } from "./articles";

/**
 * Articles written around what people search for. General technical guidance only: no prices, no claims about UMS or its
 * projects, no personal authors or dates. Paragraphs may hold internal links written as [text](/path).
 * Awaiting the client's technical approval (CONTENT_TO_VERIFY.md).
 */
export const seoArticles: Article[] = [
  {
    slug: "fire-sprinkler-system-types-installation-maintenance",
    title: "Fire Sprinkler Systems: Types, How They Work and Maintenance",
    metaDescription: "Fire sprinkler systems explained: wet, dry, pre-action and deluge types, how sprinkler heads work, where they are required in Pakistan and maintenance.",
    category: "mep-systems",
    excerpt: "A practical guide to fire sprinkler systems: the main types, how a sprinkler head operates, where sprinklers are typically required and how to maintain them.",
    services: ["fire-fighting"],
    intro:
      "A fire sprinkler system is a network of pipes and heads that applies water to a fire automatically, usually while it is still small. It does not wait for someone to notice the smoke, find an extinguisher and decide what to do. This guide explains the main types of sprinkler system, how they work, where they are typically required and what it takes to keep them reliable.",
    sections: [
      {
        heading: "How a fire sprinkler works",
        body: [
          "A common misunderstanding, encouraged by films, is that every sprinkler in a building opens at once. In an ordinary system each head operates on its own. The head is held closed by a heat-sensitive element, often a small glass bulb filled with liquid. When hot gases from a fire heat the bulb, the liquid expands, the glass breaks, the seal falls away and water sprays over a deflector onto the area below.",
          "Only the heads that reach their operating temperature open. Bulbs are colour coded by temperature rating; a red bulb, rated at about 68°C, is widely used in ordinary rooms, while higher ratings suit kitchens, plant rooms and roof spaces. Behind the heads are control valves, an alarm valve or flow switch that signals that water is moving, and a supply made of storage tanks and fire pumps able to deliver the required flow and pressure for the required time.",
        ],
      },
      {
        heading: "Main types of sprinkler system",
        body: ["The right type depends mainly on the temperature of the space and on how much harm an accidental discharge would do."],
        sub: [
          { heading: "Wet pipe system", body: ["The pipes are always full of water under pressure. It is the simplest, quickest and most common arrangement, suited to offices, malls, hospitals, hotels and apartments where freezing is not a risk."] },
          { heading: "Dry pipe system", body: ["The pipes hold pressurised air or nitrogen. When a head opens, the air escapes, a dry valve trips and water follows. It is used where water in the pipes could freeze, such as cold stores or unheated spaces in the mountain areas. Because water takes time to arrive, the design has to allow for the delay."] },
          { heading: "Pre-action system", body: ["Water is held back until a separate detection system confirms a fire, depending on the arrangement together with the opening of a head. It is chosen for server rooms, archives and similar spaces where a damaged pipe or head must not flood the room."] },
          { heading: "Deluge system", body: ["All heads or nozzles are open and a valve releases water to all of them together when detection operates. It protects high-hazard areas where fire can spread very fast, such as some industrial processes and transformer yards."] },
        ],
      },
      {
        heading: "Where fire sprinklers are required",
        body: [
          "Whether a building needs sprinklers depends on its use, height, floor area, occupancy and the hazard of what it contains. In Pakistan the Building Code includes fire safety provisions, and development authorities and civil defence departments apply their own approval requirements, which differ between cities. Projects often also specify NFPA 13, the widely used standard for the design and installation of sprinkler systems.",
          "Sprinklers are commonly expected in high-rise buildings, shopping malls, hotels, hospitals, basement car parks and warehouses with high storage. The only safe way to settle the requirement for a particular project is to confirm it with the authority having jurisdiction and the fire consultant early, because tank capacity, pump room size and shaft space all follow from the answer.",
        ],
      },
      {
        heading: "Design and installation points",
        body: [
          "Design starts with the hazard classification, which sets how much water must reach each square metre and over what area. Hydraulic calculations then size the pipes and pumps. On site, head spacing and distance from the ceiling matter: a beam, a wide duct or a cable tray under a head can block its spray, so sprinkler layouts must be coordinated with the other services.",
          "Before ceilings close, the pipework is pressure tested and flushed to remove debris that could block heads. Supports must carry the weight of water-filled pipe, and seismic bracing may be specified. Commissioning then proves the pumps, valves and alarm signals work together.",
        ],
      },
      {
        heading: "Sprinkler maintenance",
        body: [
          "A sprinkler system may stand untouched for years and still has to work in the first minute of a fire. NFPA 25 is a common reference for inspection, testing and maintenance. Routine checks cover control valves being open and secured, pressure gauge readings, alarm devices and weekly or periodic fire pump runs, with fuller flow tests at longer intervals.",
          "Heads should never be painted, covered, used to hang objects or replaced with a different temperature rating without checking the design. Keep spare heads and the correct spanner on site, keep storage well below the deflectors, and record every inspection, impairment and repair. Our [fire fighting and protection service](/services/fire-fighting) page describes the equipment that works alongside sprinklers.",
        ],
      },
    ],
    faqs: [
      { question: "Will all the sprinklers go off at once?", answer: "In wet, dry and pre-action systems only the heads heated to their rating open. In a deluge system the heads are open already, so water discharges from all of them in that zone." },
      { question: "Can smoke or steam set off a sprinkler?", answer: "A standard sprinkler head responds to heat, not smoke. Smoke detection belongs to the fire alarm system, although a head mounted close to a strong heat source can operate if the wrong rating is chosen." },
      { question: "How often should a sprinkler system be inspected?", answer: "Some items are checked weekly or monthly and others quarterly, annually or at multi-year intervals. Follow the adopted standard, the authority's requirements and the manufacturer's instructions." },
      { question: "Do sprinklers replace fire extinguishers and hose reels?", answer: "No. Sprinklers act automatically, while extinguishers and hose reels let people tackle a small fire. Most buildings need a combination decided by the fire strategy." },
    ],
  },
  {
    slug: "fire-hose-reel-vs-hydrant-installation-testing",
    title: "Fire Hose Reels vs Hydrants: Installation and Testing Guide",
    metaDescription: "Fire hose reel or fire hydrant? Learn the differences, where each is used, hose reel installation points, testing and maintenance for buildings in Pakistan.",
    category: "mep-systems",
    excerpt: "What separates a fire hose reel from a fire hydrant, who each is meant for, and how hose reels are installed, tested and kept ready.",
    services: ["fire-fighting"],
    intro:
      "Fire hose reels and fire hydrants both deliver water, often from the same pumps and tanks, so they are easy to confuse. They are meant for different people and different sizes of fire. Understanding the difference helps owners, facility teams and designers put the right equipment in the right place.",
    sections: [
      {
        heading: "What is a fire hose reel?",
        body: [
          "A fire hose reel is a length of semi-rigid hose wound on a drum, permanently connected to the water supply and fitted with a nozzle. The user opens the valve, pulls out as much hose as needed and directs the water at the base of the fire. Because the hose is semi-rigid, water can flow even when part of it is still on the drum.",
          "Hose reels are intended for first-aid firefighting by trained occupants on ordinary combustible materials such as paper, wood and fabric. They are not suitable for burning cooking oil, flammable liquids or live electrical equipment, where water can make matters much worse.",
        ],
      },
      {
        heading: "What is a fire hydrant?",
        body: [
          "A hydrant is a valve outlet on a high-capacity water main. Outdoor yard hydrants stand around a building on a ring main; internal landing valves sit at stair landings on wet or dry risers. Large lay-flat hoses and branch pipes are connected to them.",
          "The flow and pressure are far greater than a hose reel provides, and handling such a hose needs training and usually more than one person. Hydrants are mainly for the fire brigade or a trained site fire team.",
        ],
      },
      {
        heading: "Hose reels vs hydrants at a glance",
        body: ["The two complement each other rather than compete."],
        sub: [
          { heading: "User", body: ["A hose reel is for a trained occupant at the start of a fire. A hydrant is for firefighters and trained fire teams."] },
          { heading: "Water delivered", body: ["Reels use a small-bore hose with modest flow that one person can control. Hydrants feed large hoses with high flow and strong reaction forces."] },
          { heading: "Location", body: ["Reels sit along escape routes and near exits inside the building. Hydrants sit at stair landings and around the site, with access for the fire service."] },
        ],
      },
      {
        heading: "Hose reel installation",
        body: [
          "Placement comes first. Reels are positioned so that every part of the floor can be reached with the hose run along real walking routes, not straight through walls, and so that the user can retreat towards an exit. Close to a stair or exit door is a usual choice. The number and hose length follow the applicable code and the approved fire design. In Pakistan, check the Building Code fire safety provisions and the local authority or civil defence requirements; EN 671-1 is a common product standard for reels with semi-rigid hose.",
          "The reel must be fixed to a sound wall or inside a cabinet that can take the pull of the hose, at a height people can use. The cabinet door should open fully without blocking the corridor. The supply pipe needs an isolating valve that is clearly marked and normally open or arranged to open before the hose is run out, and pressure at the nozzle has to fall within the design range: too little gives a weak jet, too much makes the hose hard to control.",
          "Hose reels are usually coordinated with landing valves, extinguishers, call points and signage so that a person finding a fire finds all of them together.",
        ],
      },
      {
        heading: "Testing and maintenance",
        body: [
          "After installation, pipework is pressure tested and flushed, and each reel is run out and flowed to confirm pressure and spray pattern, especially at the highest and most remote points. Results go into the commissioning record.",
          "In use, a quick visual check looks for obstruction, leaks, a missing nozzle or a damaged cabinet. Periodic service, for which EN 671-3 gives guidance, includes unreeling the hose completely, checking it for cracks and bulges, confirming the drum swings and rotates freely, operating the valve and nozzle and testing under pressure at the stated intervals. Replace perished hoses at once, never store goods in front of a cabinet and keep a dated log. For the wider system, see our [fire fighting and protection service](/services/fire-fighting).",
        ],
      },
    ],
    faqs: [
      { question: "Can anyone use a fire hose reel?", answer: "It is designed to be manageable by one person, but staff should be trained, raise the alarm first and only fight a small fire with a clear way out behind them." },
      { question: "Can a hose reel be used on an electrical fire?", answer: "No. Water conducts electricity. Isolate the power if it is safe to do so and use an extinguisher suited to electrical fires." },
      { question: "Do hose reels and hydrants share a water supply?", answer: "Often they do, from common tanks and fire pumps, with the system designed so that each gets the pressure and flow it needs." },
      { question: "How long is a fire hose reel hose?", answer: "It depends on the product and the approved design. Lengths around 30 metres are common, and coverage must be checked along the actual route the hose will take." },
    ],
  },
  {
    slug: "concealed-plumbing-fixtures-pros-cons-installation",
    title: "Concealed Plumbing Fixtures: Pros, Cons and Installation Tips",
    metaDescription: "Concealed plumbing fixtures explained: in-wall cisterns, wall-hung WCs and concealed mixers, their pros and cons, installation steps and maintenance access.",
    category: "mep-systems",
    excerpt: "Concealed cisterns, wall-hung WCs and built-in mixers give a clean bathroom. Here is what they demand during installation and for maintenance later.",
    services: ["plumbing"],
    intro:
      "Concealed plumbing fixtures hide their working parts inside a wall, duct or floor, leaving only a flush plate, lever or spout in view. They have become popular in homes, hotels and offices in Pakistan because they look tidy and make rooms easier to clean. They also leave much less room for mistakes, so the planning matters more than the product.",
    sections: [
      {
        heading: "Common types of concealed fixtures",
        body: ["Several different products fall under the same name."],
        sub: [
          { heading: "Concealed cisterns and wall-hung WCs", body: ["A steel frame inside the wall carries the pan and the user's weight, and holds the cistern behind a flush plate. Back-to-wall pans use a concealed cistern while the pan stands on the floor."] },
          { heading: "Concealed mixers and showers", body: ["A built-in valve body is fixed in the wall with only the trim plate, handle, shower head or spout showing."] },
          { heading: "Concealed pipework and drains", body: ["Supply and waste pipes run in chases, ducts and ceiling voids, with linear or tile-insert floor drains finishing flush with the floor."] },
        ],
      },
      {
        heading: "Advantages",
        body: [
          "The room looks uncluttered and feels larger. A wall-hung pan leaves the floor clear for cleaning, with fewer corners to collect dirt. Mounting height can be chosen to suit users. A cistern inside the wall, usually insulated against condensation, is often quieter than an exposed one, and dual-flush mechanisms help reduce water use.",
        ],
      },
      {
        heading: "Disadvantages",
        body: [
          "Concealment raises the cost of any mistake. A leaking joint behind tiles may show up only as a damp patch in the room below. Repairs can mean breaking finishes if no access was left. The frame needs wall depth, which reduces floor area slightly, and spare parts have to match the make and model, so products with no local support are a risk. Installation also needs more skill and closer sequencing between plumber, mason, waterproofer and tiler.",
        ],
      },
      {
        heading: "Installation steps that matter",
        body: [
          "Choose the exact products before the walls are built, because rough-in dimensions differ between manufacturers. Fix frames to structure that can carry the load, set to the finished floor level rather than the rough slab, and check that the wall build-up gives the required depth. Drainage must keep its fall and be properly vented.",
          "Pressure test the supply pipes and water test the drainage before anything is closed, hold the pressure for the specified time and record the result. Protect open ends from mortar and debris, then waterproof wet areas with penetrations carefully sealed and flood test before tiling. Photograph and dimension the hidden routes so that nobody drills into them later.",
          "Where supply water carries sediment or is hard, as it is in many parts of Pakistan, strainers, accessible isolation valves and suitable cartridges help protect concealed valves from scale and grit.",
        ],
      },
      {
        heading: "Concealed or exposed: how to choose",
        body: [
          "Concealed fixtures suit new construction and full renovations where wall depth, access and skilled trades can be planned from the start. Exposed cisterns and surface-mounted mixers remain a sensible choice for rented units with heavy wear, service areas, tight budgets for upkeep or walls that cannot be built out. A mixed approach also works well: concealed fittings in guest and master bathrooms, and simple exposed ones in utility spaces. Whichever you choose, ask who will maintain it, whether cartridges and seals can be bought locally, and how a leak would be noticed before it damaged the structure or the ceiling below.",
        ],
      },
      {
        heading: "Planning for maintenance access",
        body: [
          "The question to ask of every hidden part is how it will be replaced. Concealed cisterns are normally serviced through the flush plate opening, so tiles must not restrict it. Mixer cartridges should be reachable from the front behind the trim. Valves, traps and junctions in ducts and ceilings need access panels large enough for hands and tools, preferably from a corridor or service shaft.",
          "Give the building owner the product list, manuals and as-built drawings at handover. For design and installation of water supply and drainage, see our [plumbing and public health service](/services/plumbing).",
        ],
      },
    ],
    faqs: [
      { question: "Are concealed cisterns hard to repair?", answer: "Routine parts such as valves and seals are usually reached through the flush plate. The difficulty arises when the opening is blocked or spare parts for that model cannot be found." },
      { question: "Can a wall-hung WC carry a heavy person?", answer: "Yes, when the correct frame is fixed to adequate structure as the manufacturer instructs. The load is carried by the frame, not by the tiles." },
      { question: "Can concealed fixtures be added during renovation?", answer: "Often, but the wall depth, drain position and floor level have to allow it. A survey before buying the products avoids surprises." },
      { question: "What is the most important test before tiling?", answer: "A recorded pressure test of the supply pipes and a water test of the drains, followed by a flood test of the waterproofed area." },
    ],
  },
];
