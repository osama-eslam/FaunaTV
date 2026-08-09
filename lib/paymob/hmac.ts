import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Paymob webhook authentication.
 *
 * The webhook endpoint is a public URL that grants premium access, so the
 * signature is the only thing standing between it and anyone who can send a
 * POST request. Everything about this file assumes an attacker is reading it.
 *
 * Paymob signs a *concatenation of specific fields in a fixed order* — not the
 * raw body. Any deviation in the field list or the order produces a different
 * digest, so the order below is exact and must not be "tidied".
 *
 * Reference: Paymob HMAC calculation for the TRANSACTION callback.
 */

/**
 * The signed fields, in Paymob's required order. Do not reorder or add to
 * this list — it defines the string being verified.
 */
const HMAC_FIELDS = [
  "amount_cents",
  "created_at",
  "currency",
  "error_occured",
  "has_parent_transaction",
  "id",
  "integration_id",
  "is_3d_secure",
  "is_auth",
  "is_capture",
  "is_refunded",
  "is_standalone_payment",
  "is_voided",
  "order.id",
  "owner",
  "pending",
  "source_data.pan",
  "source_data.sub_type",
  "source_data.type",
  "success",
] as const;

/** Reads a possibly dotted path out of the payload, flattening booleans the way Paymob does. */
function readField(payload: Record<string, unknown>, path: string): string {
  const value = path
    .split(".")
    .reduce<unknown>(
      (acc, key) =>
        acc && typeof acc === "object" ? (acc as Record<string, unknown>)[key] : undefined,
      payload
    );

  // Paymob serialises booleans lowercase and nulls as empty. Anything else is
  // stringified as-is.
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value === null || value === undefined) return "";
  return String(value);
}

/**
 * Verifies the `hmac` query parameter against the transaction payload.
 *
 * Uses `timingSafeEqual`, not `===`. String comparison short-circuits on the
 * first differing byte, which leaks how much of a guessed signature was
 * correct and makes the digest forgeable one byte at a time given enough
 * requests. The length check before it is necessary because timingSafeEqual
 * throws on mismatched lengths.
 */
export function verifyPaymobHmac(
  payload: Record<string, unknown>,
  receivedHmac: string | null
): boolean {
  const secret = process.env.PAYMOB_HMAC_SECRET;
  if (!secret || !receivedHmac) return false;

  const message = HMAC_FIELDS.map((field) => readField(payload, field)).join("");
  const expected = createHmac("sha512", secret).update(message, "utf8").digest("hex");

  const received = receivedHmac.trim().toLowerCase();
  if (received.length !== expected.length) return false;

  try {
    return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(received, "hex"));
  } catch {
    // Non-hex input reaching Buffer.from — a malformed signature, not a match.
    return false;
  }
}
