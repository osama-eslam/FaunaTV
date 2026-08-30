import Image from "next/image";
import Link from "@/components/ui/Link";
import {
  postPath,
  formatPostDate,
  type Language,
  type PostSummary,
} from "@/app/[lang]/blog/lib/blog";

/**
 * One article in a listing.
 *
 * A Server Component — nothing here is interactive, and the card is all a
 * crawler sees of an article before clicking through. Only the two <Link>s
 * are client references (they add the `/en` prefix; see components/ui/Link).
 *
 * The tag chips that used to sit here were removed when the blog moved off
 * the CMS: the card's whole surface is now one link to the article, and a
 * nested <a> inside an <a> is invalid HTML that browsers silently unnest.
 */
export default function PostCard({
  post,
  language,
}: {
  post: PostSummary;
  language: Language;
}) {
  const href = postPath(language, post.content_kind, post.slug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-colors duration-500 hover:border-accent-gold/35">
      <Link
        href={href}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-white/[0.03]"
        aria-label={post.title}
      >
        {post.media?.public_url ? (
          <Image
            src={post.media.public_url}
            alt={post.featured_image_alt ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.category && (
          <span className="text-[11px] font-bold tracking-[0.2em] text-accent-gold">
            {language === "ar" ? post.category.name_ar : post.category.name_en}
          </span>
        )}

        <h2 className="font-heading text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-accent-gold">
          <Link href={href}>{post.title}</Link>
        </h2>

        {post.excerpt && (
          <p className="line-clamp-3 text-sm leading-relaxed text-neutral-400">{post.excerpt}</p>
        )}

        <p className="mt-auto pt-2 text-[11px] font-semibold tracking-wide text-neutral-500">
          {post.published_at && (
            <time dateTime={post.published_at}>{formatPostDate(post.published_at, language)}</time>
          )}
          {post.reading_minutes ? ` · ${post.reading_minutes} min` : ""}
        </p>
      </div>
    </article>
  );
}
