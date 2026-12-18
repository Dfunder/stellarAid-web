import Link from "next/link";
import { listCampaigns } from "@/services/campaigns";
import type { Campaign } from "@/types/api";
import { CampaignCard } from "@/components/CampaignCard";
import { Container } from "@/components/ui/Container";

type SearchParams = { q?: string; page?: string };

/** Convert to the card's numeric model only at the render boundary. */
function toCardCampaign(campaign: Campaign) {
  return {
    id: campaign.id,
    title: campaign.title,
    description: campaign.description,
    asset: campaign.assetCode,
    raised: Number(campaign.raisedAmount),
    target: Number(campaign.targetAmount),
  };
}

export default async function CampaignsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = params.q ?? "";

  let allCampaigns: Campaign[] = [];
  let loadError = false;

  try {
    // The service already returns the string-based Campaign model (#1339).
    allCampaigns = await listCampaigns();
  } catch {
    loadError = true;
  }

  const lowerQuery = query.toLowerCase();
  const campaigns = lowerQuery
    ? allCampaigns.filter(
        (campaign) =>
          campaign.title.toLowerCase().includes(lowerQuery) ||
          campaign.description.toLowerCase().includes(lowerQuery),
      )
    : allCampaigns;

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <Container className="py-16">
        <h1 className="text-3xl font-semibold">Campaigns</h1>
        <p className="mt-2 text-foreground/70">
          Browse and support campaigns on StellarAid
        </p>

        <form
          method="get"
          action="/campaigns"
          role="search"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <label htmlFor="campaign-search" className="sr-only">
            Search campaigns
          </label>
          <input
            id="campaign-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search campaigns"
            className="w-full max-w-sm rounded-full border border-foreground/20 bg-background px-4 py-2 text-sm text-foreground placeholder:text-foreground/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          />
          <button
            type="submit"
            className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Search
          </button>
          {query ? (
            <Link
              href="/campaigns"
              className="rounded-full px-4 py-2 text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Clear
            </Link>
          ) : null}
        </form>

        {loadError ? (
          <div
            role="alert"
            className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-foreground/10 bg-foreground/5 py-16 text-center"
          >
            <h2 className="text-xl font-medium">Unable to load campaigns</h2>
            <p className="max-w-md text-foreground/70">
              Something went wrong while fetching campaigns. Please try again
              later.
            </p>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-foreground/10 bg-foreground/5 py-16 text-center">
            <h2 className="text-xl font-medium">No campaigns found</h2>
            <p className="max-w-md text-foreground/70">
              {query
                ? `No campaigns match "${query}". Try a different search.`
                : "There are no campaigns yet. Check back soon."}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={toCardCampaign(campaign)} />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}

export const metadata = {
  title: "Campaigns | StellarAid",
  description: "Browse and support campaigns on StellarAid.",
};
