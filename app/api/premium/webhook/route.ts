import { NextResponse } from "next/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { verifyPaymobHmac } from "@/lib/paymob/hmac";

/**
 * Paymob transaction callback.
 *
 * This is a public URL that grants paid access, so it is written on the
 * assumption that anyone can call it with anything.
 *
 *  - **Nothing is trusted before the HMAC verifies.** Not the user, not the
 *    amount, not the success flag. An unsigned request is rejected before a
 *    single database read.
 *  - **The buyer is never taken from the payload.** The signed
 *    `special_reference` identifies our own transaction row, and the user is
 *    read from that row. There is no field an attacker could set to award
 *    themselves someone else's purchase — or their own.
 *  - **Activation is one atomic call.** `activate_payment` grants access and
 *    marks the row paid inside a single transaction, with unique indexes as
 *    the last line of defence against concurrent duplicates.
 *  - **Replays return 200.** Paymob retries anything that is not a 2xx, so
 *    answering an already-processed notification with an error produces an
 *    infinite retry loop. A replay is a success; it simply changes nothing.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PaymobCallback = {
  type?: string;
  obj?: Record<string, unknown>;
};

export async function POST(request: Request) {
  let body: PaymobCallback;
  try {
    body = (await request.json()) as PaymobCallback;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const transaction = body.obj;
  if (!transaction || typeof transaction !== "object") {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  // ---- Authenticate the notification ---------------------------------
  // The signature travels as a query parameter, not a header.
  const receivedHmac = new URL(request.url).searchParams.get("hmac");
  if (!verifyPaymobHmac(transaction, receivedHmac)) {
    console.warn("[webhook] rejected notification with an invalid HMAC");
    // 401, and deliberately no detail — a probe learns nothing about which
    // part of its forgery was wrong.
    return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
  }

  // ---- Everything below is now trusted --------------------------------
  // Configuration is checked only after the signature verifies, so an
  // unauthenticated probe always gets 401 and learns nothing about whether
  // the service role is set. 500 (not 503) so Paymob keeps retrying once the
  // configuration is fixed, rather than treating a real payment as
  // acknowledged and never sending it again.
  if (!hasServiceRole()) {
    console.error("[webhook] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const order = transaction.order as Record<string, unknown> | undefined;
  const specialReference =
    (order?.merchant_order_id as string | undefined) ??
    (transaction.merchant_order_id as string | undefined) ??
    null;
  const paymobOrderId = order?.id != null ? String(order.id) : null;
  const paymobTransactionId = transaction.id != null ? String(transaction.id) : null;

  const success = transaction.success === true;
  const pending = transaction.pending === true;
  const isVoided = transaction.is_voided === true;
  const isRefunded = transaction.is_refunded === true;

  if (!specialReference) {
    // Signed but unusable. Acknowledged so Paymob stops retrying something we
    // can never match, and logged so it is visible.
    console.error("[webhook] signed notification carried no merchant_order_id");
    return NextResponse.json({ received: true, matched: false });
  }

  const service = createSupabaseServiceClient();

  // Our transaction id was sent as special_reference. Look the row up by it —
  // this is the only link between the notification and a buyer.
  const { data: row, error: lookupError } = await service
    .from("payment_transactions")
    .select("id, status, user_id")
    .eq("id", specialReference)
    .maybeSingle();

  if (lookupError) {
    console.error("[webhook] lookup failed", lookupError);
    return NextResponse.json({ error: "lookup_failed" }, { status: 500 });
  }

  if (!row) {
    console.error("[webhook] no transaction matches reference", specialReference);
    return NextResponse.json({ received: true, matched: false });
  }

  const now = new Date().toISOString();

  // ---- Unsuccessful outcomes ------------------------------------------
  if (!success) {
    // A 'pending' notification is an interim state, not a failure — marking
    // it failed would discard a payment that is still in progress.
    if (pending) {
      await service
        .from("payment_transactions")
        .update({ status: "processing", updated_at: now })
        .eq("id", row.id)
        .neq("status", "paid");
      return NextResponse.json({ received: true, status: "processing" });
    }

    // Never downgrade a paid row: a late failure notification for an already
    // settled payment must not revoke access.
    await service
      .from("payment_transactions")
      .update({
        status: isVoided ? "cancelled" : "failed",
        failure_reason:
          typeof transaction.data === "object" && transaction.data !== null
            ? String(
                (transaction.data as Record<string, unknown>).message ?? "declined"
              ).slice(0, 500)
            : "declined",
        paymob_transaction_id: paymobTransactionId,
        updated_at: now,
      })
      .eq("id", row.id)
      .neq("status", "paid");

    return NextResponse.json({ received: true, status: "failed" });
  }

  // ---- Refunds ---------------------------------------------------------
  if (isRefunded) {
    await service
      .from("payment_transactions")
      .update({ status: "refunded", updated_at: now })
      .eq("id", row.id);
    // Access is deliberately not revoked automatically — whether a refund
    // withdraws access is a commercial decision, and doing it silently here
    // would be the wrong default. Surfaced in the admin screen instead.
    return NextResponse.json({ received: true, status: "refunded" });
  }

  // ---- Success ---------------------------------------------------------
  const { data: activated, error: activationError } = await service.rpc("activate_payment", {
    p_transaction_id: row.id,
    p_paymob_transaction_id: paymobTransactionId,
    p_paymob_order_id: paymobOrderId,
  });

  if (activationError) {
    console.error("[webhook] activation failed", activationError);
    // 500 so Paymob retries. The activation is atomic, so a retry is safe.
    return NextResponse.json({ error: "activation_failed" }, { status: 500 });
  }

  return NextResponse.json({
    received: true,
    status: "paid",
    // false means this was a replay of an already-activated payment.
    activated: activated === true,
  });
}

/**
 * Paymob also issues a browser-facing GET redirect to the notification URL in
 * some configurations. Answering it keeps that path from 405-ing; the real
 * work only ever happens on the signed POST.
 */
export function GET() {
  return NextResponse.json({ ok: true });
}
