import "server-only";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { timeoutFetch } from "@/lib/data/timeoutFetch";
import { ORGANIZATION_ID, contentRights, imageRights, websiteId } from "@/lib/seo/entity";
import { breadcrumbList } from "@/lib/seo/structuredData";
import { getStrings } from "@/lib/i18n/strings";

/**
 * The blog's data layer — now reading from Fauna TV's OWN Supabase project.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS REPLACED THE BUNZY SDK
 * ---------------------------------------------------------------------------
 * This module used to wrap `@kc-cms/blog`, which read articles from a hosted
 * CMS at app.bunzy.io. Every article, every image and every SEO record lived
 * on someone else's infrastructure, reachable only while that service was up
 * and that API key was valid.
 *
 * The content now lives in a Supabase project Fauna TV owns, with the images
 * in Fauna TV's own storage bucket. Nothing in the runtime path touches Bunzy.
 *
 * ---------------------------------------------------------------------------
 * WHICH SUPABASE — THIS IS THE IMPORTANT PART
 * ---------------------------------------------------------------------------
 * This is NOT the application's Supabase project. The app's legends, worlds,
 * users, entitlements and payments live in a different project entirely
 * (NEXT_PUBLIC_SUPABASE_URL). The blog has its own project, its own keys, its
 * own tables, and no foreign key crosses between them.
 *
 * Reads here use the PUBLISHABLE key, not the secret one. RLS on the blog
 * project exposes only `status = 'published'` rows to that key, so a draft
 * cannot leak even if this client were somehow reached from elsewhere. Writes
 * happen exclusively in scripts/blog-engine with the secret key, which never
 * appears in the Next.js runtime at all.
 */

const url = process.env.BLOG_SUPABASE_URL;
const key = process.env.BLOG_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error(
    "Missing BLOG_SUPABASE_URL / BLOG_SUPABASE_PUBLISHABLE_KEY — the blog reads " +
      "from the dedicated blog Supabase project."
  );
}

/**
 * Shared by lib/knowledge.ts too — one client, one connection pool, and one
 * place where the publishable key is read. Exported rather than duplicated so
 * a future change to auth options cannot apply to only half the reads.
 */
export const db = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: { fetch: timeoutFetch },
});

/**
 * A blog read cached across requests for five minutes.
 *
 * The listings render on every request and the detail pages regenerate
 * whenever their window lapses, and each of those used to query the blog
 * project afresh. Cached, a given page of a listing or a given article leaves
 * the database at most once per window however much traffic it gets.
 *
 * The readers wrapped in this keep throwing on a failed query, which is what
 * makes the cache an outage buffer too: `unstable_cache` never stores a thrown
 * result, and while the refresh of an expired entry keeps failing the last
 * good value is what callers receive. Pages reach these through `safe()`
 * (lib/data/safe.ts), which turns a failure with no cached value behind it
 * into a fallback page rather than a 500.
 */
// Typed through `F` rather than its parameters so a reader's default
// arguments survive — inferring `A` from a function with defaults widens them
// to `unknown`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function blogCached<F extends (...args: any[]) => Promise<unknown>>(name: string, read: F): F {
  return unstable_cache(read, ["blog", name], { revalidate: 300, tags: ["blog"] }) as unknown as F;
}

/**
 * Listing pages (which read `?page=`) render on each request. Detail pages are
 * cached for 300 seconds instead — see the `revalidate` export on any
 * app/[lang]/<section>/[slug]/page.tsx.
 *
 * Each route writes its literal itself: Next 16 evaluates route segment
 * config statically and rejects an imported binding.
 */
export const BLOG_REVALIDATE = 0;

export const PAGE_SIZE = 12;

/** Arabic is served unprefixed, English under /en — matching the whole site. */
export function blogBasePath(language: Language): string {
  return language === "en" ? "/en/blog" : "/blog";
}

export function articlePath(language: Language, slug: string): string {
  return `${blogBasePath(language)}/${slug}`;
}

