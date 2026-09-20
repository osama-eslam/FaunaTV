import "server-only";
import type { Metadata } from "next";
import {
  canonicalUrl,
  openGraphFor,
  pairAlternates,
  twitterFor,
  type MetadataLang,
} from "@/lib/seo/site";
import { getTranslation, type Language, type Post } from "./blog";

/**
 * The metadata block every article-shaped detail route shares — /blog,
 * /events, /legends, /extinct and /endangered.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS IS ONE FUNCTION NOW
 * ---------------------------------------------------------------------------
 * The same thirty lines were copied into all five routes, differing only in
 * which path helper they called. Copies drift, and these had: every one of
 * them hard-coded `x-default` to Arabic, and every one of them built an
 * `openGraph` object with no `locale`, no `alternateLocale` and no `siteName`.
 *
 * That last point is the expensive one. Next.js merges metadata between
 * segments **shallowly** — a page that exports `openGraph` replaces the root
 * layout's entirely — so the majority of the site's URLs were shipping OG
 * cards with no language and no brand on them. Centralising the block is what
 * makes that unforgettable rather than merely fixed once.
 *
 * Returns the translation alongside the metadata so the page body can pass it
 * to `buildJsonLd()` without issuing the same query twice.
 */
export async function articleMetadata(options: {
  post: Post;
  lang: MetadataLang;
  /** The route's own path helper, e.g. `eventPath`. */
  pathFor: (language: Language, slug: string) => string;
}): Promise<{ metadata: Metadata; translation: { url: string; language: Language } | null }> {
  const { post, lang, pathFor } = options;

  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt;

  // Canonical is computed, never read from the row's `canonical_url` column:
  // that column was generated against a different host. See canonicalUrl().
  const canonical = canonicalUrl(pathFor(lang, post.slug));

  // hreflang resolved through the shared translation_group_id rather than by
  // assuming the slug is the same — Arabic articles carry Arabic slugs.
  const otherLang: Language = lang === "en" ? "ar" : "en";
  const other = await getTranslation(post.translation_group_id, otherLang);
  const otherUrl = other ? canonicalUrl(pathFor(otherLang, other.slug)) : null;

  // Only the URLs that really resolve go into the set. A language with no
  // translation is left out rather than pointed at a 404, and `x-default`
  // falls back to whichever side exists — see xDefaultUrl() in lib/seo/site.ts
  // for why the default is English when both do.
  const languages = pairAlternates({
    [lang]: canonical,
    ...(otherUrl ? { [otherLang]: otherUrl } : {}),
  } as { ar?: string; en?: string });

  const images = post.media?.public_url
    ? [{ url: post.media.public_url, alt: post.featured_image_alt ?? title }]
    : null;

  return {
    translation: otherUrl ? { url: otherUrl, language: otherLang } : null,
    metadata: {
      title,
      description,
      alternates: { canonical, languages },
      openGraph: openGraphFor({
        lang,
        title: post.og_title ?? title,
        description: post.og_description ?? description,
        url: canonical,
        type: "article",
        images,
        publishedTime: post.published_at,
        modifiedTime: post.updated_at,
      }),
      twitter: twitterFor({ title, description, images }),
      keywords: post.keywords?.length ? post.keywords : undefined,
    },
  };
}
