/**
 * Lightweight, dependency-free fuzzy matching for the site search overlay.
 *
 * The archive is small (tens of legends), so a real search service would be
 * overkill — a normalized, weighted-field, edit-distance-tolerant scorer
 * comfortably runs on every keystroke instead.
 *
 * Handles: case, Arabic diacritics, tatweel, common Arabic letter-variant
 * spelling (alef forms vs bare alef, taa marbuta vs haa, alef maqsura vs
 * yaa, hamza forms), punctuation, partial/substring matches, and small
 * typos (bounded Levenshtein distance).
 */

// Arabic combining marks: harakat, tanwin, shadda, sukun, quranic annotation
// marks, and superscript alef — U+0610–U+061A, U+064B–U+065F, U+06D6–U+06ED,
// U+0670.
const ARABIC_DIACRITICS = /[ؐ-ًؚ-ٟۖ-ٰۭ]/g;
const TATWEEL = /ـ/g; // ـ (elongation character)

/** Case-folds, strips diacritics/punctuation, and folds Arabic letter variants so spelling variance doesn't break a match. */
export function normalizeText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, "")
    .replace(TATWEEL, "")
    .replace(/[آأإٱ]/g, "ا") // آ أ إ ٱ -> ا
    .replace(/ى/g, "ي") // ى -> ي
    .replace(/ة/g, "ه") // ة -> ه
    .replace(/ؤ/g, "و") // ؤ -> و
    .replace(/ئ/g, "ي") // ئ -> ي
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** A URL slug ("mapogo-coalition") read back as words, so it can double as an English-name search field. */
export function humanizeSlug(slug: string): string {
  return normalizeText(slug.replace(/[-_]+/g, " "));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  let prevRow = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j - 1] + 1, prevRow[j] + 1, prevRow[j - 1] + cost);
    }
    prevRow = row;
  }
  return prevRow[b.length];
}

/** Similarity in [0, 1] between two already-normalized words. */
function tokenSimilarity(query: string, candidate: string): number {
  if (!query || !candidate) return 0;
  if (query === candidate) return 1;
  if (candidate.startsWith(query)) return 0.92;
  if (candidate.includes(query) || query.includes(candidate)) return 0.8;

  const maxLen = Math.max(query.length, candidate.length);
  const allowedDistance = maxLen <= 4 ? 1 : maxLen <= 7 ? 2 : 3;
  const distance = levenshtein(query, candidate);
  if (distance <= allowedDistance) return 0.55 * (1 - distance / (maxLen + 1));

  return 0;
}

/** Relevance of one normalized field against every query token — phrase match bonus plus best-token typo tolerance. */
function fieldScore(queryTokens: string[], field: string): number {
  if (!field || queryTokens.length === 0) return 0;

  const queryPhrase = queryTokens.join(" ");
  let score = field.includes(queryPhrase) ? 1.4 : 0;

  const fieldTokens = field.split(" ").filter(Boolean);
  for (const queryToken of queryTokens) {
    let best = 0;
    for (const fieldToken of fieldTokens) {
      best = Math.max(best, tokenSimilarity(queryToken, fieldToken));
    }
    score += best;
  }

  return score / queryTokens.length;
}

export type WeightedField = { text: string; weight: number };

/** Aggregate relevance across every weighted field of a candidate. 0 means no match. */
export function matchScore(rawQuery: string, fields: WeightedField[]): number {
  const query = normalizeText(rawQuery);
  if (!query) return 0;
  const queryTokens = query.split(" ").filter(Boolean);

  let total = 0;
  for (const field of fields) {
    if (!field.text) continue;
    total += fieldScore(queryTokens, normalizeText(field.text)) * field.weight;
  }
  return total;
}
