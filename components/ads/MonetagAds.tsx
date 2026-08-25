"use client";

import { useEffect } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import {
  registerPushWorker,
  unregisterPushWorker,
  REQUIRE_CONSENT,
} from "@/lib/ads/monetag";

/**
 * The Monetag push service worker, registered and unregistered symmetrically.
 * Renders nothing.
 *
 * This file used to be the whole Monetag manager: it injected tag.min.js and
 * vignette.min.js from effects, on dwell timers, behind a premium check and a
 * suppressed-route list. All of that is gone, and the reason is in the head of
 * app/[lang]/layout.tsx — Monetag requires those two tags to be literal
 * <script> elements between <head> and </head> in the server HTML, because
 * their crawler reads the raw response and never runs JavaScript. A tag in the
 * static shell cannot be conditional, so the gates went with it.
 *
 * What survives here is the one product that has to stay client-side. A
 * service worker outlives the page that registered it: a reader who subscribes
 * would otherwise keep receiving push ads from a worker no page is willing to
 * register any more. Declining to register on later visits does not undo an
 * existing registration — only unregistering does — so this has to run, and it
 * has to run on both edges.
 *
 * Route suppression is deliberately not consulted, as before: the worker is a
 * site-wide object, and tearing it down and rebuilding it as someone walks
 * past /login would be churn with no one served by it.
 */
export default function MonetagAds() {
  const { ready: premiumReady, status } = usePremiumStatus();
  const consent = useConsent();

  const isPremium = status.isPremium;
  const granted = consent?.consent?.advertising === "granted";
  const consentReady = consent?.ready ?? false;

  /**
   * The advertising permission, and whether it has been established yet.
   *
   * Both collapse to a constant `true` while `REQUIRE_CONSENT` is off, which is
   * the point: with the gate disabled there is nothing to wait for, so the
   * readiness half has to go too. Waiting on `consentReady` anyway would leave
   * this hostage to a provider that is no longer consulted — and `useConsent()`
   * returns null outside a ConsentProvider, so `consentReady` would then be
   * false forever and the worker would never register.
   */
  const consentOk = REQUIRE_CONSENT ? granted : true;
  const consentSettled = REQUIRE_CONSENT ? consentReady : true;

  /**
   * The gates have to have *answered*, not merely be falsy. `premiumReady` is
   * false while auth settles; treating that beat as "no subscription" is what
   * would register the worker for a subscriber on every hard navigation, only
   * to unregister it a moment later.
   */
  const settled = premiumReady && consentSettled;

  useEffect(() => {
    if (!settled) return;

    if (isPremium || !consentOk) {
      void unregisterPushWorker();
      return;
    }
    void registerPushWorker();
  }, [settled, isPremium, consentOk]);

  return null;
}
