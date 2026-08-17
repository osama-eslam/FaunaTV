/**
 * Monetag — the second ad network, alongside AdSense.
 *
 * Three products, three separate origins, and each one is loaded on its own
 * terms rather than all at once on first paint. This module holds the rules;
 * components/ads/MonetagAds.tsx holds the clock that applies them.
 *
 * The governing constraint is that these are *overlay* formats. AdSense units
 * sit in the page flow and can be ignored; a vignette covers the screen and a
 * push box floats over it. Loading either one the moment a visitor arrives is
 * the single most reliable way to make them leave, and a visitor who leaves
 * earns nothing. Everything below is timing and suppression, and all of it
 * exists to protect the impression rather than to ration it.
 *
 * Nothing here reads or writes a cookie. The three keys used are localStorage
 * and sessionStorage, first-party, and hold a timestamp and a counter — the
 * same choice and the same reasoning as lib/consent/consent.ts.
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
 * Whether the three Monetag products wait for an explicit
 * `advertising: "granted"` before loading.
 *
 * **Currently false.** The formats load for every non-subscriber regardless of
 * what the cookie banner has or has not been told.
 *
 * This is the constant the header comment in components/ads/MonetagAds.tsx
 * always described, now flipped. Setting it back to `true` restores the
 * consent-gated behaviour with no other edit anywhere.
 *
 * What flipping it costs, recorded here because the reason is not visible from
 * the call site: Monetag has no Consent Mode equivalent — its tags either run
 * and set what they set, or do not run — so with this false, a third-party
 * network establishes storage on an EU/UK visitor's device before that visitor
 * has accepted anything. The Cookie Policy (lib/legal/documents/cookies.ts,
 * section 4) currently describes only AdSense and only under "your consent
 * required", so it does not yet describe what this site actually does. That
 * document needs a Monetag entry for as long as this stays false.
 */
export const REQUIRE_CONSENT: boolean = false;

/**
 * Short delays for testing, so a format can be seen without sitting on a page
 * for a minute and a half.
 *
 * **Set this back to false before this is considered shipped.** The production
 * numbers are the right-hand side of each pair below and are the ones the
 * reasoning in this file is written about; the testing numbers are short enough
 * that a real visitor would meet an overlay while still reading the first
 * screen, which is the behaviour that makes people leave.
 */
const FAST_TIMERS: boolean = false;

/* ------------------------------------------------------------------ */
/* Timing                                                              */
/* ------------------------------------------------------------------ */

/**
 * The vignette becomes eligible at ninety seconds *or* on the second page
 * view, whichever lands first — not both. Ninety seconds is roughly the point
 * where a visitor has committed to reading; a second page view says the same
 * thing faster and more reliably, so whoever gets there first wins.
 */
export const VIGNETTE_AFTER_MS = FAST_TIMERS ? 8_000 : 90_000;
export const VIGNETTE_AFTER_PAGEVIEWS = 2;

/**
 * Half an hour between vignettes for the same visitor.
 *
 * Shortened for testing too, and it has to be: at the production value the
 * first vignette is followed by thirty minutes of nothing, which is
 * indistinguishable from the thing being broken. Clearing `wl:ads:vignette`
 * from localStorage resets the cap by hand.
 */
export const VIGNETTE_MIN_GAP_MS = FAST_TIMERS ? 60_000 : 30 * 60 * 1000;

/**
 * In-Page Push waits fifteen seconds after mount. Short enough to catch almost
 * everyone who stays, long enough that a bounce never sees it — and, more to
 * the point, long enough to stay clear of first paint and of the Largest
 * Contentful Paint measurement that a third-party script landing early would
 * otherwise spoil.
 */
export const IN_PAGE_PUSH_AFTER_MS = FAST_TIMERS ? 3_000 : 15_000;

/* ------------------------------------------------------------------ */
/* Script injection                                                    */
/* ------------------------------------------------------------------ */

/**
 * Injected tags, by src.
 *
 * Module scope, deliberately. These scripts cannot be withdrawn once they have
 * executed — the network has already installed its own listeners and DOM by
 * then — so the only meaningful protection against a double load is to never
 * make the second one. A `useRef` would reset on remount; this does not.
 */
const injected = new Set<string>();

export function isInjected(tag: MonetagTag): boolean {
  return injected.has(tag.src);
}

