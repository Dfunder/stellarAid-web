import { NextResponse } from "next/server";
import {
  getCampaigns,
  proxyCampaignApi,
  toApiCampaign,
} from "@/lib/campaigns";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

/**
 * List campaigns via the Next.js API gateway.
 *
 * When `API_URL` is configured, proxies `GET /api/campaigns` to the internal
 * backend; otherwise serves the local fallback campaigns in `ApiCampaign`
 * wire format so `/api/campaigns` is never a dead path in local development.
 */
export async function GET(request: Request) {
  const path = request instanceof Request ? new URL(request.url).pathname : "";
  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests.", path },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } },
    );
  }

  const proxied = await proxyCampaignApi("/api/campaigns", path);
  if (proxied) return proxied;

  const campaigns = await getCampaigns();
  return NextResponse.json(campaigns.map(toApiCampaign));
}
