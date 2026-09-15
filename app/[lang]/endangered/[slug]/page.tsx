import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import PostBody from "@/components/blog/PostBody";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { canonicalUrl, resolveRouteLang } from "@/lib/seo/site";
import { buildJsonLd, getPost, getRelated, getTranslation, postGone } from "../../blog/lib/blog";
import { endangeredPath, endangeredIndexPath } from "../../blog/lib/knowledge";

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

type Params = { lang: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const post = await getPost(lang, decodeURIComponent(slug), "endangered");
  if (!post) return {};

  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt;

  const canonical = canonicalUrl(endangeredPath(lang, post.slug));

  const other = await getTranslation(post.translation_group_id, lang === "en" ? "ar" : "en");
  const languages: Record<string, string> = { [lang]: canonical };
  if (other) {
    const otherLang = lang === "en" ? "ar" : "en";
    languages[otherLang] = canonicalUrl(endangeredPath(otherLang, other.slug));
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

export default async function EndangeredDetailPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const k = getStrings(lang).knowledge;

  const [found, feed] = await Promise.all([
    getPost(lang, decodeURIComponent(slug), "endangered"),
    getHomeFeedForHydration(),
  ]);

  const post = found ?? (await postGone(lang, "endangered", decodeURIComponent(slug)));

  const related = await getRelated(post);

  return (
    <LegalPageShell initialFeedData={feed}>
      <JsonLd data={buildJsonLd(post, canonicalUrl(endangeredPath(lang, post.slug)), {
          name: getStrings(lang).knowledge.endangeredTitle,
          path: "/endangered",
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
          backHref={endangeredIndexPath(lang)}
          backLabel={k.endangeredTitle}
          related={related}
        />
      </main>
    </LegalPageShell>
  );
}
