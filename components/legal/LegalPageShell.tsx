"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useHomeFeed, type RawFeed } from "@/lib/useHomeFeed";

/**
 * Header + Footer around a static page, fed from the server.
 *
 * Deliberately takes `initialFeedData` rather than fetching client-side the
 * way AuthPageShell does. The auth screens are noindex utility pages where a
 * late-arriving footer costs nothing; these are indexable documents, and a
 * footer that materialises only after hydration means every crawl of thirty
 * legal pages sees no internal links out of them.
 *
 * Only the chrome is a Client Component. The document body is passed in as
 * `children` from a Server Component and is present in the HTML.
 */
export default function LegalPageShell({
  children,
  initialFeedData,
}: {
  children: React.ReactNode;
  initialFeedData?: RawFeed;
}) {
  const { legends, feed } = useHomeFeed(initialFeedData);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Header legends={legends} feed={feed} />
      {children}
      <Footer legends={legends} feed={feed} />
    </div>
  );
}
