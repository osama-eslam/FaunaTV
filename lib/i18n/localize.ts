import type {
  LegendRow,
  LegendVideoRow,
  StoryChapterRow,
  TimelineRow,
  WorldRow,
} from "@/lib/supabase";
import type { Language } from "./language";
import { pickNullableText, pickRecord, pickText } from "./pick";

/**
 * Row localizers — each takes a full DB row (Arabic + `_en` sibling fields,
 * per lib/supabase.ts) and returns the same row shape with every displayable
 * field resolved to the active language (falling back to Arabic when the
 * English sibling is empty). Downstream components keep reading the exact
 * same field names (`legend.name`, `chapter.title`, ...) — only the value
 * changes, so no rendering component needs to know a second language exists.
 */

export function localizeLegend(row: LegendRow, lang: Language): LegendRow {
  return {
    ...row,
    name: pickText(lang, row.name, row.name_en),
    title: pickText(lang, row.title, row.title_en),
    sub_category: pickNullableText(lang, row.sub_category, row.sub_category_en),
    quote: pickNullableText(lang, row.quote, row.quote_en),
    badge: pickNullableText(lang, row.badge, row.badge_en),
    desc_text: pickNullableText(lang, row.desc_text, row.desc_text_en),
    stats: pickRecord(lang, row.stats, row.stats_en),
  };
}

/**
 * The English cut is manually supplied (never AI translated — a URL is not
 * text) and stays null until an editor uploads one, so falling back to the
 * Arabic video is exactly the spec's "empty → fallback" rule applied to a URL.
 *
 * `source_url_en` is what decides the swap now that a film can come from any
 * platform; `youtube_url_en` is still consulted so rows written before the
 * multi-platform migration keep switching language correctly. The poster
 * follows the video it belongs to — an English cut showing the Arabic cut's
 * thumbnail is a worse mismatch than no poster at all.
 */
export function localizeVideo(row: LegendVideoRow, lang: Language): LegendVideoRow {
  const englishSource = row.source_url_en?.trim() || row.youtube_url_en?.trim() || "";
  const useEnglishVideo = lang === "en" && Boolean(englishSource);
  if (!useEnglishVideo) {
    return { ...row, title: pickText(lang, row.title, row.title_en) };
  }
  return {
    ...row,
    title: pickText(lang, row.title, row.title_en),
    source_url: englishSource,
    poster_url: row.poster_url_en,
    youtube_url: row.youtube_url_en,
    youtube_id: row.youtube_id_en,
  };
}

export function localizeChapter(row: StoryChapterRow, lang: Language): StoryChapterRow {
  return {
    ...row,
    title: pickText(lang, row.title, row.title_en),
    content: pickText(lang, row.content, row.content_en),
    quote: pickNullableText(lang, row.quote, row.quote_en),
  };
}

export function localizeTimelineEvent(row: TimelineRow, lang: Language): TimelineRow {
  return {
    ...row,
    title: pickText(lang, row.title, row.title_en),
    description: pickText(lang, row.description, row.description_en),
    badge: pickNullableText(lang, row.badge, row.badge_en),
  };
}

export function localizeWorld(row: WorldRow, lang: Language): WorldRow {
  return { ...row, name: pickText(lang, row.name, row.name_en) };
}
