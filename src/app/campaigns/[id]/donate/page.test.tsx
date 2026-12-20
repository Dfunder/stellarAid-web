import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const notFound = vi.hoisted(() =>
  vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
);
const getCampaign = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ notFound }));
vi.mock("@/lib/campaigns", () => ({ getCampaign }));

import DonatePage from "./page";

const params = (id: string) => ({ params: Promise.resolve({ id }) });

const campaign = {
  id: "clean-water-initiative",
  title: "Explicit Test Campaign",
  description: "An explicit fixture owned by this test.",
  asset: "XLM",
  raised: 100,
  target: 1000,
};

describe("DonatePage", () => {
  beforeEach(() => {
    notFound.mockClear();
    getCampaign.mockReset();
  });

  it("calls notFound for an unknown campaign id", async () => {
    getCampaign.mockResolvedValue(null);

    await expect(DonatePage(params("does-not-exist"))).rejects.toThrow("NEXT_NOT_FOUND");
    expect(getCampaign).toHaveBeenCalledWith("does-not-exist");
    expect(notFound).toHaveBeenCalled();
  });

  it("renders the donate form with the campaign supplied by the test", async () => {
    getCampaign.mockResolvedValue(campaign);

    render(await DonatePage(params("clean-water-initiative")));

    expect(getCampaign).toHaveBeenCalledWith("clean-water-initiative");
    expect(screen.getByRole("heading", { name: "Donate" })).toBeInTheDocument();
    expect(screen.getByText("Explicit Test Campaign")).toBeInTheDocument();
    expect(notFound).not.toHaveBeenCalled();
  });
});
