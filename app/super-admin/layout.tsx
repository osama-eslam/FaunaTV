import type { Metadata } from "next";
import { Tajawal, Readex_Pro } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { SITE_URL, SOCIAL_IMAGES } from "@/lib/seo/site";
import "../globals.css";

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

/**
 * A second root layout — it owns its own <html>/<body> because the dashboard
 * sits outside app/[lang]/ and so is not wrapped by the layout there. Next.js
 * supports this: any layout with no layout above it is a root layout.
 *
 * The dashboard is staff-only Arabic UI with no localized twin, which is why
 * it is excluded from both the URL rewrite and the localized <Link> (see
 * next.config.ts and lib/i18n/href.ts).
 */
export const metadata: Metadata = {
  // This tree is a root layout of its own, so it inherits nothing from
  // app/[lang]/layout.tsx — including its metadataBase. Without it the
  // app/opengraph-image.jpg picked up by the file convention resolves against
  // http://localhost:3000, which is what the build warned about.
  metadataBase: new URL(SITE_URL),
  title: "لوحة التحكم",
  // proxy.ts already blocks anonymous requests and robots.ts disallows the
  // path, but neither stops an admin's browser or a link from putting the URL
  // in front of a crawler. This is the part that keeps it out of an index.
  robots: { index: false, follow: false, nocache: true },
  /**
   * Declared, rather than left to the file convention, for the same reason the
   * public layout declares its own: `app/opengraph-image.jpg` sits at the app
   * root, which is ABOVE this tree's root layout and therefore has no
   * metadataBase of its own, so the convention resolved it to
   * `http://localhost:3000/opengraph-image.jpg` — the four warnings the build
   * printed. Naming the images here replaces the convention's entirely, and
   * the URLs are absolute.
   */
  openGraph: { images: SOCIAL_IMAGES },
  twitter: { card: "summary_large_image", images: SOCIAL_IMAGES },
};

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${readexPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        <LanguageProvider lang="ar">{children}</LanguageProvider>
      </body>
    </html>
  );
}
