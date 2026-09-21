/**
 * The slim navigation payload the site chrome renders from.
 *
 * Header and Footer used to take the entire feed — `legends: LegendCardRow[]`
 * plus the derived `HomeFeed` — because that is what they were handed on the
 * homepage and reusing it everywhere else cost nothing to write. It cost a
 * great deal to serve: both are Client Components, so every field of every
 * legend and every documentary crossed the server/client boundary as inlined
 * JSON in the HTML of EVERY page. A legal page measured 500KB, of which 431KB
 * was that payload, to draw a nav bar and a footer.
 *
 * What the chrome actually reads is below, and it is three short lists. The
 * one consumer that genuinely needs the whole catalogue is the search overlay,
 * which is loaded on demand and now fetches the feed itself (through
 * `useHomeFeed`'s existing session cache) the first time it opens.
 */

import { getSiteSections, legendHref, type HomeFeed, type LegendCardRow } from "@/lib/feed/build";
import type { Language } from "@/lib/i18n/language";

export type ChromeNav = {
  /** Homepage anchors that actually have content — header nav, mobile nav, footer. */
  sections: { id: string; title: string }[];
  /** The footer's "Worlds" column — one doorway per thematic world. */
  worlds: { id: string; title: string; href: string; count: number }[];
  /** The footer's "Top legends" column — the featured six, in authored order. */
  topLegends: { id: string; name: string; href: string }[];
};

/** How many featured legends the footer lists. Was `.slice(0, 6)` inline in Footer. */
const FOOTER_LEGEND_LIMIT = 6;

export const EMPTY_CHROME: ChromeNav = { sections: [], worlds: [], topLegends: [] };

/**
 * Projects a fully derived feed down to what the chrome renders.
 *
 * `legends` are the language-projected rows (the hook's own `legends` return),
 * so `name` here is already the right language and the caller does not need to
 * pick again.
 */
export function chromeFromFeed(
  feed: HomeFeed,
  legends: LegendCardRow[],
  lang: Language
): ChromeNav {
  return {
    sections: getSiteSections(feed, lang),
    worlds: feed.categoryBanners.map((banner) => ({
      id: banner.id,
      title: banner.title,
      href: banner.href,
      count: banner.count,
    })),
    topLegends: legends
      .filter((legend) => legend.is_featured)
      .slice(0, FOOTER_LEGEND_LIMIT)
      .map((legend) => ({
        id: legend.id,
        name: legend.name,
        href: legendHref(legend),
      })),
  };
}
