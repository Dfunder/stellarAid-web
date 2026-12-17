import { getAssetPrecision } from "@/config/assets";
import { validateStakeAmount } from "@/lib/staking-validation";

export type DonationAmountValidation =
  | { ok: true; stroopSafe: string }
  | { ok: false; error: string };

export function validateDonationAmount(
  raw: string,
  target: string,
  assetCode: string,
): DonationAmountValidation {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: "Amount is required" };

  const precision = getAssetPrecision(assetCode);
  const validation = validateStakeAmount({
    amount: trimmed,
    available: target,
    precision,
  });

  if (!validation.ok) {
    switch (validation.code) {
      case "PRECISION_EXCEEDED":
        return {
          ok: false,
          error: `Maximum ${precision} decimal places for ${assetCode}`,
        };
      case "INSUFFICIENT_BALANCE":
        return { ok: false, error: "Amount exceeds the campaign target" };
      case "INVALID_AMOUNT":
      case "NON_POSITIVE_AMOUNT":
        return { ok: false, error: "Enter a valid positive number" };
      default:
        return { ok: false, error: "Unable to validate amount" };
    }
  }

  return { ok: true, stroopSafe: validation.stroops.toString() };
}
