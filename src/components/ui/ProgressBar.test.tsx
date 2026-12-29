import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
  it("exposes the visible percent as aria-valuetext", () => {
    render(<ProgressBar value={25} max={200} label="Campaign progress" />);
    const bar = screen.getByRole("progressbar", { name: "Campaign progress" });
    expect(bar).toHaveAttribute("aria-valuenow", "25");
    expect(bar).toHaveAttribute("aria-valuemax", "200");
    expect(bar).toHaveAttribute("aria-valuetext", "13%");
    expect(screen.getByText("13%")).toBeInTheDocument();
  });

  it("clamps aria-valuetext with the value", () => {
    render(<ProgressBar value={150} label="Campaign progress" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "100%");
  });
});
