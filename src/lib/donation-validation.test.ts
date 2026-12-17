import { describe, expect, it } from "vitest";
import { validateDonationAmount } from "./donation-validation";

describe("validateDonationAmount", () => {
  it("returns a stroop-safe amount for a valid donation", () => {
    expect(validateDonationAmount(" 12.5 ", "20", "XLM")).toEqual({
      ok: true,
      stroopSafe: "125000000",
    });
  });

  it("accepts an amount exactly equal to the campaign target", () => {
    expect(validateDonationAmount("20", "20", "XLM")).toEqual({
      ok: true,
      stroopSafe: "200000000",
    });
  });

  it("handles amounts larger than JavaScript's safe integer range exactly", () => {
    expect(
      validateDonationAmount(
        "9007199254740993.0000001",
        "9007199254740993.0000001",
        "XLM",
      ),
    ).toEqual({ ok: true, stroopSafe: "90071992547409930000001" });
  });

  it("rejects amounts above the campaign target", () => {
    expect(validateDonationAmount("20.0000001", "20", "XLM")).toEqual({
      ok: false,
      error: "Amount exceeds the campaign target",
    });
  });

  it.each([
    ["", "Amount is required"],
    ["   ", "Amount is required"],
    ["not-a-number", "Enter a valid positive number"],
    ["1e3", "Enter a valid positive number"],
    ["0", "Enter a valid positive number"],
    ["1.00000001", "Maximum 7 decimal places for XLM"],
  ])("rejects invalid amount %j", (amount, error) => {
    expect(validateDonationAmount(amount, "20", "XLM")).toEqual({
      ok: false,
      error,
    });
  });
});
