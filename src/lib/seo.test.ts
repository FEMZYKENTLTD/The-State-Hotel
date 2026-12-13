import { describe, expect, it } from "vitest";
import { breadcrumbLabel, resolveSeo } from "./seo";

describe("resolveSeo", () => {
  it("returns route-specific metadata", () => {
    expect(resolveSeo("/").title).toContain("The State Hotel");
    expect(resolveSeo("/stay").title).toContain("Amenities");
    expect(resolveSeo("/visit").description).toContain("1501 2nd Ave");
  });

  it("falls back for unknown paths", () => {
    expect(resolveSeo("/unknown").title).toContain("The State Hotel");
  });
});

describe("breadcrumbLabel", () => {
  it("labels each known route", () => {
    expect(breadcrumbLabel("/")).toBe("The State Hotel");
    expect(breadcrumbLabel("/about")).toBe("About");
    expect(breadcrumbLabel("/dining")).toBe("Dining");
  });
});
