import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorldScreen from "@/components/world/WorldScreen";
import WorldJsonLd from "@/components/seo/WorldJsonLd";
import { resolveWorld, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { safe } from "@/lib/data/safe";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";
import { localizeWorld } from "@/lib/i18n/localize";
import { getStrings } from "@/lib/i18n/strings";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
  resolveRouteLang,
} from "@/lib/seo/site";

/**
 * Cached and served from the edge, regenerated at most every five minutes.
 *
 * Raised from five minutes. With ~1,200 detail pages, a five-minute window
 * meant the first visitor to any given page after five minutes of quiet paid
 * for a full cold re-render — measured at 1.7s for a blog article and 5.3s for
 * an animal profile, because each one re-runs its Supabase reads. Those cold
 * renders are what "the site hangs" felt like on a page nobody had opened
 * recently, and at this corpus size they were the common case rather than the
 * rare one.
 *
 * An hour is safe here because this is an archive: articles and species files
 * are written by scripts/blog-engine in batches, not edited continuously. When
 * something does need to go live immediately, revalidate it by tag rather than
 * shortening this window for every page on the site.
 *
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
 *
 * Now five minutes again: the reads underneath are cached across requests on
 * their own (lib/cache/server.ts, the hourly feed cache), so a regeneration
 * inside that hour rebuilds from the data cache instead of re-running the
 * Supabase reads that made short windows slow.
 */
export const revalidate = 300;

/**
 * Empty on purpose: nothing is prerendered at build time, and every slug —
 * including one published after the deploy — renders on its first visit and
 * is then cached. Without this export a dynamic segment is never cached.
 */
export function generateStaticParams() {
  return [];
}

const NOT_FOUND_TITLE = { ar: "العالم غير موجود", en: "World not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const result = await safe(`world ${id}`, () => resolveWorld(id));
  if (result.error) return unavailableMetadata(lang);
  const resolved = result.data;

  if (!resolved) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const world = localizeWorld(resolved.row, lang);
  const basePath = `/world/${encodeURIComponent(resolved.id)}`;
  const title = `${world.name} — ${SITE_NAME[lang]}`;
  // The world's own copy, not the site boilerplate. Every world page used to
  // ship the identical site description, which is exactly the duplicate-
  // snippet pattern that gets a set of pages collapsed in search results.
  const description = describe(lang, `${world.name} — ${getStrings(lang).worldPage.description}`);
  const image = world.cover_image_url;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localizedPath(basePath, lang),
      languages: languageAlternates(basePath),
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(basePath, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: image ? [{ url: image, alt: world.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: world.name }] : undefined,
    },
  };
}

export default async function WorldPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const [result, feedResult] = await Promise.all([
    safe(`world ${id}`, () => resolveWorld(id)),
    safe("world feed", getHomeFeedForHydration),
  ]);
  if (result.error || feedResult.error) return <ContentUnavailable lang={lang} />;
  const resolved = result.data;
  const feedData = feedResult.data;

  // A real 404 status rather than a 200 carrying "not found" copy — see the
  // same guard in ../../legend/[slug]/page.tsx.
  if (!resolved) notFound();

  return (
    <>
      <WorldJsonLd world={resolved.row} lang={lang} />
      <WorldScreen id={id} initialFeedData={feedData} />
    </>
  );
}
