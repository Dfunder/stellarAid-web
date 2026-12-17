import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { Header } from "./Header";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

describe("Header", () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/");
    vi.stubGlobal("matchMedia", vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gives every navigation link a visible focus indicator", () => {
    render(<Header />);

    for (const link of screen.getAllByRole("link")) {
      expect(link.className).toContain("focus-visible:outline");
      expect(link.className).toContain("focus-visible:outline-2");
      expect(link.className).toContain("focus-visible:outline-offset-2");
      expect(link.className).toContain("focus-visible:outline-foreground");
    }
  });

  it("renders the theme control in the primary navigation", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: /primary/i });
    expect(nav).toContainElement(screen.getByRole("combobox", { name: /theme/i }));
  });

  it("marks only the active internal navigation link as the current page", () => {
    vi.mocked(usePathname).mockReturnValue("/contact");
    render(<Header />);

    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "GitHub" })).not.toHaveAttribute("aria-current");
  });
});
