/**
 * Blog URLs.
 *
 * ---------------------------------------------------------------------------
 * A DELIBERATE DEVIATION FROM THE BRIEF, AND WHY
 * ---------------------------------------------------------------------------
 * The brief's example URLs are `/blog/en/scarface-lion` and
 * `/blog/ar/scarface-lion`. This project does not use them, and the reason is
 * that the site already has a language routing scheme that the whole app,
 * every canonical tag, the sitemap and the hreflang cluster are built on:
 *
 *   Arabic  → served unprefixed        /blog/<slug>
 *   English → served under /en         /en/blog/<slug>
 *
 * (see next.config.ts rewrites and lib/seo/site.ts)
 *
 * Adopting `/blog/en/...` alongside that would put every English article at
 * TWO reachable URLs — `/en/blog/x` from the existing [lang] tree and
 * `/blog/en/x` from the new one — which is precisely the duplicate URL the
 * same section of the brief forbids. It would also mean an Arabic article
 * living at `/blog/ar/x` while every other Arabic page on the site is
 * unprefixed, breaking the language switcher and the hreflang reciprocity that
 * app/sitemap.ts already emits.
 *
 * So the requirement behind the example — language-specific URLs, with no
 * duplicates — is met using the scheme the site already has. The language
 * lives in the path prefix rather than in the slug: both languages of an
 * article share one Latin slug, and the Arabic page is identified as Arabic by
 * its unprefixed path, its content and its hreflang pair. See lib/slug.mjs for
 * why the Arabic slugs that used to sit here were retired.
 *
 * If you would rather have the literal `/blog/en/...` form, this file is the
 * only place that decides it — change `articlePath` and re-run
 * `npm run blog:relink`, which rewrites every canonical URL and internal link.
 */

/**
 * The canonical host, matching NEXT_PUBLIC_SITE_URL that the app itself serves
 * from. This was "https://www.faunatv.com" while the site canonicalises on the
 * apex, so every canonical_url this engine wrote named a host the app never
 * used. The app no longer reads those columns (see canonicalUrl() in
 * lib/seo/site.ts), but they are stored correctly now so the two agree.
 */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://faunatv.com").replace(/\/+$/, "");

/** Site-relative path for an article. */
export function articlePath(language, slug) {
  return language === "en" ? `/en/blog/${slug}` : `/blog/${slug}`;
}

/** Absolute canonical URL. */
export function articleUrl(language, slug) {
  return `${SITE}${articlePath(language, slug)}`;
}

export function blogIndexPath(language) {
  return language === "en" ? "/en/blog" : "/blog";
}

/**
 * Path for a row of any content_kind. Events, legends, extinct and endangered
 * each live in their own section (see app/[lang]/blog/lib/knowledge.ts's
 * eventPath/legendPath/extinctPath/endangeredPath, which this mirrors) — a
 * reclassified topic must resolve internal links to its new section, not the
 * /blog URL it no longer lives at.
 *
 * This must stay in step with postPath() on the app side: the two build the
 * same URL for the same row, one at generation time and one at render time.
 */
export function contentPath(language, slug, contentKind) {
  const prefix = language === "en" ? "/en" : "";
  if (contentKind === "event") return `${prefix}/events/${slug}`;
  if (contentKind === "legend") return `${prefix}/legends/${slug}`;
  if (contentKind === "extinct") return `${prefix}/extinct/${slug}`;
  if (contentKind === "endangered") return `${prefix}/endangered/${slug}`;
  return articlePath(language, slug);
}

export { SITE };
