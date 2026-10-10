/**
 * The structured data that was missing from the site's listing pages and from
 * every knowledge article.
 *
 * Two gaps this closes.
 *
 * **Breadcrumbs.** The archive's legend pages and the legal notices each built
 * their own `BreadcrumbList`; the knowledge project — the blog, animals,
 * comparisons, events, legends, extinct and endangered corpora, which is the
 * large majority of the site's URLs — emitted none. A page with no breadcrumb
 * markup shows its bare URL in a result instead of a labelled path, and gives
 * Google nothing to group the section by.
 *
 * **Listings.** None of the seven index pages emitted any markup at all. They
 * are the entry point to every corpus, and to a crawler they looked like
 * ordinary prose pages that happen to contain links. `CollectionPage` plus an
 * `ItemList` of what is actually on the page says what they are and what they
 * hold — including which page of the sequence this is, which matters because
 * each paginated view has its own self-referencing canonical.
 *
 * Both emit a single `@graph` per page so the nodes can reference each other
 * by `@id` rather than repeating themselves.
 */

import { getStrings } from "@/lib/i18n/strings";
import { ORGANIZATION_ID, contentRights, websiteId } from "./entity";
import { canonicalUrl, localizedPath, type MetadataLang } from "./site";

/** One step in a breadcrumb trail. `path` is site-relative and unlocalized. */
export interface Crumb {
  name: string;
  /** Omitted for the final crumb — the current page needs no link of its own. */
  path?: string;
}

/**
 * A `BreadcrumbList` whose first item is always Home.
 *
 * Every crumb carries a `position` starting at 1 and an absolute `item` URL,
 * except the last: Google's own guidance is that the final breadcrumb — the
 * page you are already on — may omit its URL, and including one that differs
 * by even a query parameter from the page's canonical is a mismatch.
 */
export function breadcrumbList(
  lang: MetadataLang,
  trail: Crumb[],
  id: string
): Record<string, unknown> {
  const crumbs: Crumb[] = [{ name: getStrings(lang).common.home, path: "/" }, ...trail];

  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(index < crumbs.length - 1 && crumb.path
        ? { item: canonicalUrl(localizedPath(crumb.path, lang)) }
        : {}),
    })),
  };
}

/** One entry of a listing — whatever the page is actually showing a card for. */
export interface ListingItem {
  name: string;
  /** Site-relative and already localized, exactly as the card links to it. */
  path: string;
  image?: string | null;
}

/**
 * `CollectionPage` + `ItemList` + `BreadcrumbList` for one view of a listing.
 *
 * The ItemList describes **this page** of the sequence, not the whole corpus:
 * `numberOfItems` is what is rendered here and each `position` is the item's
 * offset within the full listing, so page 3 of the animal guide reports
 * positions 49–72 rather than restarting at 1. Describing every page as though
 * it were the first is how a paginated listing ends up looking like twenty
 * duplicates of itself.
 */
export function collectionPageGraph(options: {
  lang: MetadataLang;
  /** Site-relative path of this exact view, query string included. */
  path: string;
  name: string;
  description: string;
  items: ListingItem[];
  trail: Crumb[];
  /** 1-based index of the first item on this page within the full listing. */
  startPosition?: number;
}): Record<string, unknown> {
  const url = canonicalUrl(localizedPath(options.path, options.lang));
  const start = options.startPosition ?? 1;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: options.name,
        description: options.description,
        inLanguage: options.lang,
        // The WebSite node for THIS language tree, not a single shared one —
        // an English listing that declares itself part of the Arabic site is
        // the contradiction lib/seo/entity.ts exists to remove.
        isPartOf: { "@id": websiteId(options.lang) },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(options.lang),
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        numberOfItems: options.items.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: options.items.map((item, index) => ({
          "@type": "ListItem",
          position: start + index,
          name: item.name,
          url: canonicalUrl(item.path),
          ...(item.image ? { image: item.image } : {}),
        })),
      },
      breadcrumbList(options.lang, options.trail, `${url}#breadcrumb`),
    ],
  };
}
