import { describe, expect, it } from "vitest";
import { amenities, amenityGroups, diningVenues, hotel } from "./hotel";

describe("verified hotel data", () => {
  it("carries the listing's core facts", () => {
    expect(hotel.name).toBe("The State Hotel");
    expect(hotel.address.formatted).toBe("1501 2nd Ave, Seattle, WA 98101");
    expect(hotel.phone.display).toBe("(800) 827-3900");
    expect(hotel.checkIn).toBe("4:00 PM");
    expect(hotel.checkOut).toBe("12:00 PM");
    expect(hotel.rating.score).toBe(4.3);
    expect(hotel.rating.reviewCount).toBe(691);
  });

  it("lists exactly the amenities published on the listing", () => {
    expect(amenities).toHaveLength(14);
    expect(new Set(amenities.map((item) => item.id)).size).toBe(14);
    for (const item of amenities) {
      expect(item.label.trim().length).toBeGreaterThan(0);
      expect(item.note.trim().length).toBeGreaterThan(10);
    }
  });

  it("covers every amenity group", () => {
    const used = new Set(amenities.map((item) => item.group));
    for (const group of amenityGroups) {
      expect(used.has(group)).toBe(true);
    }
  });

  it("names the two dining venues without inventing details", () => {
    expect(diningVenues).toHaveLength(2);
    expect(diningVenues.map((venue) => venue.name)).toEqual([
      "Ben Paris",
      "Little Ben's Rooftop Bar",
    ]);
    expect(diningVenues[0]?.kind).toBe("Restaurant");
    expect(diningVenues[1]?.kind).toBe("New American restaurant");
  });

  it("keeps the listing description verbatim", () => {
    expect(hotel.description).toContain("1904 building");
    expect(hotel.description).toContain("colorful mural");
    expect(hotel.description).toContain("Elliott Bay");
  });
});
