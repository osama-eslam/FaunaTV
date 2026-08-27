"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon, ShieldIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";

/**
 * Paymob's card form, on our own page.
 *
 * ------------------------------------------------------------------
 * How completion is detected, and why not by listening to the iframe
 * ------------------------------------------------------------------
 * The obvious approach is to wait for the frame to tell us it finished. It is
 * also the wrong one, twice over.
 *
 * It does not work: the frame is on `accept.paymob.com`, a different origin, so
 * its URL and contents are unreadable from here. There is nothing to observe.
 *
 * And it must not be trusted if it did: a `postMessage` is sent by whatever is
 * in the frame, and anything that can be spoofed cannot be the thing that
 * decides a customer has paid.
 *
 * So settlement is established the only way it can be — the server asks Paymob
 * directly. `/api/premium/reconcile` re-inquires about *this* transaction over
 * its own authenticated connection and activates it if it genuinely settled.
 * This component polls that, and a `postMessage` from Paymob's origin is used
 * purely as an accelerator: it triggers an immediate poll instead of waiting
 * for the next tick. A forged message therefore buys an attacker one extra
 * server check that answers "not paid".
 *
 * ------------------------------------------------------------------
 * Closing
 * ------------------------------------------------------------------
 * Closing the dialog abandons the attempt, it does not cancel the payment —
 * a card authorised seconds before the customer clicked away is still
 * authorised, and the webhook will still activate it. The confirmation copy
 * says so rather than implying a close button can undo a charge.
 */

/** How often to ask the server whether this payment has settled. */
const POLL_INTERVAL_MS = 3000;

/**
 * Give up polling after this long. The payment is not abandoned — the webhook
 * and `/premium/result` both still settle it — this only stops an indefinite
 * timer on a tab someone left open.
 */
const POLL_TIMEOUT_MS = 15 * 60 * 1000;

const PAYMOB_ORIGIN = "https://accept.paymob.com";

export default function PaymobCardModal({
  iframeUrl,
  transactionId,
  amountLabel,
  onClose,
  onPaid,
}: {
  iframeUrl: string;
  transactionId: string;
  /** The exact charge, restated above the form. */
  amountLabel: string;
  onClose: () => void;
  onPaid: () => void;
}) {
  const t = useT();
  const [frameLoaded, setFrameLoaded] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Held in a ref so the polling effect never restarts when it changes — a
  // restarted interval would reset the elapsed-time budget on every render.
  const settledRef = useRef(false);
  const onPaidRef = useRef(onPaid);

  // Kept current in an effect rather than assigned during render: a ref
  // written while rendering is a mutation React has not committed yet, and in
  // a concurrent render it can be discarded or applied twice.
  useEffect(() => {
    onPaidRef.current = onPaid;
  }, [onPaid]);

  /**
   * Asks the server whether this transaction has settled.
   *
   * Returns true once it has, so callers can stop. Any failure is swallowed
   * deliberately: a dropped poll is not evidence of anything, and showing an
   * error over a payment form that may be seconds from succeeding would be
   * worse than silence.
   */
  const checkSettled = useCallback(async (): Promise<boolean> => {
    if (settledRef.current) return true;
    try {
      const response = await fetch("/api/premium/reconcile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactionId }),
      });
      if (!response.ok) return false;

      const body = (await response.json()) as { status?: string | null };
      if (body.status === "paid") {
        settledRef.current = true;
        onPaidRef.current();
        return true;
      }
    } catch {
      // Offline, or the request was cut short by the page unloading.
    }
    return false;
  }, [transactionId]);

  // ---- Poll for settlement -------------------------------------------
  useEffect(() => {
    const startedAt = Date.now();
    let cancelled = false;

    const timer = setInterval(() => {
      if (cancelled) return;
      if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
        clearInterval(timer);
        return;
      }
      void checkSettled();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [checkSettled]);

  // ---- Paymob's own message, as an accelerator only -------------------
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      // Origin is checked first and the payload is never read. This listener
      // grants nothing; it only asks the server to look sooner.
      if (event.origin !== PAYMOB_ORIGIN) return;
      void checkSettled();
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [checkSettled]);

  // ---- Dialog behaviour ------------------------------------------------
  useEffect(() => {
    // Focus moves into the dialog so a keyboard user is not left behind on the
    // page underneath, which is still in the document.
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }

      // A minimal focus trap. Without it, Tab walks out of the dialog and into
      // the page behind — which, with a payment form open, means a keyboard
      // user can silently end up typing into the wrong document.
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6"
      role="presentation"
    >
      {/* Backdrop. A button rather than a div with onClick so it is reachable
          and announced — but labelled, because "close" is the whole of what it
          does and a screen reader should not meet an unnamed control. */}
      <button
        type="button"
        aria-label={t.premium.payClose}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/80 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="paymob-modal-title"
        className="relative flex h-full w-full flex-col overflow-hidden bg-background shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] sm:h-auto sm:max-h-[92vh] sm:w-full sm:max-w-[520px] sm:rounded-[24px] sm:border sm:border-white/12"
      >
        {/* ---- Header ---- */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <h2
              id="paymob-modal-title"
              className="font-heading text-[16px] font-black text-white"
            >
              {t.premium.payTitle}
            </h2>
            <p className="mt-1 truncate text-[12.5px] text-neutral-400">
              {t.premium.chargedNotice(amountLabel)}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.premium.payClose}
            className="-me-1 shrink-0 rounded-full border border-white/12 p-2 text-neutral-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* ---- The form ---- */}
        <div className="relative flex-1 bg-white sm:min-h-[560px]">
          {!frameLoaded && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-background"
              role="status"
            >
              <span className="text-[13px] text-neutral-400">
                {t.premium.payLoading}
              </span>
            </div>
          )}

          <iframe
            src={iframeUrl}
            title={t.premium.payTitle}
            onLoad={() => setFrameLoaded(true)}
            className="h-full min-h-[560px] w-full border-0"
            // The card form needs forms and scripts; everything else stays
            // off. `allow-same-origin` is required for Paymob's own session
            // and is safe here precisely because the frame is a *different*
            // origin — it grants the frame its own origin, not ours.
            sandbox="allow-forms allow-scripts allow-same-origin allow-top-navigation-by-user-activation allow-popups"
            allow="payment"
          />
        </div>

        {/* ---- Footer ---- */}
        <div className="border-t border-white/[0.08] px-5 py-3.5">
          <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-neutral-500">
            <ShieldIcon className="mt-[2px] h-3.5 w-3.5 shrink-0 text-neutral-600" />
            {t.premium.secureNote}
          </p>
        </div>
      </div>
    </div>
  );
}
