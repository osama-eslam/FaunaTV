import { notFound } from "next/navigation";

const SUPPORTED_LANGS = ["en", "ar"] as const;

/**
 * Phase 1 of the multilingual routing migration: adds /en/... and /ar/...
 * as a parallel route tree living alongside the existing unprefixed routes
 * (app/page.tsx, app/legend/[slug]/page.tsx, etc.), which are left
 * untouched and keep working exactly as before — sitemap.ts, canonical
 * tags, and every internal link still point at the unprefixed URLs.
 *
 * Every file under app/[lang]/ mirrors its unprefixed sibling page-for-page
 * with identical logic. This layout only validates the segment; the real
 * <html>/<body>, fonts, JsonLd, and LanguageProvider still come from the
 * single root app/layout.tsx, which wraps this tree the same as every other
 * route. Not wired to lib/i18n/language.tsx yet — the rendered language
 * still comes from localStorage exactly as before, so /en/... and /ar/...
 * currently render identically. That wiring is a later phase.
 */
export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as (typeof SUPPORTED_LANGS)[number])) {
    notFound();
  }

  return <>{children}</>;
}
