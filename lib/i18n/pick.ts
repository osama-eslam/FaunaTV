import type { Language } from "./language";

function hasText(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}

/** English when active and actually filled in; otherwise the Arabic source — text is never left blank. */
export function pickText(
  lang: Language,
  ar: string | null | undefined,
  en: string | null | undefined
): string {
  if (lang === "en" && hasText(en)) return en;
  return ar ?? "";
}

/** Same rule as `pickText`, but preserves `null` (for optional fields like `quote` or `badge`) instead of coercing to "". */
export function pickNullableText(
  lang: Language,
  ar: string | null | undefined,
  en: string | null | undefined
): string | null {
  if (lang === "en" && hasText(en)) return en;
  return ar ?? null;
}

/** Same fallback rule for a whole JSON map (e.g. `stats`) — English only once it actually has entries. */
export function pickRecord<T extends Record<string, string>>(
  lang: Language,
  ar: T | null | undefined,
  en: T | null | undefined
): T {
  if (lang === "en" && en && Object.keys(en).length > 0) return en;
  return ar ?? ({} as T);
}
