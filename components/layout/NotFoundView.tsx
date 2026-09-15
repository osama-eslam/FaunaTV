"use client";

import Link from "@/components/ui/Link";
import NotFoundScene from "./NotFoundScene";
import { useT } from "@/lib/i18n/useT";

/**
 * Body of the 404 page — a Client Component so it can read the active
 * language from context (both for `useT()` and for `Link`'s auto-localized
 * hrefs below).
 *
 * Rendered from app/[lang]/not-found.tsx (a real `notFound()` inside the
 * tree — Next returns an actual 404 status for it) and, via
 * NotFoundScene directly, mirrored in app/global-not-found.tsx for URLs that
 * match no route at all. Keep the two visually in sync if this changes.
 */
const SECTIONS: Array<{ href: string; labelKey: "animalsTitle" | "compareTitle" | "eventsTitle" | "legendsTitle" }> = [
  { href: "/animals", labelKey: "animalsTitle" },
  { href: "/compare", labelKey: "compareTitle" },
  { href: "/events", labelKey: "eventsTitle" },
  { href: "/legends", labelKey: "legendsTitle" },
];

export default function NotFoundView() {
  const t = useT();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <NotFoundScene />

      <h1 className="mt-8 font-heading text-2xl font-black text-foreground md:text-3xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-400">{t.notFound.body}</p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-accent-gold px-8 py-3.5 text-sm font-bold text-background shadow-[0_0_24px_-4px_rgb(var(--accent-gold-rgb) / 0.35)] transition-all duration-300 hover:bg-accent-gold-bright"
      >
        {t.notFound.cta}
      </Link>

      <div className="mt-14 w-full max-w-lg border-t border-edge-hairline pt-8">
        <p className="text-micro font-bold uppercase tracking-[0.2em] text-neutral-500">
          {t.notFound.suggestionsHeading}
        </p>
        <nav aria-label={t.notFound.suggestionsHeading} className="mt-5 flex flex-wrap justify-center gap-2.5">
          {SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-full border border-edge px-4 py-2 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/40 hover:text-accent-gold"
            >
              {t.knowledge[section.labelKey]}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
