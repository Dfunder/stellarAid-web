import { describe, expect, it } from "vitest";
import {
  HONEYPOT_FIELD_NAME,
  isHoneypotFilled,
  isValidEmail,
  sanitizeMessage,
} from "./form-security";

describe("isValidEmail", () => {
  it("accepts trimmed, well-formed addresses", () => {
    expect(isValidEmail("  user@example.com ")).toBe(true);
  });

  it("rejects missing, malformed, or oversized addresses", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("user")).toBe(false);
    expect(isValidEmail("user@example")).toBe(false);
    expect(isValidEmail("user@@example.com")).toBe(false);
    expect(isValidEmail(`user@${"a".repeat(250)}.com`)).toBe(false);
  });
});

describe("sanitizeMessage", () => {
  it("escapes HTML-sensitive characters", () => {
    expect(sanitizeMessage(`<script>alert("x") & 'y'</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;) &amp; &#39;y&#39;&lt;/script&gt;",
    );
  });

  it("trims and collapses control whitespace", () => {
    expect(sanitizeMessage("  Hello\t\n\r world\u0000!  ")).toBe(
      "Hello world !",
    );
  });
});

describe("isHoneypotFilled", () => {
  it("uses a dedicated field name and detects filled honeypots", () => {
    expect(HONEYPOT_FIELD_NAME).toBe("company_website");
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
    expect(isHoneypotFilled("https://bot.example")).toBe(true);
  });
});

describe("form-security edge cases", () => {
  it("rejects emails with empty local/domain parts and double dots", () => {
    expect(isValidEmail("@example.com")).toBe(false);
    expect(isValidEmail("a@example..com")).toBe(false);
    expect(isValidEmail("a@example.")).toBe(false);
    expect(isValidEmail(`${"a".repeat(65)}@example.com`)).toBe(false);
  });

  it("treats non-string and blank honeypot values as unfilled", () => {
    expect(isHoneypotFilled(undefined)).toBe(false);
    expect(isHoneypotFilled(null)).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
    expect(isHoneypotFilled(" bot ")).toBe(true);
  });

  it("returns an empty string for non-string messages", () => {
    expect(sanitizeMessage(undefined as unknown as string)).toBe("");
  });

  it("escapes quotes and angle brackets", () => {
    expect(sanitizeMessage(`<a href="x">'y'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;&#39;y&#39;&lt;/a&gt;",
    );
  });
});