export type Language = "en" | "ar";

/**
 * Path for a blog_articles row of any content_kind. PostCard (and anything
 * else rendering a mixed list of articles/events/legends, such as
 * RelatedRail) must use this rather than articlePath() directly — a legend
 * or event row does not live at /blog/<slug>, and after the two topics were
 * reclassified out of the article corpus, that URL would 404 for them.
 */
export function postPath(language: Language, kind: ContentKind, slug: string): string {
  const prefix = language === "en" ? "/en" : "";
  if (kind === "event") return `${prefix}/events/${slug}`;
  if (kind === "legend") return `${prefix}/legends/${slug}`;
  if (kind === "extinct") return `${prefix}/extinct/${slug}`;
  if (kind === "endangered") return `${prefix}/endangered/${slug}`;
  return articlePath(language, slug);
}

/**
 * Articles, wildlife events, wildlife legends, extinct animals and endangered
 * animals all live in blog_articles and are distinguished by this discriminator
 * — see migration 0002 for why they are one table rather than five, and 0003
 * for the two species sections added later.
 *
 * Every query below filters on it. Without that filter an event would appear
 * both at /events/<slug> and in the /blog listing, which is the duplicate URL
 * the brief forbids.
 */
export type ContentKind = "article" | "event" | "legend" | "extinct" | "endangered";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BlogMedia {
  public_url: string;
  license: string | null;
  license_url: string | null;
  attribution: string | null;
  source_page: string | null;
  author: string | null;
  width: number | null;
  height: number | null;
}

export interface PostSummary {
  id: string;
  translation_group_id: string;
  language: Language;
  title: string;
  slug: string;
  excerpt: string;
  reading_minutes: number | null;
  published_at: string | null;
  featured_image_alt: string | null;
  media: BlogMedia | null;
  category: { slug: string; name_en: string; name_ar: string } | null;
  content_kind: ContentKind;
  event_start_date: string | null;
  event_end_date: string | null;
  event_location: string | null;
  /** Soft reference to a legend page on the main Fauna TV site. */
  faunatv_legend_slug: string | null;
  faunatv_is_premium: boolean;
}

export interface Post extends PostSummary {
  content: string;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  keywords: string[];
  key_takeaways: string[];
  faq: FaqEntry[];
  word_count: number | null;
  updated_at: string;
  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  tags: Array<{ slug: string; name_en: string; name_ar: string }>;
  event_timeline: Array<{ date?: string; period?: string; label?: string; detail?: string }>;
}

/**
 * The column list is spelled out rather than `*` so that adding an operational
 * column to the table later (a scoring field, an internal note) cannot start
 * shipping it to the browser by accident.
 */
const SUMMARY_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  category:category_id ( slug, name_en, name_ar ),
  content_kind, event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium
`;

const FULL_COLUMNS = `
  ${SUMMARY_COLUMNS},
  content, seo_title, seo_description, canonical_url, og_title, og_description,
  keywords, key_takeaways, faq, word_count, updated_at, sources, event_timeline
