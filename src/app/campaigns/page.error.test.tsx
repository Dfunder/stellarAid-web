import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/campaigns", () => ({ listCampaigns: vi.fn() }));

import { listCampaigns } from "@/services/campaigns";
import CampaignsPage from "./page";

const sp = (q?: string) => Promise.resolve({ q });

describe("CampaignsPage fetch states", () => {
  beforeEach(() => {
    vi.mocked(listCampaigns).mockReset();
  });

  it("renders a friendly error alert when the fetch fails", async () => {
    vi.mocked(listCampaigns).mockImplementation(() => {
      throw new Error("boom");
    });
    render(await CampaignsPage({ searchParams: sp() }));
    expect(screen.getByRole("alert")).toHaveTextContent("Unable to load campaigns");
    expect(screen.getByRole("alert")).toHaveTextContent(/try again/i);
    expect(screen.queryByText("No campaigns found")).not.toBeInTheDocument();
  });

  it("still renders the empty state when there are no results", async () => {
    vi.mocked(listCampaigns).mockResolvedValue([]);
    render(await CampaignsPage({ searchParams: sp() }));
    expect(screen.getByText("No campaigns found")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
