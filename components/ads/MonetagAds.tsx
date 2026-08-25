"use client";

import { useEffect } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import {
  registerPushWorker,
  releaseHeldTags,
  unregisterPushWorker,
  REQUIRE_CONSENT,
} from "@/lib/ads/monetag";

/**
 * The Monetag gate. Renders nothing.
 *
 * Two jobs, and they answer to the same question from opposite sides.
 *
 * The display tags are already in the document — real <script> elements in
 * <head>, which is what Monetag require and what their crawler reads. The
 * inline guard above them removed them before they could execute, so nothing
 * has run yet. This component is what puts them back, and it does so only once
 * the server has said the visitor is not a subscriber. A subscriber's browser
 * therefore never executes the tags at all: there is no ad to hide, no flash to
 * cover, and nothing that has to be unwound. See lib/ads/monetag.ts.
 *
 * The push service worker runs the other way round. It has no tag in the HTML,
 * so the default is off and registering is the positive act — but a worker
 * outlives the page that registered it, so declining to register on later
 * visits does not undo an existing registration. Only unregistering does, which
 * is why that half has to run on both edges.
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
   * false forever and nothing would ever load.
   */
  const consentOk = REQUIRE_CONSENT ? granted : true;
  const consentSettled = REQUIRE_CONSENT ? consentReady : true;

  /**
   * The gates have to have *answered*, not merely be falsy. `premiumReady` is
   * false while auth settles, and treating that beat as "no subscription" is
   * exactly what would release the tags to a subscriber on every hard
   * navigation — the one mistake this whole arrangement exists to prevent.
   *
   * A signed-out visitor is not made to wait for a round trip: being signed out
   * is already a complete answer and usePremiumStatus reports `ready` for it
   * during render, so most traffic releases on the first commit after
   * hydration.
   */
  const settled = premiumReady && consentSettled;

  /**
   * Release, once.
   *
   * There is no path back. `releaseHeldTags()` empties the held list and
   * refuses a second append, which matters for the case this cannot otherwise
   * handle: someone who subscribes in this tab. Their ads were released before
   * they paid and an executed tag cannot be recalled, so they keep whatever is
   * on screen until the next page load — which will hold the tags and never
   * release them. Refunding a stale impression is not worth a forced reload.
   */
  useEffect(() => {
    if (!settled || isPremium || !consentOk) return;

    if (releaseHeldTags() > 0) {
      // Lifts this site's bottom-anchored chrome clear of the In-Page Push box.
      // Set here rather than in the static shell so a subscriber is not given
      // 9rem of reserved space for an ad that is never coming. The rules are in
      // app/globals.css.
      document.documentElement.dataset.inPagePush = "on";
    }
  }, [settled, isPremium, consentOk]);

  /**
   * The push worker, registered and unregistered symmetrically.
   *
   * Route suppression is deliberately not consulted: the worker is a site-wide
   * object, and tearing it down and rebuilding it as someone walks past /login
   * would be churn with no one served by it.
   */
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
