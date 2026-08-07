import NextLink from "next/link";
import type { Language } from "@/lib/i18n/language";
import { getStrings } from "@/lib/i18n/strings";
import { withLang } from "@/lib/i18n/href";
import type { LegalDoc } from "@/lib/legal/types";
import { legalPath, relatedDocs } from "@/lib/legal/registry";
import { formatLegalDate } from "@/lib/legal/entity";
import { ChevronIcon, ClockIcon } from "@/components/ui/Icon";
import LegalBlocks from "./LegalBlocks";
import LegalToc from "./LegalToc";

/**
 * The single renderer behind every legal and trust document on the site.
 *
 * A Server Component on purpose: the entire document text is in the served
 * HTML, which is what makes these pages indexable and readable without
 * JavaScript. The only client-side code on the page is the table of contents'
 * scroll tracking and the site chrome.
 *
 * Heading hierarchy is enforced structurally rather than by convention — the
 * document title is the page's only <h1>, sections are <h2>, subsections are
 * <h3>, and content files cannot express anything else. That is why the
 * content type has exactly two levels of nesting.
 */
export default function LegalDocumentScreen({
  doc,
  lang,
}: {
  doc: LegalDoc;
  lang: Language;
}) {
  const t = getStrings(lang);
  const content = doc.content[lang];
  const related = relatedDocs(doc);

  const tocEntries = content.sections.map((section) => ({
    id: section.id,
    heading: section.heading,
    children: section.subsections?.map((sub) => ({ id: sub.id, heading: sub.heading })),
  }));

  return (
    <main className="relative z-10 flex-1">
      {/* Ambient gold wash behind the masthead, matching the archive pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.14]"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pt-40">
        {/* Breadcrumbs — a real <nav>/<ol>, matching the archive's pattern */}
        <nav aria-label={t.breadcrumbs.nav} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium">
            <li>
              <NextLink
                href={withLang("/", lang)}
                className="rounded-md text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
              >
                {t.common.home}
              </NextLink>
            </li>
            <li aria-hidden="true">
              <ChevronIcon direction="left" className="h-3 w-3 text-neutral-600" />
            </li>
            <li>
              <NextLink
                href={withLang("/legal", lang)}
                className="rounded-md text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
              >
                {t.legal.breadcrumb}
              </NextLink>
            </li>
            <li aria-hidden="true">
              <ChevronIcon direction="left" className="h-3 w-3 text-neutral-600" />
            </li>
            <li>
              <span aria-current="page" className="font-bold text-white">
                {content.short}
              </span>
            </li>
          </ol>
        </nav>

        {/* Masthead */}
        <header className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
            />
            <span className="text-[12px] font-bold tracking-[0.28em] text-accent-gold">
              {t.legal.hubEyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
            {content.title}
          </h1>

          <p className="mt-6 text-[15px] leading-[1.95] text-neutral-400 md:text-lg">
            {content.summary}
          </p>

          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12.5px] text-neutral-400">
            <ClockIcon className="h-3.5 w-3.5 text-accent-gold/70" />
            <span>{t.legal.updatedLabel}</span>
            <time dateTime={doc.updated} className="font-semibold text-neutral-200">
              {formatLegalDate(doc.updated, lang)}
            </time>
          </p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          {/* Document body. `lg:order-*` keeps the sidebar visually trailing on
              desktop while the article stays first in DOM order — a reader on
              a screen reader or with CSS off gets the document, not the index. */}
          <article className="min-w-0 space-y-14">
            {content.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id} className="scroll-mt-28">
                <h2
                  id={section.id}
                  className="scroll-mt-28 font-heading text-2xl leading-tight font-black text-white md:text-[28px]"
                >
                  {section.heading}
                </h2>
                <div className="mt-5">
                  <LegalBlocks blocks={section.blocks} lang={lang} />
                </div>

                {section.subsections?.map((sub) => (
                  <div key={sub.id} className="mt-8 border-s-2 border-white/10 ps-5 md:ps-6">
                    <h3
                      id={sub.id}
                      className="scroll-mt-28 font-heading text-lg font-bold text-white md:text-xl"
                    >
                      {sub.heading}
                    </h3>
                    <div className="mt-4">
                      <LegalBlocks blocks={sub.blocks} lang={lang} />
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </article>

          {/* Sticky in-page navigation */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <LegalToc entries={tocEntries} label={t.legal.tocLabel} />
            </div>
          </aside>
        </div>

        {/* Related documents */}
        {related.length > 0 && (
          <section aria-labelledby="related-documents" className="mt-24 border-t border-white/10 pt-14">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-l from-accent-gold/45 to-transparent"
              />
              <span className="text-[11px] font-bold tracking-[0.26em] text-accent-gold/70">
                {t.legal.relatedEyebrow}
              </span>
            </div>
            <h2
              id="related-documents"
              className="mt-3 font-heading text-2xl font-black text-white md:text-[28px]"
            >
              {t.legal.relatedTitle}
            </h2>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <NextLink
                    href={withLang(legalPath(item.slug), lang)}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
                  >
                    <span className="font-heading text-[15px] font-bold text-white transition-colors duration-300 group-hover:text-accent-gold">
                      {item.content[lang].short}
                    </span>
                    <span className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-neutral-500">
                      {item.content[lang].summary}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-gold/80">
                      {t.legal.readDocument}
                      <ChevronIcon direction="left" className="h-3 w-3" />
                    </span>
                  </NextLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
