import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { ChromeNav } from "@/lib/chrome";

/**
 * Header + Footer around a static page, fed from the server.
 *
 * No longer a Client Component, and no longer takes the raw feed. It used to
 * take `initialFeedData: RawFeed` and run `useHomeFeed` on it purely so that
 * Header and Footer could derive their links in the browser — which put the
 * entire catalogue into the RSC payload of all ~20 routes that use this
 * shell. `chrome` is the derived result instead: three short lists, built
 * once on the server by `getChromeNav()` (lib/chromeServer.ts). See
 * lib/chrome.ts for the measurement that prompted this.
 *
 * The SEO property the old comment defended is unchanged and now cheaper to
 * hold: the footer's links are still in the server HTML, so a crawl of thirty
 * legal pages still finds its way back into the site.
 */
export default function LegalPageShell({
  children,
  chrome,
}: {
  children: React.ReactNode;
  chrome: ChromeNav;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header chrome={chrome} />
      {children}
      <Footer chrome={chrome} />
    </div>
  );
}
