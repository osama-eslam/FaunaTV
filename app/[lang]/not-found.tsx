import type { Metadata } from "next";
import NotFoundView from "@/components/layout/NotFoundView";
import { getStrings } from "@/lib/i18n/strings";
import { SITE_NAME } from "@/lib/seo/site";

/**
 * The boundary for `notFound()` thrown inside this tree — a legend or world
 * whose row no longer exists (see the guards in the [slug]/[id] layouts).
 *
 * URLs that match no route at all do NOT come here; they are answered by
 * app/global-not-found.tsx, which can render a fully-branded page because it
 * owns its own <html>. This one cannot: the `notFound()` is thrown from a
 * layout, so Next unwinds past the layout chain and renders this into a bare
 * shell. What matters for SEO is intact either way — a real 404 status plus
 * `noindex, follow`, so the dead URL drops out of the index while a crawler
 * can still follow the trail back to live pages.
 *
 * The title is Arabic because static metadata has no request context to read
 * the language from; it is never shown in search results, being noindex.
 */
export const metadata: Metadata = {
  title: { absolute: `${getStrings("ar").notFound.title} | ${SITE_NAME.ar}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
