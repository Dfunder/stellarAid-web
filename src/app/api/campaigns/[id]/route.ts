import { NextResponse } from "next/server";
import {
  getCampaign,
  proxyCampaignApi,
  toApiCampaign,
} from "@/lib/campaigns";
import { validateId } from "@/lib/id-validation";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * Fetch a single campaign by ID via the Next.js API gateway.
 *
 * Validates `id`, enforces rate limiting, and either proxies to
 * `${API_URL}/api/campaigns/:id` or falls back to local campaign data.
 */
export async function GET(request: Request, { params }: RouteContext) {
  const path = request instanceof Request ? new URL(request.url).pathname : "";
  const result = validateId((await params).id);

  if (!result.ok) {
    return NextResponse.json(
      { error: "Invalid campaign ID", message: result.error, details: result.error, path },
      { status: 400 },
    );
  }

  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests.", path },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } },
    );
  }

  const proxied = await proxyCampaignApi(
    `/api/campaigns/${encodeURIComponent(result.value)}`,
    path,
  );
  if (proxied) return proxied;

  const campaign = await getCampaign(result.value);
  if (!campaign) {
    return NextResponse.json(
      { error: "Campaign not found", path },
      { status: 404 },
    );
  }

  return NextResponse.json(toApiCampaign(campaign));
}