/**
 * Injects one Monetag tag, reproducing what the network's own snippet does:
 * create a script, set `data-zone`, set `src`, append to `<body>` (falling back
 * to `<html>` before body exists).
 *
 * Written out rather than pasted as the vendor's one-liner because that
 * one-liner appends the element *before* setting its attributes, which is a
 * race the vendor gets away with only because assignment is synchronous. The
 * order here is the safe one, and it can carry a `data-*` marker of our own so
 * the element is identifiable in the DOM inspector.
 *
 * Returns false when the tag was already injected.
 */
export function injectMonetagTag(tag: MonetagTag): boolean {
  if (typeof document === "undefined") return false;
  if (injected.has(tag.src)) return false;
  injected.add(tag.src);

  const script = document.createElement("script");
  script.dataset.zone = tag.zone;
  script.dataset.adNetwork = "monetag";
  script.async = true;
  script.src = tag.src;
  (document.body ?? document.documentElement).appendChild(script);
  return true;
}

/* ------------------------------------------------------------------ */
/* Vignette frequency cap                                              */
/* ------------------------------------------------------------------ */

const VIGNETTE_KEY = "wl:ads:vignette";
const VIGNETTE_RECORD_VERSION = 1;

type VignetteRecord = { shownAt: number; version: number };

/**
 * True when enough time has passed since the last vignette.
 *
 * Every failure path returns true — unreadable storage, malformed record, an
 * older version. The cap is a courtesy to the visitor, not a security control,
 * and a visitor whose browser blocks localStorage (Safari private mode, a
 * locked-down enterprise profile) should still get a working site rather than
 * be silently excluded from every ad on it.
 *
 * A timestamp in the future is treated as expired rather than as a very long
 * block: that is what a clock change or a timezone-confused device looks like,
 * and the alternative is a visitor who never sees another vignette again.
 */
export function vignetteAllowedAt(now: number): boolean {
  const record = readVignetteRecord();
  if (!record) return true;
  if (record.shownAt > now) return true;
  return now - record.shownAt >= VIGNETTE_MIN_GAP_MS;
}

export function recordVignetteShown(now: number): void {
  const record: VignetteRecord = { shownAt: now, version: VIGNETTE_RECORD_VERSION };
  try {
    window.localStorage.setItem(VIGNETTE_KEY, JSON.stringify(record));
  } catch {
    // Storage unavailable. The cap is lost across reloads; within this page
    // load the injection guard above still holds.
  }
}

function readVignetteRecord(): VignetteRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(VIGNETTE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<VignetteRecord>;
    if (parsed.version !== VIGNETTE_RECORD_VERSION) return null;
    if (typeof parsed.shownAt !== "number" || !Number.isFinite(parsed.shownAt)) return null;

    return { shownAt: parsed.shownAt, version: VIGNETTE_RECORD_VERSION };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Page-view counter                                                   */
/* ------------------------------------------------------------------ */

const PAGEVIEW_KEY = "wl:ads:pageviews";

type PageviewRecord = { path: string; count: number };

/**
 * Counts distinct pages seen in this tab and returns the running total.
 *
 * sessionStorage rather than a React ref because not every navigation on this
 * site is a client-side one — a link into a new route tree, a hard reload, a
 * return from checkout all reset component state, and a counter that resets
 * with it would mean the "second page view" trigger never fires for anyone who
 * navigates that way.
 *
 * Idempotent per path: calling it twice for the same pathname counts once.
 * That is what makes it safe against React's development double-invoked
 * effects, and against the same path being re-rendered for any other reason.
 */
export function countPageview(path: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.sessionStorage.getItem(PAGEVIEW_KEY);
    const previous = raw ? (JSON.parse(raw) as Partial<PageviewRecord>) : null;
    const count = typeof previous?.count === "number" && Number.isFinite(previous.count)
      ? previous.count
      : 0;

    if (previous?.path === path) return count;

    const next: PageviewRecord = { path, count: count + 1 };
    window.sessionStorage.setItem(PAGEVIEW_KEY, JSON.stringify(next));
    return next.count;
  } catch {
    // No storage. Fall back to "this is the first page", which leaves the
    // ninety-second timer as the only route to a vignette. That is the
    // conservative direction and it still converts.
    return 1;
  }
}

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
