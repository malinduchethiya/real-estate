import { Property, Agent } from "./types";

export const agents: Record<string, Agent> = {
  a1: {
    id: "a1",
    name: "Maya Ellison",
    title: "Senior Listing Agent",
    initials: "ME",
    responseTime: "Typically responds in 12 min",
    rating: 4.9,
    reviews: 218,
    verified: true,
  },
  a2: {
    id: "a2",
    name: "Daniel Cho",
    title: "Luxury Specialist",
    initials: "DC",
    responseTime: "Typically responds in 25 min",
    rating: 4.8,
    reviews: 154,
    verified: true,
  },
  a3: {
    id: "a3",
    name: "Priya Nair",
    title: "Neighborhood Expert",
    initials: "PN",
    responseTime: "Typically responds in 18 min",
    rating: 4.95,
    reviews: 302,
    verified: true,
  },
};

export const properties: Property[] = [
  {
    id: "maple-42",
    title: "Sunlit Mid-Century on Maple",
    type: "House",
    price: 1285000,
    beds: 4,
    baths: 3,
    area: 2840,
    lot: 7200,
    yearBuilt: 1962,
    address: "42 Maple Street",
    neighborhood: "Laurel Heights",
    city: "San Francisco",
    state: "CA",
    hero: "/images/p1.jpg",
    gallery: ["/images/p1.jpg", "/images/p2.jpg", "/images/p3.jpg", "/images/p9.jpg", "/images/p5.jpg"],
    mapX: 28,
    mapY: 34,
    tags: ["Renovated", "Natural Light", "Garage"],
    featured: true,
    pricePerSqft: 452,
    parking: 2,
    aiSummary: {
      highlights: [
        "Full 2023 renovation with new systems and finishes",
        "Floor-to-ceiling windows flooding the living room with light",
        "Chef's kitchen with marble island and hidden pantry",
      ],
      layout:
        "Open-plan living, dining, and kitchen flow to a covered patio; four bedrooms split across two wings for privacy.",
      neighborhood:
        "Quiet, tree-lined block in Laurel Heights with cafés, a Saturday farmers market, and top-rated schools within walking distance.",
    },
    description:
      "A meticulous mid-century restoration where original character meets modern comfort. Warm white oak floors run throughout, while a skylit great room opens to a landscaped backyard. The primary suite sits privately at the rear with a spa bath and walk-in dressing room.",
    agent: agents.a3,
    listedDaysAgo: 3,
  },
  {
    id: "skyline-ph",
    title: "Skyline Penthouse with Terrace",
    type: "Penthouse",
    price: 3450000,
    beds: 3,
    baths: 3.5,
    area: 3110,
    yearBuilt: 2019,
    address: "Unit 7B, The Vantage",
    neighborhood: "SoMa",
    city: "San Francisco",
    state: "CA",
    hero: "/images/p8.jpg",
    gallery: ["/images/p8.jpg", "/images/p1.jpg", "/images/p3.jpg", "/images/p2.jpg", "/images/p7.jpg"],
    mapX: 54,
    mapY: 22,
    tags: ["City View", "Private Terrace", "Smart Home"],
    featured: true,
    pricePerSqft: 1109,
    parking: 2,
    aiSummary: {
      highlights: [
        "180° skyline views from a 600 sqft private terrace",
        "Smart-home automation across lighting, climate, and security",
        "Building concierge, gym, and rooftop lounge",
      ],
      layout:
        "Corner great room anchors the plan; the primary wing includes a sitting area and dual closets, with two guest suites separated for privacy.",
      neighborhood:
        "SoMa puts you steps from waterfront parks, Michelin dining, and the transit hub—ideal for a lock-and-leave lifestyle.",
    },
    description:
      "Perched above the city, this corner penthouse frames the bay through walls of glass. Entertain on the wraparound terrace or unwind by the fireplace; every finish was selected by a noted interior studio.",
    agent: agents.a2,
    listedDaysAgo: 6,
  },
  {
    id: "willow-villa",
    title: "Willow Creek Modern Villa",
    type: "Villa",
    price: 2890000,
    beds: 5,
    baths: 5,
    area: 4620,
    lot: 14500,
    yearBuilt: 2021,
    address: "118 Willow Creek Road",
    neighborhood: "Hillsborough",
    city: "Hillsborough",
    state: "CA",
    hero: "/images/p5.jpg",
    gallery: ["/images/p5.jpg", "/images/p6.jpg", "/images/p2.jpg", "/images/p4.jpg", "/images/p3.jpg"],
    mapX: 72,
    mapY: 48,
    tags: ["Pool", "New Build", "Gated"],
    featured: true,
    pricePerSqft: 625,
    parking: 3,
    aiSummary: {
      highlights: [
        "Resort-style infinity pool and outdoor kitchen",
        "Completed in 2021 with full warranty remaining",
        "Gated driveway and mature privacy plantings",
      ],
      layout:
        "Double-height foyer leads to a symmetrical plan; the primary retreat occupies its own wing with a coffee bar and spa bath.",
      neighborhood:
        "Hillsborough's most exclusive pocket, known for estate lots, equestrian trails, and excellent public schools.",
    },
    description:
      "An architectural villa conceived for indoor-outdoor living. Sliding glass walls dissolve the boundary between the great room and a loggia that overlooks the pool and manicured grounds.",
    agent: agents.a1,
    listedDaysAgo: 2,
  },
  {
    id: "brick-loft",
    title: "Editorial Loft in the Arts District",
    type: "Apartment",
    price: 845000,
    beds: 2,
    baths: 2,
    area: 1610,
    yearBuilt: 2014,
    address: "Unit 4, The Foundry",
    neighborhood: "Arts District",
    city: "Los Angeles",
    state: "CA",
    hero: "/images/p7.jpg",
    gallery: ["/images/p7.jpg", "/images/p1.jpg", "/images/p3.jpg", "/images/p9.jpg", "/images/p2.jpg"],
    mapX: 38,
    mapY: 64,
    tags: ["Exposed Brick", "City View", "Pet Friendly"],
    pricePerSqft: 525,
    parking: 1,
    aiSummary: {
      highlights: [
        "Original exposed-brick accent wall and 11-ft ceilings",
        "Flexible second bedroom works as studio or office",
        "Walkable to galleries, coffee, and the metro",
      ],
      layout:
        "Open living and dining with a partitioned bedroom wing; the den can close off for guests or a home studio.",
      neighborhood:
        "A creative enclave of galleries, rooftop restaurants, and weekend markets—vibrant yet walkable.",
    },
    description:
      "A light-filled loft that celebrates its industrial bones. Polished concrete meets warm oak; the kitchen island is the social heart of the home.",
    agent: agents.a3,
    listedDaysAgo: 9,
  },
  {
    id: "cove-condo",
    title: "Tranquil Cove Condo",
    type: "Condo",
    price: 975000,
    beds: 3,
    baths: 2,
    area: 1980,
    yearBuilt: 2017,
    address: "Unit 212, Harbor Cove",
    neighborhood: "Marina",
    city: "San Diego",
    state: "CA",
    hero: "/images/p2.jpg",
    gallery: ["/images/p2.jpg", "/images/p4.jpg", "/images/p1.jpg", "/images/p3.jpg", "/images/p6.jpg"],
    mapX: 18,
    mapY: 58,
    tags: ["Water Nearby", "Gym", "Balcony"],
    pricePerSqft: 492,
    parking: 2,
    aiSummary: {
      highlights: [
        "Sunny west-facing balcony with marina glimpses",
        "Building amenities: gym, coworking lounge, and roof deck",
        "Five-minute walk to the bayfront path",
      ],
      layout:
        "A practical three-bedroom split; the open kitchen and living area open to the balcony for indoor-outdoor dining.",
      neighborhood:
        "The Marina blends boat-life calm with easy access to restaurants and the waterfront promenade.",
    },
    description:
      "Bright and effortless, this corner condo is move-in ready. Neutral finishes and generous storage make it an easy canvas for any style.",
    agent: agents.a1,
    listedDaysAgo: 5,
  },
  {
    id: "oak-town",
    title: "Oak-Lined Townhouse",
    type: "Townhouse",
    price: 1135000,
    beds: 3,
    baths: 3.5,
    area: 2240,
    yearBuilt: 2018,
    address: "9 Oak Mews",
    neighborhood: "Ballard",
    city: "Seattle",
    state: "WA",
    hero: "/images/p3.jpg",
    gallery: ["/images/p3.jpg", "/images/p1.jpg", "/images/p9.jpg", "/images/p4.jpg", "/images/p2.jpg"],
    mapX: 62,
    mapY: 40,
    tags: ["Roof Deck", "EV Charging", "Modern"],
    pricePerSqft: 507,
    parking: 2,
    aiSummary: {
      highlights: [
        "Private roof deck with mountain glimpses",
        "EV-ready garage and solar-ready wiring",
        "Three-level plan with primary retreat upstairs",
      ],
      layout:
        "Living and kitchen on the middle level open to a deck; bedrooms occupy the top and bottom for quiet separation.",
      neighborhood:
        "Ballard pairs a small-town main street with breweries, a locks park, and quick lake access.",
    },
    description:
      "A contemporary townhouse built for how people actually live. The kitchen island doubles as a workspace; the roof deck is the summer living room.",
    agent: agents.a2,
    listedDaysAgo: 7,
  },
  {
    id: "garden-house",
    title: "Garden Court Family House",
    type: "House",
    price: 1640000,
    beds: 4,
    baths: 4,
    area: 3260,
    lot: 8800,
    yearBuilt: 2009,
    address: "314 Garden Court",
    neighborhood: "Piedmont",
    city: "Oakland",
    state: "CA",
    hero: "/images/p9.jpg",
    gallery: ["/images/p9.jpg", "/images/p1.jpg", "/images/p3.jpg", "/images/p2.jpg", "/images/p4.jpg"],
    mapX: 46,
    mapY: 30,
    tags: ["Home Office", "Garden", "Updated"],
    pricePerSqft: 503,
    parking: 2,
    aiSummary: {
      highlights: [
        "Dedicated home office with built-ins and garden views",
        "Reworked indoor-outdoor flow to a planted courtyard",
        "Four full baths for busy family mornings",
      ],
      layout:
        "A central courtyard divides social and private zones; the office sits quietly off the entry for focus.",
      neighborhood:
        "Piedmont's leafy streets and strong schools make it a perennial family favorite.",
    },
    description:
      "A gracious family home wrapped around a green courtyard. Mornings start in the sunlit breakfast nook; evenings drift to the patio.",
    agent: agents.a3,
    listedDaysAgo: 4,
  },
  {
    id: "cliff-villa",
    title: "Cliffside Villa with Pool",
    type: "Villa",
    price: 4120000,
    beds: 5,
    baths: 6,
    area: 5180,
    lot: 21000,
    yearBuilt: 2020,
    address: "77 Cliffside Drive",
    neighborhood: "Corona del Mar",
    city: "Newport Beach",
    state: "CA",
    hero: "/images/p6.jpg",
    gallery: ["/images/p6.jpg", "/images/p5.jpg", "/images/p8.jpg", "/images/p4.jpg", "/images/p2.jpg"],
    mapX: 82,
    mapY: 70,
    tags: ["Ocean View", "Infinity Pool", "Elevator"],
    featured: true,
    pricePerSqft: 795,
    parking: 4,
    aiSummary: {
      highlights: [
        "Unobstructed white-water ocean views from every level",
        "Infinity-edge pool and submerged loungers",
        "Private elevator connecting four floors",
      ],
      layout:
        "Vertical living organized by view; the primary suite, kitchen, and great room share the top floor for the best light.",
      neighborhood:
        "Corona del Mar offers village charm above a bluff, with tide pools and a private beach minutes away.",
    },
    description:
      "A sculptural villa where the horizon is the artwork. Glass, stone, and water fold together across four levels of effortless coastal living.",
    agent: agents.a1,
    listedDaysAgo: 1,
  },
  {
    id: "elm-condo",
    title: "Elm Street Smart Condo",
    type: "Condo",
    price: 689000,
    beds: 2,
    baths: 2,
    area: 1240,
    yearBuilt: 2022,
    address: "Unit 5, Elm & 3rd",
    neighborhood: "Capitol Hill",
    city: "Seattle",
    state: "WA",
    hero: "/images/p4.jpg",
    gallery: ["/images/p4.jpg", "/images/p3.jpg", "/images/p1.jpg", "/images/p7.jpg", "/images/p9.jpg"],
    mapX: 58,
    mapY: 52,
    tags: ["New", "Transit Steps", "Pet Friendly"],
    pricePerSqft: 555,
    parking: 1,
    aiSummary: {
      highlights: [
        "Brand-new 2022 build with efficient floor plan",
        "Light-rail and bus lines one block away",
        "In-unit laundry and smart thermostat",
      ],
      layout:
        "Compact yet open; the kitchen peninsula seats two and defines the living space without walls.",
      neighborhood:
        "Capitol Hill's walkable core—cafés, music venues, and parks all within a short stroll.",
    },
    description:
      "A smart, efficient condo for city living done right. Every square foot earns its place; the big windows make it feel larger than its footprint.",
    agent: agents.a2,
    listedDaysAgo: 11,
  },
];

export const featured = properties.filter((p) => p.featured);

export const neighborhoods = Array.from(
  new Set(properties.map((p) => `${p.neighborhood}, ${p.city}`))
);

export function formatPrice(value: number): string {
  if (value >= 1000000) {
    const m = value / 1000000;
    return `$${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2)}M`;
  }
  return `$${value.toLocaleString("en-US")}`;
}

export function getProperty(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}
