"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/components/consent/ConsentProvider";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import {
  countPageview,
  injectMonetagTag,
  isInjected,
  registerPushWorker,
  recordVignetteShown,
  unregisterPushWorker,
  vignetteAllowedAt,
  IN_PAGE_PUSH,
  IN_PAGE_PUSH_AFTER_MS,
  REQUIRE_CONSENT,
  VIGNETTE,
  VIGNETTE_AFTER_MS,
  VIGNETTE_AFTER_PAGEVIEWS,
} from "@/lib/ads/monetag";

/**
 * The Monetag ad manager. Renders nothing; it decides when — and whether — the
 * two overlay formats and the push service worker are allowed to load.
 *
 * Sits beside AdsLoader in the layout and answers to the same two gates, for
 * the same reasons: a subscriber sees no ads, and a script that has executed
 * cannot be withdrawn, so the only reliable suppression is to never inject it.
 *
 * There was a third gate, and it is currently off. It is the one AdSense does
 * not need: AdSense runs under Google Consent Mode, which lets it serve without
 * cookies until the visitor accepts, whereas Monetag has no equivalent signal —
 * its tags either run and set what they set, or do not run. So consent-gating
 * Monetag meant loading it on `granted` and on nothing less, which in practice
 * meant loading it for the minority who press Accept.
 *
 * `REQUIRE_CONSENT` in lib/ads/monetag.ts now turns that gate off, and the
 * three formats load for every non-subscriber. The reach that buys, and the
 * disclosure debt it creates in the Cookie Policy, are both written up at that
 * constant. Setting it back to `true` restores the old behaviour and needs no
 * edit in this file.
 */

/**
 * When this page load began.
 *
 * Module scope rather than a ref, because the dwell timers must measure how
 * long the visitor has been *here*, not how long this component instance has
 * been mounted. Those diverge the moment a visitor crosses a suppressed route:
 * a per-mount timer would restart on the way in and on the way out, so someone
 * browsing steadily every few seconds would reach ninety seconds of dwell and
 * still never qualify.
 */
const ARRIVED_AT = Date.now();

/**
 * Routes that carry no overlay ads, in either language tree.
 *
 * The auth and checkout screens are the commercial reason: a full-screen
 * interstitial thrown over a payment form does not earn an ad impression, it
 * loses a subscription — and a subscription is worth more than every vignette
 * this visitor would ever see. The legal pages are the other kind of reason.
 * A cookie policy explaining which advertising scripts run on this site should
 * not be read from behind one.
 */
const NO_ADS_ON = [
  "/premium",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/profile",
  "/legal",
];

/** `/ar` is redirected away in next.config.ts, but both are cheap to handle. */
const LANG_PREFIX = /^\/(?:ar|en)(?=\/|$)/;

function adsSuppressedOn(pathname: string): boolean {
  const path = pathname.replace(LANG_PREFIX, "") || "/";
  return NO_ADS_ON.some((route) => path === route || path.startsWith(`${route}/`));
}

