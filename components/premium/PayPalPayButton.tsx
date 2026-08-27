"use client";

import { useCallback, useState } from "react";
import { PayPalScriptProvider, PayPalButtons, FUNDING } from "@paypal/react-paypal-js";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";

/**
 * A one-off PayPal payment, as a button.
 *
 * ------------------------------------------------------------------
 * What the browser decides: nothing
 * ------------------------------------------------------------------
 * `createOrder` sends a plan id and receives an order id. It never holds an
 * amount — the figure is read from the plan row on the server and sent to
 * PayPal from there, so there is no number here for anyone to edit.
 *
 * `onApprove` grants nothing either. It posts the order id back, and the server
 * captures through PayPal and then checks PayPal's own answer: that the capture
 * completed, that `custom_id` matches the session user, and that the captured
 * amount matches a real plan. A forged call buys a round trip that answers
 * "not found".
 *
 * ------------------------------------------------------------------
 * intent="capture", and no vault
 * ------------------------------------------------------------------
 * This is the whole difference from the Subscriptions version it replaces.
 * `intent=capture` is the ordinary one-off flow; `vault` is gone because there
 * is no mandate to store — the customer pays for a period and comes back when
 * they want another. That also removes the catalogue product, the billing plans
 * and the bootstrap endpoint that existed only to feed them.
 */

export default function PayPalPayButton({
  planId,
  disabled,
  onPaid,
  onError,
}: {
  /** Our plan id — "weekly", "monthly". */
  planId: string;
  disabled?: boolean;
  onPaid: () => void;
  onError: (message: string) => void;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const [working, setWorking] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  const createOrder = useCallback(async () => {
    const response = await fetch("/api/paypal/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId }),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      throw new Error(body.message ?? t.premium.errorGeneric);
    }

    const { orderId } = (await response.json()) as { orderId: string };
    return orderId;
  }, [planId, t]);

  const onApprove = useCallback(
    async (data: { orderID: string }) => {
      setWorking(true);
      try {
        const response = await fetch("/api/paypal/order?capture", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderID: data.orderID }),
        });

        const body = (await response.json().catch(() => ({}))) as {
          status?: string;
          message?: string;
        };

        if (!response.ok) {
          onError(body.message ?? t.premium.errorGeneric);
          return;
        }

        if (body.status === "paid") {
          onPaid();
          return;
        }

        // Approved but not yet captured. The webhook completes it; saying so
        // beats showing a failure for a payment that is going to succeed.
        onError(t.premium.paypalPending);
      } catch {
        onError(t.premium.errorGeneric);
      } finally {
        setWorking(false);
      }
    },
    [onError, onPaid, t]
  );

  if (!clientId) {
    // Configuration, not a customer problem — but rendering nothing would leave
    // an international visitor with no way to pay and no explanation.
    console.error("[paypal] NEXT_PUBLIC_PAYPAL_CLIENT_ID is not set");
    return (
      <p className="rounded-xl border border-white/12 bg-white/[0.02] px-4 py-3 text-[13px] text-neutral-400">
        {t.premium.plansUnavailable}
      </p>
    );
  }

  return (
    <div className={disabled || working ? "pointer-events-none opacity-60" : undefined}>
      <PayPalScriptProvider
        options={{
          clientId,
          intent: "capture",
          currency: "USD",
          // Card fields only. Requested explicitly: pay by Visa/Mastercard
          // without signing into a PayPal account. PayPal still processes
          // the card — this only removes the wallet-login route to it.
          //
          // The cost is real and worth knowing: a customer who *has* a
          // PayPal balance can no longer spend it here, and outside the
          // Middle East PayPal is the only gateway, so for them this is the
          // only route. Reversing it is deleting `fundingSource` below.
          "disable-funding": "paylater,venmo",
          locale: lang === "en" ? "en_US" : "ar_EG",
        }}
      >
        <PayPalButtons
          // Remounts the SDK button when the selected plan changes; without it
          // the button keeps the plan it was first rendered with.
          key={`${planId}-${lang}`}
          // Renders the black "Debit or Credit Card" button alone, instead of
          // the PayPal wallet button above it.
          fundingSource={FUNDING.CARD}
          style={{ layout: "vertical", shape: "pill", label: "pay", height: 48 }}
          disabled={disabled || working}
          createOrder={createOrder}
          onApprove={onApprove}
          onError={(error: unknown) => {
            console.error("[paypal] button error", error);
            onError(t.premium.errorGeneric);
          }}
          // Not an error: the customer shut the PayPal window. Saying nothing is
          // right — an error banner for a deliberate cancellation reads as a
          // fault the reader has to understand.
          onCancel={() => setWorking(false)}
        />
      </PayPalScriptProvider>
    </div>
  );
}