`;

export interface PostList {
  posts: PostSummary[];
  page: number;
  totalPages: number;
  total: number;
}

/** Published posts in one language, newest first. */
export const getPosts = blogCached("getPosts", async function getPosts(
  language: Language,
  page = 1,
  pageSize = PAGE_SIZE,
  kind: ContentKind = "article"
): Promise<PostList> {
  const from = (page - 1) * pageSize;

  const { data, count, error } = await db
    .from("blog_articles")
    .select(SUMMARY_COLUMNS, { count: "exact" })
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind)
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`blog: ${error.message}`);

  return {
    posts: (data ?? []) as unknown as PostSummary[],
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

/** A tag's stable slug and its two display names. */
export interface TagRef {
  slug: string;
  name_en: string;
  name_ar: string;
}

/**
 * One tag by slug, or null when nothing carries that identifier.
 *
 * The tag archive page's own header comment says "the URL is the same in both
 * languages while the heading reads in the reader's" — but nothing ever read
 * the display names, so the `<h1>`, the `<title>` and the meta description all
 * showed the raw ASCII slug. On an Arabic page that is a Latin identifier
 * where the topic should be, which is both the page's most important on-page
 * signal and the first thing a reader sees in a result.
 */
export const getTag = blogCached("getTag", async function getTag(slug: string): Promise<TagRef | null> {
  const { data, error } = await db
    .from("blog_tags")
    .select("slug, name_en, name_ar")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`blog tag: ${error.message}`);
  return (data as TagRef | null) ?? null;
});

/** A tag's display name in one language, falling back to the other, then the slug. */
export function tagName(tag: TagRef | null, language: Language, slug: string): string {
  if (!tag) return slug;
  const preferred = language === "ar" ? tag.name_ar : tag.name_en;
  return preferred?.trim() || tag.name_en?.trim() || tag.name_ar?.trim() || slug;
}

/** Published posts carrying a tag. */
// `cache()`d: generateMetadata reads the total to decide `noindex`, and the
// page reads the same listing to render — one query per request between them.
export const getPostsByTag = cache(blogCached("getPostsByTag", async function getPostsByTag(
  language: Language,
  tagSlug: string,
  page = 1,
  pageSize = PAGE_SIZE
): Promise<PostList> {
  // Both lookups throw on failure like the main query: read as "no rows", an
  // outage would be cached as an empty archive (see blogCached).
  const { data: tag, error: tagError } = await db
    .from("blog_tags")
    .select("id")
    .eq("slug", tagSlug)
    .maybeSingle();

  if (tagError) throw new Error(`blog tag: ${tagError.message}`);
  if (!tag) return { posts: [], page, total: 0, totalPages: 1 };

  const { data: joins, error: joinError } = await db
    .from("blog_article_tags")
    .select("article_id")
    .eq("tag_id", tag.id);

  if (joinError) throw new Error(`blog tag: ${joinError.message}`);

  const ids = (joins ?? []).map((j) => j.article_id);
  if (!ids.length) return { posts: [], page, total: 0, totalPages: 1 };

  const from = (page - 1) * pageSize;
  const { data, count, error } = await db
    .from("blog_articles")
    .select(SUMMARY_COLUMNS, { count: "exact" })
    .in("id", ids)
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", "article")
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`blog: ${error.message}`);

  return {
    posts: (data ?? []) as unknown as PostSummary[],
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
}));

/* -------------------------------------------------------------------------- */
/* Slug redirects                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Anything that owns a slug and can be renamed. The five content kinds plus
 * the two knowledge entities, matching blog_slug_redirects.entity_type.
 */
export type SlugEntity = ContentKind | "animal" | "comparison";

/**
 * Where a slug that no longer resolves should send the reader, or null.
 *
 * Migration 0004 replaced every Arabic slug with its English counterpart, so
 * roughly 400 live URLs changed at once. A renamed URL that 404s throws away
 * whatever ranking and inbound links it had, so each route asks this before
 * calling notFound() and serves a 308 when there is an answer.
 *
 * One indexed primary-key lookup, and only on the miss path — a request for a
 * slug that resolves never reaches it.
 */
export async function getSlugRedirect(
  entity: SlugEntity,
  language: Language,
  slug: string
): Promise<string | null> {
  const { data, error } = await db
    .from("blog_slug_redirects")
    .select("new_slug")
    .eq("entity_type", entity)
    .eq("language", language)
    .eq("old_slug", slug)
    .maybeSingle();

  // A missing redirect table must degrade to a plain 404, not a 500: the
  // redirect is a courtesy to old links, and the page is already gone either
  // way. Logged rather than swallowed silently so a genuinely broken table
  // does not look like an empty one forever.
  if (error) {
    console.error(`blog: slug redirect lookup failed — ${error.message}`);
    return null;
  }

  return (data as { new_slug: string } | null)?.new_slug ?? null;
}

/**
 * Terminal handler for a post slug that did not resolve: 308 to the renamed
 * URL if one is recorded, otherwise a real 404.
 *
 * Every /blog, /events, /legends, /extinct and /endangered detail route ends
 * its miss path here, so the redirect rule lives in one place rather than
 * five. Returns `never` — both branches throw — which lets a caller write
 * `if (!post) await postGone(...)` and still have TypeScript narrow `post`
 * to non-null afterwards.
 */
export async function postGone(
  language: Language,
  kind: ContentKind,
  slug: string
): Promise<never> {
  const target = await getSlugRedirect(kind, language, slug);
  if (target) permanentRedirect(postPath(language, kind, target));
  notFound();
}

/** One published article, or null. */
export const getPost = cache(blogCached("getPost", async function getPost(
  language: Language,
  slug: string,
  kind: ContentKind = "article"
): Promise<Post | null> {
  const { data, error } = await db
    .from("blog_articles")
    .select(FULL_COLUMNS)
    .eq("language", language)
    .eq("slug", slug)
    .eq("status", "published")
    .eq("content_kind", kind)
    .maybeSingle();

  if (error) throw new Error(`blog: ${error.message}`);
  if (!data) return null;

  const post = data as unknown as Post;

  const { data: tagRows } = await db
    .from("blog_article_tags")
    .select("tag:tag_id ( slug, name_en, name_ar )")
    .eq("article_id", post.id);

  // PostgREST types an embedded relation as an array even when the foreign key
  // makes it at most one row, so the shape is normalised here rather than
  // asserted — `flat()` handles both without a cast that could hide a real
  // schema change later.
  post.tags = (tagRows ?? [])
    .flatMap((row) => {
      const tag = (row as { tag: Post["tags"][number] | Post["tags"] | null }).tag;
      if (!tag) return [];
      return Array.isArray(tag) ? tag : [tag];
    })
    .filter(Boolean);

  return post;
}));

/**
 * The same article in the other language.
 *
 * This is what makes hreflang correct: the counterpart is found through the
 * shared translation_group_id rather than by assuming the slug is the same.
 * Since migration 0004 the two languages usually DO share a slug — the Arabic
 * row takes the English one — but "usually" is not a guarantee a canonical
 * tag may rest on, and a future rename of one language alone would silently
 * produce a wrong hreflang pair if this guessed.
 */
export const getTranslation = cache(async function getTranslation(
  translationGroupId: string,
  language: Language
): Promise<{ slug: string; language: Language } | null> {
  const { data } = await db
    .from("blog_articles")
    .select("slug, language")
    .eq("translation_group_id", translationGroupId)
    .eq("language", language)
    .eq("status", "published")
    .maybeSingle();

  return (data as { slug: string; language: Language } | null) ?? null;
});

/**
 * Related reading.
 *
 * Prefers articles this one actually links to (the editorial link graph built
 * by scripts/blog-engine/link.mjs), then fills from the same category. Falling
 * back to category rather than to "newest" matters: a related-articles strip
 * that shows whatever was published last is not related to anything.
 */
export async function getRelated(post: Post, limit = 3): Promise<PostSummary[]> {
  const { data: links } = await db
    .from("blog_article_links")
    .select("target_article_id")
    .eq("source_article_id", post.id)
    .limit(limit);

  const ids = (links ?? []).map((l) => l.target_article_id);

  if (ids.length) {
    const { data } = await db
      .from("blog_articles")
      .select(SUMMARY_COLUMNS)
      .in("id", ids)
      .eq("status", "published");
    if (data?.length) return data as unknown as PostSummary[];
  }

  if (!post.category) return [];

  const { data: sameCategory } = await db
    .from("blog_articles")
    .select(`${SUMMARY_COLUMNS}, category_id`)
    .eq("language", post.language)
    .eq("status", "published")
    .neq("id", post.id)
    .order("published_at", { ascending: false })
    .limit(limit);

  return (sameCategory ?? []) as unknown as PostSummary[];
}

/**
 * Every published slug in a language — used by the sitemaps.
 *
 * The title, the featured image and its alt text ride along so the section
 * sitemaps can carry a Google image-sitemap `<image:image>` block per URL.
 * They are three columns on a row that is already being read, so this costs no
 * extra round-trip; the alternative was a second query per corpus purely to
 * learn the picture a page was already rendering.
 */
export const getAllPublished = blogCached("getAllPublished", async function getAllPublished(language: Language, kind?: ContentKind) {
  let q = db
    .from("blog_articles")
    .select(
      "slug, title, updated_at, published_at, content_kind, translation_group_id, featured_image_alt, media:featured_image_id ( public_url )"
    )
    .eq("language", language)
    .eq("status", "published");

  if (kind) q = q.eq("content_kind", kind);

  const { data, error } = await q.order("published_at", { ascending: false });

  if (error) throw new Error(`blog: ${error.message}`);

  // PostgREST returns an embedded relation as an array even when the foreign
  // key makes it at most one row. Flattened to a single `image` field here so
  // no caller has to know that, and so the sitemap entry shape is uniform
  // across the three corpora that feed it.
  return (data ?? []).map((row) => {
    const media = (row as unknown as { media: { public_url: string } | { public_url: string }[] | null }).media;
    const picked = Array.isArray(media) ? media[0] : media;
    return {
      ...(row as unknown as SitemapRow),
      image: picked?.public_url
        ? { loc: picked.public_url, title: (row as unknown as SitemapRow).title, caption: (row as unknown as SitemapRow).featured_image_alt }
        : null,
    };
  });
});

/** The shape `getAllPublished` reads, before its media relation is flattened. */
interface SitemapRow {
  slug: string;
  title: string;
  updated_at: string;
  published_at: string | null;
  content_kind: ContentKind;
  translation_group_id: string;
  featured_image_alt: string | null;
}

/**
 * The fewest published articles a tag archive needs before it is indexed.
 *
 * A tag carried by one or two articles produces an archive page that is just
 * those one or two cards — the same title and excerpt as the articles
 * themselves, under a different URL. Fourteen such archives were in the
 * sitemap, and thin index pages that only repeat other pages are what
 * AdSense's and Search's low-value-content checks count against a site. Below
 * this threshold the archive still renders for readers (and keeps `follow`),
 * but carries `noindex` and is left out of every sitemap.
 *
 * Raised from 3 to 10 after the AdSense "low value content" rejection: the
 * 2026-11-02 crawl found 39 of 66 submitted tag archives under 500 words —
 * pages of nothing but repeated titles and excerpts. Ten cards is the point
 * where an archive is a genuine topic hub rather than a duplicate of a few
 * article teasers.
 */
export const MIN_INDEXABLE_TAG_ARTICLES = 10;

/**
 * Tag slugs carried by at least MIN_INDEXABLE_TAG_ARTICLES published articles
 * in a language — the tag archives worth submitting to search.
 *
 * A tag archive page only exists in a language once a published article in
 * that language carries the tag — blog/tag/[slug] answers 404 for an empty
 * pairing — so the sitemap must enumerate tags per language rather than once
 * for the whole site.
 */
export const getPublishedTagSlugs = blogCached("getPublishedTagSlugs", async function getPublishedTagSlugs(language: Language): Promise<string[]> {
  const { data: posts, error } = await db
    .from("blog_articles")
    .select("id")
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", "article");

  if (error) throw new Error(`blog tags: ${error.message}`);

  const ids = (posts ?? []).map((row) => (row as { id: string }).id);
  if (!ids.length) return [];

  const { data: joins, error: joinError } = await db
    .from("blog_article_tags")
    .select("tag:tag_id ( slug )")
    .in("article_id", ids);

  if (joinError) throw new Error(`blog tags: ${joinError.message}`);

  const counts = new Map<string, number>();
  const bump = (slug: string) => counts.set(slug, (counts.get(slug) ?? 0) + 1);
  for (const row of joins ?? []) {
    // PostgREST embeds a to-one relation as an array, so both shapes are
    // accepted here rather than cast — see the same note in getPost.
    const tag = (row as { tag: { slug: string } | { slug: string }[] | null }).tag;
    if (!tag) continue;
    if (Array.isArray(tag)) {
      for (const t of tag) bump(t.slug);
    } else {
      bump(tag.slug);
    }
  }
  return [...counts]
    .filter(([, count]) => count >= MIN_INDEXABLE_TAG_ARTICLES)
    .map(([slug]) => slug)
    .sort();
});

/** Date in the article's own language. */
export function formatPostDate(iso: string | null, locale: Language): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * The section an article belongs to, named in its own language.
 *
 * Derived from `content_kind` rather than from the route, so the label is
 * correct wherever the row is rendered and stays correct when a topic is
 * reclassified between corpora (which scripts/blog-engine/reclassify-content.mjs
 * does in bulk).
 */
export function sectionLabel(post: Pick<Post, "content_kind" | "language">): string {
  const t = getStrings(post.language);
  switch (post.content_kind) {
    case "event":
      return t.knowledge.eventsTitle;
    case "legend":
      return t.knowledge.legendsTitle;
    case "extinct":
      return t.knowledge.extinctTitle;
    case "endangered":
      return t.knowledge.endangeredTitle;
    default:
      return t.blog.title;
  }
}

/**
 * What an article is *about*, typed so that an individual animal is never
 * mistaken for a whole species.
 *
 * This is the distinction the brief is most explicit about, and it is a real
 * one in the data: the `legend` corpus is the biography of one named animal —
 * Scarface, the Tsavo man-eaters — while `extinct` and `endangered` are
 * species-level files. Marking a named individual as a taxon would be an
 * inaccurate claim about a real subject, so:
 *
 *   legend            → a plain `Thing`. Named, particular, not a taxon.
 *   extinct/endangered→ `Thing` with `additionalType: Taxon`, which says
 *                       "this subject is a biological taxon" without asserting
 *                       a rank the row does not record.
 *   article/event     → no `about` at all. The subject varies per article and
 *                       is not recorded in a field, and an invented one is
 *                       worse than a missing one.
 *
 * `null` means "emit nothing", which is a deliberate outcome rather than a
 * gap — see the "do not mark content with inaccurate schema" rule.
 */
function articleSubject(post: Post, canonical: string): Record<string, unknown> | null {
  if (post.content_kind === "legend") {
    return {
      "@type": "Thing",
      "@id": `${canonical}#subject`,
      name: post.title,
      description: post.excerpt,
      subjectOf: { "@id": `${canonical}#article` },
    };
  }
  if (post.content_kind === "extinct" || post.content_kind === "endangered") {
    return {
      "@type": "Thing",
      "@id": `${canonical}#subject`,
      additionalType: "https://schema.org/Taxon",
      name: post.title,
      description: post.excerpt,
      subjectOf: { "@id": `${canonical}#article` },
    };
  }
  return null;
}

