import { afterEach, describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/config/site";
import robots from "./robots";

describe("robots", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("allows indexing on the canonical deployment", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", new URL(siteConfig.url).hostname);

    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: undefined },
      sitemap: `${siteConfig.url}/sitemap.xml`,
    });
  });

  it("disallows indexing on non-canonical deployments", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "preview.example.com");

    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: undefined, disallow: "/" },
      sitemap: `${siteConfig.url}/sitemap.xml`,
    });
  });
});
