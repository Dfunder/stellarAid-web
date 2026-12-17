import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_URL, resolveSiteUrl } from "./site-url";

describe("resolveSiteUrl", () => {
  it("falls back to the default for missing or blank values", () => {
    expect(resolveSiteUrl(undefined)).toBe(DEFAULT_SITE_URL);
    expect(resolveSiteUrl("  ")).toBe(DEFAULT_SITE_URL);
  });

  it("falls back for invalid or non-http(s) URLs", () => {
    expect(resolveSiteUrl("not a url")).toBe(DEFAULT_SITE_URL);
    expect(resolveSiteUrl("javascript:alert(1)")).toBe(DEFAULT_SITE_URL);
    expect(resolveSiteUrl("ftp://example.com")).toBe(DEFAULT_SITE_URL);
  });

  it("normalizes trailing slashes, query and hash", () => {
    expect(resolveSiteUrl("https://example.com/")).toBe("https://example.com");
    expect(resolveSiteUrl(" https://Example.com/app/?a=1#x ")).toBe("https://example.com/app");
  });
});
