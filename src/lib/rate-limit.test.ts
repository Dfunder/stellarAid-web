import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, getClientKey, resetRateLimitStore } from "./rate-limit";

describe("checkRateLimit", () => {
  beforeEach(() => resetRateLimitStore());

  it("allows requests below the limit and exposes the remaining budget", () => {
    const first = checkRateLimit("1.2.3.4", 2, 60_000, 0);
    const second = checkRateLimit("1.2.3.4", 2, 60_000, 1_000);

    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
  });

  it("blocks requests over the limit with a retry-after value", async () => {
    checkRateLimit("5.6.7.8", 1, 60_000, 0);
    const blocked = checkRateLimit("5.6.7.8", 1, 60_000, 10_000);

    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
  });

  it("opens a new window after the interval elapses", () => {
    checkRateLimit("9.9.9.9", 1, 1_000, 0);
    const later = checkRateLimit("9.9.9.9", 1, 1_000, 2_000);

    expect(later.allowed).toBe(true);
  });

  it("derives the client key from forwarded headers", () => {
    const request = new Request("http://localhost/api/artist/1", {
      headers: { "x-forwarded-for": "203.0.113.5, 10.0.0.1" },
    });

    expect(getClientKey(request)).toBe("203.0.113.5");
  });
});
