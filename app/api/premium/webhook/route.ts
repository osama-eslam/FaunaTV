import { NextResponse } from "next/server";
import { handlePaymobCallback, type PaymobCallbackBody } from "@/lib/paymob/callback";

/**
 * Paymob transaction callback for the hosted (Unified Intention) checkout.
 *
 * The processing itself lives in `lib/paymob/callback.ts` and is shared with
 * `/api/pay/webhook`, which serves the legacy card and wallet integrations.
 * Two notification URLs are unavoidable — a Paymob integration carries its own
 * callback URL — but two implementations of the code that grants paid access
 * would not be, so this route is deliberately nothing but transport.
 *
 * This URL is unchanged and stays live: it is configured on the existing
 * integration and on every intention already created, and repointing it would
 * strand payments that are in flight right now.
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

  // The signature travels as a query parameter, not a header.
  const receivedHmac = new URL(request.url).searchParams.get("hmac");

  const result = await handlePaymobCallback(body, receivedHmac, "webhook");
  return NextResponse.json(result.body, { status: result.status });
}

/**
 * Paymob also issues a browser-facing GET redirect to the notification URL in
 * some configurations. Answering it keeps that path from 405-ing; the real work
 * only ever happens on the signed POST.
 */
export function GET() {
  return NextResponse.json({ ok: true });
}
