"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/auth/useAuth";

/**
 * Quietly repairs a payment that was captured but never activated.
 *
 * ------------------------------------------------------------------
 * Why a client hook triggers a server repair
 * ------------------------------------------------------------------
 * Activation should normally happen twice over before anyone gets here: the
 * webhook, and the reconciliation the result page runs on arrival. This is the
 * third net, for the customer neither of those reached — the one who paid,
 * closed the tab before the redirect, and whose webhook never came. Without
 * it, their money is captured and the only route back is a support request.
 *
 * Mounting it on the two screens where such a person will inevitably end up —
 * their profile, and the pricing page they are about to pay on *again* —
 * means the repair happens exactly when they look, with no link to find.
 *
 * ------------------------------------------------------------------
 * Why this is not expensive
 * ------------------------------------------------------------------
 *   * It runs only for signed-in readers who are not already premium.
 *   * Once per user per tab, guarded at module scope, so re-mounts and
 *     navigation do not repeat it.
 *   * The endpoint's first act is an indexed query for unsettled transactions.
 *     For virtually every reader that returns nothing and no call to Paymob is
 *     made at all.
 *
 * The hook grants nothing by itself. It asks the server to re-check with
 * Paymob; the server decides, and the entitlement is written by the same
 * atomic RPC as always. `onActivated` only re-reads the server's answer.
 */

/** User ids already checked in this tab. */
const attempted = new Set<string>();

export function useRecoverPayments(enabled: boolean, onActivated: () => void) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading || !user || !enabled) return;
    if (attempted.has(user.id)) return;
    attempted.add(user.id);

    let active = true;
    void fetch("/api/premium/reconcile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      cache: "no-store",
      // No transaction id: "check whatever of mine is unsettled".
      body: "{}",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { activated?: boolean } | null) => {
        // Only re-read when something actually changed. A refresh on every
        // profile visit would defeat the point of caching the status at all.
        if (active && body?.activated) onActivated();
      })
      .catch(() => {
        // A failed repair attempt is not something to surface: the reader is
        // not waiting on it, and the next tab will try again.
      });

    return () => {
      active = false;
    };
  }, [user, loading, enabled, onActivated]);
}
