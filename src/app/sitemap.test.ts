import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { siteRoutes } from "@/config/routes";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists absolute URLs for internal routes only", () => {
    const entries = sitemap();
    const expectedPaths = siteRoutes
      .filter((route) => !route.external)
      .map((route) => route.href);

    expect(entries.map((entry) => new URL(entry.url).pathname)).toEqual(expectedPaths);
    expect(entries.every((entry) => new URL(entry.url).host === new URL(siteConfig.url).host)).toBe(true);
  });
});
