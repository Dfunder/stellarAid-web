import { assetPrecision, getAssetPrecision } from "@/config/assets";

export type CampaignDraft = {
  title: string;
  description: string;
  asset: string;
  targetAmount: string;
  deadline: string; // YYYY-MM-DD, optional
};

export type CampaignErrors = Partial<Record<keyof CampaignDraft, string>>;

export const CAMPAIGN_DESCRIPTION_MAX = 2000;

export const emptyDraft: CampaignDraft = {
  title: "",
  description: "",
  asset: "XLM",
  targetAmount: "",
  deadline: "",
};

export function validateCampaign(
  draft: CampaignDraft,
  now: Date = new Date(),
): CampaignErrors {
  const errors: CampaignErrors = {};
  const title = draft.title.trim();
  if (title.length < 3 || title.length > 100) {
    errors.title = "Title must be 3 to 100 characters.";
  }
  const descriptionLength = draft.description.trim().length;
  if (descriptionLength < 20 || descriptionLength > CAMPAIGN_DESCRIPTION_MAX) {
    errors.description = `Description must be 20 to ${CAMPAIGN_DESCRIPTION_MAX} characters.`;
  }
  if (!(draft.asset in assetPrecision)) {
    errors.asset = "Choose a supported asset.";
  }
  const amount = draft.targetAmount.trim();
  const decimals = amount.split(".")[1]?.length ?? 0;
  if (!/^\d+(\.\d+)?$/.test(amount) || Number(amount) <= 0) {
    errors.targetAmount = "Target must be a positive number.";
  } else if (decimals > getAssetPrecision(draft.asset)) {
    errors.targetAmount = `Target allows at most ${getAssetPrecision(draft.asset)} decimal places.`;
  }
  if (draft.deadline) {
    const date = new Date(`${draft.deadline}T23:59:59Z`);
    if (Number.isNaN(date.getTime()) || date <= now) {
      errors.deadline = "Deadline must be in the future.";
    }
  }
  return errors;
}

/** Keeps malformed amount input from reaching a progress bar (#1325). */
export function clampCampaignAmount(value: number, max = 100): number {
  const safeValue = Number.isFinite(value) ? value : 0;
  const safeMax = Number.isFinite(max) && max > 0 ? max : 1;
  return Math.max(0, Math.min(safeValue, safeMax));
}
