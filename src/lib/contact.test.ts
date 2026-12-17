import { beforeEach, describe, expect, it } from "vitest";
import {
  checkContactRateLimit,
  isValidEmail,
  normalizeContactInput,
  resetContactRateLimitStore,
  sanitizePlainText,
  validateContactInput,
} from "./contact";

describe("contact helpers", () => {
  it("validates emails conservatively", () => {
    expect(isValidEmail("person@example.com")).toBe(true);
    expect(isValidEmail("bad@@example.com")).toBe(false);
    expect(isValidEmail("bad..dots@example.com")).toBe(false);
    expect(isValidEmail("missing-domain@localhost")).toBe(false);
  });

  it("sanitizes plain text and strips tags/control chars", () => {
    expect(sanitizePlainText("  <b>Hello</b>\u0007 world  ")).toBe("Hello world");
  });

  it("returns validation errors for invalid submissions", () => {
    const errors = validateContactInput({
      name: "A",
      email: "not-an-email",
      message: "short",
      company: "",
    });
    expect(errors.name).toMatch(/name/i);
    expect(errors.email).toMatch(/email/i);
    expect(errors.message).toMatch(/message/i);
  });

  it("normalizes input", () => {
    const normalized = normalizeContactInput({
      name: "  <i>Alice</i>  ",
      email: "  alice@example.com ",
      message: "  <script>alert(1)</script>Hello there  ",
      company: "  <b>Acme</b> ",
    });
    expect(normalized).toEqual({
      name: "Alice",
      email: "alice@example.com",
      message: "alert(1)Hello there",
      company: "Acme",
    });
  });

  it("applies simple in-memory rate limiting", () => {
    resetContactRateLimitStore();
    const now = 1000;
    expect(checkContactRateLimit("ip", 2, 1000, now).allowed).toBe(true);
    expect(checkContactRateLimit("ip", 2, 1000, now).allowed).toBe(true);
    expect(checkContactRateLimit("ip", 2, 1000, now).allowed).toBe(false);
    expect(checkContactRateLimit("ip", 2, 1000, now + 1001).allowed).toBe(true);
  });
});

describe("contact helpers: edge cases", () => {
  beforeEach(() => resetContactRateLimitStore());

  it("rejects emails with consecutive dots, missing domain and overlong values", () => {
    expect(isValidEmail("a..b@example.com")).toBe(false);
    expect(isValidEmail("user@localhost")).toBe(false);
    expect(isValidEmail(`${"a".repeat(250)}@example.com`)).toBe(false);
    expect(isValidEmail("   ")).toBe(false);
  });

  it("truncates overlong fields when sanitizing and normalizing", () => {
    expect(sanitizePlainText("x".repeat(50), 10)).toHaveLength(10);
    const out = normalizeContactInput({
      name: "n".repeat(500),
      email: "e".repeat(500),
      message: "m".repeat(5000),
    });
    expect(out.name).toHaveLength(100);
    expect(out.email).toHaveLength(254);
    expect(out.message).toHaveLength(2000);
  });

  it("strips script tags and control characters", () => {
    expect(sanitizePlainText("hi\u0000 <script>alert(1)</script> there")).toBe("hi alert(1) there");
  });

  it("tracks rate limits per key and resets with the store", () => {
    const now = 1_000;
    expect(checkContactRateLimit("a", 1, 1000, now).allowed).toBe(true);
    expect(checkContactRateLimit("a", 1, 1000, now).allowed).toBe(false);
    expect(checkContactRateLimit("b", 1, 1000, now).allowed).toBe(true);
    resetContactRateLimitStore();
    expect(checkContactRateLimit("a", 1, 1000, now).allowed).toBe(true);
describe("client/server rule consistency", () => {
  it("server validation uses the shared messages", async () => {
    const { CONTACT_MESSAGES } = await import("./contact-rules");
    const { validateContactInput } = await import("./contact");
    expect(validateContactInput({ name: "A", email: "bad", message: "short" })).toEqual({
      name: CONTACT_MESSAGES.name,
      email: CONTACT_MESSAGES.email,
      message: CONTACT_MESSAGES.message,
    });
  });
});
