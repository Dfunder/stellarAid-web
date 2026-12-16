import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("geist/font/sans", () => ({
  GeistSans: { variable: "--font-geist-sans" },
}));
vi.mock("geist/font/mono", () => ({
  GeistMono: { variable: "--font-geist-mono" },
}));

vi.mock("../components/Header", () => ({ Header: () => null }));
vi.mock("../components/Footer", () => ({ Footer: () => null }));
vi.mock("../components/wallet/WalletProvider", () => ({ WalletProvider: () => null }));

import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("links the skip control to the main landmark", () => {
    const html = renderToStaticMarkup(createElement(RootLayout, null, "Page content"));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const skip = doc.querySelector('a[href="#main-content"]');
    expect(skip?.textContent).toMatch(/skip to content/i);
    expect(doc.querySelector("main")?.id).toBe("main-content");
    expect(doc.getElementById("main-content")?.textContent).toContain("Page content");
  });
});

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "absolute" in value) {
    return String((value as { absolute?: string }).absolute ?? "");
  }
  return "";
}

describe("metadata", () => {
  it("defines a StellarAid title and description", () => {
    expect(text(metadata.title)).toContain("StellarAid");
    expect(text(metadata.description)).toContain("StellarAid");
    expect(text(metadata.title)).not.toMatch(/create next app/i);
  });

  it("reuses the title in the OpenGraph and Twitter blocks", () => {
    const title = text(metadata.title);
    expect(text(metadata.openGraph?.title)).toBe(title);
    expect(text(metadata.twitter?.title)).toBe(title);
  });

  it("uses an absolute metadata base URL", () => {
    expect(metadata.metadataBase).toBeInstanceOf(URL);
    expect((metadata.metadataBase as URL).protocol).toMatch(/^https?:$/);
  });
});
