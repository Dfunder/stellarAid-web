export type RouteParamResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export const MAX_CAMPAIGN_ID_LENGTH = 128;

const TRAVERSAL = /(?:\.\.|%2e)/i;
const ENCODED = /%[0-9a-f0-9]{2}/i;
const SLASHES = /[/\\]/;
const SQL_METACHARACTERS = /['"`;()=|<>]/;
const WHITESPACE = /\s/;
const SAFE_CAMPAIGN_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/;

export function validateCampaignId(value: unknown): RouteParamResult {
  if (typeof value !== "string" || value.trim().length === 0) {
    return { ok: false, error: "Campaign ID must be a non-empty string" };
  }

  if (value.length > MAX_CAMPAIGN_ID_LENGTH) {
    return {
      ok: false,
      error: `Campaign ID must be at most ${MAX_CAMPAIGN_ID_LENGTH} characters`,
    };
  }

  if (value !== value.trim()) {
    return { ok: false, error: "Campaign ID must not contain surrounding whitespace" };
  }

  if (TRAVERSAL.test(value)) {
    return { ok: false, error: "Campaign ID must not contain path traversal" };
  }

  if (ENCODED.test(value)) {
    return { ok: false, error: "Campaign ID must not contain encoded separators" };
  }

  if (SLASHES.test(value)) {
    return { ok: false, error: "Campaign ID must not contain slashes" };
  }

  if (SQL_METACHARACTERS.test(value)) {
    return { ok: false, error: "Campaign ID must not contain SQL metacharacters" };
  }

  if (WHITESPACE.test(value)) {
    return { ok: false, error: "Campaign ID must not contain whitespace" };
  }

  if (!SAFE_CAMPAIGN_ID.test(value)) {
    return { ok: false, error: "Campaign ID contains unsupported characters" };
  }

  return { ok: true, value };
}

export const validateRouteParam = validateCampaignId;
