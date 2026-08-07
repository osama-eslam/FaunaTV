/**
 * Cookie-consent state, and the bridge to Google Consent Mode v2.
 *
 * The design commitment this file implements — and that [[cookies]] promises
 * the reader — is that advertising storage is **denied by default**. AdSense
 * still loads and ads still serve, but until the visitor accepts, Google sets
 * no advertising cookie and sends no advertising identifier. That is what
 * makes it lawful to show ads in the EU/UK before consent, and it is why the
 * default signal has to be in the document head before the AdSense tag runs
 * (see the beforeInteractive script in app/[lang]/layout.tsx).
 *
 * Deliberately localStorage, not a cookie: a consent record kept in a cookie
 * is itself a cookie needing a legal basis, and it would be sent on every
 * single request for no reason. It only ever needs to be read in the browser.
 */

export type ConsentDecision = "granted" | "denied";

export type ConsentRecord = {
  advertising: ConsentDecision;
  /** ISO timestamp — proof of when consent was given, and the basis for expiry. */
  decidedAt: string;
  /**
   * Bumped when the categories or their meaning change materially. A stored
   * record from an older version is treated as absent, so the visitor is
   * asked again rather than being held to a decision about different terms.
   */
  version: number;
};

export const CONSENT_STORAGE_KEY = "wl:consent";
export const CONSENT_VERSION = 1;

/**
 * Twelve months. Long enough not to nag, short enough that consent stays
 * meaningful — and it matches the lifetime published in the Cookie Policy.
 */
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

/** Google Consent Mode's signal names, as the gtag stub expects them. */
type ConsentSignals = {
  ad_storage: ConsentDecision;
  ad_user_data: ConsentDecision;
  ad_personalization: ConsentDecision;
  analytics_storage: ConsentDecision;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function signalsFor(advertising: ConsentDecision): ConsentSignals {
  return {
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: advertising,
    // Always denied: our analytics use no cookie and no persistent storage, so
    // there is nothing here for Google's analytics signal to govern. Sending
    // 'granted' would claim a permission we neither need nor use.
    analytics_storage: "denied",
  };
}

/**
 * Reads the stored decision, treating an expired, malformed or
 * older-version record as no decision at all.
 *
 * Every failure path returns null rather than throwing: this runs during the
 * first client render, and a visitor with localStorage disabled (Safari
 * private mode, locked-down enterprise profile) must still get a working site
 * — they simply get asked each session.
 */
export function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (parsed.advertising !== "granted" && parsed.advertising !== "denied") return null;
    if (typeof parsed.decidedAt !== "string") return null;

    const age = Date.now() - new Date(parsed.decidedAt).getTime();
    if (!Number.isFinite(age) || age > CONSENT_MAX_AGE_MS) return null;

    return {
      advertising: parsed.advertising,
      decidedAt: parsed.decidedAt,
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function writeConsent(advertising: ConsentDecision): ConsentRecord {
  const record: ConsentRecord = {
    advertising,
    decidedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage unavailable. The decision still applies to this page view via
    // the in-memory provider state; it simply will not survive a reload.
  }
  return record;
}

export function clearConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    /* nothing to do */
  }
}

/**
 * Pushes a decision to Google Consent Mode.
 *
 * Safe to call before the gtag stub exists: the stub is installed by a
 * beforeInteractive script, but if anything prevented that from running we
 * create the queue ourselves so the signal is not silently dropped — the
 * failure mode of a lost 'update' is ads behaving as if consent were never
 * granted, which is the safe direction but still wrong.
 */
export function applyConsent(advertising: ConsentDecision): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  const gtag =
    window.gtag ??
    ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    });
  window.gtag = gtag;
  gtag("consent", "update", signalsFor(advertising));
}
