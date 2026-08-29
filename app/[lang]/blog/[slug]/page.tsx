import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Root } from "mdast";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import Link from "@/components/ui/Link";
import Tag from "@/components/ui/Tag";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { resolveRouteLang } from "@/lib/seo/site";
import {
  BLOG_BASE_PATH,
  formatPostDate,
  getPost,
  labelsFor,
} from "../lib/blog";

/**
 * Read the CMS on every request — see BLOG_REVALIDATE in ./lib/blog.
 *
 * Written as a literal, not as a re-export of that constant, because Next 16
 * evaluates route segment config statically at build time: an imported binding
 * here fails the build with "Invalid segment configuration export detected".
 * If the policy changes, change it in lib/blog.ts and in all four routes.
 */
export const revalidate = 0;

/**
 * Pandoc-style heading anchors: `## Some heading {#some-slug}`.
 *
 * The CMS writes the anchor into the Markdown itself and its Table of Contents
 * links to `#some-slug`. Plain Markdown has no such syntax, so without this the
 * marker renders as literal text at the end of the heading AND no element on
 * the page carries that id — every jump link in the ToC resolves to nothing.
 * Both halves of the bug come from the same missing step, which is why one
 * small plugin fixes both.
 *
 * Deliberately inline rather than a dependency: this is the whole of it, and
 * the packaged alternatives (rehype-slug and friends) do something different —
 * they *invent* ids by slugifying heading text, which would silently disagree
 * with the ids the CMS already chose the moment a heading contains anything
 * their slugifier normalises differently.
 *
 * Only top-level headings are walked because that is where mdast puts them; a
 * heading nested in a blockquote or a list item is not a ToC target.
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
  const { slug } = await params;
  const post = await getPost(slug);

  // An empty object, not a guessed title: the page below calls notFound(), and
  // metadata for a 404 should not describe an article that does not exist.
  if (!post) return {};

  const { seo } = post;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    // The CMS owns an article's canonical URL — it is the same value it
    // stamped into the JSON-LD below, so the two can never disagree.
    alternates: { canonical: seo.canonicalUrl },
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: seo.canonicalUrl,
      type: "article",
      images: seo.ogImage ? [seo.ogImage] : undefined,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: seo.ogImage ? [seo.ogImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;

  const [post, feed] = await Promise.all([getPost(slug), getHomeFeedForHydration()]);

  // A real 404 status rather than a 200 carrying "not found" text — the same
  // reasoning as the legend pages: a soft 404 leaves a dead URL indexed.
  if (!post) notFound();

  // Authored in the article's language, not the interface's. See lib/blog.ts.
  const labels = labelsFor(post);
  const byline = post.author;

  return (
    <LegalPageShell initialFeedData={feed}>
      {/*
        The CMS ships one JSON-LD graph per article: BlogPosting, plus a
        FAQPage node when the article has a FAQ. It goes in verbatim. Emitting
        a second FAQPage of our own would put two competing descriptions of the
        same questions on one page, which search engines read as a markup error
        rather than as extra detail.
      */}
      <JsonLd data={post.seo.jsonLd} />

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
            href={BLOG_BASE_PATH}
            className="text-[11px] font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t.backToBlog}
          </Link>

          <header className="mt-6">
            <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              {byline.avatarUrl && (
                <Image
                  src={byline.avatarUrl}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
              )}
              <span className="font-semibold text-neutral-200">
                {byline.link ? (
                  <a href={byline.link} rel="author noopener noreferrer" target="_blank">
                    {byline.name}
                  </a>
                ) : (
                  byline.name
                )}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt, lang)}</time>
              {post.readingMinutes > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingMinutes} min</span>
                </>
              )}
            </div>

            {post.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link key={tag} href={`${BLOG_BASE_PATH}/tag/${encodeURIComponent(tag)}`}>
                    <Tag>{tag}</Tag>
                  </Link>
                ))}
              </div>
            )}
          </header>

          {post.thumbnailUrl && (
            <Image
              src={post.thumbnailUrl}
              alt=""
              width={1200}
              height={675}
              priority
              className="mt-10 w-full rounded-2xl border border-white/8 object-cover"
            />
          )}

          {post.keyTakeaways.length > 0 && (
            <aside className="mt-12 rounded-2xl border border-accent-gold/25 bg-accent-gold/[0.04] p-6">
              {/* The heading is the CMS's, in the article's language. */}
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-accent-gold">
                {labels.keyTakeaways}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-neutral-300">
                {post.keyTakeaways.map((takeaway, i) => (
                  <li key={i}>{takeaway}</li>
                ))}
              </ul>
            </aside>
          )}

          <div className="prose prose-invert mt-12 max-w-none prose-headings:font-heading prose-headings:text-white prose-a:text-accent-gold prose-a:no-underline hover:prose-a:underline prose-strong:text-white prose-code:text-accent-gold-bright prose-blockquote:border-accent-gold/40 prose-th:text-white">
            <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]}>
              {post.markdown}
            </ReactMarkdown>
          </div>

          {post.faq.length > 0 && (
            <section className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-white">{labels.faq}</h2>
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
        </article>
      </main>
    </LegalPageShell>
  );
}
