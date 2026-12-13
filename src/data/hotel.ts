import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Plane,
  Baby,
  Ban,
  Coffee,
  Dumbbell,
  PawPrint,
  ParkingMeter,
  Utensils,
  Waves,
  Wifi,
  Wine,
  Wind,
  WashingMachine,
} from "lucide-react";

export type AmenityGroup = "Comfort" | "Wellness" | "Dining" | "Services" | "Access" | "Policy";

export type Amenity = {
  id: string;
  label: string;
  group: AmenityGroup;
  icon: LucideIcon;
  note: string;
};

/**
 * Every fact in this module is taken from the property's public Google Maps
 * listing (https://maps.app.goo.gl/fpUKNpp7KgpT8iVWA), resolved on 2026-12-13.
 * Nothing here is inferred, extrapolated or invented.
 */
export const hotel = {
  name: "The State Hotel",
  displayName: "The State",
  category: "4-star hotel",
  address: {
    street: "1501 2nd Ave",
    city: "Seattle",
    region: "WA",
    postalCode: "98101",
    country: "United States",
    formatted: "1501 2nd Ave, Seattle, WA 98101",
  },
  phone: {
    display: "(800) 827-3900",
    tel: "+18008273900",
  },
  officialSite: "https://www.statehotel.com/",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/place/The+State+Hotel/@47.6093392,-122.33929,16z",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=The+State+Hotel,+1501+2nd+Ave,+Seattle,+WA+98101",
  googleMapsSourceUrl: "https://maps.app.goo.gl/fpUKNpp7KgpT8iVWA",
  coordinates: {
    latitude: 47.6093392,
    longitude: -122.33929,
    formatted: "47.60934° N, 122.33929° W",
  },
  checkIn: "4:00 PM",
  checkOut: "12:00 PM",
  rating: {
    score: 4.3,
    reviewCount: 691,
    source: "Google",
  },
  listingPhotoCount: 1765,
  description:
    "Set along a bustling commercial street, this stylish hotel in a 1904 building with a colorful mural offers views of Elliott Bay.",
  summary:
    "The State Hotel is a four-star hotel at 1501 2nd Avenue in downtown Seattle — a stylish 1904 building with a colorful mural, set along a bustling commercial street.",
  retrievedOn: "2026-12-13",
} as const;

export const amenityGroups: AmenityGroup[] = [
  "Comfort",
  "Wellness",
  "Dining",
  "Services",
  "Access",
  "Policy",
];

export const amenities: Amenity[] = [
  {
    id: "free-wifi",
    label: "Free Wi-Fi",
    group: "Comfort",
    icon: Wifi,
    note: "Complimentary wireless internet throughout the property.",
  },
  {
    id: "air-conditioning",
    label: "Air-conditioned",
    group: "Comfort",
    icon: Wind,
    note: "Air conditioning is listed among the hotel's amenities.",
  },
  {
    id: "pool",
    label: "Pool",
    group: "Wellness",
    icon: Waves,
    note: "A swimming pool is listed among the hotel's amenities.",
  },
  {
    id: "fitness-center",
    label: "Fitness center",
    group: "Wellness",
    icon: Dumbbell,
    note: "An on-site fitness center is listed among the amenities.",
  },
  {
    id: "breakfast",
    label: "Breakfast",
    group: "Dining",
    icon: Coffee,
    note: "Breakfast is listed among the hotel's amenities.",
  },
  {
    id: "restaurant",
    label: "Restaurant",
    group: "Dining",
    icon: Utensils,
    note: "On-site dining is listed; the venues are profiled on the Dining page.",
  },
  {
    id: "bar",
    label: "Bar",
    group: "Dining",
    icon: Wine,
    note: "A bar is listed among the hotel's amenities.",
  },
  {
    id: "airport-shuttle",
    label: "Airport shuttle",
    group: "Services",
    icon: Plane,
    note: "Airport shuttle service is listed among the amenities.",
  },
  {
    id: "laundry",
    label: "Laundry service",
    group: "Services",
    icon: WashingMachine,
    note: "Laundry service is listed among the amenities.",
  },
  {
    id: "parking",
    label: "Paid parking",
    group: "Services",
    icon: ParkingMeter,
    note: "Parking is listed as a paid amenity.",
  },
  {
    id: "accessible",
    label: "Accessible",
    group: "Access",
    icon: Accessibility,
    note: "Accessibility features are listed among the hotel's amenities.",
  },
  {
    id: "pet-friendly",
    label: "Pet-friendly",
    group: "Access",
    icon: PawPrint,
    note: "The property is listed as pet-friendly.",
  },
  {
    id: "kid-friendly",
    label: "Kid-friendly",
    group: "Access",
    icon: Baby,
    note: "The property is listed as kid-friendly.",
  },
  {
    id: "smoke-free",
    label: "Smoke-free",
    group: "Policy",
    icon: Ban,
    note: "The hotel is listed as smoke-free.",
  },
];

export type DiningVenue = {
  id: string;
  name: string;
  kind: string;
  detail: string;
  image: string;
  imagePosition: string;
};

export const diningVenues: DiningVenue[] = [
  {
    id: "ben-paris",
    name: "Ben Paris",
    kind: "Restaurant",
    detail: "Listed at the property on Floor 1.",
    image: "/images/dining-restaurant.jpg",
    imagePosition: "50% 40%",
  },
  {
    id: "little-bens",
    name: "Little Ben's Rooftop Bar",
    kind: "New American restaurant",
    detail: "Listed among the venues at the property.",
    image: "/images/dining-rooftop.jpg",
    imagePosition: "50% 35%",
  },
];

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
  position: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "city-light",
    title: "City light",
    caption: "Illustrative imagery",
    image: "/images/gallery-city.jpg",
    position: "50% 45%",
  },
  {
    id: "surface",
    title: "Surface and colour",
    caption: "Illustrative imagery",
    image: "/images/gallery-mural.jpg",
    position: "50% 50%",
  },
  {
    id: "water",
    title: "The water's edge",
    caption: "Illustrative imagery",
    image: "/images/gallery-water.jpg",
    position: "50% 55%",
  },
];

export const facts = [
  {
    value: "1904",
    label: "Year of the building",
    body: "The property occupies a 1904 building in downtown Seattle.",
  },
  {
    value: "Second Avenue",
    label: "The address",
    body: "1501 2nd Ave, Seattle, WA 98101 — a bustling commercial street.",
  },
  {
    value: "Elliott Bay",
    label: "The view",
    body: "The listing notes that the hotel offers views of Elliott Bay.",
  },
  {
    value: "4.3",
    label: "Guest rating",
    body: `Rated ${hotel.rating.score} out of 5 from ${hotel.rating.reviewCount} reviews on ${hotel.rating.source}.`,
  },
];
