/**
 * The substance gate: one place that decides whether a programmatic page has
 * enough original prose to be indexed, listed in a sitemap and shown ads.
 *
 * WHY THIS EXISTS
 *
 * AdSense rejected the site for "Low value content" (محتوى منخفض القيمة).
 * A crawl of the live sitemap on 2026-11-02 found that ~30% of submitted URLs
 * were generated fact sheets far thinner than the rest of the site:
 *
 *   animals   142 per language, median 269 (ar) / 314 (en) words of prose
 *   compare    22 per language, median 233 (ar) / 284 (en) words of prose
 *   blog / events / extinct / endangered / legends: median 1,500–1,800 words
 *
 * A few hundred near-identical templated pages are exactly the "scaled,
 * thin" pattern Google's spam policies describe, and the site is judged as a
 * whole — so they pulled the long-form archive down with them.
 *
 * The rule is automatic on purpose: a page below the bar renders as
 * `noindex, follow` (which the AdSense loader in app/[lang]/layout.tsx already
 * treats as "no ads here") and is left out of every sitemap. When the
 * generator expands a page past the bar, it indexes itself on the next
 * revalidation — nothing to remember, and nothing thin can be published by
 * accident later.
 *
 * Arabic gets a lower bar than English because Arabic text runs ~15–20% fewer
 * whitespace-separated words for the same content (clitics and attached
 * articles: "وبالغابة" is one word, "and in the forest" is four).
 */

export type QualityLang = "ar" | "en";

/** Minimum words of original prose for a page to be indexable and carry ads. */
export const MIN_INDEXABLE_WORDS: Record<QualityLang, number> = {
  ar: 500,
  en: 600,
};

/** Whitespace word count across any mix of strings / string arrays / nulls. */
export function proseWordCount(...parts: Array<string | null | undefined | Array<string | null | undefined>>): number {
  let n = 0;
  for (const part of parts.flat()) {
    if (!part) continue;
    const trimmed = part.trim();
    if (trimmed) n += trimmed.split(/\s+/).length;
  }
  return n;
}

export function meetsSubstanceBar(lang: QualityLang, words: number): boolean {
  return words >= MIN_INDEXABLE_WORDS[lang];
}

/** The prose columns of an animal translation row. */
export const ANIMAL_PROSE_COLUMNS = [
  "summary",
  "habitat",
  "distribution",
  "diet",
  "hunting_behaviour",
  "predators",
  "threats",
  "defences",
  "senses",
  "abilities",
  "reproduction",
  "social_behaviour",
  "facts",
] as const;

/** The prose columns of a comparison translation row. */
export const COMPARISON_PROSE_COLUMNS = ["summary", "key_differences", "similarities", "body"] as const;

type ProseRow = Record<string, unknown>;

function proseOf(row: ProseRow, columns: readonly string[]): number {
  return proseWordCount(
    ...columns.map((c) => {
      const v = row[c];
      if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string");
      return typeof v === "string" ? v : null;
    })
  );
}

export function animalIsSubstantial(lang: QualityLang, row: ProseRow): boolean {
  return meetsSubstanceBar(lang, proseOf(row, ANIMAL_PROSE_COLUMNS));
}

export function comparisonIsSubstantial(lang: QualityLang, row: ProseRow): boolean {
  return meetsSubstanceBar(lang, proseOf(row, COMPARISON_PROSE_COLUMNS));
}

/** robots metadata for a gated page. `follow` stays on: its links still count. */
export function substanceRobots(substantial: boolean) {
  return substantial ? { index: true, follow: true } : { index: false, follow: true };
}

/**
 * Routes whose main content is an embedded third-party video (YouTube
 * documentaries from other channels) or a grid of such pages. They stay in
 * search, but ads are never requested on them: AdSense treats a page whose
 * value is someone else's embedded media as "replicated content", and
 * monetising it is the fastest way back to a low-value rejection.
 *
 * Mirrored as a regex literal in the AdSense loader (app/[lang]/layout.tsx),
 * and checked by scripts/seo/adsense-audit.mjs.
 */
export const NO_ADS_PATH_PREFIXES = ["legend", "ocean", "world", "category", "animals", "compare"] as const;

const NO_ADS_PATH = new RegExp(`^/(en/)?(${NO_ADS_PATH_PREFIXES.join("|")})/.`);

/** False on routes that must never request or reserve space for an ad unit. */
export function adsAllowedOnPath(pathname: string): boolean {
  return !NO_ADS_PATH.test(pathname);
}
