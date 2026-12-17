import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { resetContactRateLimitStore } from "../../../lib/contact";

describe("POST /api/contact", () => {
  beforeEach(() => {
    resetContactRateLimitStore();
  });

  it("accepts a valid submission", async () => {
    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "1.1.1.1" },
      body: JSON.stringify({
        name: "Alice",
        email: "alice@example.com",
        message: "Hello there, this is a valid message.",
        company: "",
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
  });

  it("rejects invalid payloads", async () => {
    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "2.2.2.2" },
      body: JSON.stringify({ name: "A", email: "bad", message: "short", company: "" }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
    const json = await response.json();
    expect(json.error).toMatch(/invalid/i);
    expect(json.errors).toBeTruthy();
  });

  it("silently accepts honeypot submissions without processing", async () => {
    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "3.3.3.3" },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@example.com",
        message: "spam spam spam spam",
        company: "Acme",
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
  });

  it("rate limits repeated requests", async () => {
    const makeRequest = () =>
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "4.4.4.4" },
        body: JSON.stringify({
          name: "Alice",
          email: "alice@example.com",
          message: "Hello there, this is a valid message.",
          company: "",
        }),
      });

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(makeRequest());
      expect(res.status).toBe(200);
    }

    const limited = await POST(makeRequest());
    expect(limited.status).toBe(429);
  });

  it("returns 400 for malformed JSON and non-object bodies", async () => {
    const send = (body: string) =>
      POST(
        new Request("http://localhost/api/contact", {
          method: "POST",
          headers: { "x-forwarded-for": "5.5.5.5" },
          body,
        }),
      );

    for (const body of ["{not json", "[]", "null", '"str"']) {
      const res = await send(body);
      expect(res.status).toBe(400);
      await expect(res.json()).resolves.toEqual({ error: "Invalid request body." });
    }
  });

  it("includes a Retry-After header on 429 responses", async () => {
    const makeRequest = () =>
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "x-forwarded-for": "6.6.6.6" },
        body: JSON.stringify({ name: "Alice", email: "alice@example.com", message: "Hello there, valid message." }),
      });
    for (let i = 0; i < 5; i += 1) await POST(makeRequest());
    const limited = await POST(makeRequest());
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
  });

  it("does not consume rate limit for honeypot submissions", async () => {
    const bot = () =>
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "x-forwarded-for": "7.7.7.7" },
        body: JSON.stringify({ name: "x", email: "bad", message: "", company: "Acme" }),
      });
    for (let i = 0; i < 10; i += 1) {
      const res = await POST(bot());
      expect(res.status).toBe(200);
    }
  });
});
