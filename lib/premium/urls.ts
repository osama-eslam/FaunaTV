import "server-only";

import { headers } from "next/headers";
import { SITE_URL } from "@/lib/seo/site";

/**
 * The two URLs Paymob is handed at checkout, and why they are not the same
 * value with different paths.
 *
 * **The redirection URL is followed by a browser.** It has to be an origin the
 * customer's browser can actually reach. In production that is the canonical
 * site; in local development it is localhost, and hard-coding SITE_URL there
 * meant a test payment landed the developer on the *live* site — on a route
 * that may not even be deployed yet. That is precisely the "returns to a 404"
 * failure the brief calls out, and it is invisible until you take a real test
 * payment.
 *
 * **The notification URL is called by Paymob's servers.** Localhost is
 * unreachable from the internet, so in development it must either be omitted
 * or pointed at a tunnel. PAYMOB_WEBHOOK_URL exists for that, and is the only
 * knob needed to test webhooks locally.
 *
 * Both are server-only. Neither is ever taken from the request body.
 */

/**
 * Origin to send the customer back to after checkout.
 *
 * In production this is always the configured canonical origin, never the
 * request's Host header: Paymob echoes this value back as a browser
 * redirection, so trusting a spoofable header would turn checkout into an
 * open redirect. In development the header is used, because the whole point
 * there is that the origin is not the canonical one.
 */
export async function checkoutReturnOrigin(): Promise<string> {
  if (process.env.NODE_ENV === "production") return SITE_URL;

  try {
    const h = await headers();
    const host = h.get("host");
    if (host) {
      const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
      return `${proto}://${host}`;
    }
  } catch {
    // Not in a request scope — fall through.
  }
  return SITE_URL;
}

/**
 * Where Paymob returns the customer, in their own language.
 *
 * The language prefix matters: `/premium/result` is rewritten onto the Arabic
 * tree by next.config.ts, so an English-speaking customer who omitted it came
 * back to an Arabic confirmation of their own payment.
 */
export async function checkoutRedirectUrl(transactionId: string, lang: "ar" | "en"): Promise<string> {
  const origin = await checkoutReturnOrigin();
  const prefix = lang === "en" ? "/en" : "";
  return `${origin}${prefix}/premium/result?tx=${encodeURIComponent(transactionId)}`;
}

/**
 * The server-to-server notification URL, or undefined when there is no
 * publicly reachable one to give.
 *
 * Returning undefined rather than a localhost URL is deliberate: Paymob would
 * accept the string, fail to reach it, and retry a dead address for hours.
 * Omitting it falls back to the notification URL configured on the Paymob
 * integration itself, which is the correct production arrangement anyway.
 */
export function paymobNotificationUrl(): string | undefined {
  const override = process.env.PAYMOB_WEBHOOK_URL?.trim();
  if (override) return override;

  // SITE_URL defaults to http://localhost:3000 when NEXT_PUBLIC_SITE_URL is
  // unset, and a localhost callback is worse than none.
  if (/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])/i.test(SITE_URL)) return undefined;

  return `${SITE_URL}/api/premium/webhook`;
}
