import "server-only";

import { timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";

/**
 * The switch that lets a payment failure explain itself in production.
 *
 * ------------------------------------------------------------------
 * Why the detail is hidden by default at all
 * ------------------------------------------------------------------
 * Paymob's error bodies quote back integration ids, account identifiers and
 * occasionally fragments of the request — and the generic message exists so
 * none of that reaches a customer's browser. That is the right default and it
 * does not change here.
 *
 * What it is not good for is the situation this module exists for: the payment
 * works locally and fails on the deployment, and the only thing the operator
 * can see is the sentence written for customers. So the detail is opt-in per
 * request, behind a shared secret that only the operator has.
 *
 * ------------------------------------------------------------------
 * The gate
 * ------------------------------------------------------------------
 * `PAYMENTS_DEBUG_TOKEN` must be set in the environment *and* the request must
 * carry the same value, as the `x-pay-debug` header or a `?debug=` parameter.
 * Unset means off, so a deployment that never sets it cannot be coaxed into
 * verbose errors no matter what a caller sends.
 *
 * Compared with `timingSafeEqual` rather than `===`. A string comparison
 * short-circuits at the first differing byte, which leaks how much of a guess
 * was right and makes the token recoverable one character at a time given
 * enough attempts.
 *
 * Every failure is logged in full regardless of this switch — Vercel's runtime
 * logs are the primary diagnostic, and this only decides what the *response*
 * carries.
 */
export async function isPayDebug(request?: Request): Promise<boolean> {
  const expected = process.env.PAYMENTS_DEBUG_TOKEN?.trim();
  if (!expected) return false;

  const offered: string[] = [];

  if (request) {
    try {
      const fromQuery = new URL(request.url).searchParams.get("debug");
      if (fromQuery) offered.push(fromQuery);
    } catch {
      // Unparseable URL — nothing to offer.
    }
  }

  try {
    const header = (await headers()).get("x-pay-debug");
    if (header) offered.push(header.trim());
  } catch {
    // Not in a request scope.
  }

  return offered.some((candidate) => constantTimeEquals(candidate, expected));
}

function constantTimeEquals(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  // timingSafeEqual throws on a length mismatch, so the lengths have to be
  // compared first. Length is not the secret; the value is.
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/**
 * Describes a secret without disclosing it.
 *
 * Presence and length are enough to tell "not set on this environment" from
 * "set, but truncated when it was pasted" — which are the two failures that
 * actually happen — while a key that leaked through a diagnostics endpoint
 * would be a far worse outcome than the one being diagnosed.
 */
export function describeSecret(value: string | undefined): {
  present: boolean;
  length: number;
} {
  const trimmed = value?.trim() ?? "";
  return { present: trimmed.length > 0, length: trimmed.length };
}

/**
 * Describes a value that is not a secret, so it can be shown in full.
 *
 * Integration ids, the iframe id, the mode and the webhook URL all travel in
 * plain sight — inside checkout URLs, or in Paymob's own dashboard — so
 * withholding them here would hide exactly the values most likely to be wrong
 * while protecting nothing.
 */
export function describePublic(value: string | undefined): {
  present: boolean;
  value: string | null;
} {
  const trimmed = value?.trim() ?? "";
  return { present: trimmed.length > 0, value: trimmed.length > 0 ? trimmed : null };
}

/** Describes an id that Paymob requires to be a positive integer. */
export function describeNumericId(value: string | undefined): {
  present: boolean;
  value: string | null;
  isValidNumber: boolean;
} {
  const trimmed = value?.trim() ?? "";
  const parsed = Number(trimmed);
  return {
    present: trimmed.length > 0,
    value: trimmed.length > 0 ? trimmed : null,
    isValidNumber: Number.isInteger(parsed) && parsed > 0,
  };
}
