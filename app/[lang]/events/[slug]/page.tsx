import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { getChromeNav } from "@/lib/chromeServer";
import JsonLd from "@/components/seo/JsonLd";
import PostBody from "@/components/blog/PostBody";
import { articleMetadata } from "../../blog/lib/articleMetadata";
import type { Language } from "../../blog/lib/blog";
import { getStrings } from "@/lib/i18n/strings";
import { canonicalUrl, resolveRouteLang } from "@/lib/seo/site";
import { buildJsonLd, getPost, getRelated, getTranslation, postGone } from "../../blog/lib/blog";
import { eventPath, eventsIndexPath } from "../../blog/lib/knowledge";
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
  const result = await safe(`post ${slug}`, () => getPost(lang, decodeURIComponent(slug), "event"));
  if (result.error) return unavailableMetadata(lang);
  const post = result.data;

  // An empty object, not a guessed title: the page below either redirects or
  // 404s, and metadata for either should not describe an article that does
  // not exist at this URL.
  if (!post) return {};

  // Canonical, hreflang, Open Graph and the Twitter card all come from one
  // shared builder — see app/[lang]/blog/lib/articleMetadata.ts for why the
  // five article routes no longer each keep their own copy.
  const { metadata } = await articleMetadata({ post, lang, pathFor: eventPath });
  return metadata;
}

export default async function EventDetailPage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const k = getStrings(lang).knowledge;

  const [result, chrome] = await Promise.all([
    safe(`post ${slug}`, () => getPost(lang, decodeURIComponent(slug), "event")),
    getChromeNav(lang),
  ]);
  if (result.error) return <ContentUnavailable lang={lang} />;
  const found = result.data;

  // A slug that no longer resolves is either renamed — 308 to its new URL, so
  // the Arabic-slug corpus retired in migration 0004 keeps its inbound links —
  // or genuinely gone, and then a real 404 rather than a soft-404 page
  // carrying "not found" text.
  const post = found ?? (await postGone(lang, "event", decodeURIComponent(slug)));

  const related = await getRelated(post);

  // The same article in the other language, when one is published. Passed into
  // the graph as workTranslation/translationOfWork so the bilingual pairing is
  // stated in the structured data too, not only in the hreflang tags.
  const otherLang: Language = lang === "en" ? "ar" : "en";
  const sibling = await getTranslation(post.translation_group_id, otherLang);
  const translation = sibling
    ? { url: canonicalUrl(eventPath(otherLang, sibling.slug)), language: otherLang }
    : null;

  const hasFacts = Boolean(post.event_location) || post.event_timeline?.length > 0;

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd
        data={buildJsonLd(
          post,
          canonicalUrl(eventPath(lang, post.slug)),
          { name: getStrings(lang).knowledge.eventsTitle, path: "/events" },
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

        <PostBody
          post={post}
          language={lang}
          t={t}
          backHref={eventsIndexPath(lang)}
          backLabel={k.eventsTitle}
          related={related}
          headerExtra={
            hasFacts ? (
              <div className="mt-6 flex flex-wrap gap-6 rounded-2xl border border-edge-hairline bg-white/[0.02] p-5 text-sm">
                {post.event_location && (
                  <div>
                    <dt className="text-micro font-bold uppercase tracking-wide text-neutral-500">
                      {k.eventLocationLabel}
                    </dt>
                    <dd className="mt-1 text-neutral-200">{post.event_location}</dd>
                  </div>
                )}
                {post.event_timeline?.length > 0 && (
                  <div className="w-full sm:w-auto">
                    <dt className="text-micro font-bold uppercase tracking-wide text-neutral-500">
                      {k.eventTimelineHeading}
                    </dt>
                    <dd className="mt-2 space-y-1.5">
                      {post.event_timeline.map((entry, i) => (
                        <div key={i} className="flex gap-2 text-neutral-200">
                          <span className="font-semibold text-accent-gold">{entry.period ?? entry.date}</span>
                          <span>{entry.label}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                )}
              </div>
            ) : undefined
          }
        />
      </main>
    </LegalPageShell>
  );
}
