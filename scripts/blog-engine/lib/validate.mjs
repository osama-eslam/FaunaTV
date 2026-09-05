/**
 * Automated quality gate.
 *
 * Nothing reaches `published` without passing this. The checks are the ones
 * the brief lists, plus a few that catch the specific ways generated content
 * goes wrong in practice.
 *
 * Failures are hard (block publication). Warnings are recorded on the article
 * row but do not block — an article with only three internal links in a corpus
 * that has not been written yet is not defective, it is early.
 */

import { countWords, needsLatinizing } from "./core.mjs";

/**
 * Phrases that mean the writing slipped out of the publication's voice and
 * into an assistant's. Any hit is a hard failure — these are exactly what the
 * brief means by content that reads as machine-generated.
 */
const VOICE_LEAKS = [
  /\bas an ai\b/i,
  /\bi'?m (just )?an? (ai|language model)\b/i,
  /\bas a language model\b/i,
  /\bi cannot browse\b/i,
  /\bknowledge cutoff\b/i,
  /\bin conclusion,? (it is|it's) (important|worth) (to note|noting)\b/i,
  /\bdelve into\b/i,
  /\bin the ever-?(changing|evolving) world of\b/i,
  /\bit'?s important to (note|remember) that\b.*\bit'?s important to\b/is,
];

/** Unfinished-draft markers. */
const PLACEHOLDERS = [
  /\bTODO\b/,
  /\bTBD\b/,
  /\bLorem ipsum\b/i,
  /\[insert[^\]]*\]/i,
  /\bXXX\b/,
  /\{\{\s*placeholder/i,
  /\bplaceholder text\b/i,
];

/**
 * Numbers stated bare, without a source or a hedge, are the highest-risk
 * sentences in wildlife writing — "killed 300 people", "weighed 600 kg". This
 * does not block (many numbers are perfectly well sourced in the sources
 * array); it surfaces them for the record.
 */
const BARE_BIG_NUMBER = /\b\d{3,}(?:[.,]\d+)?\s*(?:people|victims|kills?|deaths?|kg|pounds|lbs)\b/gi;

function unresolvedLinkTokens(markdown) {
  return [...markdown.matchAll(/\{\{link:([a-z0-9-]+)\|/g)].map((m) => m[1]);
}

/** Repetition check: how much of the article is duplicated sentences. */
function repetitionRatio(markdown) {
  const sentences = markdown
    .replace(/\{\{link:[^}]+\}\}/g, " ")
    .split(/(?<=[.!?؟])\s+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 40);
  if (sentences.length < 6) return 0;
  const unique = new Set(sentences);
  return 1 - unique.size / sentences.length;
}

/**
 * Validate one language version.
 *
 * `minWords` is lower for Arabic on purpose: Arabic is a more compact script
 * for the same content — inflection and the absence of most function words
 * mean a faithful translation of 1,200 English words routinely lands nearer
 * 950. Holding Arabic to the English threshold would push a translator (or a
 * generator) into padding, which is the opposite of what quality means here.
 */
export function validateArticle(article, { language, minWords = language === "ar" ? 700 : 850 } = {}) {
  const errors = [];
  const warnings = [];
  const body = article.content ?? "";

  /* ---- content ---- */
  if (!article.title?.trim()) errors.push("missing title");
  if (!body.trim()) errors.push("missing content");
  if (!article.excerpt?.trim()) errors.push("missing excerpt");

  const words = countWords(body);
  if (words < minWords) errors.push(`too short: ${words} words (min ${minWords})`);

  const headings = (body.match(/^##\s+/gm) ?? []).length;
  if (headings < 3) errors.push(`too few sections: ${headings} H2 headings (min 3)`);

  // An introduction is the text before the first H2. A body that opens
  // straight into a heading has no lede.
  // The intro floor is language-aware for the same reason minWords is: Arabic
  // carries the same content in materially fewer words, so a blind 40-word
  // threshold was failing perfectly good Arabic ledes and would have pushed the
  // writing toward padding — the opposite of what the check is for.
  const introFloor = language === "ar" ? 30 : 40;
  const intro = body.split(/^##\s/m)[0] ?? "";
  const introWords = countWords(intro);
  if (introWords < introFloor) {
    errors.push(
      `no meaningful introduction before the first section (${introWords} words, min ${introFloor})`
    );
  }

  for (const rx of VOICE_LEAKS) {
    if (rx.test(body)) errors.push(`assistant voice leak: ${rx}`);
  }
  for (const rx of PLACEHOLDERS) {
    if (rx.test(body)) errors.push(`placeholder text present: ${rx}`);
  }

  const repetition = repetitionRatio(body);
  if (repetition > 0.08) errors.push(`repetitive: ${(repetition * 100).toFixed(0)}% duplicated sentences`);

  // Checked across every field that reaches the page, not just the body. The
  // linking pass only rewrites `markdown`, so a token placed in a takeaway or
  // an FAQ answer is never resolved and would render as literal {{link:...}}
  // text to the reader.
  const linkableText = [
    body,
    ...(article.key_takeaways ?? []),
    ...(Array.isArray(article.faq) ? article.faq.flatMap((f) => [f.question, f.answer]) : []),
    article.excerpt ?? "",
  ].join("\n");
  const unresolved = unresolvedLinkTokens(linkableText);
  if (unresolved.length) errors.push(`unresolved internal-link tokens: ${unresolved.join(", ")}`);

  /* ---- SEO ---- */
  if (!article.seo_title?.trim()) errors.push("missing seo_title");
  if (!article.seo_description?.trim()) errors.push("missing seo_description");
  if (!article.slug?.trim()) errors.push("missing slug");
  // A slug the URL grammar has to percent-encode is the defect migration 0004
  // removed; without a check here the next generator run could reintroduce one
  // article at a time. This also catches the literal space that once shipped
  // inside an Arabic slug.
  else if (needsLatinizing(article.slug)) {
    errors.push(`slug "${article.slug}" is not URL-safe Latin (a-z, 0-9, hyphen)`);
  }
  if (!article.canonical_url?.trim()) errors.push("missing canonical_url");

  if (article.seo_title && article.seo_title.length > 65) {
    warnings.push(`seo_title ${article.seo_title.length} chars (Google truncates around 60)`);
  }
  if (article.seo_description) {
    const len = article.seo_description.length;
    if (len < 70 || len > 165) warnings.push(`seo_description ${len} chars (aim 70–165)`);
  }
  if (!article.keywords?.length) warnings.push("no keywords recorded");

  /* ---- structure the front end relies on ---- */
  if (!article.key_takeaways?.length) warnings.push("no key takeaways");
  if (!Array.isArray(article.faq)) errors.push("faq must be an array");

  /* ---- image ---- */
  if (!article.featured_image_id) {
    warnings.push("no featured image (no licence-clean image found)");
  } else if (!article.featured_image_alt?.trim()) {
    errors.push("featured image has no alt text");
  }

  /* ---- fact-check trail ---- */
  if (!Array.isArray(article.sources) || article.sources.length < 2) {
    errors.push("fewer than 2 recorded sources");
  }

  const bareNumbers = body.match(BARE_BIG_NUMBER) ?? [];
  if (bareNumbers.length) {
    warnings.push(`large bare figures to verify: ${[...new Set(bareNumbers)].slice(0, 5).join("; ")}`);
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    metrics: { words, headings, repetition: Number(repetition.toFixed(3)) },
  };
}

/** Cross-language checks that only make sense once both versions exist. */
export function validateTranslationPair(en, ar) {
  const errors = [];
  if (!en) errors.push("English version missing");
  if (!ar) errors.push("Arabic version missing");
  if (en && ar) {
    if (en.translation_group_id !== ar.translation_group_id) {
      errors.push("translation_group_id mismatch between languages");
    }
    // The two languages SHARE a slug by design since migration 0004 — this
    // check used to forbid that, back when an Arabic row carried an Arabic
    // slug and an identical pair meant the Arabic version had been copied
    // rather than written. The untranslated-content case it was really
    // guarding against is caught properly below, by script rather than by URL.
    if (en.slug !== ar.slug) {
      errors.push(`slug mismatch: en "${en.slug}" vs ar "${ar.slug}" — both languages of one article share the English slug`);
    }
    // Arabic that is really English left untranslated: require the body to be
    // predominantly Arabic script.
    const arabicChars = (ar.content.match(/[؀-ۿ]/g) ?? []).length;
    if (arabicChars / Math.max(1, ar.content.length) < 0.3) {
      errors.push("Arabic version does not appear to be in Arabic");
    }
  }
  return { ok: errors.length === 0, errors };
}
