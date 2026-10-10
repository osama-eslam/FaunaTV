import type { LegendRow, LegendVideoRow, WorldRow } from "@/lib/supabase";
import { localizeLegend, localizeVideo, localizeWorld } from "@/lib/i18n/localize";
import { categoryLabel, getStrings } from "@/lib/i18n/strings";
import { normalizeChapters } from "@/lib/supabase";
import { isValidTimestamp, timestampToSeconds } from "@/lib/youtube";
import { resolveVideoSource, videoSourceUrl, videoThumbnail } from "@/lib/videoSource";
import { legendBasePath } from "@/lib/seo/legendMetadata";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import { localizedUrl, describe, type MetadataLang } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * Converts the editor-entered "mm:ss" / "hh:mm:ss" stamp into the ISO 8601
 * duration Google requires for VideoObject.duration. Returns undefined for
 * anything that isn't a valid stamp — an omitted property is fine, a
 * malformed one is a structured-data error.
 */
function isoDuration(stamp: string | null | undefined): string | undefined {
  if (!stamp || !isValidTimestamp(stamp)) return undefined;
  const total = timestampToSeconds(stamp);
  if (total <= 0) return undefined;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s ? `${s}S` : ""}`;
}

/**
 * Article + VideoObject + BreadcrumbList structured data for a single legend
 * page — mirrors the visual trail in components/layout/Breadcrumbs.tsx
 * (Home → World → Legend name), built from the same legend_worlds link used
 * to render that breadcrumb, not a fabricated URL.
 *
 * Every URL here is built through localizedUrl, so on /en/legend/x the
 * structured data describes the English URL. It used to hardcode the
 * unprefixed path in both languages, which meant the English page's JSON-LD
 * pointed at the Arabic page and contradicted its own canonical tag — a
 * mismatch Google resolves by distrusting the markup.
 */
export default function LegendJsonLd({
  legend: legendRow,
  videos: videoRows,
  world: worldRow,
  lang,
}: {
  legend: LegendRow;
  videos: LegendVideoRow[];
  world: WorldRow | null;
  lang: MetadataLang;
}) {
  const legend = localizeLegend(legendRow, lang);
  const videos = videoRows.map((v) => localizeVideo(v, lang));
  const world = worldRow ? localizeWorld(worldRow, lang) : null;

  const basePath = legendBasePath(legend.category, legend.slug);
  const url = localizedUrl(basePath, lang);
  const image = legend.backdrop_image_url || legend.card_image_url;
  const description = describe(lang, legend.quote, legend.desc_text, legend.title);
  const organizationId = ORGANIZATION_ID;

  /**
   * The subject of the page: one named wild animal.
   *
   * This is the distinction the whole legends corpus turns on. A legend page
   * is the biography of a *particular* animal — Scarface, the Tsavo
   * man-eaters — and not a species file, so it is deliberately NOT marked as a
   * `Taxon` the way /animals/<slug> is. A named individual described as a
   * taxon is a false statement about a real subject, and the species pages
   * that genuinely are taxa would be devalued by sharing the type with
   * thousands of individuals.
   *
   * `subjectOf` closes the loop back to the article, so a consumer reading
   * either node finds the other.
   */
  const subject = {
    "@type": "Thing",
    "@id": `${url}#subject`,
    name: legend.name,
    description,
    image: image ?? undefined,
    subjectOf: { "@id": `${url}#article` },
  };

  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: legend.name,
    name: legend.name,
    description,
    image: image ? [image] : undefined,
    datePublished: legend.created_at,
    dateModified: legend.created_at,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    ...contentRights(lang),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    // This language tree's WebSite node. It used to be the single shared
    // `<site>/#website`, so an English legend page declared itself part of the
    // Arabic site.
    isPartOf: { "@id": websiteId(lang) },
    inLanguage: lang,
    articleSection: categoryLabel(lang, legend.category),
    about: { "@id": `${url}#subject` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  // Built from the resolved source rather than from a YouTube id, so a film
  // hosted anywhere still gets correct structured data. A video whose URL
  // resolves to nothing is dropped entirely: a VideoObject with no embedUrl
  // and no contentUrl is a structured-data error, not a partial record.
  const videoObjects = videos.flatMap((video, index) => {
    const sourceUrl = videoSourceUrl(video);
    const source = resolveVideoSource(sourceUrl);
    if (!source) return [];

    const { duration } = normalizeChapters(video.chapters);
    // Google requires a thumbnail; the legend's own artwork stands in for the
    // platforms that expose none.
    const thumbnailUrl =
      videoThumbnail(sourceUrl, video.poster_url) ||
      legend.backdrop_image_url ||
      legend.card_image_url;

    return [
      {
        "@type": "VideoObject",
        // A stable `@id` so the article can reference the film rather than
        // the two nodes floating in the same document unconnected. Each
        // VideoObject was previously its own top-level `@context` block with
        // no identifier at all, which is why nothing on the page could point
        // at one.
        "@id": `${url}#video-${index + 1}`,
        name: video.title,
        description: describe(lang, legend.quote, legend.desc_text, video.title),
        thumbnailUrl,
        uploadDate: video.created_at,
        duration: isoDuration(duration),
        // A direct media file is its own content URL and has no embed page.
        embedUrl: source.kind === "iframe" ? source.url : undefined,
        contentUrl: source.kind === "file" ? source.url : source.watchUrl,
        publisher: { "@id": organizationId },
        inLanguage: lang,
        // The film is about the same animal the page is about.
        about: { "@id": `${url}#subject` },
        isPartOf: { "@id": `${url}#article` },
      },
    ];
  });

  /**
   * Every crumb carries a URL — the type demands it, which is the point.
   *
   * This used to include a middle crumb for the legend's category whenever it
   * had no linked world, spreading `item` in only when a URL existed. There is
   * no category route in the app (see legendBasePath — categories resolve to
   * /legend or /ocean, never to a listing of their own), so that crumb could
   * never have one, and Search Console rejected the whole BreadcrumbList with
   * "item field not included" on every unlinked legend.
   *
   * Dropping the crumb rather than inventing a URL for it is deliberate: a
   * fabricated /category/predators would 404, and structured data pointing at
   * a dead URL is worse than a shorter trail. If a category listing route is
   * ever added, restore the crumb with its real path.
   */
  const breadcrumbItems: { name: string; item: string }[] = [
    { name: getStrings(lang).common.home, item: localizedUrl("/", lang) },
    ...(world ? [{ name: world.name, item: localizedUrl(`/world/${world.id}`, lang) }] : []),
    { name: legend.name, item: url },
  ];

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: breadcrumbItems.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  /**
   * One `@graph`, not four loose documents.
   *
   * This used to emit the article, each video and the breadcrumb as separate
   * top-level JSON-LD blocks, each with its own `@context` and none of them
   * referencing the others. Nothing tied the film to the page it plays on or
   * to the animal it is about, so a consumer had to infer all of it from
   * co-location. A single graph lets the nodes reference each other by `@id`
   * — which is the entire point of having identifiers.
   */
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...article,
        ...(videoObjects.length
          ? { video: videoObjects.map((video) => ({ "@id": video["@id"] })) }
          : {}),
      },
      subject,
      ...videoObjects,
      breadcrumb,
    ],
  };

  return <JsonLd data={graph} />;
}
