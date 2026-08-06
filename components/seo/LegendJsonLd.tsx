import type { LegendRow, LegendVideoRow, WorldRow } from "@/lib/supabase";
import { localizeLegend, localizeVideo, localizeWorld } from "@/lib/i18n/localize";
import { categoryLabel, getStrings } from "@/lib/i18n/strings";
import { normalizeChapters } from "@/lib/supabase";
import {
  isValidTimestamp,
  timestampToSeconds,
  youTubeEmbedUrl,
  youTubeThumbnail,
  youTubeWatchUrl,
} from "@/lib/youtube";
import { legendBasePath } from "@/lib/seo/legendMetadata";
import { SITE_URL, localizedUrl, describe, type MetadataLang } from "@/lib/seo/site";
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
  const organizationId = `${SITE_URL}/#organization`;

  const article = {
    "@context": "https://schema.org",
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
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: lang,
    articleSection: categoryLabel(lang, legend.category),
  };

  const videoObjects = videos.map((video) => {
    const { duration } = normalizeChapters(video.chapters);
    return {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: video.title,
      description: describe(lang, legend.quote, legend.desc_text, video.title),
      thumbnailUrl: youTubeThumbnail(video.youtube_id),
      uploadDate: video.created_at,
      duration: isoDuration(duration),
      embedUrl: youTubeEmbedUrl(video.youtube_id),
      contentUrl: youTubeWatchUrl(video.youtube_id),
      publisher: { "@id": organizationId },
      inLanguage: lang,
    };
  });

  const breadcrumbItems = [
    { name: getStrings(lang).common.home, item: localizedUrl("/", lang) },
    world
      ? { name: world.name, item: localizedUrl(`/world/${world.id}`, lang) }
      : { name: categoryLabel(lang, legend.category) },
    { name: legend.name, item: url },
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(crumb.item ? { item: crumb.item } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={article} />
      {videoObjects.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <JsonLd data={breadcrumb} />
    </>
  );
}