export default function MonetagAds() {
  const { ready: premiumReady, status } = usePremiumStatus();
  const consent = useConsent();
  const pathname = usePathname();

  /**
   * A ref, not state. The count is an input to the vignette's timing and never
   * an input to anything rendered — this component renders nothing at all — so
   * putting it in state would buy a re-render of the whole subtree per
   * navigation in exchange for nothing, which is the cascading render the
   * `react-hooks/set-state-in-effect` rule exists to prevent.
   *
   * Effects run in declaration order, so the counting effect below has always
   * written this before the vignette effect reads it.
   */
  const pageviews = useRef(0);

  const isPremium = status.isPremium;
  const consentReady = consent?.ready ?? false;
  const granted = consent?.consent?.advertising === "granted";

  /**
   * The advertising permission, and whether it has been established yet.
   *
   * Both collapse to a constant `true` while `REQUIRE_CONSENT` is off, which is
   * the point: with the gate disabled there is nothing to wait for, so the
   * readiness half has to go too. Waiting on `consentReady` anyway would leave
   * the whole thing hostage to a provider that is no longer consulted — and
   * `useConsent()` returns null outside a ConsentProvider, so `consentReady`
   * would then be false forever and no ad would ever load.
   */
  const consentOk = REQUIRE_CONSENT ? granted : true;
  const consentSettled = REQUIRE_CONSENT ? consentReady : true;

  /**
   * The gates have to have *answered*, not merely be falsy. `premiumReady` is
   * false while auth settles and `consentReady` is false until the browser has
   * been read; treating either of those beats as "no subscription, no consent"
   * is what would flash an interstitial at a subscriber on every hard
   * navigation.
   */
  const settled = premiumReady && consentSettled;
  const eligible = settled && consentOk && !isPremium && !adsSuppressedOn(pathname);

  // Counted for every route, including the suppressed ones. The visitor moving
  // through a suppressed page has still moved through a page, and the vignette
  // trigger is about how far into the site they are — not about which pages
  // happened to carry an ad.
  useEffect(() => {
    pageviews.current = countPageview(pathname);
  }, [pathname]);

  /**
   * The push service worker, registered and unregistered symmetrically.
   *
   * The unregister branch is the important half. A service worker outlives the
   * page that registered it, so a reader who subscribes — or who withdraws
   * consent from the footer, while `REQUIRE_CONSENT` is on — would otherwise
   * keep receiving push ads from a worker no page is willing to register any
   * more. Route suppression is deliberately not consulted: the worker is a
   * site-wide object, and tearing it down and rebuilding it as someone walks
   * past /login would be churn with no one served by it.
   *
   * With the consent gate off, subscribing is the only thing that takes the
   * worker down again. Withdrawing advertising consent no longer does, because
   * granting it was never what put the worker there.
   */
  useEffect(() => {
    if (!settled) return;

    if (isPremium || !consentOk) {
      void unregisterPushWorker();
      return;
    }
    void registerPushWorker();
  }, [settled, isPremium, consentOk]);

  /**
   * In-Page Push, fifteen seconds in.
   *
   * Held back while the document is in fullscreen and injected on the way out
   * instead. That is the one placement problem worth solving in code: the box
   * is rendered by the network at its own coordinates, and the single place on
   * this site where those coordinates are reliably wrong is over a maximised
   * film in LegendVideoTheatre. Everywhere else the site yields to it instead —
   * see the `data-in-page-push` rules in app/globals.css, which lift this site's
   * own bottom-anchored chrome clear of it rather than trying to move it.
   */
  useEffect(() => {
    if (!eligible || isInjected(IN_PAGE_PUSH)) return;

    const attempt = () => {
      if (document.fullscreenElement) return;
      if (injectMonetagTag(IN_PAGE_PUSH)) {
        document.documentElement.dataset.inPagePush = "on";
        document.removeEventListener("fullscreenchange", attempt);
      }
    };

    const remaining = Math.max(0, IN_PAGE_PUSH_AFTER_MS - (Date.now() - ARRIVED_AT));
    const timer = window.setTimeout(() => {
      attempt();
      // Only worth listening once the delay has elapsed — before that the
      // timer is going to re-check anyway.
      if (!isInjected(IN_PAGE_PUSH)) {
        document.addEventListener("fullscreenchange", attempt);
      }
    }, remaining);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("fullscreenchange", attempt);
    };
  }, [eligible]);

  /**
   * Vignette Banner: ninety seconds of dwell or a second page view, whichever
   * arrives first, and then at most once every thirty minutes.
   *
   * The cap is enforced at injection because injection is the only lever this
   * side of the boundary actually holds. Once vignette.min.js is running, how
   * often it chooses to show itself is Monetag's decision, made in Monetag's
   * code — the zone's own frequency setting in their dashboard is the control
   * for that, and it should be set to match. What this guarantees is the
   * stronger half of the promise: a visitor who has seen a vignette in the last
   * half hour does not get the script loaded again at all.
   */
  useEffect(() => {
    if (!eligible || isInjected(VIGNETTE)) return;

    const fire = () => {
      const now = Date.now();
      if (!vignetteAllowedAt(now)) return;
      if (injectMonetagTag(VIGNETTE)) recordVignetteShown(now);
    };

    if (pageviews.current >= VIGNETTE_AFTER_PAGEVIEWS) {
      fire();
      return;
    }

    // `pathname` is in the deps for the page-view trigger, not for the timer:
    // `eligible` alone does not change when moving between two ad-carrying
    // routes, and without a re-run the second page view would go unnoticed
    // until the ninety seconds elapsed anyway. The timer is unaffected by the
    // re-run because its deadline is absolute — measured from ARRIVED_AT, not
    // from whenever this effect last happened to run.
    const remaining = Math.max(0, VIGNETTE_AFTER_MS - (Date.now() - ARRIVED_AT));
    const timer = window.setTimeout(fire, remaining);
    return () => window.clearTimeout(timer);
  }, [eligible, pathname]);

  return null;
}
