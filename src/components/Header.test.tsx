import { fireEvent, render, screen } from "@testing-library/react";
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

  it("toggles the mobile menu and aria-expanded", () => {
    render(<Header />);

    const toggle = screen.getByRole("button", { name: "Menu" });
    const panel = document.getElementById("mobile-menu")!;
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-menu");
    expect(panel).toHaveClass("hidden");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveTextContent("Close menu");
    expect(panel).toHaveClass("flex");
    expect(panel).not.toHaveClass("hidden");
    expect(panel).toContainElement(screen.getByRole("link", { name: "Contact" }));

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveClass("hidden");
  });
});
