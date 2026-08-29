import Image from "next/image";
import Link from "@/components/ui/Link";
import Tag from "@/components/ui/Tag";
import type { PostSummary } from "@kc-cms/blog";
import { formatPostDate } from "@/app/[lang]/blog/lib/blog";

/**
 * One article in a listing.
 *
 * A Server Component on purpose — nothing here is interactive, and the card is
 * the only thing a crawler sees of an article before it clicks through. Only
 * the two <Link>s are client references (they carry the `/en` prefix; see
 * components/ui/Link.tsx).
 *
 * The tag chips are anchors nested beside — never inside — the card's own
 * title link: an <a> within an <a> is invalid HTML and browsers silently
 * unnest it, which loses the inner link entirely.
 */
export default function PostCard({
  post,
  locale,
}: {
  post: PostSummary;
  /** BCP-47 tag used to format the publish date. */
  locale: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-colors duration-500 hover:border-accent-gold/35">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-white/[0.03]"
        aria-label={post.title}
      >
        {post.thumbnailUrl ? (
          <Image
            src={post.thumbnailUrl}
            alt=""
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
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Link key={tag} href={`/blog/tag/${encodeURIComponent(tag)}`}>
                <Tag>{tag}</Tag>
              </Link>
            ))}
          </div>
        )}

        <h2 className="font-heading text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-accent-gold">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        {post.excerpt && (
          <p className="line-clamp-3 text-sm leading-relaxed text-neutral-400">{post.excerpt}</p>
        )}

        <p className="mt-auto pt-2 text-[11px] font-semibold tracking-wide text-neutral-500">
          {post.author.name}
          {" · "}
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt, locale)}</time>
          {post.readingMinutes > 0 && ` · ${post.readingMinutes} min`}
        </p>
      </div>
    </article>
  );
}
