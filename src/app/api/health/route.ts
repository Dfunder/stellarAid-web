import { NextResponse } from "next/server";

const TIMEOUT_MS = 3000;

type DependencyStatus = "up" | "down" | "not-configured";

async function reachable(url: string | undefined): Promise<DependencyStatus> {
  if (!url) return "not-configured";
  try {
    // Try GET first (more broadly supported), fall back gracefully
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return res.status < 500 ? "up" : "down";
  } catch (error) {
    console.error("health: dependency check failed", url, error);
    return "down";
  }
}

export async function GET() {
  const [api, stellarRpc] = await Promise.all([
    reachable(process.env.NEXT_PUBLIC_API_BASE_URL),
    reachable(process.env.NEXT_PUBLIC_SOROBAN_RPC_URL),
  ]);
  const configured = [api, stellarRpc].filter(
    (status) => status !== "not-configured",
  );
  const ok = configured.every((status) => status === "up");
  return NextResponse.json(
    {
      status: ok ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version ?? "unknown",
      dependencies: {
        api,
        stellarRpc,
      },
    },
    { status: ok ? 200 : 503 },
  );
}
