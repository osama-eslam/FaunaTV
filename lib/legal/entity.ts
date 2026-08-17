/**
 * The single source of truth for every fact about who operates FaunaTV.
 *
 * Thirteen legal documents in two languages all name the operator, the
 * governing law and the contact addresses. Those facts change — a company gets
 * incorporated, an address is registered, a jurisdiction is reconsidered — and
 * when they do, a search-and-replace across twenty-six pieces of prose is how
 * documents end up contradicting one another. Everything mutable lives here
 * and is interpolated into the content at render time instead.
 *
 * FaunaTV is not yet an incorporated entity, so these documents deliberately
 * name "the operator of faunatv.com" rather than a company, and publish no
 * registration number or registered office. Claiming either before it exists
 * would be a misrepresentation in the one class of document where that matters
 * most. When the entity is formed, set `OPERATOR.legalName`, fill in
 * `OPERATOR.registration` and `OPERATOR.address`, and every document updates.
 */

import type { Language } from "@/lib/i18n/language";

/**
 * Every published address, keyed by role. Content references a key, never a
 * literal address — so a mailbox can be renamed or retired in one place
 * instead of being hunted through thirty documents in two languages.
 */
export const LEGAL_EMAILS = {
  legal: "legal@faunatv.com",
  copyright: "copyright@faunatv.com",
  support: "support@faunatv.com",
  privacy: "privacy@faunatv.com",
  security: "security@faunatv.com",
  contact: "contact@faunatv.com",
  billing: "billing@faunatv.com",
  ads: "ads@faunatv.com",
  business: "business@faunatv.com",
  partners: "partners@faunatv.com",
  press: "press@faunatv.com",
  feedback: "feedback@faunatv.com",
} as const;

export type LegalEmailKey = keyof typeof LEGAL_EMAILS;

/**
 * The address a reader — or a payment provider reviewing this merchant — can
 * actually reach the operator at.
 *
 * Deliberately separate from `OPERATOR.address` below. That field means
 * *registered office*: the address on a companies-register entry, which does
 * not exist yet and must not be invented. This is the operating location and
 * the published contact line, which do exist. Conflating the two would put a
 * registered office in the legal documents for an entity that has not been
 * incorporated.
 *
 * `phoneDial` is the E.164 form for `tel:` hrefs; `phone` is how it is printed.
 * Both are kept because the two differ in every locale that groups digits, and
 * a `tel:` link built from the display string is the standard way a phone
 * number stops being tappable.
 */
export const CONTACT = {
  city: { ar: "الإسكندرية", en: "Alexandria" },
  country: { ar: "جمهورية مصر العربية", en: "Egypt" },
  address: { ar: "الإسكندرية، جمهورية مصر العربية", en: "Alexandria, Egypt" },
  phone: "+20 122 475 4934",
  phoneDial: "+201224754934",
  /** The general address, published as the primary route in and on the footer. */
  email: LEGAL_EMAILS.contact,
} as const;

/**
 * Published response commitments. These are promises in a legal document, so
 * they live beside the addresses they qualify rather than being retyped —
 * a support page claiming 48 hours while the contract says five days is the
 * kind of contradiction that gets read against the publisher.
 *
 * The privacy window is 30 calendar days because that is what GDPR Article 12(3)
 * requires; the others are business-day commitments we set ourselves.
 */
export const RESPONSE_TIMES = {
  support: { ar: "من 24 إلى 48 ساعة عمل", en: "24–48 business hours" },
  legal: { ar: "من 2 إلى 5 أيام عمل", en: "2–5 business days" },
  privacy: { ar: "خلال 30 يومًا", en: "within 30 days" },
} as const;

export const OPERATOR = {
  /**
   * Null until incorporation. The renderer falls back to the bilingual
   * descriptive phrase below, so no document ever prints an empty operator.
   */
  legalName: null as string | null,
  /** Companies-register number. Null until there is a register entry to cite. */
  registration: null as string | null,
  /** Registered office. Null until there is one; see the DMCA note below. */
  address: null as string | null,
  descriptive: {
    ar: "الجهة المشغّلة لموقع faunatv.com",
    en: "the operator of faunatv.com",
  },
} as const;

/**
 * Governing law and venue. Egypt, per the platform's operating base; the
 * competent courts of Cairo are the named venue.
 */
export const JURISDICTION = {
  country: { ar: "جمهورية مصر العربية", en: "the Arab Republic of Egypt" },
  courts: { ar: "المحاكم المختصة في القاهرة", en: "the competent courts of Cairo" },
} as const;

/**
 * The date the current text took effect. Per-document `updated` values in the
 * registry override this; this is the floor for the set as a whole.
 */
export const LEGAL_EFFECTIVE_DATE = "2026-08-07";

/** How the operator is named in running prose, in the reader's language. */
export function operatorName(lang: Language): string {
  return OPERATOR.legalName ?? OPERATOR.descriptive[lang];
}

/**
 * A localized long-form date. `ar-EG` with the Gregorian calendar rather than
 * the default Islamic one an `ar` locale may select — these are contractual
 * effective dates, and the two calendars do not describe the same day.
 */
export function formatLegalDate(iso: string, lang: Language): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-ca-gregory" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
