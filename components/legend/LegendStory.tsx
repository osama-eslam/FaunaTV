"use client";

import { useReveal } from "@/lib/motionPresets";
import Tag from "@/components/ui/Tag";
import Eyebrow from "@/components/ui/Eyebrow";
import type { LegendPageData } from "@/lib/useLegendData";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import Localized from "@/components/i18n/Localized";
import { useTrackChapterRead } from "@/lib/auth/useTrackActivity";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { proxiedMediaUrl } from "@/lib/mediaProxy";

/**
 * Chapter headings sit under the page's H1 and the chapter's own H3 title, so
 * a `#` in the prose must not emit a second H1 — every level shifts down to H4+.
 */
function as(Tag: "h4" | "h5" | "h6"): Components["h1"] {
  // `node` is react-markdown's AST handle — dropped so it never reaches the DOM.
  return function DemotedHeading({ node, ...props }) {
    void node;
    return <Tag {...props} />;
  };
}

const DEMOTED_HEADINGS: Components = {
  h1: as("h4"),
  h2: as("h4"),
  h3: as("h5"),
  h4: as("h5"),
  h5: as("h6"),
};

/** One reveal-on-scroll chapter — a full editorial spread with its own numeral, image and pull-quote. */
function ChapterCard({
  chapter,
  index,
  total,
}: {
  chapter: LegendPageData["chapters"][number];
  index: number;
  total: number;
}) {
  const revealRef = useReveal<HTMLElement>();
  const t = useT();
  const { lang } = useLanguage();
  useTrackChapterRead(chapter.id, revealRef);

  return (
    <article
      ref={revealRef}
      className="reveal relative overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      {chapter.image_url && (
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={proxiedMediaUrl(chapter.image_url)}
            alt={chapter.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="p-6 md:p-12">
        <div className="mx-auto max-w-[68ch]">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e3b8] via-[#d9b778] to-[#b48b4f] font-heading text-sm font-black text-[#120e07] shadow-[0_8px_24px_-8px_rgb(var(--accent-gold-rgb)/0.8)]">
              {chapter.chapter_number}
            </span>
            <Tag>{t.legendPage.story.chapterOf(index + 1, total)}</Tag>
          </div>

          {/*
            The chapter prose is the bulk of an English legend page's
            indexable text, and it silently fell back to Arabic whenever the
            `_en` columns were empty. Wrapping it declares what it actually
            is — see lib/i18n/fallback.ts.
          */}
          <h3 className="text-silk mt-5 font-heading text-2xl leading-tight font-black md:text-4xl">
            <Localized lang={lang} en={chapter.title_en}>
              {chapter.title}
            </Localized>
          </h3>

          <div className="mt-5 h-px w-16 bg-gradient-to-l from-accent-gold/70 to-transparent" />

          {/*
            Chapters are written in Markdown. Splitting on blank lines printed
            the syntax literally — `# 🌿`, `**…**`, `---` — which is what both
            readers and AdSense's content review saw: text that reads as
            unformatted machine output rather than an edited article.
          */}
          <div className="prose prose-invert mt-6 max-w-none text-lede leading-body text-neutral-300 prose-headings:font-heading prose-headings:text-white prose-strong:text-white prose-a:text-accent-gold prose-hr:border-white/10">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={DEMOTED_HEADINGS}>
              {chapter.content}
            </ReactMarkdown>
          </div>

          {chapter.quote && (
            <div className="relative mt-8">
              <div
                className="ambient-glow pointer-events-none absolute -inset-4 -z-10 opacity-80 blur-xl"
                aria-hidden="true"
              />
              <blockquote className="relative rounded-2xl border-s-2 border-accent-gold bg-accent-gold/[0.05] px-7 py-6 text-lg leading-relaxed font-semibold text-accent-gold-bright italic">
                <span
                  className="absolute -top-3 -start-1 text-4xl text-accent-gold/30"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <Localized lang={lang} en={chapter.quote_en}>
                  {chapter.quote}
                </Localized>
              </blockquote>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * The editorial heart of the page. `descText` opens as a magazine lede (drop
 * cap and all); the chapters follow as full spreads. Either half can carry
 * the section alone — a legend with only a short description but no written
 * chapters yet still gets a proper story section, not a placeholder.
 */
export default function LegendStory({
  descText,
  chapters,
}: {
  descText: string | null;
  chapters: LegendPageData["chapters"];
}) {
  const hasChapters = chapters.length > 0;
  const t = useT();
  if (!descText && !hasChapters) return null;

  return (
    <section id="story" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="wide-container">
        <Eyebrow label={t.legendPage.story.eyebrow} className="mb-10 md:mb-14" />

        {descText && (
          <p className="mx-auto max-w-[68ch] text-lg leading-[2] text-neutral-300 first-letter:float-start first-letter:me-3 first-letter:font-heading first-letter:text-6xl first-letter:leading-[0.8] first-letter:font-black first-letter:text-accent-gold md:text-xl">
            {descText}
          </p>
        )}

        {hasChapters && (
          <div className={`space-y-10 ${descText ? "mt-14 md:mt-16" : ""}`}>
            {chapters.map((chapter, i) => (
              <ChapterCard key={chapter.id} chapter={chapter} index={i} total={chapters.length} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
