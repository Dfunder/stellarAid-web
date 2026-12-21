import { describe, expect, it } from "vitest";
import {
  CAMPAIGN_DESCRIPTION_MAX,
  validateCampaign,
  type CampaignDraft,
} from "./campaign-schema";

// Fixed "now" so deadline cases never depend on the run date.
const NOW = new Date("2026-01-15T12:00:00Z");

const validDraft: CampaignDraft = {
  title: "Clean water for the village",
  description: "Drilling a borehole and installing a hand pump.",
  asset: "XLM",
  targetAmount: "500",
  deadline: "2026-02-01",
};

function draft(overrides: Partial<CampaignDraft>): CampaignDraft {
  return { ...validDraft, ...overrides };
}

describe("validateCampaign", () => {
  it("accepts a fully valid draft", () => {
    expect(validateCampaign(validDraft, NOW)).toEqual({});
  });

  it("accepts an empty deadline (it is optional)", () => {
    expect(validateCampaign(draft({ deadline: "" }), NOW)).toEqual({});
  });

  it.each([
    ["", "empty"],
    ["ab", "below the 3-character minimum"],
    ["  ab  ", "below the minimum after trimming"],
    ["x".repeat(101), "above the 100-character maximum"],
  ])("rejects a title that is %s (%s)", (title) => {
    expect(validateCampaign(draft({ title }), NOW).title).toBe(
      "Title must be 3 to 100 characters.",
    );
  });

  it("accepts boundary-length titles", () => {
    expect(validateCampaign(draft({ title: "abc" }), NOW).title).toBeUndefined();
    expect(
      validateCampaign(draft({ title: "x".repeat(100) }), NOW).title,
    ).toBeUndefined();
  });

  it.each([
    ["too short", "below the 20-character minimum"],
    ["x".repeat(CAMPAIGN_DESCRIPTION_MAX + 1), "above the maximum"],
  ])("rejects a description that is %s (%s)", (description) => {
    expect(validateCampaign(draft({ description }), NOW).description).toBe(
      `Description must be 20 to ${CAMPAIGN_DESCRIPTION_MAX} characters.`,
    );
  });

  it("accepts boundary-length descriptions", () => {
    expect(
      validateCampaign(draft({ description: "x".repeat(20) }), NOW).description,
    ).toBeUndefined();
    expect(
      validateCampaign(
        draft({ description: "x".repeat(CAMPAIGN_DESCRIPTION_MAX) }),
        NOW,
      ).description,
    ).toBeUndefined();
  });

  it("rejects an unsupported asset and accepts each supported one", () => {
    expect(validateCampaign(draft({ asset: "BTC" }), NOW).asset).toBe(
      "Choose a supported asset.",
    );
    for (const asset of ["XLM", "USDC", "NGNT"]) {
      expect(validateCampaign(draft({ asset }), NOW).asset).toBeUndefined();
    }
  });

  it.each([
    ["", "empty"],
    ["0", "zero"],
    ["-5", "negative"],
    ["abc", "not a number"],
    ["1e3", "scientific notation"],
    ["1,000", "grouped digits"],
  ])("rejects a target amount that is %s (%s)", (targetAmount) => {
    expect(validateCampaign(draft({ targetAmount }), NOW).targetAmount).toBe(
      "Target must be a positive number.",
    );
  });

  it("rejects a target with more decimals than the asset allows", () => {
    expect(
      validateCampaign(draft({ targetAmount: "1.00000001" }), NOW).targetAmount,
    ).toBe("Target allows at most 7 decimal places.");
    expect(
      validateCampaign(draft({ targetAmount: "1.0000001" }), NOW).targetAmount,
    ).toBeUndefined();
  });

  it("accepts a fractional target with surrounding whitespace", () => {
    expect(
      validateCampaign(draft({ targetAmount: " 12.5 " }), NOW).targetAmount,
    ).toBeUndefined();
  });

  it.each([
    ["2026-01-14", "in the past"],
    ["not-a-date", "unparsable"],
  ])("rejects a deadline that is %s (%s)", (deadline) => {
    expect(validateCampaign(draft({ deadline }), NOW).deadline).toBe(
      "Deadline must be in the future.",
    );
  });

  it("accepts a deadline after the injected now", () => {
    expect(
      validateCampaign(draft({ deadline: "2026-01-16" }), NOW).deadline,
    ).toBeUndefined();
    // Today still counts: the deadline runs to the end of that day (UTC).
    expect(
      validateCampaign(draft({ deadline: "2026-01-15" }), NOW).deadline,
    ).toBeUndefined();
  });

  it("reports every invalid field at once", () => {
    expect(
      validateCampaign(
        {
          title: "",
          description: "",
          asset: "BTC",
          targetAmount: "",
          deadline: "2020-01-01",
        },
        NOW,
      ),
    ).toEqual({
      title: "Title must be 3 to 100 characters.",
      description: `Description must be 20 to ${CAMPAIGN_DESCRIPTION_MAX} characters.`,
      asset: "Choose a supported asset.",
      targetAmount: "Target must be a positive number.",
      deadline: "Deadline must be in the future.",
    });
  });
});
