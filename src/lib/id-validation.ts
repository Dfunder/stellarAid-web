import { isHexAddress, isNonZeroAddress, isStellarAddress } from "./address-validation";
import { validateCampaignId } from "./route-params";

export type IdValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateId(input: unknown): IdValidationResult {
  const shared = validateCampaignId(input);
  if (!shared.ok) {
    return {
      ok: false,
      error: shared.error.replace("Campaign ID", "ID"),
    };
  }

  if (!isNonZeroAddress(shared.value)) {
    return { ok: false, error: "The zero address is not a valid ID." };
  }

  if (
    !isStellarAddress(shared.value) &&
    !isHexAddress(shared.value) &&
    shared.value.length > 128
  ) {
    return { ok: false, error: "ID must be at most 128 characters." };
  }

  return shared;
}

export function validateAddress(input: unknown): IdValidationResult {
  const result = validateId(input);
  if (!result.ok) return result;
  if (!isStellarAddress(result.value) && !isHexAddress(result.value)) {
    return { ok: false, error: "Address must be a valid account or hex address." };
  }
  return result;
}
