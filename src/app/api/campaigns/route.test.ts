import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as listCampaignsHandler } from "./route";
import { GET as getCampaignHandler } from "./[id]/route";

function request(url: string): Request {
  return new Request(url);
}

function context(id: string): { params: Promise<{ id: string }> } {
  return { params: Promise.resolve({ id }) };
}

describe("campaign API routes", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns local fallback campaigns when API_URL is unset", async () => {
    vi.stubEnv("API_URL", "");
    const response = await listCampaignsHandler(
      request("http://localhost/api/campaigns"),
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("asset_code");
  });

  it("proxies list requests to API_URL when configured", async () => {
    vi.stubEnv("API_URL", "https://api.internal.example.com");
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify([{ id: "remote-1" }]), { status: 200 }),
    );

    const response = await listCampaignsHandler(
      request("http://localhost/api/campaigns"),
    );
    expect(response.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://api.internal.example.com/api/campaigns",
      expect.objectContaining({ cache: "no-store" }),
    );
    expect(await response.json()).toEqual([{ id: "remote-1" }]);
  });

  it("rejects malicious campaign ids", async () => {
    const response = await getCampaignHandler(
      request("http://localhost/api/campaigns/..%2Fsecret"),
      context("../secret"),
    );
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.error).toMatch(/invalid/i);
  });

  it("returns 404 for unknown campaign ids", async () => {
    vi.stubEnv("API_URL", "");
    const response = await getCampaignHandler(
      request("http://localhost/api/campaigns/unknown-id"),
      context("unknown-id"),
    );
    expect(response.status).toBe(404);
  });

  it("returns a campaign payload for a known id", async () => {
    vi.stubEnv("API_URL", "");
    const response = await getCampaignHandler(
      request("http://localhost/api/campaigns/clean-water-initiative"),
      context("clean-water-initiative"),
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.id).toBe("clean-water-initiative");
    expect(body.asset_code).toBe("XLM");
  });
});
