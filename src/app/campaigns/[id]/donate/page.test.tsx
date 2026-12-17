import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const notFound = vi.hoisted(() =>
  vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
);
vi.mock("next/navigation", () => ({ notFound }));

import DonatePage from "./page";

const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe("DonatePage", () => {
  it("calls notFound for an unknown campaign id", async () => {
    await expect(DonatePage(params("does-not-exist"))).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalled();
  });

  it("renders the donate form for a valid campaign", async () => {
    notFound.mockClear();
    render(await DonatePage(params("clean-water-initiative")));
    expect(screen.getByRole("heading", { name: "Donate" })).toBeInTheDocument();
    expect(screen.getByText("Clean Water Initiative")).toBeInTheDocument();
    expect(notFound).not.toHaveBeenCalled();
  });
});
