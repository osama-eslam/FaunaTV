import { NextResponse } from "next/server";
import { paymobAuthToken, PaymobLegacyError } from "@/lib/paymob/legacy";
import { countryProfile, detectCountry, resolveGeoPriceList } from "@/lib/premium/geoPricing";
import { paymobSupportedCurrencies } from "@/lib/premium/currency";
import { hasServiceRole } from "@/lib/supabase/service";
import {
  describeNumericId,
  describePublic,
  describeSecret,
  isPayDebug,
} from "@/lib/premium/payDebug";

/**
 * "Why does this work locally and not on the deployment?"
 *
 * ```
 * GET /api/pay/diagnostics?debug=<PAYMENTS_DEBUG_TOKEN>
 * GET /api/pay/diagnostics?debug=<token>&check=paymob   # also calls Paymob
 * ```
 *
 * Reports which Paymob-related variables this *running instance* can actually
 * see, which is the question a dashboard cannot answer: Vercel scopes
 * environment variables per environment (Production / Preview / Development),
 * and a variable added to Preview only is present in the dashboard, absent in
 * production, and identical in both listings at a glance.
 *
 * ------------------------------------------------------------------
 * What it does and does not disclose
 * ------------------------------------------------------------------
 * Secrets — the API key, the HMAC secret, the service role key — are reported
 * as presence and length only. That distinguishes the two failures that
 * actually occur (absent on this environment; truncated when pasted) without
 * the endpoint becoming a worse problem than the one it diagnoses.
 *
 * Integration ids, the iframe id, the mode and the webhook URL are shown in
 * full. They are not secrets — they travel inside checkout URLs and sit in
 * Paymob's dashboard — and they are the values most likely to be wrong, so
 * withholding them would hide the answer while protecting nothing.
 *
 * The whole route is behind `PAYMENTS_DEBUG_TOKEN`. Unset means 404: an
 * environment that never sets it does not have this endpoint at all.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  // 404 rather than 401 when the token is absent or wrong. A probe should not
  // learn that a diagnostics endpoint exists here, let alone that it is merely
  // locked.
  if (!(await isPayDebug(request))) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const country = await detectCountry();

  // ---- What this instance can see -------------------------------------
  const environment = {
    nodeEnv: process.env.NODE_ENV ?? null,
    // Vercel sets this to "production" | "preview" | "development". It is the
    // single most useful line here: it names the scope whose variables are in
    // play, which is what makes a "present in the dashboard but missing at
    // runtime" mismatch visible.
    vercelEnv: process.env.VERCEL_ENV ?? null,
    detectedCountry: country,
    // The whole country decision in one object, which is the point of the
    // central config: an operator sees the tier, the currency and the methods
    // that were actually derived, not three separate lookups to reconcile.
    profile: countryProfile(country),
    supportedCurrencies: paymobSupportedCurrencies(),
  };

  const variables = {
    // --- Required by /api/pay/card and /api/pay/wallet ---
    PAYMOB_API_KEY: describeSecret(process.env.PAYMOB_API_KEY),
    PAYMOB_CARD_INTEGRATION_ID: describeNumericId(process.env.PAYMOB_CARD_INTEGRATION_ID),
    PAYMOB_WALLET_INTEGRATION_ID: describeNumericId(
      process.env.PAYMOB_WALLET_INTEGRATION_ID
    ),
    PAYMOB_IFRAME_ID: describeNumericId(process.env.PAYMOB_IFRAME_ID),

    // --- Required by /api/pay/webhook ---
    PAYMOB_HMAC_SECRET: describeSecret(process.env.PAYMOB_HMAC_SECRET),

    // --- Required to record and activate a payment ---
    SUPABASE_SERVICE_ROLE_KEY: describeSecret(process.env.SUPABASE_SERVICE_ROLE_KEY),
    NEXT_PUBLIC_SUPABASE_URL: describePublic(process.env.NEXT_PUBLIC_SUPABASE_URL),

    // --- Optional, with defaults ---
    PAYMOB_SUPPORTED_CURRENCIES: describePublic(process.env.PAYMOB_SUPPORTED_CURRENCIES),
    PAYMOB_FALLBACK_CURRENCY: describePublic(process.env.PAYMOB_FALLBACK_CURRENCY),
    PAYMOB_WEBHOOK_URL: describePublic(process.env.PAYMOB_WEBHOOK_URL),
    PAYMOB_MODE: describePublic(process.env.PAYMOB_MODE),
    NEXT_PUBLIC_SITE_URL: describePublic(process.env.NEXT_PUBLIC_SITE_URL),

    // --- Used only by the older hosted checkout, not by /api/pay/* ---
    PAYMOB_SECRET_KEY: describeSecret(process.env.PAYMOB_SECRET_KEY),
    PAYMOB_PUBLIC_KEY: describeSecret(process.env.PAYMOB_PUBLIC_KEY),
    PAYMOB_INTEGRATION_ID: describePublic(process.env.PAYMOB_INTEGRATION_ID),
  };

  // ---- Everything /api/pay/card needs, as one verdict -------------------
  const blocking: string[] = [];
  if (!variables.PAYMOB_API_KEY.present) blocking.push("PAYMOB_API_KEY is not set");
  if (!variables.PAYMOB_CARD_INTEGRATION_ID.isValidNumber) {
    blocking.push("PAYMOB_CARD_INTEGRATION_ID is missing or not a positive integer");
  }
  if (!variables.PAYMOB_IFRAME_ID.isValidNumber) {
    blocking.push("PAYMOB_IFRAME_ID is missing or not a positive integer");
  }
  if (!hasServiceRole()) {
    blocking.push(
      "SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL is not set — checkout answers 503 not_configured"
    );
  }

  const walletBlocking: string[] = [];
  if (!variables.PAYMOB_WALLET_INTEGRATION_ID.isValidNumber) {
    walletBlocking.push(
      "PAYMOB_WALLET_INTEGRATION_ID is missing or not a positive integer"
    );
  }

  // ---- Optionally prove the credentials actually work ------------------
  //
  // Presence is not correctness: a key can be present, well-formed, and belong
  // to the other environment. This is the only check that distinguishes them,
  // so it is separate and opt-in — it makes a real call to Paymob.
  let paymobAuth: Record<string, unknown> | null = null;
  if (new URL(request.url).searchParams.get("check") === "paymob") {
    try {
      const token = await paymobAuthToken();
      paymobAuth = { ok: true, tokenLength: token.length };
    } catch (error) {
      paymobAuth = {
        ok: false,
        // The operator asked for this and holds the token; the whole point is
        // to see what Paymob actually said.
        detail: error instanceof PaymobLegacyError ? error.message : String(error),
        status: error instanceof PaymobLegacyError ? (error.status ?? null) : null,
      };
    }
  }

  // ---- What the pricing endpoint would answer right now -----------------
  let pricing: unknown = null;
  try {
    pricing = (await resolveGeoPriceList("en")).map((price) => ({
      planId: price.planId,
      currency: price.currency,
      amountMinor: price.amountMinor,
      display: price.display,
      isFallback: price.isFallback,
      requestedCurrency: price.requestedCurrency,
      methods: price.methods,
    }));
  } catch (error) {
    pricing = { error: String(error) };
  }

  return NextResponse.json(
    {
      environment,
      variables,
      verdict: {
        cardReady: blocking.length === 0,
        walletReady: blocking.length === 0 && walletBlocking.length === 0,
        blocking,
        walletBlocking,
      },
      paymobAuth,
      pricing,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
