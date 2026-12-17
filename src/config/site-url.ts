export const DEFAULT_SITE_URL = "https://stellaraid.vercel.app";

/**
 * Validate and normalize a site URL: must be http(s); returns the origin plus
 * any path without a trailing slash. Falls back to the default when the value
 * is missing or invalid.
 */
export function resolveSiteUrl(raw: string | undefined | null): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return DEFAULT_SITE_URL;
    return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}
