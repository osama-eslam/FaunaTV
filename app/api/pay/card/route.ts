import { NextResponse } from "next/server";
import { cardIframeUrl, PaymobLegacyError, startLegacyPayment } from "@/lib/paymob/legacy";
import { fail, markFailed, markProcessing, preparePayment, type PayBody } from "@/lib/premium/payFlow";
import { checkoutRedirectUrl } from "@/lib/premium/urls";
import { isPayDebug } from "@/lib/premium/payDebug";

/**
 * Card payment — Visa, MasterCard, Meeza, and international cards.
 *
 * The only method offered in every region, and the only one offered at all
 * outside Egypt.
 *
 * ```
 * POST /api/pay/card   { "plan": "weekly" | "monthly", "lang": "ar" | "en" }
 *
 * 200 { iframeUrl, transactionId, returnUrl, amount: { display, currency, minor, ... } }
 * ```
 *
 * The response carries the amount as well as the iframe URL so the page can
 * state the exact charge before it opens the form. That is not decoration: the
 * figure shown and the figure signed into the payment token have to be the same
 * one, and the only way to guarantee that is for the display value to come back
 * from the same call that created the token.
 *
 * The three Paymob steps (auth token, order, payment key) live in
 * `lib/paymob/legacy.ts`; the pricing and the transaction row in
 * `lib/premium/payFlow.ts`. What is left here is the card-specific ending.
 */

export const runtime = "nodejs";
/** Reads the session cookie and the visitor's edge country — never cacheable. */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: PayBody;
  try {
    body = (await request.json()) as PayBody;
  } catch {
    return fail(400, "invalid_body", "We could not read that request.");
  }

  const prepared = await preparePayment(body, "card");
  if ("error" in prepared) return prepared.error;

  const { service, email, customerName, lang, price, itemName, transactionId } = prepared.ok;

  try {
    const { paymobOrderId, paymentToken } = await startLegacyPayment({
      method: "card",
      amountMinor: price.amountMinor,
      currency: price.currency,
      // Our own transaction id. Paymob echoes it back on the callback, and it
      // is the only link between a notification and a buyer.
      merchantOrderId: transactionId,
      itemName,
      billing: { email, fullName: customerName },
      country: price.country ?? "",
    });

    await markProcessing(service, transactionId, paymobOrderId);

    return NextResponse.json(
      {
        iframeUrl: cardIframeUrl(paymentToken, lang),
        transactionId,
        /**
         * Where the customer ends up afterwards.
         *
         * Returned rather than sent to Paymob because the legacy iframe flow
         * has no per-request redirect field — the return URL is a property of
         * the integration, configured in the dashboard. The page that opens the
         * iframe uses this to know where to send the customer once the frame
         * signals completion, and `/premium/result` then reconciles the payment
         * against Paymob directly rather than waiting on a notification.
         */
        returnUrl: await checkoutRedirectUrl(transactionId, lang),
        amount: {
          display: price.display,
          currency: price.currency,
          minor: price.amountMinor,
          region: price.region,
          isFallback: price.isFallback,
          requestedCurrency: price.requestedCurrency,
        },
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    const isPaymob = error instanceof PaymobLegacyError;
    console.error("[pay/card] could not start payment", isPaymob ? error.message : error);

    await markFailed(service, transactionId, isPaymob ? error.message : "card_start_failed");

    return fail(
      502,
      "provider_error",
      isPaymob ? error.userMessage : "We could not start this payment. Please try again.",
      // The exact provider response, but only to a caller holding
      // PAYMENTS_DEBUG_TOKEN. Always in the server log regardless.
      (await isPayDebug(request))
        ? isPaymob
          ? `[${error.status ?? "no-status"}] ${error.message}`
          : String(error)
        : undefined
    );
  }
}
