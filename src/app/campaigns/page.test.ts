import { describe, expect, it } from "vitest";
import { metadata } from "./page";

describe("campaigns route metadata", () => {
  it("defines the campaigns page title", () => {
    expect(metadata.title).toBe("Campaigns | StellarAid");
  });

  it("defines the campaigns page description", () => {
    expect(metadata.description).toBe(
      "Browse and support campaigns on StellarAid.",
    );
  });
});
