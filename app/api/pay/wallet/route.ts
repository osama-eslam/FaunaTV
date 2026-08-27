import { NextResponse } from "next/server";
import { payWithWallet, PaymobLegacyError, startLegacyPayment } from "@/lib/paymob/legacy";
import { fail, markFailed, markProcessing, preparePayment, type PayBody } from "@/lib/premium/payFlow";
import { normaliseEgyptianWalletNumber } from "@/lib/premium/walletNumber";
import { checkoutRedirectUrl } from "@/lib/premium/urls";
import { isPayDebug } from "@/lib/premium/payDebug";

/**
 * Mobile wallet payment — Vodafone Cash, Etisalat Cash, Orange Money, WE Pay.
 *
 * **Egypt only, and enforced here rather than only in the interface.**
 *
 * ```
 * POST /api/pay/wallet  { "plan": "weekly"|"monthly", "walletNumber": "01xxxxxxxxx" }
 *
 * 200 { redirectUrl, transactionId, returnUrl, amount: { ... } }
 * 403 { error: "method_unavailable" }   — caller is not in Egypt
 * ```
 *
 * ------------------------------------------------------------------
 * Why the region check is a server refusal
 * ------------------------------------------------------------------
 * Hiding the wallet form outside Egypt is a UI decision, and UI decisions are
 * suggestions. `preparePayment(body, "wallet")` consults the region's method
 * list and answers 403 before an order exists, so a caller who posts here
 * directly from Los Angeles gets the same answer as one who never saw the form.
 * That is what makes "wallets are Egypt-only" true of the system.
 *
 * The tier is EGP by construction — a non-Egyptian region never reaches the
 * Paymob call — so there is no currency branch to get wrong here.
 *
 * ------------------------------------------------------------------
 * What the customer does next
 * ------------------------------------------------------------------
 * `redirectUrl` is Paymob's, not ours. The customer completes the payment by
 * approving a PIN there (or in their wallet app), which is why this returns a
 * URL to navigate to rather than a success. Nothing is paid at the moment this
 * endpoint answers: the transaction sits at 'processing' until the callback
 * arrives or `/premium/result` reconciles it.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: PayBody;
  try {
    body = (await request.json()) as PayBody;
  } catch {
    return fail(400, "invalid_body", "We could not read that request.");
  }

  // Validated before anything is priced or recorded: an unusable number should
  // not leave a failed transaction row behind, and the customer should be told
  // what is wrong with it rather than shown a generic decline from Paymob.
  const walletNumber =
    typeof body.walletNumber === "string"
      ? normaliseEgyptianWalletNumber(body.walletNumber)
      : null;

  if (!walletNumber) {
    return fail(
      400,
      "invalid_wallet_number",
      "Please enter a valid Egyptian mobile number, for example 01012345678."
    );
  }

  const prepared = await preparePayment(body, "wallet");
  if ("error" in prepared) return prepared.error;

  const { service, email, customerName, lang, price, itemName, transactionId } = prepared.ok;

  try {
    const { paymobOrderId, paymentToken } = await startLegacyPayment({
      method: "wallet",
      amountMinor: price.amountMinor,
      currency: price.currency,
      merchantOrderId: transactionId,
      itemName,
      // The wallet number doubles as the billing phone. It is the one piece of
      // customer input that reaches Paymob, and it has already been through
      // `normaliseEgyptianWalletNumber`.
      billing: { email, fullName: customerName, phone: walletNumber },
      country: price.country ?? "EG",
    });

    const { redirectUrl, transactionId: paymobTransactionId } = await payWithWallet({
      paymentToken,
      walletNumber,
    });

    await markProcessing(service, transactionId, paymobOrderId, paymobTransactionId);

    return NextResponse.json(
      {
        redirectUrl,
        transactionId,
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
    console.error("[pay/wallet] could not start payment", isPaymob ? error.message : error);

    await markFailed(service, transactionId, isPaymob ? error.message : "wallet_start_failed");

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
