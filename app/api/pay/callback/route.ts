import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { reconcileTransaction } from "@/lib/premium/reconcile";
import { checkoutReturnOrigin } from "@/lib/premium/urls";

/**
 * Where a customer's **browser** lands after paying, and nothing more.
 *
 * ------------------------------------------------------------------
 * This is not the webhook, and the difference is the whole point
 * ------------------------------------------------------------------
 * `/api/pay/webhook` is called by Paymob's servers, carries an HMAC, and is
 * the only thing allowed to grant access. This route is a *redirect*: it is
 * reached by the customer's browser, it is trivially forgeable by typing a URL,
 * and it therefore decides nothing.
 *
 * What it does is ask the server — over the server's own authenticated
 * connection to Paymob — whether the transaction actually settled, and then
 * send the customer somewhere that reflects the answer. A visitor who invents
 * `?tx=` for someone else's payment gets nothing: `reconcileTransaction`
 * refuses any transaction that is not the caller's and answers identically
 * whether it belongs to someone else or does not exist.
 *
 * The reconciliation is worth doing here rather than leaving to the landing
 * page because wallet payments frequently arrive back before the notification
 * does. Asking Paymob at the moment of return is what makes the subscription
 * live by the time the customer sees the page, instead of a beat later.
 *
 * ------------------------------------------------------------------
 * Configuring it
 * ------------------------------------------------------------------
 * The legacy Accept API has **no per-request redirect field** — unlike the
 * intention API, neither `payment_keys` nor `payments/pay` accepts one. The
 * return URL is a property of the integration, so this address must be set in
 * the Paymob dashboard, on both the card and wallet integrations:
 *
 *   Developers -> Payment Integrations -> Transaction response callback
 *   https://www.faunatv.com/api/pay/callback
 *
 * Card payments made in the on-site modal do not depend on this: the modal
 * polls for settlement and never navigates. This is the path that matters for
 * wallets, and the safety net for a customer whose card payment escaped the
 * modal — a mobile browser opening the frame in a new tab, for instance.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Paymob appends its own transaction fields to this URL as query parameters.
 * `merchant_order_id` is the one that matters: it is the id we minted.
 * `order` is read as a fallback because some integrations send that instead.
 */
function readTransactionId(url: URL): string | null {
  return (
    url.searchParams.get("merchant_order_id") ??
    url.searchParams.get("tx") ??
    null
  );
}

async function handle(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const transactionId = readTransactionId(url);

  // The language the customer was shopping in. `/premium` is rewritten onto
  // the Arabic tree, so an English customer without the prefix would come back
  // to an Arabic confirmation of their own payment.
  const lang = url.searchParams.get("lang") === "en" ? "en" : "ar";
  const prefix = lang === "en" ? "/en" : "";
  const origin = await checkoutReturnOrigin();

  /** Sends the customer on, with a status the page can act on. */
  const back = (status: "success" | "pending" | "failed") =>
    NextResponse.redirect(
      `${origin}${prefix}/premium?status=${status}` +
        (transactionId ? `&tx=${encodeURIComponent(transactionId)}` : ""),
      // 303: the customer may have arrived here from a POST, and without it
      // the browser would repeat that POST against /premium.
      303
    );

  if (!transactionId) return back("pending");

  // Signed in? A customer whose session expired on Paymob's domain still gets
  // sent somewhere sensible; the page will ask them to sign in, and the
  // webhook activates the payment regardless of whether this route ran.
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return back("pending");

  try {
    const result = await reconcileTransaction(transactionId, user.id);
    if (result?.status === "paid") return back("success");
    if (result?.status === "failed" || result?.status === "cancelled") {
      return back("failed");
    }
  } catch (error) {
    // Never turn a successful payment into an error screen because a lookup
    // failed. "Pending" is the honest answer, and the page polls from there.
    console.error("[pay/callback] reconciliation failed", error);
  }

  return back("pending");
}

export async function GET(request: Request) {
  return handle(request);
}

/**
 * Some Paymob integrations POST the transaction body to the response callback
 * rather than issuing a GET. Both are answered the same way — this route reads
 * only the id from the URL and re-verifies everything against Paymob, so the
 * body is never trusted and never needs to be.
 */
export async function POST(request: Request) {
  return handle(request);
}
