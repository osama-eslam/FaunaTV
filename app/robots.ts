import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

/**
 * The crawlers that are named explicitly below.
 *
 * ---------------------------------------------------------------------------
 * WHY NAME THEM AT ALL WHEN `*` ALREADY ALLOWS EVERYTHING
 * ---------------------------------------------------------------------------
 * It is not a behaviour change and it is not meant to be — each group carries
 * exactly the same `allow`/`disallow` as the wildcard. It is a statement of
 * intent, and it is worth making for three reasons:
 *
 *   1. Several of these agents are increasingly blocked by default at the CDN
 *      and WAF layer, and by boilerplate robots.txt files copied between
 *      projects. An explicit, named `Allow` is the artefact an operator checks
 *      against when a block is added elsewhere, and the thing that makes a
 *      silent exclusion visible in review.
 *   2. `Google-Extended` is the one control that genuinely has no wildcard
 *      equivalent in practice: it governs Gemini and AI Overviews grounding
 *      separately from ordinary Googlebot indexing, and operators routinely
 *      disallow it by accident while meaning to block scrapers.
 *   3. It documents a decision. FaunaTV publishes a reference corpus and
 *      *wants* to be cited by answer engines; a future reader of this file
 *      should see that as a choice rather than an omission.
 *
 * **The rule when editing:** a named group in robots.txt fully replaces the
 * wildcard for that agent — the most specific matching group wins and the
 * others are not merged into it. So every group here must carry the complete
 * rule set. Adding a path to `DISALLOWED` and forgetting these would exclude
 * it from `*` while leaving it open to every named agent.
 */
const AI_AND_SEARCH_AGENTS = [
  // Search
  "Googlebot",
  "Googlebot-Image",
  // Google AdSense / Ads. These two are the exception to "named only as a
  // statement of intent": Google documents that both IGNORE the `*` group, so
  // the wildcard rule never applied to them. Mediapartners-Google is the
  // crawler that reads a page to decide whether it carries enough publisher
  // content to serve ads on — the one AdSense's site review relies on.
  "Mediapartners-Google",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Bingbot",
  "DuckDuckBot",
  "YandexBot",
  "Applebot",
  // AI answer engines and their grounding crawlers
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
  "Bytespider",
  "cohere-ai",
  "DuckAssistBot",
  "MistralAI-User",
];

/**
 * Only paths that must never be *fetched* belong here. The auth and profile
 * screens are deliberately absent: they carry `noindex` instead (see
 * lib/seo/utilityPage.ts), and a crawler has to be allowed to fetch a page in
 * order to read that tag at all — disallowing them here would leave them
 * eligible for a URL-only listing forever.
 */
const DISALLOWED = ["/super-admin", "/api"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWED },
      // Same rules, stated by name. See the note on AI_AND_SEARCH_AGENTS.
      { userAgent: AI_AND_SEARCH_AGENTS, allow: "/", disallow: DISALLOWED },
    ],
    // Eight sitemaps, with /sitemap.xml first as the unified superset: it
    // carries every static page, section index, category hub, legend, world
    // and the full knowledge-project corpus (blog, events, extinct animals,
    // endangered animals, legends, animals, comparisons, tags) in both
    // languages. The seven section sitemaps that follow are the same URLs
    // grouped by corpus, kept so a CMS team can still submit and report on
    // each knowledge section on its own schedule.
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/blog/sitemap.xml`,
      `${SITE_URL}/animals/sitemap.xml`,
      `${SITE_URL}/compare/sitemap.xml`,
      `${SITE_URL}/events/sitemap.xml`,
      `${SITE_URL}/legends/sitemap.xml`,
      `${SITE_URL}/extinct/sitemap.xml`,
      `${SITE_URL}/endangered/sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
