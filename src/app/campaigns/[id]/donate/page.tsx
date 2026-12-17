import { notFound } from "next/navigation";
import { getCampaign } from "@/lib/campaigns";
import { validateRouteParam } from "@/lib/route-params";
import { DonateClient } from "./DonateClient";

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
}
