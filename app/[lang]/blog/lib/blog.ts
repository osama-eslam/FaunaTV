import "server-only";
import { BlogClient, type Post, type PostSummary } from "@kc-cms/blog";

/**
 * The blog's server-side seam onto the KC Partners CMS.
 *
 * The CMS is the content source; this app is only the head. Everything under
 * app/[lang]/blog reads through this one client so the API key exists in
 * exactly one module.
 *
 * `BlogClient.fromEnv()` reads `KC_BLOG_API_KEY` and `KC_BLOG_API_URL` and
 * throws if either is missing — a missing key is a build/boot failure here
 * rather than an empty blog in production. `KC_BLOG_API_URL` is the CMS host
 * WITHOUT the `/api/v1` suffix; the SDK appends it.
 *
 * The `server-only` import on the first line is the real protection: neither
 * env var is `NEXT_PUBLIC_`, so nothing here can be read from the browser
 * anyway, but if this module is ever pulled into a Client Component the build
 * fails loudly instead of shipping a module that silently reads `undefined`.
 */
export const blog = BlogClient.fromEnv();

/**
 * Every blog page reads the CMS on each request.
 *
 * Zero rather than a positive window because the CMS is the editing surface:
 * an author publishing or correcting an article expects to refresh the live
 * page and see it. The API already agrees — it answers with
 * `Cache-Control: no-store` — so a longer window here would only serve stale
 * HTML around fresh data.
 *
 * Declared here as the single documented statement of the policy — but each
 * route has to write the literal `export const revalidate = 0` itself. Next 16
 * evaluates route segment config statically at build time and rejects an
 * imported binding outright ("Invalid segment configuration export detected"),
 * so re-exporting this constant fails the build rather than silently not
 * applying. Changing the policy means changing this value and the four routes
 * together.
 */
export const BLOG_REVALIDATE = 0;

/** Where the blog lives, unprefixed — the `/en` prefix is added by <Link>. */
export const BLOG_BASE_PATH = "/blog";

/** Posts per page on the index and on a tag listing. */
export const PAGE_SIZE = 12;

/**
 * Headings that belong to the ARTICLE, not to this UI.
 *
 * An article may be written in any language, so "Key takeaways" and "FAQ" are
 * authored in the CMS alongside the body and travel with the post. They are
 * not part of the site's own `lib/i18n` strings and must never be translated
 * against the *page's* language — an Arabic UI can perfectly well be showing a
 * French article.
 *
 * Typed here rather than imported because @kc-cms/blog@0.2.0 does not yet
 * declare `labels` on `Post`, though the API sends it. Delete this block and
 * the intersection below once the SDK's own types carry it.
 */
export interface PostLabels {
  keyTakeaways: string;
  faq: string;
}

/** A `Post` as this app consumes it: the SDK shape plus the article labels. */
export type BlogPost = Post & { labels?: Partial<PostLabels> };

/**
 * Last-resort headings, used only when a post carries no labels at all (an
 * older article written before the CMS grew the field). Anything the CMS does
 * send wins.
 */
const FALLBACK_LABELS: PostLabels = {
  keyTakeaways: "Key takeaways",
  faq: "FAQ",
};

export function labelsFor(post: BlogPost): PostLabels {
  return {
    keyTakeaways: post.labels?.keyTakeaways?.trim() || FALLBACK_LABELS.keyTakeaways,
    faq: post.labels?.faq?.trim() || FALLBACK_LABELS.faq,
  };
}

/** `getPost` with the label field visible to TypeScript. */
export async function getPost(slug: string): Promise<BlogPost | null> {
  return blog.getPost(slug);
}

/**
 * The reading date, formatted in the article's own language when the CMS
 * declares one and in the page's language otherwise. `undefined` locale means
 * "the runtime default", which on a server is not the reader's — so a concrete
 * tag is always passed.
 */
export function formatPostDate(iso: string, locale: string): string {
  return new Date(iso).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export type { Post, PostSummary };
