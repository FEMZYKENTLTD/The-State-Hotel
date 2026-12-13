import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("states the verified facts from the listing", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/1904/i);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Elliott Bay/i);
    expect(screen.getByText(/691 reviews/i)).toBeTruthy();
    expect(screen.getByText("4:00 PM")).toBeTruthy();
    expect(screen.getByText("12:00 PM")).toBeTruthy();
  });

  it("links to the hotel's official site for reservations", () => {
    render(<Hero />);
    const reserve = screen.getByRole("link", { name: /reserve your stay/i });
    expect(reserve.getAttribute("href")).toBe("https://www.statehotel.com/");
    expect(reserve.getAttribute("target")).toBe("_blank");
  });
});
