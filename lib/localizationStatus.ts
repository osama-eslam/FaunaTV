/**
 * Derives AI-localization status directly from existing Arabic/English field
 * pairs — no extra DB column or flag. Shared by every admin tab's list
 * badges, editor-panel badge, and progress summary so the "what counts as
 * localized" logic lives in exactly one place.
 */

export type LocalizationStatus = "complete" | "partial" | "none";

type FieldPair = readonly [arValue: unknown, enValue: unknown];

function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return Boolean(value);
}

/**
 * A field pair only "counts" once its Arabic source is actually filled in —
 * an empty optional field (e.g. no badge, no quote) has nothing to translate
 * and shouldn't block a row from showing as fully localized.
 */
export function getLocalizationCounts(pairs: readonly FieldPair[]): {
  filled: number;
  applicable: number;
} {
  const applicable = pairs.filter(([ar]) => isFilled(ar));
  const filled = applicable.filter(([, en]) => isFilled(en)).length;
  return { filled, applicable: applicable.length };
}

export function getLocalizationStatus(
  pairs: readonly FieldPair[]
): LocalizationStatus {
  const { filled, applicable } = getLocalizationCounts(pairs);
  if (applicable === 0 || filled === 0) return "none";
  if (filled === applicable) return "complete";
  return "partial";
}

/** Aggregates per-row field counts into a collection-wide progress total. */
export function sumLocalizationCounts(
  perRowPairs: readonly (readonly FieldPair[])[]
): { filled: number; total: number } {
  return perRowPairs.reduce(
    (acc, pairs) => {
      const { filled, applicable } = getLocalizationCounts(pairs);
      return { filled: acc.filled + filled, total: acc.total + applicable };
    },
    { filled: 0, total: 0 }
  );
}
