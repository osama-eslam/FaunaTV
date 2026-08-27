import { NextResponse } from "next/server";
import { handlePaymobCallback, type PaymobCallbackBody } from "@/lib/paymob/callback";

/**
 * Paymob transaction callback for the legacy card and wallet integrations.
 *
 * This is the URL to enter as the **Transaction processed callback** on both
 * `PAYMOB_CARD_INTEGRATION_ID` and `PAYMOB_WALLET_INTEGRATION_ID` in the Paymob
 * dashboard.
 *
 * It verifies the HMAC-SHA512 signature with `PAYMOB_HMAC_SECRET` and, on a
 * successful transaction, activates the subscription — the whole of which is
 * `lib/paymob/callback.ts`, shared verbatim with `/api/premium/webhook` so the
 * two notification URLs cannot diverge on the code that grants paid access.
 *
 * Signature note: Paymob signs a fixed, ordered concatenation of twenty
 * transaction fields, not the raw body, and delivers the digest as the `hmac`
 * **query parameter**. Both of those are easy to get wrong and both are handled
 * in `lib/paymob/hmac.ts`.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: PaymobCallbackBody;
  try {
    body = (await request.json()) as PaymobCallbackBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const receivedHmac = new URL(request.url).searchParams.get("hmac");

  const result = await handlePaymobCallback(body, receivedHmac, "pay/webhook");
  return NextResponse.json(result.body, { status: result.status });
}

/**
 * Paymob issues a browser-facing GET to the response callback in some
 * configurations. Answering it keeps that path from 405-ing; the real work only
 * ever happens on the signed POST.
 */
export function GET() {
  return NextResponse.json({ ok: true });
}