/**
 * schema.org graph for an article.
 *
 * Built here rather than delivered by a CMS. Emits BlogPosting always, and
 * FAQPage only when the article actually has a FAQ — an empty FAQPage node is
 * a structured-data error, not a neutral omission.
 *
 * `canonical` is passed in rather than read from `post.canonical_url`. That
 * column was written by the generator against a hard-coded host that is not
 * the one this site serves from, and a JSON-LD `@id`/`url` disagreeing with
 * the page's own `<link rel="canonical">` is a structured-data mismatch Google
 * resolves by ignoring the markup. The caller computes it with canonicalUrl()
 * so the two can never diverge.
 */
export function buildJsonLd(
  post: Post,
  canonical: string,
  /**
   * The listing this article belongs to — its name and unlocalized path.
   *
   * Optional only so a caller that genuinely has no parent listing can omit
   * it; all five article routes pass one. Without it the article emitted no
   * BreadcrumbList at all, which is why a knowledge page showed a bare URL in
   * a result while a legend page showed a labelled path.
   */
  section?: { name: string; path: string },
  /**
   * The same article in the other language, when one is published.
   *
   * Emitted as `workTranslation`/`translationOfWork`, which is schema.org's
   * own way of saying "these two documents are one work in two languages".
   * hreflang already says it to Google; this says it to every consumer that
   * reads the graph and not the `<head>`, which includes most AI crawlers.
   * Omitted entirely when there is no translation — an article with no English
   * cut must not claim one.
   */
  translation?: { url: string; language: Language } | null
): Record<string, unknown> {
  /**
   * The featured image as a full ImageObject rather than a bare URL string.
   *
   * The bare string was legal but lossy: it discarded the dimensions and the
   * alt text the row already carries, and Google's image handling reads both.
   * `representativeOfPage` is the flag that marks this as the picture the page
   * is *about*, which is what makes it eligible to be the thumbnail.
   */
  const image = post.media?.public_url
    ? {
        "@type": "ImageObject",
        url: post.media.public_url,
        contentUrl: post.media.public_url,
        width: post.media.width ?? undefined,
        height: post.media.height ?? undefined,
        caption: post.featured_image_alt ?? undefined,
        creditText: post.media.attribution ?? undefined,
        // The image's own licence(s), not the page's — an article may embed a
        // Commons photo under a CC licence while the article text itself is
        // the site's. See imageRights() in lib/seo/entity.ts.
        ...imageRights({
          lang: post.language,
          licenseUrl: post.media.license_url,
          sourcePage: post.media.source_page,
          author: post.media.author,
        }),
        representativeOfPage: true,
      }
    : undefined;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${canonical}#article`,
      headline: post.seo_title ?? post.title,
      name: post.title,
      description: post.seo_description ?? post.excerpt,
      inLanguage: post.language,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      mainEntityOfPage: canonical,
      url: canonical,
      wordCount: post.word_count ?? undefined,
      keywords: post.keywords?.length ? post.keywords.join(", ") : undefined,
      image,
      // The section this article belongs to, named in the reader's own
      // language. It is how a crawler groups /endangered/... apart from
      // /blog/..., and none of the five article routes declared one.
      articleSection: sectionLabel(post),
      /**
       * `@id` references, not inline nodes.
       *
       * These were two anonymous `{"@type":"Organization"}` literals, which
       * means every article on the site minted its own disconnected publisher
       * instead of pointing at the one in SiteJsonLd. Thousands of copies of
       * an entity is the opposite of an entity. Referencing the shared `@id`
       * also gives Google the publisher `logo` it needs for article results,
       * which the inline literal never carried.
       */
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      ...contentRights(post.language),
      ...(section ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {}),
      isPartOf: { "@id": websiteId(post.language) },
      ...(post.sources?.length
        ? {
            citation: post.sources
              .filter((source) => source.title || source.url)
              .map((source) => ({
                "@type": "CreativeWork",
                name: source.title ?? source.url,
                url: source.url ?? undefined,
                publisher: source.publisher ?? undefined,
              })),
          }
        : {}),
      ...(translation
        ? post.language === "ar"
          ? { workTranslation: { "@id": `${translation.url}#article` } }
          : { translationOfWork: { "@id": `${translation.url}#article` } }
        : {}),
      ...(articleSubject(post, canonical) ? { about: { "@id": `${canonical}#subject` } } : {}),
    },
  ];

  const subject = articleSubject(post, canonical);
  if (subject) graph.push(subject);

  if (section) {
    graph.push(
      breadcrumbList(
        post.language,
        [{ name: section.name, path: section.path }, { name: post.title }],
        `${canonical}#breadcrumb`
      )
    );
  }

  if (post.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: post.faq.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
