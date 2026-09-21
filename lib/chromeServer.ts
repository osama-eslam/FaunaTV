import "server-only";
import { cache } from "react";

import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildFeed, toLocalizedCard } from "@/lib/feed/build";
import { chromeFromFeed, type ChromeNav } from "@/lib/chrome";
import { SERVER_SEED } from "@/lib/randomize";
import type { Language } from "@/lib/i18n/language";

/**
 * The header/footer navigation for a server-rendered page.
 *
 * Every page outside the homepage used to hand its shell the raw feed
 * (`getHomeFeedForHydration()`) so that Header and Footer — both Client
 * Components — could derive the nav in the browser. That put the whole
 * catalogue in the RSC payload of every page; see lib/chrome.ts.
 *
 * The derivation is unchanged and still `buildFeed`, only it now runs here,
 * once, on the server. The fetch underneath is the same `cache()`d call the
 * pages were already making, so a page that needs the raw feed for its own
 * content (the ocean world, a category listing) pays for it exactly once
 * whether or not it also asks for the chrome.
 *
 * `SERVER_SEED` is the seed the client hydrates with (see lib/randomize.ts),
 * so a page that renders its chrome from here and its body from the hook
 * cannot disagree about which legend leads a world.
 */
export const getChromeNav = cache(async (lang: Language): Promise<ChromeNav> => {
  const raw = await getHomeFeedForHydration();
  const feed = buildFeed(
    raw.legends,
    raw.videos,
    raw.worlds,
    raw.legendWorlds,
    lang,
    SERVER_SEED,
    raw.categories
  );
  return chromeFromFeed(
    feed,
    raw.legends.map((row) => toLocalizedCard(row, lang)),
    lang
  );
});
