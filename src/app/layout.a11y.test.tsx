import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("geist/font/sans", () => ({ GeistSans: { variable: "--font-geist-sans" } }));
vi.mock("geist/font/mono", () => ({ GeistMono: { variable: "--font-geist-mono" } }));
vi.mock("../components/Header", () => ({ Header: () => <header /> }));
vi.mock("../components/Footer", () => ({ Footer: () => <footer /> }));
vi.mock("../components/wallet/WalletProvider", () => ({
  WalletProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import RootLayout from "./layout";

describe("RootLayout accessibility", () => {
  it("renders a skip link targeting the main landmark", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<RootLayout><p>Page content</p></RootLayout>, { container: document });

    const skip = screen.getByRole("link", { name: /skip to content/i });
    expect(skip).toHaveAttribute("href", "#main-content");

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(main).toHaveTextContent("Page content");
  });
});
