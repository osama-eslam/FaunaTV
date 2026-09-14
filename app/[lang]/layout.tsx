import type { Metadata } from "next";
import { Tajawal, Readex_Pro, Michroma } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import PageTransition from "@/components/layout/PageTransition";
import { LanguageProvider } from "@/lib/i18n";
import LanguagePreferenceRedirect from "@/components/layout/LanguagePreferenceRedirect";
import SiteJsonLd from "@/components/seo/SiteJsonLd";
import ErrorTracker from "@/components/analytics/ErrorTracker";
import ConsentProvider from "@/components/consent/ConsentProvider";
import ConsentBanner from "@/components/consent/ConsentBanner";
import AdsLoader from "@/components/ads/AdsLoader";
import { dirFor } from "@/lib/i18n/dir";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  LANGS,
  resolveRouteLang,
  localizedUrl,
} from "@/lib/seo/site";
import "../globals.css";

const tajawal = Tajawal({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
});

/**
 * The wordmark face — the logo only, never body or headings.
 *
 * Michroma is a wide geometric techno sans, which is the family the supplied
 * FAUNATV artwork belongs to: monoline strokes of even weight, squared
 * counters, and flat angled cuts on the apex of the A.
 *
 * **Latin only.** It ships no Arabic glyphs, which is why it is scoped to the
 * wordmark and not attached to `--font-heading`. Putting it there would make
 * every Arabic heading on the site fall back to a system font.
 */
const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const readexPro = Readex_Pro({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

/**
 * This is the app's ROOT layout — it owns <html>/<body> — and it deliberately
 * sits under the [lang] segment, which is the arrangement the Next.js
 * internationalization guide prescribes ("ensure all special files inside app/
 * are nested under app/[lang]"). It replaced an app/layout.tsx that could only
 * ever hardcode one language, so every English page shipped its markup as
 * `<html lang="ar" dir="rtl">` and was corrected only after client JS ran.
 *
 * Arabic keeps its unprefixed URLs: next.config.ts rewrites `/legend/x` to
 * `/ar/legend/x` internally, so the address bar, every canonical tag and every
 * link already shared are unchanged while this tree still receives a concrete
 * `lang`.
 */

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const title = `${SITE_NAME[lang]} | ${SITE_TAGLINE[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    // Needed so the OG/Twitter image file conventions resolve to an absolute
    // production URL instead of falling back to localhost.
    metadataBase: new URL(SITE_URL),
    // `default` + `template`, scoped to this language's subtree — a template
    // declared once for both trees is what used to append the Arabic brand to
    // English tab titles.
    title: { default: title, template: `%s | ${SITE_NAME[lang]}` },
    description,
    applicationName: SITE_NAME[lang],
    keywords: [...SITE_KEYWORDS[lang]],
    // No `alternates` here on purpose. Layout metadata is merged into every
    // descendant, so a canonical declared at this level silently claimed that
    // /login, /register, /profile and the password screens were all the home
    // page. Each page now declares its own.
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Icons (favicon, tab icon, apple touch icon) and the OG/Twitter preview
    // images are all picked up automatically from app/icon.png,
    // app/apple-icon.png, app/opengraph-image.jpg and app/twitter-image.jpg
    // via Next.js's file-based Metadata API. No app/favicon.ico on purpose:
    // Next only allows a literal .ico there, and a stale one used to shadow
    // the real icon.png in Chrome's tab.
    openGraph: {
      title,
      description,
      siteName: SITE_NAME[lang],
      url: localizedUrl("/", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: langParam } = await params;
  if (!LANGS.includes(langParam as (typeof LANGS)[number])) {
    notFound();
  }
  const lang = resolveRouteLang(langParam);

  return (
    <html
      lang={lang}
      dir={dirFor(lang)}
      data-scroll-behavior="smooth"
      className={`${tajawal.variable} ${readexPro.variable} ${michroma.variable} h-full antialiased`}
    >
      <head>
        {/* TikTok site verification */}
        <meta
          name="tiktok-developers-site-verification"
          content="BoJ47yjH0jvO7kBiaG4JadBTLLma4tTJ"
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-NJD8G9NPD9" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NJD8G9NPD9');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background font-sans">
        {/* Google Consent Mode v2 defaults.

            `beforeInteractive` puts this in the document head ahead of all
            Next.js code, which is the whole point: the AdSense loader below
            must never execute before the denied default is registered, or the
            first page view of every EU/UK visitor sets advertising cookies
            they were never asked about. Everything is denied until the visitor
            decides — ads still serve, without cookies or ad identifiers, and
            ConsentProvider issues the 'update' when they accept.

            `wait_for_update` gives the banner half a second to resolve a
            stored decision before Google acts on the default, which stops a
            returning visitor who already accepted from being served one
            non-personalised page.

            Written as `dangerouslySetInnerHTML` rather than as children.
            Both forms are documented for inline scripts, but the children
            form makes React log "Encountered a script tag while rendering
            React component" on every client render — React refuses to
            execute script children it renders on the client, and warns
            because it cannot tell that this one is only ever injected into
            the server HTML by `beforeInteractive`. The emitted markup is
            identical; only the warning goes away. */}
        <Script
          id="consent-mode-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});`,
          }}
        />

        {/* The URL segment above is now the single source of truth for
            language, so the old blocking boot script that patched <html> from
            localStorage is gone — it would have fought the server-rendered
            value and flashed the wrong direction on every /en page. */}
        <SiteJsonLd lang={lang} />
        <ErrorTracker />
        <ConsentProvider>
          <LanguageProvider lang={lang}>
            <LanguagePreferenceRedirect lang={lang} />
            <PageTransition>{children}</PageTransition>
            <ConsentBanner />
          </LanguageProvider>
        </ConsentProvider>
        {/* Google AdSense loader. Declared once, here in the root layout, so it
            is present on every page of both language trees and nowhere else.
            `afterInteractive` keeps it off the critical path — it is fetched
            after hydration starts rather than blocking first paint. The
            googlesyndication origins it needs are allowlisted in the CSP in
            next.config.ts; without those entries the browser refuses this
            script outright.

            Now wrapped in AdsLoader, which withholds it from readers with an
            active subscription. Free and signed-out traffic is unaffected —
            same script, same strategy, same publisher id. This layout stays a
            Server Component with no session read of its own, so every route it
            wraps keeps its existing static/ISR behaviour. */}
        <AdsLoader />
      </body>
    </html>
  );
}
