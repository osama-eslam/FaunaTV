"use client";

import { useCallback, useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import type {
  CreateSubscriptionActions,
  OnApproveData,
} from "@paypal/paypal-js";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";

/**
 * PayPal Subscriptions, as a button.
 *
 * ------------------------------------------------------------------
 * What the browser is allowed to decide: nothing
 * ------------------------------------------------------------------
 * `createSubscription` does not take a plan id from this component's props or
 * from anything a reader could edit. It asks
 * `GET /api/paypal/subscription?plan=…`, and the server answers with the PayPal
 * plan id **and** a `custom_id` — our own user id, taken from the session
 * cookie.
 *
 * That `custom_id` is the whole security design. It travels to PayPal at
 * creation, PayPal echoes it back on the confirmation fetch and on every
 * webhook for the life of the subscription, and it is what ties a PayPal
 * mandate to a row in `auth.users`. Without it a subscription id would be a
 * bearer token: anyone who learned one could claim the subscription.
 *
 * `onApprove` likewise grants nothing. It posts the id to our server, which
 * re-fetches the subscription from PayPal and checks the `custom_id` against
 * the session before writing anything. A forged call buys an attacker one
 * server round trip that answers "not found".
 *
 * ------------------------------------------------------------------
 * intent="subscription" and vault=true
 * ------------------------------------------------------------------
 * Both are required, and neither is optional cargo. `intent=subscription` puts
 * the SDK into the recurring flow rather than one-off orders; `vault=true`
 * tells PayPal to store the payer's funding source so it can bill again. Drop
 * either and `actions.subscription.create` is not available on the object the
 * SDK hands the callback.
 */

export default function PayPalSubscribeButton({
  planId,
  disabled,
  onPaid,
  onError,
}: {
  /** Our plan id — "weekly", "monthly". Never a PayPal id. */
  planId: string;
  disabled?: boolean;
  onPaid: () => void;
  onError: (message: string) => void;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const [working, setWorking] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  /**
   * Asks our server for the PayPal plan to subscribe to.
   *
   * Returning the id from `createSubscription` is what the SDK expects; any
   * throw here surfaces through `onError` and leaves nothing half-created.
   */
  const createSubscription = useCallback(
    async (_data: Record<string, unknown>, actions: CreateSubscriptionActions) => {
      const response = await fetch(
        `/api/paypal/subscription?plan=${encodeURIComponent(planId)}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? t.premium.errorGeneric);
      }

      const prefix = `${window.location.origin}${lang === "en" ? "/en" : ""}`;

      const { paypalPlanId, customId } = (await response.json()) as {
        paypalPlanId: string;
        customId: string;
      };

      return actions.subscription.create({
        plan_id: paypalPlanId,
        // Echoed back by PayPal on the confirm fetch and on every webhook.
        custom_id: customId,
        application_context: {
          brand_name: "FaunaTV",
          locale: lang === "en" ? "en-US" : "ar-EG",
          shipping_preference: "NO_SHIPPING",
          user_action: "SUBSCRIBE_NOW",
          // Required by PayPal even though the in-context flow normally
          // returns through onApprove without using them. They are the
          // fallback path when the payer completes in a redirect instead —
          // on a browser that blocks the popup, for instance — and without
          // them that customer lands nowhere.
          return_url: `${prefix}/premium?status=success`,
          cancel_url: `${prefix}/premium`,
        },
      });
    },
    [lang, planId, t]
  );

  const onApprove = useCallback(
    async (data: OnApproveData) => {
      setWorking(true);
      try {
        const response = await fetch("/api/paypal/subscription", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subscriptionID: data.subscriptionID, plan: planId }),
        });

        const body = (await response.json().catch(() => ({}))) as {
          status?: string;
          message?: string;
        };

        if (!response.ok) {
          onError(body.message ?? t.premium.errorGeneric);
          return;
        }

        if (body.status === "active") {
          onPaid();
          return;
        }

        // PayPal accepted the approval but has not finished activating. The
        // webhook will complete it; say so rather than showing a failure for a
        // payment that is going to succeed.
        onError(t.premium.paypalPending);
      } catch {
        onError(t.premium.errorGeneric);
      } finally {
        setWorking(false);
      }
    },
    [onError, onPaid, planId, t]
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
          // Both required for recurring billing — see the note above.
          intent: "subscription",
          vault: true,
          currency: "USD",
          locale: lang === "en" ? "en_US" : "ar_EG",
        }}
      >
        <PayPalButtons
          // Remounts the SDK button when the selected plan changes; without it
          // the button keeps the plan it was first rendered with.
          key={`${planId}-${lang}`}
          style={{ layout: "vertical", shape: "pill", label: "subscribe", height: 48 }}
          disabled={disabled || working}
          createSubscription={createSubscription}
          onApprove={onApprove}
          onError={(error: unknown) => {
            console.error("[paypal] button error", error);
            onError(t.premium.errorGeneric);
          }}
          // Not an error: the customer shut the PayPal window. Saying nothing
          // is right — an error banner for a deliberate cancellation reads as a
          // fault the reader has to understand.
          onCancel={() => setWorking(false)}
        />
      </PayPalScriptProvider>
    </div>
  );
}
