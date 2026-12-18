import { isNonZeroAddress } from "./address-validation";

export type ValidatedWalletAddress =
  | { ok: true; address: string }
  | { ok: false; error: string };

/** #1330: validate a wallet address before it becomes connection state. */
export function validateWalletAddress(value: unknown): ValidatedWalletAddress {
  const address = typeof value === "string" ? value.trim() : "";
  if (!isNonZeroAddress(address)) {
    return { ok: false, error: "Connect a valid, non-zero Stellar address." };
  }
  return { ok: true, address };
}

/** #1324: select the requested asset with a documented XLM fallback. */
export function findAssetBalance<T extends { asset_code: string }>(
  balances: readonly T[],
  assetCode = "XLM",
): T | undefined {
  return (
    balances.find((item) => item.asset_code === assetCode) ??
    balances.find((item) => item.asset_code === "XLM")
  );
}
