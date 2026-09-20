import type { Language } from "./language";

/**
 * Whether a field rendered on an English page is actually Arabic.
 *
 * ---------------------------------------------------------------------------
 * THE PROBLEM THIS EXISTS FOR
 * ---------------------------------------------------------------------------
 * `pickText()` in lib/i18n/pick.ts resolves an English field and falls back to
 * the Arabic one when the English sibling is empty. That fallback is the right
 * product behaviour — a legend with no English cut should still show its story
 * rather than a blank page — but it has an SEO and accessibility cost that was
 * being paid silently:
 *
 *   Arabic prose was rendering inside `<html lang="en" dir="ltr">` with no
 *   marker of any kind.
 *
 * To a crawler that is not "an English page with some Arabic on it", it is an
 * English page whose content does not match its declared language — both a
 * quality signal against the page and a reason to read the whole /en tree as a
 * thin shell over an Arabic site. To a screen reader it is Arabic text spoken
 * by an English voice, which is unintelligible.
 *
 * The fix is not to remove the fallback. It is to be honest about it: wrap the
 * fallen-back run in `<span lang="ar" dir="rtl">` so the markup says what the
 * text actually is. A correctly-labelled Arabic passage inside an English
 * document is an ordinary, well-understood thing; an unlabelled one is a
 * defect.
 *
 * This module is the detection half; `components/i18n/Localized.tsx` renders
 * it, and `scripts/seo/translation-coverage.mjs` reports how much of the
 * corpus is in this state.
 *
 * ---------------------------------------------------------------------------
 * WHY ONE ARGUMENT IS ENOUGH
 * ---------------------------------------------------------------------------
 * The row localizers in lib/i18n/localize.ts spread the whole row (`...row`)
 * before overwriting the display fields, so a localized row still carries its
 * `*_en` columns untouched. That means a caller holding `legend.name` also
 * holds `legend.name_en`, and the English sibling alone answers the question:
 * `pickText` falls back exactly when the English value is empty. No extra
 * plumbing, no parallel "did this fall back" map threaded through the types.
 */

function hasText(value: string | null | undefined): boolean {
  return Boolean(value && value.trim().length > 0);
}

/**
 * True when the reader asked for English and is being shown Arabic instead.
 *
 * Always false on the Arabic tree: Arabic text on an Arabic page is not a
 * fallback, it is the content. There is no reverse case — nothing in the
 * schema falls back from Arabic to English.
 *
 * Mirrors `pickText()`'s rule exactly, so a label can never disagree with the
 * text it labels. A change to one must be made to the other.
 */
export function isFallingBack(lang: Language, en: string | null | undefined): boolean {
  return lang === "en" && !hasText(en);
}
