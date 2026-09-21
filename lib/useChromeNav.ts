"use client";

import { useMemo } from "react";
import { chromeFromFeed, type ChromeNav } from "@/lib/chrome";
import { useLanguage } from "@/lib/i18n/language";
import type { HomeFeed, LegendCardRow } from "@/lib/useHomeFeed";

/**
 * The chrome projection for a screen that already holds the whole feed on the
 * client (the homepage, a legend, a world). Server-rendered pages take theirs
 * from `getChromeNav()` instead — see lib/chromeServer.ts.
 */
export function useChromeNav(feed: HomeFeed, legends: LegendCardRow[]): ChromeNav {
  const { lang } = useLanguage();
  return useMemo(() => chromeFromFeed(feed, legends, lang), [feed, legends, lang]);
}
