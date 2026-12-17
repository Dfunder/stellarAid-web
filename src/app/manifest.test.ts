import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import manifest from "./manifest";

describe("manifest", () => {
  it("defines installable app metadata and icons", () => {
    expect(manifest()).toEqual({
      name: siteConfig.name,
      short_name: siteConfig.name,
      description: siteConfig.description,
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#0a0a0a",
      icons: [
        { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
        { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      ],
    });
  });
});
