"use client";

import { useLanguage } from "./language";
import { getStrings, type UiStrings } from "./strings";

/** The active-language UI dictionary — `t.header.searchAria`, `t.common.retry`, etc. */
export function useT(): UiStrings {
  const { lang } = useLanguage();
  return getStrings(lang);
}
