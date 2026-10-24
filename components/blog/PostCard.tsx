import ContentCard from "@/components/ui/ContentCard";
import {
  postPath,
  formatPostDate,
  type Language,
  type PostSummary,
} from "@/app/[lang]/blog/lib/blog";
import { readingTime } from "@/lib/i18n/taxonomy";

/**
 * One article in a listing.
 *
 * A Server Component — nothing here is interactive, and the card is all a
 * crawler sees of an article before clicking through. Only the <Link>s inside
 * <ContentCard> are client references (they add the `/en` prefix; see
 * components/ui/Link).
 *
 * The shell, the media well and the title treatment come from <ContentCard>,
 * which this shared with AnimalCard and ComparisonCard by copy-paste until the
 * three were consolidated — see the note in that file.
 */
export default function PostCard({
  post,
  language,
}: {
  post: PostSummary;
  language: Language;
}) {
  return (
    <ContentCard
      href={postPath(language, post.content_kind, post.slug)}
      label={post.title}
      title={post.title}
      media={{ src: post.media?.public_url, alt: post.featured_image_alt ?? post.title }}
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
      eyebrow={
        post.category && (
          <span className="text-micro font-bold tracking-[0.2em] text-accent-gold">
            {language === "ar" ? post.category.name_ar : post.category.name_en}
          </span>
        )
      }
    >
      {post.excerpt && (
        <p className="line-clamp-3 text-body leading-body text-neutral-400">{post.excerpt}</p>
      )}

      <p className="mt-auto pt-2 text-micro font-semibold tracking-wide text-neutral-500">
        {post.published_at && (
          <time dateTime={post.published_at}>{formatPostDate(post.published_at, language)}</time>
        )}
        {post.reading_minutes ? ` · ${readingTime(post.reading_minutes, language)}` : ""}
      </p>
    </ContentCard>
  );
}
