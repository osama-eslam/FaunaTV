"use client";

import { useMemo, useState } from "react";
import NextLink from "next/link";
import type { Language } from "@/lib/i18n/language";
import { withLang } from "@/lib/i18n/href";
// From lib/legal/paths, not the registry: this is a Client Component, and the
// registry's dependency graph contains the full text of every legal document.
import { legalPath } from "@/lib/legal/paths";
import { ChevronIcon, SearchIcon } from "@/components/ui/Icon";

export type DirectoryEntry = {
  slug: string;
  short: string;
  summary: string;
  keywords: string[];
};

export type DirectoryGroup = {
  id: string;
  title: string;
  description: string;
  entries: DirectoryEntry[];
};

/**
 * The Trust Center directory, with a client-side filter.
 *
 * A filter rather than a search: the whole set is already on the page and in
 * the HTML, so this narrows what is rendered instead of querying anything. It
 * matches against title, summary and the document's own SEO keywords, which is
 * what makes "cookies" find the Cookie Policy and "cancel" find the refund
 * document even though neither word is in that document's title.
 *
 * With JavaScript unavailable the input never renders and the full directory
 * shows — a policy index must not depend on a script to be readable.
 */
export default function LegalDirectory({
  groups,
  lang,
  labels,
}: {
  groups: DirectoryGroup[];
  lang: Language;
  labels: {
    filterPlaceholder: string;
    filterAria: string;
    noResults: string;
    /** `{n}` is substituted with the match count; `one` covers the singular. */
    count: { one: string; other: string };
  };
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        entries: group.entries.filter((entry) =>
          [entry.short, entry.summary, ...entry.keywords]
            .join(" ")
            .toLowerCase()
            .includes(q)
        ),
      }))
      .filter((group) => group.entries.length > 0);
  }, [groups, query]);

  const total = filtered.reduce((sum, group) => sum + group.entries.length, 0);

  return (
    <div>
      <div className="relative max-w-xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-5 flex items-center text-neutral-500"
        >
          <SearchIcon className="h-4 w-4" />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.filterPlaceholder}
          aria-label={labels.filterAria}
          className="w-full rounded-full border border-white/12 bg-white/[0.03] py-3.5 pe-5 ps-12 text-sm text-foreground backdrop-blur-xl transition-colors duration-300 placeholder:text-neutral-500 focus:border-accent-gold/60 focus:outline-none"
        />
      </div>

      {/* Announced politely so a screen-reader user filtering the list hears
          the result count change without the focus leaving the input. */}
      <p aria-live="polite" className="mt-3 text-[12.5px] text-neutral-500">
        {(total === 1 ? labels.count.one : labels.count.other).replace("{n}", String(total))}
      </p>

      {total === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center text-sm text-neutral-400">
          {labels.noResults}
        </p>
      ) : (
        <div className="mt-12 space-y-16">
          {filtered.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <h2
                id={`group-${group.id}`}
                className="font-heading text-2xl font-black text-white md:text-[28px]"
              >
                {group.title}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-400">
                {group.description}
              </p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.entries.map((entry) => (
                  <li key={entry.slug}>
                    <NextLink
                      href={withLang(legalPath(entry.slug), lang)}
                      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-gold/40 hover:bg-accent-gold/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 md:p-6"
                    >
                      <span className="font-heading text-base font-bold text-white transition-colors duration-300 group-hover:text-accent-gold">
                        {entry.short}
                      </span>
                      <span className="mt-2.5 flex-1 text-[13.5px] leading-[1.75] text-neutral-500">
                        {entry.summary}
                      </span>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-gold/80">
                        <ChevronIcon direction="left" className="h-3 w-3" />
                      </span>
                    </NextLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
