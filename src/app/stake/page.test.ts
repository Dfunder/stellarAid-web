import { describe, expect, it } from "vitest";
import { metadata } from "./page";

describe("stake route metadata", () => {
  it("defines the staking page title", () => {
    expect(metadata.title).toBe("Staking | StellarAid");
  });

  it("defines the staking page description", () => {
    expect(metadata.description).toBe(
      "Stake or unstake your Stellar assets on StellarAid.",
    );
  });
});
