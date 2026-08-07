import { readConsent, writeConsent, clearConsent, type ConsentDecision, type ConsentRecord } from "./consent";

/**
 * The consent decision as an external store, read through
 * `useSyncExternalStore`.
 *
 * The obvious implementation — read localStorage in an effect and setState —
 * is what React now explicitly warns against, and it is also subtly wrong: it
 * renders once with "no decision", which is the state that shows the banner.
 * Every returning visitor who had already accepted would see it flash.
 *
 * Modelling it as a store fixes both. The snapshot carries an explicit
 * `unknown` status that the server and the hydration pass both see, so nothing
 * consent-dependent renders until the real value is known — and React swaps in
 * the client snapshot itself, with no effect and no cascading render.
 *
 * Same shape as the warm-feed store in lib/useHomeFeed.ts.
 */

export type ConsentSnapshot =
  /** Before the browser has been read — server render and hydration. */
  | { status: "unknown" }
  /** Read, and the visitor has not decided (or their decision expired). */
  | { status: "undecided" }
  | { status: "decided"; record: ConsentRecord };

const UNKNOWN: ConsentSnapshot = { status: "unknown" };
const UNDECIDED: ConsentSnapshot = { status: "undecided" };

let snapshot: ConsentSnapshot = UNKNOWN;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

/**
 * Snapshots are cached module-level and only ever replaced by a new object
 * when the value actually changes. `useSyncExternalStore` compares by
 * reference and will loop forever if handed a fresh object each call.
 */
function set(next: ConsentSnapshot) {
  snapshot = next;
  emit();
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getConsentSnapshot(): ConsentSnapshot {
  // Lazily promoted out of `unknown` on the first client read. Doing this here
  // rather than at module scope keeps the module import-safe on the server.
  if (snapshot.status === "unknown" && typeof window !== "undefined") {
    const stored = readConsent();
    snapshot = stored ? { status: "decided", record: stored } : UNDECIDED;
  }
  return snapshot;
}

/** Always `unknown` — the server cannot know, and must not guess. */
export function getConsentServerSnapshot(): ConsentSnapshot {
  return UNKNOWN;
}

export function decideConsent(advertising: ConsentDecision): ConsentRecord {
  const record = writeConsent(advertising);
  set({ status: "decided", record });
  return record;
}

export function resetConsent(): void {
  clearConsent();
  set(UNDECIDED);
}
