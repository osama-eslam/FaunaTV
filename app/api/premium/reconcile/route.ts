import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { reconcileTransaction, reconcileUserPayments } from "@/lib/premium/reconcile";

/**
 * "Has this payment actually settled?" — answered by the server, from Paymob.
 *
 * This is what the result screen polls instead of reading `status` off the row
 * and hoping a webhook turns up. Each call re-asks Paymob about the caller's
 * own transaction and activates it if it is genuinely paid, so the customer's
 * entitlement no longer depends on a notification arriving.
 *
 * ------------------------------------------------------------------
 * Why the browser cannot abuse this
 * ------------------------------------------------------------------
 *   * The user comes from the verified session cookie. There is no user id in
 *     the request for anyone to substitute.
 *   * The body carries a transaction id and nothing else. It is a lookup key,
 *     never a claim: no status, amount or entitlement in the request is read.
 *   * reconcileTransaction() refuses any transaction that is not the caller's,
 *     and answers identically whether it belongs to someone else or does not
 *     exist.
 *   * A forged `{"status":"paid"}` response in devtools changes what the
 *     caller's own screen says and nothing else. Access is decided by RLS over
 *     rows only `activate_payment` can write.
 *
 * POST, not GET, because it has a side effect — it can activate a
 * subscription — and because that keeps it out of any cache or prefetch.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "unauthenticated" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  let transactionId: string | null = null;
  try {
    const body = (await request.json()) as { transactionId?: unknown };
    if (typeof body.transactionId === "string" && body.transactionId.length > 0) {
      transactionId = body.transactionId;
    }
  } catch {
    // No body is valid: it means "check everything of mine that is unsettled".
  }

  if (transactionId) {
    const result = await reconcileTransaction(transactionId, user.id);
    return NextResponse.json(
      // Null means not found *or* not theirs — reported the same way on
      // purpose, so this cannot be used to probe for other people's ids.
      result ?? { status: null, activated: false },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const activated = await reconcileUserPayments(user.id);
  return NextResponse.json(
    { status: null, activated },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
