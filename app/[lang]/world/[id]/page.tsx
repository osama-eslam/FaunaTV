import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorldScreen from "@/components/world/WorldScreen";
import WorldJsonLd from "@/components/seo/WorldJsonLd";
import { resolveWorld, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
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
 * It used to render on every request, so each crawler hit waited on a database
 * round-trip — slow responses are what make Googlebot lower its crawl rate.
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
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
  const resolved = await resolveWorld(id);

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
  const [resolved, feedData] = await Promise.all([
    resolveWorld(id),
    getHomeFeedForHydration(),
  ]);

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
