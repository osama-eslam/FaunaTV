import type { ReactNode } from "react";
import { dirFor } from "@/lib/i18n/dir";
import { isFallingBack } from "@/lib/i18n/fallback";
import type { Language } from "@/lib/i18n/language";

/**
 * Renders a localized field, and marks it up honestly when it has fallen back
 * to Arabic on an English page.
 *
 * ---------------------------------------------------------------------------
 * WHAT IT EMITS
 * ---------------------------------------------------------------------------
 *   English page, English text present  →  the text, unwrapped. No markup
 *                                          cost at all on the common path.
 *   Arabic page                          →  the text, unwrapped. Arabic inside
 *                                          `<html lang="ar">` needs no label.
 *   English page, Arabic fallback        →  `<span lang="ar" dir="rtl">`
 *
 * That third case is the whole point. Before this, the Arabic run was emitted
 * bare inside `<html lang="en" dir="ltr">`, so the page's declared language
 * and its actual content disagreed with nothing to reconcile them — a quality
 * signal against the page for a crawler, and an English voice reading Arabic
 * aloud for a screen-reader user.
 *
 * ---------------------------------------------------------------------------
 * WHY NOT JUST HIDE UNTRANSLATED CONTENT
 * ---------------------------------------------------------------------------
 * Because a legend with a documented story and no English cut is still worth
 * reading, and an empty English page is worse than an honestly-labelled
 * bilingual one — both for the reader and for a crawler, which reads a
 * near-empty page as thin content. The long-term fix is translating the rows;
 * `npm run seo:coverage` reports exactly which ones are missing. This makes
 * the interim state correct rather than silent.
 *
 * `dir` is set explicitly rather than left to inherit: an unmarked Arabic run
 * inside an LTR paragraph renders with its punctuation in the wrong place,
 * which is visible to a reader and not only to a crawler.
 */
export default function Localized({
  lang,
  en,
  children,
  className,
}: {
  /** The language the page is being served in. */
  lang: Language;
  /**
   * The row's stored ENGLISH value — `legend.name_en`, `chapter.content_en`
   * and so on. Empty means the text in `children` fell back to Arabic.
   *
   * The localized row still carries this column (the localizers spread the
   * whole row before overwriting the display fields), so every call site
   * already has it to hand.
   */
  en: string | null | undefined;
  /**
   * The already-resolved text to render — the output of `pickText()` via one
   * of the row localizers in lib/i18n/localize.ts. Passing the resolved value
   * rather than re-resolving here is what stops this component ever
   * disagreeing with the text it is labelling.
   */
  children: ReactNode;
  className?: string;
}) {
  if (!isFallingBack(lang, en)) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  return (
    <span lang="ar" dir={dirFor("ar")} className={className}>
      {children}
    </span>
  );
}
