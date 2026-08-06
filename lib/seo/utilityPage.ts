import type { Metadata } from "next";
import { getStrings } from "@/lib/i18n/strings";
import { localizedPath, type MetadataLang } from "./site";

type UtilityPage = keyof ReturnType<typeof getStrings>["pageTitles"];

/**
 * Metadata for the pages that exist to do something rather than to be read —
 * sign-in, registration, the password screens, the profile.
 *
 * Two problems this fixes. They were Client Components with no exported
 * metadata at all, so they inherited the root layout's `alternates.canonical`
 * and each told Google it *was* the home page — five thin pages all claiming
 * one canonical. And they were indexable, which puts a login form in search
 * results competing with the content that should be there.
 *
 * `follow` is deliberate alongside `index: false`: the page should not appear
 * in results, but the header and footer navigation on it are still a
 * legitimate path for a crawler to reach real content.
 */
export function utilityPageMetadata(
  lang: MetadataLang,
  page: UtilityPage,
  path: string
): Metadata {
  return {
    title: getStrings(lang).pageTitles[page],
    robots: { index: false, follow: true },
    alternates: { canonical: localizedPath(path, lang) },
  };
}
