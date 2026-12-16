export type StellarAuthSequence = {
  publicKey: string;
  sequenceNumber: string;
};

const allowedFields = ["publicKey", "sequenceNumber"] as const;
const replayFields = ["nonce", "challenge", "fallback"] as const;

function findUnexpectedField(auth: object): string | undefined {
  const keys = new Set<string>(Object.keys(auth));
  for (const field of replayFields) {
    if (field in auth) keys.add(field);
  }
  for (const key of keys) {
    if (!(allowedFields as readonly string[]).includes(key.toLowerCase())) {
      return key;
    }
  }
  return undefined;
}

export function requireSequenceAuth(
  auth: StellarAuthSequence,
): StellarAuthSequence {
  if (auth === null || typeof auth !== "object") {
    throw new Error("A Stellar authentication object is required.");
  }

  const unexpectedField = findUnexpectedField(auth);
  if (unexpectedField) {
    throw new Error(
      `Unexpected authentication field "${unexpectedField}". Only a public key and an on-chain sequence number are accepted for replay protection.`,
    );
  }
  if (typeof auth.publicKey !== "string" || auth.publicKey.trim().length === 0) {
    throw new Error("A Stellar public key is required.");
  }
  if (
    typeof auth.sequenceNumber !== "string" ||
    !/^\d+$/.test(auth.sequenceNumber)
  ) {
    throw new Error("A current Stellar account sequence number is required.");
  }

  return { publicKey: auth.publicKey, sequenceNumber: auth.sequenceNumber };
}
