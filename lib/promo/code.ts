import "server-only";

import { randomInt } from "node:crypto";

/**
 * Generating a promotional code.
 *
 * ------------------------------------------------------------------
 * Why the alphabet is what it is
 * ------------------------------------------------------------------
 * These codes are printed in an advert and typed back in by hand, so the
 * characters people confuse are removed rather than merely discouraged:
 * `0`/`O`, `1`/`I`/`L`, and `U` (which is read as `V` in several display
 * faces). Twenty-eight letters and digits remain.
 *
 * Removing them is not cosmetic — a code that is mistyped as often as it is
 * typed correctly produces support messages that look exactly like fraud
 * attempts, and hides the real ones.
 *
 * ------------------------------------------------------------------
 * Why ten characters
 * ------------------------------------------------------------------
 * 30^10 is about 6 × 10^14. A code is the *only* thing standing between a
 * stranger and one paid story, so the question is how long guessing takes: at
 * a thousand attempts a second — far beyond what the endpoint permits — an
 * attacker expects to need roughly five thousand years to hit one live code.
 *
 * Shorter would be friendlier and materially weaker. Eight characters is
 * 6 × 10^11, which the same attacker clears in a few years; six is 7 × 10^8,
 * which falls in days. Ten, grouped as XXXXX-XXXXX, is still easy to read
 * aloud.
 *
 * `randomInt` from `node:crypto`, never `Math.random()`: the latter is a
 * predictable PRNG, and given a few observed codes an attacker can reconstruct
 * its state and generate the rest.
 */

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const LENGTH = 10;

/** A fresh code, formatted `XXXXX-XXXXX`. */
export function generateAccessCode(): string {
  let raw = "";
  for (let i = 0; i < LENGTH; i += 1) {
    raw += ALPHABET[randomInt(ALPHABET.length)];
  }
  return `${raw.slice(0, 5)}-${raw.slice(5)}`;
}

/**
 * Normalises what a reader typed into what is stored.
 *
 * Upper-cases, and strips everything that is not in the alphabet — so spaces,
 * the hyphen, and a pasted trailing newline all disappear rather than causing
 * a "wrong code" for a code that was right. The hyphen is then reinserted at
 * the fixed position, which is why a code pasted without it still matches.
 *
 * Returns null when the result is not the right shape, so the route can refuse
 * obvious rubbish without a database round trip.
 */
export function normaliseAccessCode(input: string): string | null {
  const cleaned = input
    .toUpperCase()
    .split("")
    .filter((character) => ALPHABET.includes(character))
    .join("");

  if (cleaned.length !== LENGTH) return null;
  return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
}
