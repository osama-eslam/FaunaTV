import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import PostBody from "@/components/blog/PostBody";
import WatchOnFaunaTv from "@/components/blog/WatchOnFaunaTv";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { canonicalUrl, resolveRouteLang } from "@/lib/seo/site";
import { buildJsonLd, getPost, getRelated, getTranslation, postGone } from "../../blog/lib/blog";
import { legendPath, legendsIndexPath } from "../../blog/lib/knowledge";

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

type Params = { lang: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const post = await getPost(lang, decodeURIComponent(slug), "legend");
  if (!post) return {};

  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt;

  // Canonical is computed, never read from the row's `canonical_url` column:
  // that column was generated against a different host. See canonicalUrl().
  const canonical = canonicalUrl(legendPath(lang, post.slug));

  const other = await getTranslation(post.translation_group_id, lang === "en" ? "ar" : "en");
  const languages: Record<string, string> = { [lang]: canonical };
  if (other) {
    const otherLang = lang === "en" ? "ar" : "en";
    languages[otherLang] = canonicalUrl(legendPath(otherLang, other.slug));
  }
  languages["x-default"] = languages.ar ?? canonical;

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title: post.og_title ?? title,
      description: post.og_description ?? description,
      url: canonical,
      type: "article",
      images: post.media?.public_url ? [post.media.public_url] : undefined,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.media?.public_url ? [post.media.public_url] : undefined,
    },
    keywords: post.keywords?.length ? post.keywords : undefined,
  };
}

export default async function LegendDetailPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const k = getStrings(lang).knowledge;

  const [found, feed] = await Promise.all([
    getPost(lang, decodeURIComponent(slug), "legend"),
    getHomeFeedForHydration(),
  ]);

  // A slug that no longer resolves is either renamed — 308 to its new URL, so
  // the Arabic-slug corpus retired in migration 0004 keeps its inbound links —
  // or genuinely gone, and then a real 404 rather than a soft-404 page
  // carrying "not found" text.
  const post = found ?? (await postGone(lang, "legend", decodeURIComponent(slug)));

  const related = await getRelated(post);

  return (
    <LegalPageShell initialFeedData={feed}>
      <JsonLd data={buildJsonLd(post, canonicalUrl(legendPath(lang, post.slug)), {
          name: getStrings(lang).knowledge.legendsTitle,
          path: "/legends",
        })} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <PostBody
          post={post}
          language={lang}
          t={t}
          backHref={legendsIndexPath(lang)}
          backLabel={k.legendsTitle}
          related={related}
          headerExtra={
            // Only rendered once a real Fauna TV legend-video slug is confirmed
            // for this individual — see reclassify-content.mjs's note on why
            // none of the initial batch has one set yet.
            post.faunatv_legend_slug ? (
              <div className="mt-6">
                <WatchOnFaunaTv
                  legendSlug={post.faunatv_legend_slug}
                  isPremium={post.faunatv_is_premium}
                  language={lang}
                  label={k.watchOnFaunaTv}
                />
              </div>
            ) : undefined
          }
        />
      </main>
    </LegalPageShell>
  );
}
