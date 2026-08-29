import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Root } from "mdast";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import Link from "@/components/ui/Link";
import PostCard from "@/components/blog/PostCard";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { resolveRouteLang } from "@/lib/seo/site";
import {
  articlePath,
  blogBasePath,
  buildJsonLd,
  formatPostDate,
  getPost,
  getRelated,
  getTranslation,
} from "../lib/blog";

/**
 * Read on every request — see BLOG_REVALIDATE in ../lib/blog. Written as a
 * literal because Next 16 evaluates route segment config statically.
 */
export const revalidate = 0;

/**
 * Pandoc-style heading anchors: `## Some heading {#some-slug}`.
 *
 * The content engine writes anchors into the Markdown so that headings have
 * stable ids an in-page table of contents (or an external link) can target.
 * Plain Markdown has no such syntax, so without this the marker renders as
 * literal text at the end of the heading AND no element carries the id —
 * both halves of the bug come from the same missing step.
 *
 * Deliberately inline rather than a dependency. The packaged alternatives
 * (rehype-slug and friends) do something different: they *invent* ids by
 * slugifying heading text, which would silently disagree with the ids the
 * author already chose — and would mangle them outright for Arabic headings.
 *
 * Only top-level headings are walked because that is where mdast puts them; a
 * heading nested in a blockquote or list item is not a link target.
 */
const HEADING_ID = /\s*\{#([^}\s]+)\}\s*$/;

function remarkHeadingId() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "heading") continue;

      // The marker is the last thing in the heading and survives inline
      // parsing as plain text, so the last child is the only one to check.
      const last = node.children.at(-1);
      if (!last || last.type !== "text") continue;

      const match = HEADING_ID.exec(last.value);
      if (!match) continue;

      last.value = last.value.slice(0, match.index).trimEnd();
      node.data = {
        ...node.data,
        // `hProperties` is how an mdast node asks the hast conversion for a
        // real attribute on the rendered <h2>; setting `id` on the mdast node
        // itself would go nowhere.
        hProperties: { ...(node.data?.hProperties ?? {}), id: match[1] },
      };
    }
  };
}

type Params = { lang: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const post = await getPost(lang, decodeURIComponent(slug));

  // An empty object, not a guessed title: the page below calls notFound(), and
  // metadata for a 404 should not describe an article that does not exist.
  if (!post) return {};

  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt;

  // hreflang resolved through the shared translation_group_id rather than by
  // assuming the slug is the same — Arabic articles carry Arabic slugs.
  const other = await getTranslation(post.translation_group_id, lang === "en" ? "ar" : "en");
  const languages: Record<string, string> = {};
  languages[lang] = post.canonical_url ?? articlePath(lang, post.slug);
  if (other) {
    const otherLang = lang === "en" ? "ar" : "en";
    languages[otherLang] = `https://www.faunatv.com${articlePath(otherLang, other.slug)}`;
    languages["x-default"] = languages.ar ?? languages[lang];
  }

  return {
    title,
    description,
    alternates: { canonical: post.canonical_url ?? undefined, languages },
    openGraph: {
      title: post.og_title ?? title,
      description: post.og_description ?? description,
      url: post.canonical_url ?? undefined,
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

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;

  const [post, feed] = await Promise.all([
    getPost(lang, decodeURIComponent(slug)),
    getHomeFeedForHydration(),
  ]);

  // A real 404 status rather than a 200 carrying "not found" text — the same
  // reasoning as the legend pages: a soft 404 leaves a dead URL indexed.
  if (!post) notFound();

  const related = await getRelated(post);

  return (
    <LegalPageShell initialFeedData={feed}>
      {/*
        One graph: BlogPosting, plus FAQPage only when the article actually has
        a FAQ. An empty FAQPage node is a structured-data error, not a neutral
        omission.
      */}
      <JsonLd data={buildJsonLd(post)} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <article className="relative mx-auto w-full max-w-3xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <Link
            href={blogBasePath(lang)}
            className="text-[11px] font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t.backToBlog}
          </Link>

          <header className="mt-6">
            <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              {post.category && (
                <span className="font-semibold text-accent-gold">
                  {lang === "ar" ? post.category.name_ar : post.category.name_en}
                </span>
              )}
              {post.published_at && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.published_at}>{formatPostDate(post.published_at, lang)}</time>
                </>
              )}
              {post.reading_minutes ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.reading_minutes} min</span>
                </>
              ) : null}
            </div>
          </header>

          {post.media?.public_url && (
            <figure className="mt-10">
              <Image
                src={post.media.public_url}
                alt={post.featured_image_alt ?? ""}
                width={post.media.width ?? 1200}
                height={post.media.height ?? 675}
                priority
                className="w-full rounded-2xl border border-white/8 object-cover"
              />
              {/*
                Attribution is not decoration. Most Wikimedia Commons images are
                CC BY or CC BY-SA, which permit reuse only WITH credit — so this
                caption is the condition under which the photograph may legally
                appear here at all.
              */}
              {post.media.attribution && (
                <figcaption className="mt-3 text-[11px] leading-relaxed text-neutral-500">
                  {t.imageCreditPrefix}{" "}
                  {post.media.source_page ? (
                    <a
                      href={post.media.source_page}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                    >
                      {post.media.attribution}
                    </a>
                  ) : (
                    post.media.attribution
                  )}
                </figcaption>
              )}
            </figure>
          )}

          {post.key_takeaways?.length > 0 && (
            <aside className="mt-12 rounded-2xl border border-accent-gold/25 bg-accent-gold/[0.04] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-accent-gold">
                {t.keyTakeawaysHeading}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-neutral-300">
                {post.key_takeaways.map((takeaway, i) => (
                  <li key={i}>{takeaway}</li>
                ))}
              </ul>
            </aside>
          )}

          <div className="prose prose-invert mt-12 max-w-none prose-headings:font-heading prose-headings:text-white prose-a:text-accent-gold prose-a:no-underline hover:prose-a:underline prose-strong:text-white prose-code:text-accent-gold-bright prose-blockquote:border-accent-gold/40 prose-th:text-white">
            <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]}>
              {post.content}
            </ReactMarkdown>
          </div>

          {post.faq?.length > 0 && (
            <section className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-white">{t.faqHeading}</h2>
              <div className="mt-6 divide-y divide-white/8 border-y border-white/8">
                {post.faq.map((entry, i) => (
                  <div key={i} className="py-5">
                    <h3 className="font-semibold text-white">{entry.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">{entry.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {post.tags?.length > 0 && (
            <section className="mt-12">
              <h2 className="sr-only">{t.tagsHeading}</h2>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`${blogBasePath(lang)}/tag/${tag.slug}`}
                    className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-neutral-300 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
                  >
                    {lang === "ar" ? tag.name_ar : tag.name_en}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/*
            The fact-check trail. Wildlife writing is full of numbers that
            circulate without provenance, so the sources an article was built
            from are published with it rather than kept in a database column
            nobody sees.
          */}
          {post.sources?.length > 0 && (
            <section className="mt-12 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">
                {t.sourcesHeading}
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
                {post.sources.map((source, i) => (
                  <li key={i}>
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                      >
                        {source.title}
                      </a>
                    ) : (
                      <span className="text-neutral-400">{source.title}</span>
                    )}
                    {source.publisher && <span> — {source.publisher}</span>}
                    {source.note && <span className="block text-neutral-600">{source.note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-white">{t.relatedHeading}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <PostCard key={item.id} post={item} language={lang} />
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </LegalPageShell>
  );
}
