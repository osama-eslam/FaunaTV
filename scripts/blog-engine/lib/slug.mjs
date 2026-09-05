/**
 * Slug policy for every URL this engine produces.
 *
 * ---------------------------------------------------------------------------
 * WHY EVERY SLUG IS LATIN, INCLUDING THE ARABIC ONES
 * ---------------------------------------------------------------------------
 * Arabic slugs used to be stored as Arabic text. They rendered readably in the
 * address bar, but every place a URL is not rendered by a browser — a shared
 * link, a `<link rel=canonical>`, a sitemap entry, an analytics report, an
 * external site's href — carried the percent-encoded form instead:
 *
 *   /events/%D8%A7%D9%84%D9%85%D9%87%D8%A7-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A
 *
 * That is 60+ characters of noise per link, it is unreadable when pasted, and
 * at least one row shipped with a literal space inside the slug because the
 * Arabic-preserving regex allowed characters the URL grammar does not.
 *
 * The rule now: an Arabic page uses its English counterpart's slug. Both
 * languages of one article share a translation group, so the counterpart
 * always exists, the slug stays deterministic (still the resumability key),
 * and the two language variants become trivially comparable in logs and
 * hreflang pairs. The page's Arabic identity lives where a reader and a
 * crawler actually read it: the title, the description and the body.
 *
 * `transliterateAr` exists only as the fallback for text with no English
 * counterpart. It is intentionally never used by the current generators.
 */

/**
 * English slug: lowercase, ASCII, hyphenated.
 *
 * Deterministic, because the slug IS the resumability key — a re-run must
 * derive the identical slug for the identical topic or the unique constraint
 * on (language, slug) stops protecting anything.
 */
export function slugifyEn(text) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Arabic letter → Latin, for the fallback path only.
 *
 * A pragmatic reading transliteration, not a scholarly one: no macrons, no
 * dots under, no apostrophes for hamza/ayn. Those all survive `slugifyEn`'s
 * ASCII filter as either nothing or a hyphen, which would silently mangle
 * words. Definite-article assimilation is not modelled either — "al-" is
 * kept literally, because a slug's job is to be stable and typeable, not
 * phonetically exact.
 */
const AR_TO_LATIN = {
  "ا": "a", "أ": "a", "إ": "i", "آ": "aa", "ٱ": "a",
  "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h", "خ": "kh",
  "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "ش": "sh",
  "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh",
  "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
  "ه": "h", "و": "w", "ي": "y", "ى": "a", "ة": "a", "ء": "", "ؤ": "u", "ئ": "i",
  // Arabic-Indic digits, which reach here from dates and measurements.
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

/** Arabic text → Latin letters. Diacritics and tatweel are dropped first. */
export function transliterateAr(text) {
  const bare = text.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
  let out = "";
  for (const ch of bare) out += AR_TO_LATIN[ch] ?? ch;
  return out;
}

/**
 * The slug for any text, in any script, as URL-safe Latin.
 *
 * Arabic is transliterated first so it survives `slugifyEn`'s ASCII filter as
 * words rather than as an empty string.
 */
export function latinSlug(text) {
  return slugifyEn(transliterateAr(text));
}

/**
 * The Arabic slug for a piece of content.
 *
 * Prefers the English counterpart's slug — see the file header. `englishSlug`
 * is optional purely so the function stays usable for one-off Arabic text with
 * no counterpart; the generators always pass it.
 */
export function slugifyAr(text, englishSlug) {
  if (englishSlug) {
    const reused = slugifyEn(englishSlug);
    if (reused) return reused;
  }
  return latinSlug(text);
}

/** True when a slug still carries non-ASCII characters that a URL must encode. */
export function needsLatinizing(slug) {
  return !/^[a-z0-9-]+$/.test(slug);
}
