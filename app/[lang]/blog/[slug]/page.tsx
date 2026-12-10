import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getChromeNav } from "@/lib/chromeServer";
import remarkGfm from "remark-gfm";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import Link from "@/components/ui/Link";
import PostCard from "@/components/blog/PostCard";
import BlogImageEditor from "@/components/blog/BlogImageEditor";
import { remarkHeadingId } from "@/components/blog/postMarkdown";
import { articleMetadata } from "../lib/articleMetadata";
import type { Language } from "../lib/blog";
import { getStrings } from "@/lib/i18n/strings";
import { canonicalUrl, resolveRouteLang } from "@/lib/seo/site";
import {
  articlePath,
  blogBasePath,
  buildJsonLd,
  formatPostDate,
  getPost,
  getRelated,
  getTranslation,
  postGone,
} from "../lib/blog";
import { safe } from "@/lib/data/safe";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";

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
 * Now five minutes: the article read underneath is cached across requests
 * (blogCached in app/[lang]/blog/lib/blog.ts), so a regeneration mostly
 * rebuilds from the data cache instead of re-running the Supabase reads that
 * made short windows slow. The short window bounds how long a page rendered
 * during an outage can stay cached.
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
  const result = await safe(`post ${slug}`, () => getPost(lang, decodeURIComponent(slug)));
  if (result.error) return unavailableMetadata(lang);
  const post = result.data;

  // An empty object, not a guessed title: the page below either redirects or
  // 404s, and metadata for either should not describe an article that does
  // not exist at this URL.
  if (!post) return {};

  // Canonical, hreflang, Open Graph and the Twitter card all come from one
  // shared builder — see app/[lang]/blog/lib/articleMetadata.ts for why the
  // five article routes no longer each keep their own copy.
  const { metadata } = await articleMetadata({ post, lang, pathFor: articlePath });
  return metadata;
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;

  const [result, chrome] = await Promise.all([
    safe(`post ${slug}`, () => getPost(lang, decodeURIComponent(slug))),
    getChromeNav(lang),
  ]);
  if (result.error) return <ContentUnavailable lang={lang} />;
  const found = result.data;

  // A slug that no longer resolves is either renamed — 308 to its new URL, so
  // the Arabic-slug corpus retired in migration 0004 keeps its inbound links —
  // or genuinely gone, and then a real 404 rather than a soft-404 page
  // carrying "not found" text.
  const post = found ?? (await postGone(lang, "article", decodeURIComponent(slug)));

  const related = await getRelated(post);

  // The same article in the other language, when one is published. Passed into
  // the graph as workTranslation/translationOfWork so the bilingual pairing is
  // stated in the structured data too, not only in the hreflang tags.
  const otherLang: Language = lang === "en" ? "ar" : "en";
  const sibling = await getTranslation(post.translation_group_id, otherLang);
  const translation = sibling
    ? { url: canonicalUrl(articlePath(otherLang, sibling.slug)), language: otherLang }
    : null;

  return (
    <LegalPageShell chrome={chrome}>
      {/*
        One graph: BlogPosting, plus FAQPage only when the article actually has
        a FAQ. An empty FAQPage node is a structured-data error, not a neutral
        omission.
      */}
      <JsonLd
        data={buildJsonLd(
          post,
          canonicalUrl(articlePath(lang, post.slug)),
          { name: getStrings(lang).blog.title, path: "/blog" },
          translation,
        )}
      />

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
            className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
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

            {/* Editorial accountability: a named team, its method, and a
                corrections path — on the article itself, not buried in a
                policy page a reviewer may never open. */}
            <p className="mt-4 text-xs leading-relaxed text-neutral-500">
              {t.bylinePrefix}{" "}
              <Link
                href={`${lang === "en" ? "/en" : ""}/about#editorial`}
                className="font-semibold text-neutral-300 underline decoration-white/20 underline-offset-2 hover:text-accent-gold"
              >
                {t.bylineName}
              </Link>
              {" — "}
              {t.bylineNote}{" "}
              <Link
                href={`${lang === "en" ? "/en" : ""}/legal/editorial-policy`}
                className="underline decoration-white/20 underline-offset-2 hover:text-accent-gold"
              >
                {t.editorialPolicyLink}
              </Link>
            </p>
          </header>

          <BlogImageEditor
            articleId={post.id}
            currentImageUrl={post.media?.public_url ?? null}
            currentImageAlt={post.featured_image_alt ?? null}
            currentImageWidth={post.media?.width ?? null}
            currentImageHeight={post.media?.height ?? null}
            currentAttribution={post.media?.attribution ?? null}
            currentSourcePage={post.media?.source_page ?? null}
            imageCreditPrefix={t.imageCreditPrefix}
          />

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
              <div className="mt-6 divide-y divide-white/8 border-y border-edge-hairline">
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
                    className="inline-flex items-center rounded-full border border-edge bg-white/[0.04] px-3 py-1 text-micro font-semibold text-neutral-300 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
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
            <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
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
