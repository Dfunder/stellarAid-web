import { describe, expect, it, vi } from "vitest";

vi.mock("geist/font/sans", () => ({ GeistSans: { variable: "--font-geist-sans" } }));
vi.mock("geist/font/mono", () => ({ GeistMono: { variable: "--font-geist-mono" } }));

import { metadata as about } from "./about/page";
import { metadata as contact } from "./contact/page";

describe("static page metadata", () => {
  it.each([
    ["about", about, "About"],
    ["contact", contact, "Contact"],
  ])("%s defines title and description", (_name, meta, title) => {
    expect(String(meta.title)).toContain(title);
    expect(String(meta.title)).toContain("StellarAid");
    expect(String(meta.description).length).toBeGreaterThan(10);
  });
});
