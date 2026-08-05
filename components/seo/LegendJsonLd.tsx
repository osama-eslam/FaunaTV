import type { LegendRow, LegendVideoRow, WorldRow } from "@/lib/supabase";
import type { Language } from "@/lib/i18n/language";
import { localizeLegend, localizeVideo, localizeWorld } from "@/lib/i18n/localize";
import { categoryLabel } from "@/lib/i18n/strings";
import { youTubeEmbedUrl, youTubeThumbnail } from "@/lib/youtube";
import { SITE_URL, SITE_NAME } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * Article + VideoObject + BreadcrumbList structured data for a single legend
 * page — mirrors the visual trail in components/layout/Breadcrumbs.tsx
 * (Home → World → Legend name), built from the same legend_worlds link used
 * to render that breadcrumb, not a fabricated URL.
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
  lang: Language;
}) {
  const legend = localizeLegend(legendRow, lang);
  const videos = videoRows.map((v) => localizeVideo(v, lang));
  const world = worldRow ? localizeWorld(worldRow, lang) : null;

  const path = legend.category === "ocean" ? "ocean" : "legend";
  const url = `${SITE_URL}/${path}/${legend.slug}`;
  const image = legend.backdrop_image_url || legend.card_image_url;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: legend.name,
    description: legend.quote || legend.desc_text || legend.title,
    image: image ? [image] : undefined,
    datePublished: legend.created_at,
    author: { "@type": "Organization", name: SITE_NAME[lang] },
    publisher: { "@type": "Organization", name: SITE_NAME[lang], logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
    mainEntityOfPage: url,
    inLanguage: lang,
  };

  const videoObjects = videos.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: legend.quote || legend.desc_text || video.title,
    thumbnailUrl: youTubeThumbnail(video.youtube_id),
    uploadDate: video.created_at,
    embedUrl: youTubeEmbedUrl(video.youtube_id),
  }));

  const breadcrumbItems = [
    { name: SITE_NAME[lang], item: SITE_URL },
    world
      ? { name: world.name, item: `${SITE_URL}/world/${world.id}` }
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
