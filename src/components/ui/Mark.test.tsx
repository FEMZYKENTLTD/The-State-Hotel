import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Mark } from "./Mark";

describe("Mark", () => {
  it("renders a decorative monogram", () => {
    const { container } = render(<Mark />);
    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
  });
});
