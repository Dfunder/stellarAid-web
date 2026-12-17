import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/campaigns", () => ({ getCampaign: vi.fn() }));

import { getCampaign } from "@/lib/campaigns";
import { generateMetadata } from "./page";
import { metadata as donateMetadata } from "./donate/page";

const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe("/campaigns/[id] generateMetadata", () => {
  beforeEach(() => vi.mocked(getCampaign).mockReset());

  it("returns campaign metadata on success", async () => {
    vi.mocked(getCampaign).mockResolvedValue({ title: "Clean Water" } as never);
    const meta = await generateMetadata(params("abc"));
    expect(meta.title).toBe("Clean Water");
    expect(meta.description).toContain("Clean Water");
    expect(meta.alternates?.canonical).toBe("/campaigns/abc");
  });

  it("returns not-found metadata when the campaign is missing", async () => {
    vi.mocked(getCampaign).mockResolvedValue(null as never);
    expect((await generateMetadata(params("abc"))).title).toBe("Campaign not found");
  });

  it("returns not-found metadata for invalid ids without fetching", async () => {
    expect((await generateMetadata(params("../x"))).title).toBe("Campaign not found");
    expect(getCampaign).not.toHaveBeenCalled();
  });
});

describe("/campaigns/[id]/donate metadata", () => {
  it("defines title and description", () => {
    expect(donateMetadata.title).toBe("Donate");
    expect(String(donateMetadata.description).length).toBeGreaterThan(0);
  });
});
