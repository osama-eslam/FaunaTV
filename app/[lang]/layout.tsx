import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_DESCRIPTION, resolveRouteLang } from "@/lib/seo/site";

const SUPPORTED_LANGS = ["en", "ar"] as const;

/**
 * Language-aware title default and template for this whole subtree.
 *
 * The root layout can only ever declare one static title, and it is Arabic —
 * so every page under /en that does not define its own metadata (login,
 * register, profile, the password screens) inherited an Arabic browser tab
 * while showing English content. Declaring it here fixes all of them at once
 * and is overridden by any page that does set its own.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);

  return {
    title: {
      default:
        lang === "en"
          ? `${SITE_NAME.en} | Wildlife Documentary Archive`
          : "فاونا تيفي | أرشيف الأساطير البرية",
      template: `%s | ${SITE_NAME[lang]}`,
    },
    description: SITE_DESCRIPTION[lang],
  };
}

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
