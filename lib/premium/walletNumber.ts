/**
 * Egyptian mobile wallet numbers.
 *
 * Deliberately **not** `server-only`, unlike everything else in this folder.
 * The number is validated in two places for two different reasons, and both
 * need this exact rule:
 *
 *   * in the browser, so a typo is caught before a network round trip and the
 *     customer is told what is wrong with their number rather than being shown
 *     a generic decline from Paymob;
 *   * in `/api/pay/wallet`, because the browser check is a convenience and the
 *     server may never rely on one.
 *
 * One regex in one file is the point. Two copies of a validation rule drift,
 * and the direction they drift in here is a wallet number that the client
 * accepts and the server rejects — a customer who cannot pay and cannot see
 * why.
 */

/**
 * Normalises to the local 11-digit form Paymob's wallet integration expects
 * (`01` + operator digit + eight digits), or null if it is not one.
 *
 * `+20` and `0020` prefixes are converted rather than rejected, because both
 * are what a customer actually types. Spaces, dashes and brackets are stripped
 * for the same reason.
 */
export function normaliseEgyptianWalletNumber(input: string): string | null {
  const digits = input.replace(/[\s()+-]/g, "");

  const local = digits.startsWith("0020")
    ? `0${digits.slice(4)}`
    : digits.startsWith("20") && digits.length === 12
      ? `0${digits.slice(2)}`
      : digits;

  // 010 Vodafone, 011 Etisalat, 012 Orange, 015 WE.
  return /^01[0125][0-9]{8}$/.test(local) ? local : null;
}
