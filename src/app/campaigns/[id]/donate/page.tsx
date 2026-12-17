import { notFound } from "next/navigation";
import { getCampaign } from "@/lib/campaigns";
import { validateRouteParam } from "@/lib/route-params";
import { DonateClient } from "./DonateClient";

import type { Metadata } from "next";
import { DonateClient } from "./DonateClient";

export const metadata: Metadata = {
  title: "Donate",
  description: "Make a transparent on-chain donation to a StellarAid campaign.",
  robots: { index: false, follow: true },
};

export default async function DonatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!validateRouteParam(id).ok) notFound();

  const campaign = await getCampaign(id);
  if (!campaign) notFound();

  return <DonateClient campaign={campaign} />;
  return <DonateClient id={id} />;
}
