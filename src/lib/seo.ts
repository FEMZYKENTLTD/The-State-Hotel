import { hotel } from "@/data/hotel";

export type SchemaKind = "hotel" | "place" | "none";

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
  schema: SchemaKind;
};

const KEYWORDS = [
  "The State Hotel",
  "Seattle hotel",
  "downtown Seattle",
  "4-star hotel",
  "1501 2nd Ave",
  "Elliott Bay",
];

const PAGES: Record<string, PageSeo> = {
  "/": {
    title: "The State Hotel — Downtown Seattle",
    description:
      "A four-star hotel at 1501 2nd Avenue in downtown Seattle: a 1904 building with a colourful mural, a bustling commercial street and views of Elliott Bay.",
    keywords: KEYWORDS,
    schema: "hotel",
  },
  "/about": {
    title: "About The State Hotel — Seattle",
    description:
      "The building, the street and the view: a factual introduction to the 1904 property at 1501 2nd Avenue in downtown Seattle.",
    keywords: KEYWORDS,
    schema: "none",
  },
  "/stay": {
    title: "Amenities & Stay Details — The State Hotel",
    description:
      "The full set of amenities published for The State Hotel, plus check-in at 4:00 PM, check-out at 12:00 PM and answers to common questions.",
    keywords: KEYWORDS,
    schema: "none",
  },
  "/dining": {
    title: "Dining — The State Hotel",
    description:
      "Two dining venues are listed at The State Hotel: Ben Paris, a restaurant on Floor 1, and Little Ben's Rooftop Bar.",
    keywords: KEYWORDS,
    schema: "none",
  },
  "/visit": {
    title: "Location & Contact — The State Hotel",
    description:
      "1501 2nd Ave, Seattle, WA 98101. Telephone (800) 827-3900. Check-in from 4:00 PM, check-out by 12:00 PM.",
    keywords: KEYWORDS,
    schema: "place",
  },
};

const FALLBACK: PageSeo = {
  title: "The State Hotel — Downtown Seattle",
  description: hotel.summary,
  keywords: KEYWORDS,
  schema: "none",
};

export function resolveSeo(pathname: string): PageSeo {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGES[normalized] ?? FALLBACK;
}

export function breadcrumbLabel(pathname: string): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const labels: Record<string, string> = {
    "/": hotel.name,
    "/about": "About",
    "/stay": "Stay & amenities",
    "/dining": "Dining",
    "/visit": "Location & contact",
  };
  return labels[normalized] ?? "Page not found";
}
