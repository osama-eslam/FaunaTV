/**
 * Monetag — the second ad network, alongside AdSense.
 *
 * Three products, three separate origins, loaded two different ways.
 *
 * The two display tags are declared as literal <script> elements in the <head>
 * of app/[lang]/layout.tsx. Only the zone ids and srcs live here, so that the
 * CSP entries in next.config.ts, the ads.txt notes and the markup all name the
 * same values from one place. Nothing in this module injects them.
 *
 * That arrangement replaced a timed client-side injector, and the reason is
 * worth keeping: Monetag support require the tag "between <head> and </head>
 * tags", and their crawler reads the raw HTML response without running any
 * JavaScript. A script the browser creates from an effect does not exist as far
 * as that crawler is concerned — and neither does one emitted by next/script's
 * `beforeInteractive` strategy, which in the App Router ships a
 * `self.__next_s.push([...])` payload in <body> rather than a script element.
 * The full account is in the head comment of the layout.
 *
 * What that cost: the dwell timers, the vignette frequency cap and the
 * suppressed-route list all gated injection, and there is no injection left to
 * gate. Frequency is now the zone's own setting in the Monetag dashboard, which
 * is where it always had the final say. Recover the deleted code from git if
 * the head placement is ever traded back.
 *
 * The push service worker below is the exception and stays client-side: a
 * worker outlives the page that registered it, so a subscriber has to be able
 * to take it down again.
 *
 * Nothing here reads or writes a cookie.
 */

export type MonetagTag = {
  /** Monetag's zone id. Goes on the script element as `data-zone`. */
  zone: string;
  src: string;
};

/**
 * In-Page Push — a floating notification-style box the network renders itself.
 * Requires no placeholder element in the page.
 */
export const IN_PAGE_PUSH: MonetagTag = {
  zone: "11591688",
  src: "https://nap5k.com/tag.min.js",
};

/** Vignette Banner — a full-screen interstitial, shown between page views. */
export const VIGNETTE: MonetagTag = {
  zone: "11591679",
  src: "https://n6wxm.com/vignette.min.js",
};

/**
 * The push-notification worker stub in public/sw.js (zone 11591453). Served
 * from the domain root so its scope covers the whole site, which is what the
 * network requires.
 */
export const PUSH_WORKER_URL = "/sw.js";

/* ------------------------------------------------------------------ */
/* Switches                                                            */
/* ------------------------------------------------------------------ */

/**
 * Whether the push service worker waits for an explicit
 * `advertising: "granted"` before registering.
 *
 * **Currently false.** The worker registers for every non-subscriber
 * regardless of what the cookie banner has or has not been told.
 *
 * Its reach is now narrower than the name suggests. It used to govern all
 * three products; the two display tags in the layout's <head> are static markup
 * and answer to nothing, so this reaches only the worker. Setting it back to
 * `true` restores the consent gate on that one, with no other edit anywhere.
 *
 * The disclosure debt this creates is now larger than this constant, and
 * flipping it back no longer clears it. Monetag has no Consent Mode equivalent
 * — its tags either run and set what they set, or do not run — and the two
 * display tags in the layout's <head> now run for every visitor, before the
 * cookie banner has been shown, with no switch anywhere that stops them. The
 * Cookie Policy (lib/legal/documents/cookies.ts, section 4) describes only
 * AdSense and only under "your consent required", so it does not describe what
 * this site actually does. It needs a Monetag entry regardless of this value.
 */
export const REQUIRE_CONSENT: boolean = false;

/* ------------------------------------------------------------------ */
/* Push service worker                                                 */
/* ------------------------------------------------------------------ */

/**
 * Registers public/sw.js.
 *
 * Registration on its own shows the visitor nothing and prompts for nothing —
 * the notification permission prompt is raised later, by the network's own
 * imported worker code, and only in response to an interaction. So this is safe
 * to call as soon as the visitor qualifies.
 *
 * Failure is swallowed on purpose. A service worker is unavailable in private
 * windows, on insecure origins, and under some enterprise policies; none of
 * those is a fault on this site's side and none should reach the console as an
 * unhandled rejection.
 */
export async function registerPushWorker(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register(PUSH_WORKER_URL);
  } catch {
    /* unavailable in this context */
  }
}

/**
 * Removes the push worker again — for a visitor who has since subscribed, or
 * who has withdrawn advertising consent.
 *
 * Unregistering is what actually stops the ads: a service worker outlives the
 * page that registered it, so simply declining to register on later visits
 * would leave a paying subscriber receiving push ads indefinitely.
 *
 * Matched by script URL rather than by scope. Both resolve to the same
 * registration today, but this site may well want a worker of its own later
 * (app/manifest.ts is already a complete PWA manifest), and a scope match would
 * quietly take that one down too.
 */
export async function unregisterPushWorker(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    const target = new URL(PUSH_WORKER_URL, window.location.origin).href;

    await Promise.all(
      registrations
        .filter((registration) => {
          const worker =
            registration.active ?? registration.waiting ?? registration.installing;
          return worker?.scriptURL === target;
        })
        .map((registration) => registration.unregister())
    );
  } catch {
    /* unavailable in this context */
  }
}
