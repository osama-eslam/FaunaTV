import { permanentRedirect } from "next/navigation";

/**
 * Premium is no longer sold on FaunaTV — every legend, story, video and
 * timeline is free. This route (and the other /premium/* pages) now folds
 * anything that still points at it, old bookmarks included, back onto the
 * home page with a permanent redirect so search engines merge the URLs
 * rather than keeping a dead page indexed.
 */
export default async function PremiumCollectionPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  permanentRedirect(lang === "en" ? "/en" : "/");
}