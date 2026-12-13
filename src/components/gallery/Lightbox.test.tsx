import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Lightbox } from "./Lightbox";

const item = {
  id: "test",
  title: "City light",
  caption: "Illustrative imagery",
  image: "/images/gallery-city.jpg",
  position: "50% 45%",
};

describe("Lightbox", () => {
  it("exposes a labelled dialog and closes on Escape", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Lightbox item={item} position="1 / 1" onClose={onClose} onPrev={vi.fn()} onNext={vi.fn()} />);

    expect(screen.getByRole("dialog", { name: /city light/i })).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
