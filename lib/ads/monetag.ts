/**
 * Monetag — the second ad network, alongside AdSense.
 *
 * Three products, three separate origins, and one arrangement that has to
 * satisfy two parties who want opposite things.
 *
 * Monetag want the tag in the served HTML: support are explicit that it belongs
 * "between <head> and </head> tags", and their crawler reads the raw response
 * without running any JavaScript, so a script the browser creates later does
 * not exist as far as they are concerned. (Nor does one emitted by
 * next/script's `beforeInteractive` strategy, which in the App Router ships a
 * `self.__next_s.push([...])` payload in <body> — the full account is in the
 * head comment of app/[lang]/layout.tsx.)
 *
 * A paying subscriber wants no ads. And a tag in a static shell cannot be
 * conditional: this site prerenders every route, and giving the root layout a
 * session read to decide would opt the whole site out of static generation.
 *
 * Both are satisfied by holding rather than by omitting. The two tags are real
 * <script> elements in <head> — present in View Source, on every page, exactly
 * as the network asked. A blocking inline guard directly above them
 * (HEAD_GUARD_SOURCE) removes them as the parser inserts them and keeps their
 * src and zone in memory; `releaseHeldTags()` then puts them back, from the
 * browser, once the server has confirmed the visitor is not a subscriber.
 *
 * The load-bearing detail is that removing a parser-inserted script before its
 * fetch resolves genuinely prevents execution, and that this holds only while
 * the guard is observing *before* the tag is inserted. Both halves were
 * measured in headless Chrome against the real emitted markup, cold and with a
 * warm HTTP cache:
 *
 *   guard above the tags   held 2, released 0 → neither script ran
 *   guard below the tags   held 2, released 0 → BOTH SCRIPTS RAN ANYWAY
 *
 * The second row is the trap. A guard that finds an already-inserted element
 * and removes it looks like it worked — the node is gone from the DOM — and
 * the script executes regardless, because by then the fetch has resolved and
 * execution is already queued. Nothing on the page says so. Order is the whole
 * mechanism, not a detail of it.
 *
 * Which is why the two tags in the layout carry `defer` and not `async`, and
 * why that must not be "tidied" back: React 19 hoists <script async src> into
 * the head in its own order and put both tags *above* the guard, silently
 * producing the second row. `defer` is not hoisted, so the tags stay where
 * they are written — directly below the guard — and are still ordinary
 * <script src> elements in <head> as far as the crawler is concerned.
 *
 * What this buys back: the premium gate is exact rather than best-effort, with
 * no flash to hide and nothing to unwind, because for a subscriber the tag is
 * never executed at all. It reverts by itself — the moment /api/premium/status
 * stops saying `isPremium`, the tags are released like any other visitor's.
 *
 * The push service worker is the third product and is unrelated to all of the
 * above: it has no tag in the HTML, and it stays client-side because a worker
 * outlives the page that registered it and a subscriber has to be able to take
 * it down again.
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
/* Holding the head tags, and releasing them                           */
/* ------------------------------------------------------------------ */

/**
 * Marks the two script elements in <head> as ours.
 *
 * The guard matches on this rather than on the srcs because the srcs are the
 * network's to rotate, and a guard that stopped matching would fail in the
 * expensive direction: every subscriber would start seeing ads, silently, with
 * nothing on the page to say why.
 */
export const TAG_MARKER = "monetag";

/** Where the guard parks what it removed, for `releaseHeldTags()` to find. */
const HELD_GLOBAL = "__faunaHeldAdTags";

/** The number of tags the guard should expect, so it can stop observing. */
const HELD_COUNT = 2;

type HeldTag = { src: string | null; zone: string | null };

declare global {
  interface Window {
    [HELD_GLOBAL]?: HeldTag[];
  }
}

/**
 * The inline guard, as source text for a blocking <script> in <head>.
 *
 * Emitted directly above the two tags it holds, and it has to stay there. A
 * MutationObserver only reports nodes inserted after `observe()` is called, so
 * a guard placed below the tags sees nothing — and catching them afterwards
 * with a querySelectorAll sweep does not work either: removing an element whose
 * fetch has already resolved does not stop it executing. Measured, both ways;
 * see the module header.
 *
 * `src` is cleared before the node is detached. Detaching alone is what stops
 * execution, but a src left on the element is a request the preload scanner may
 * already have started, and clearing it costs nothing.
 *
 * Everything is wrapped in try/catch, and the failure direction is deliberate:
 * if the guard throws, the tags stay in the document and execute normally, so
 * the site shows ads to everyone rather than to no one. A subscriber seeing an
 * ad is a complaint; every visitor seeing none is the whole month's revenue.
 *
 * Written as ES5 in a string because this runs before anything is hydrated,
 * before any bundle is fetched, and must parse in whatever the visitor brought.
 */
export const HEAD_GUARD_SOURCE = `(function(){try{
var h=window.${HELD_GLOBAL}=[];
var o=new MutationObserver(function(recs){
for(var i=0;i<recs.length;i++){var a=recs[i].addedNodes;
for(var j=0;j<a.length;j++){var n=a[j];
if(n.nodeType!==1||n.tagName!=='SCRIPT')continue;
if(n.getAttribute('data-ad-network')!=='${TAG_MARKER}')continue;
h.push({src:n.getAttribute('src'),zone:n.getAttribute('data-zone')});
n.removeAttribute('src');
if(n.parentNode)n.parentNode.removeChild(n);
if(h.length>=${HELD_COUNT})o.disconnect();}}});
o.observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',function(){o.disconnect();});
}catch(e){}})();`;

/**
 * Released tags, by src. Module scope rather than a ref, for the reason the
 * previous injector recorded and which has not changed: these scripts cannot
 * be withdrawn once they have executed, so the only real protection against a
 * double load is to never make the second one, and a ref would reset on
 * remount.
 */
const released = new Set<string>();

/**
 * Puts the held tags back into the document, restoring src and data-zone.
 *
 * Returns the number released, which is zero on every call after the first and
 * zero when the guard never ran (JavaScript disabled, or the guard threw). The
 * no-guard case needs no fallback: if the guard did not run, the tags were
 * never removed and are already executing.
 *
 * Appended to <body> rather than <head>. Position in the document is what the
 * crawler reads, and it has already read it; for the browser the two are
 * equivalent, and <body> is where the network's own snippet puts it.
 */
export function releaseHeldTags(): number {
  if (typeof document === "undefined") return 0;

  const held = window[HELD_GLOBAL];
  if (!held || held.length === 0) return 0;

  let count = 0;
  for (const tag of held) {
    if (!tag.src || released.has(tag.src)) continue;
    released.add(tag.src);

    const script = document.createElement("script");
    script.async = true;
    // Set before append: the vendor's own snippet appends first and assigns
    // after, which is a race it survives only because assignment is
    // synchronous. There is no reason to copy that ordering.
    script.dataset.adNetwork = TAG_MARKER;
    if (tag.zone) script.dataset.zone = tag.zone;
    script.setAttribute("data-cfasync", "false");
    script.src = tag.src;
    (document.body ?? document.documentElement).appendChild(script);
    count += 1;
  }

  // Emptied so a second call cannot re-append, and so the srcs are not left
  // sitting on a global for anything else to read.
  held.length = 0;
  return count;
}

/** True once anything has been released in this page load. */
export function hasReleased(): boolean {
  return released.size > 0;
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
