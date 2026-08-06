import type { Metadata } from "next";
import { Tajawal, Readex_Pro } from "next/font/google";
import Script from "next/script";
import PageTransition from "@/components/layout/PageTransition";
import { LanguageProvider, LANGUAGE_BOOT_SCRIPT } from "@/lib/i18n";
import JsonLd from "@/components/seo/JsonLd";
import ErrorTracker from "@/components/analytics/ErrorTracker";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_KEYWORDS } from "@/lib/seo/site";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
});

const readexPro = Readex_Pro({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

const TITLE = "فاونا تيفي | أرشيف الأساطير البرية";
const DESCRIPTION = SITE_DESCRIPTION.ar;

export const metadata: Metadata = {
  // Needed so the OG/Twitter image file conventions below resolve to an
  // absolute production URL instead of falling back to localhost. Set
  // NEXT_PUBLIC_SITE_URL to the real deployed domain before shipping.
  metadataBase: new URL(SITE_URL),
  // A plain string, deliberately not { default, template }. A template
  // declared at the root applies to every descendant, including the English
  // subtree — which is what appended the Arabic brand to English tab titles
  // under /en. Each tree now declares its own; see app/[lang]/layout.tsx.
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME.ar,
  keywords: [...SITE_KEYWORDS.ar],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  // Icons (favicon, tab icon, apple touch icon) and the OG/Twitter preview
  // images are all picked up automatically from app/icon.png,
  // app/apple-icon.png, app/opengraph-image.jpg and app/twitter-image.jpg
  // via Next.js's file-based Metadata API — no manual `icons`/`images`
  // config needed here. No app/favicon.ico on purpose: Next only allows a
  // literal .ico there (can't be generated/resized), and a stale one used to
  // shadow the real icon.png in Chrome's tab — icon.png alone is Next's own
  // supported favicon path.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME.ar,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME.ar,
  alternateName: SITE_NAME.en,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME.ar,
  alternateName: SITE_NAME.en,
  url: SITE_URL,
  inLanguage: ["ar", "en"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${tajawal.variable} ${readexPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        {/* Sets the real lang/dir from localStorage/browser before first paint
            — see lib/i18n/language.tsx for why this can't just be a React
            effect. Placed in body to avoid hydration mismatch that occurs when
            Script is rendered as a sibling to body. suppressHydrationWarning
            on <html> keeps React quiet about the attributes this rewrites. */}
        <Script
          id="wl-language-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOT_SCRIPT }}
        />
        <JsonLd data={ORGANIZATION_JSON_LD} />
        <JsonLd data={WEBSITE_JSON_LD} />
        <ErrorTracker />
        <LanguageProvider>
          <PageTransition>{children}</PageTransition>
        </LanguageProvider>
      </body>
    </html>
  );
}
