import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import LegalPageShell from "@/components/legal/LegalPageShell";
import NotFoundScene from "@/components/layout/NotFoundScene";
import { getChromeNav } from "@/lib/chromeServer";
import { holdBriefly } from "@/lib/data/holdBriefly";
import { getStrings } from "@/lib/i18n/strings";
import { SITE_NAME } from "@/lib/seo/site";
import type { Language } from "@/lib/i18n/language";

/**
 * What a data page renders while the database behind it is unreachable.
 *
 * A 200 with the site's own header and footer rather than the error boundary's
 * 500: the reader keeps a working site to move around in, and nothing is
 * thrown, so the route's ISR entry is simply this page until its next
 * revalidation — and `holdBriefly()` caps that at a minute whatever the
 * route's own window is, so the real page replaces it on its own once
 * Supabase answers again, with no deploy.
 *
 * Paired with `unavailableMetadata()`, which marks it `noindex`: the window is
 * short, but a crawler that happens to land inside it must not index a page
 * with no content on it as the page at that URL.
 */
export default async function ContentUnavailable({ lang }: { lang: Language }) {
  await holdBriefly();
  const t = getStrings(lang).contentUnavailable;
  // The chrome degrades to an empty nav by itself when the feed is down too.
  const chrome = await getChromeNav(lang);

  return (
    <LegalPageShell chrome={chrome}>
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <NotFoundScene code="…" />
        <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">{t.title}</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">{t.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blog"
            className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
          >
            {t.browse}
          </Link>
          <Link
            href="/"
            className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
          >
            {t.home}
          </Link>
        </div>
      </main>
    </LegalPageShell>
  );
}

/** Metadata for a page rendering `ContentUnavailable` — see the note above. */
export function unavailableMetadata(lang: Language): Metadata {
  return {
    title: { absolute: `${getStrings(lang).contentUnavailable.title} | ${SITE_NAME[lang]}` },
    robots: { index: false, follow: true },
  };
}
