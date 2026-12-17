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
  return <DonateClient id={id} />;
}
