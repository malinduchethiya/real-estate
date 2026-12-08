export type PropertyType =
  | "House"
  | "Condo"
  | "Townhouse"
  | "Penthouse"
  | "Villa"
  | "Apartment";

export interface Agent {
  id: string;
  name: string;
  title: string;
  initials: string;
  responseTime: string;
  rating: number;
  reviews: number;
  verified: boolean;
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  beds: number;
  baths: number;
  area: number; // built-up area in sqft
  lot?: number;
  yearBuilt: number;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  hero: string; // primary image path
  gallery: string[]; // 5+ images
  mapX: number; // 0-100 pin position on stylized map
  mapY: number;
  tags: string[];
  featured?: boolean;
  pricePerSqft: number;
  parking: number;
  aiSummary: {
    highlights: string[];
    layout: string;
    neighborhood: string;
  };
  description: string;
  agent: Agent;
  listedDaysAgo: number;
}

export interface SearchFilters {
  query: string;
  minPrice: number;
  maxPrice: number;
  types: PropertyType[];
  beds: number; // minimum beds
  view: "grid" | "list";
}
