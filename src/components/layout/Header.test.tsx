import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./Header";

function renderHeader() {
  return render(
    <MemoryRouter>
      <SiteHeader />
    </MemoryRouter>,
  );
}

describe("SiteHeader", () => {
  it("renders the primary navigation", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: /about/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /stay/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /dining/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /visit/i })).toBeTruthy();
  });

  it("opens and closes the mobile menu with the Escape key", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: /open menu/i });
    await user.click(toggle);
    expect(screen.getByRole("dialog", { name: "Site menu" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Site menu" })).toBeNull();
  });
});
