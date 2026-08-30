import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "@/components/ui/Link";
import PostCard from "@/components/blog/PostCard";
import { remarkHeadingId } from "@/components/blog/postMarkdown";
import { formatPostDate, blogBasePath, type Post, type PostSummary, type Language } from "@/app/[lang]/blog/lib/blog";

/**
 * The shared body of an article/event/legend detail page: header meta,
 * featured image with attribution, key takeaways, Markdown body, FAQ, tags,
 * sources and related reading.
 *
 * Extracted out of app/[lang]/blog/[slug]/page.tsx (the original article
 * page still renders it directly) so /events/[slug] and /legends/[slug] read
 * the exact same blog_articles row shape without duplicating ~250 lines of
 * markup — the three content kinds differ only in their back-link target and
 * an optional block of kind-specific facts (event dates/location, or the
 * WatchOnFaunaTv CTA), both passed in as slots.
 */
export default function PostBody({
  post,
  language,
  t,
  backHref,
  backLabel,
  headerExtra,
  beforeBody,
  related,
}: {
  post: Post;
  language: Language;
  t: {
    imageCreditPrefix: string;
    keyTakeawaysHeading: string;
    faqHeading: string;
    tagsHeading: string;
    sourcesHeading: string;
    relatedHeading: string;
  };
  backHref: string;
  backLabel: string;
  /** Rendered right after the H1/meta row — event dates/location, watch CTA, etc. */
  headerExtra?: React.ReactNode;
  /** Rendered after the featured image, before the key-takeaways box. */
  beforeBody?: React.ReactNode;
  related: PostSummary[];
}) {
  return (
    <article className="relative mx-auto w-full max-w-3xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
      <Link
        href={backHref}
        className="text-[11px] font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
      >
        {backLabel}
      </Link>

      <header className="mt-6">
        <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">{post.title}</h1>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
          {post.category && (
            <span className="font-semibold text-accent-gold">
              {language === "ar" ? post.category.name_ar : post.category.name_en}
            </span>
          )}
          {post.published_at && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.published_at}>{formatPostDate(post.published_at, language)}</time>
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

      {headerExtra}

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

      {beforeBody}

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
        <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]}>{post.content}</ReactMarkdown>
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
                href={`${blogBasePath(language)}/tag/${tag.slug}`}
                className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-neutral-300 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
              >
                {language === "ar" ? tag.name_ar : tag.name_en}
              </Link>
            ))}
          </div>
        </section>
      )}

      {post.sources?.length > 0 && (
        <section className="mt-12 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
          <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">{t.sourcesHeading}</h2>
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
              <PostCard key={item.id} post={item} language={language} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
