/**
 * Column lists for the legend page's queries, shared by the server fetch that
 * renders the page (lib/seo/fetchForMetadata.ts) and the client fetch that
 * refreshes it (lib/useLegendData.ts).
 *
 * Deliberately its own module, for two reasons.
 *
 * Correctness: the client's first render reuses the server's payload, and the
 * related rail is a seeded shuffle over those rows — if the two queries ever
 * selected different columns, ordering or limits, the page would hydrate to
 * different markup than it was served.
 *
 * Mechanics: useLegendData.ts is `"use client"`. A runtime value imported from
 * a client module into a Server Component is a client *reference*, not the
 * value — importing the column string from there handed supabase-js a proxy
 * and it failed inside the query builder with "split is not a function",
 * which took the whole server render down to the loading skeleton.
 */

export const LEGEND_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,accent_color,stats,stats_en,is_featured,is_premium,created_at";

export const STORY_CHAPTER_COLUMNS =
  "id,legend_id,chapter_number,title,content,quote,image_url,display_order,title_en,content_en,quote_en";

export const TIMELINE_COLUMNS =
  "id,legend_id,year,title,description,badge,display_order,title_en,description_en,badge_en";

export const LEGEND_VIDEO_COLUMNS =
  "id,legend_id,title,video_type,youtube_url,youtube_id,chapters,display_order,created_at,title_en,youtube_url_en,youtube_id_en";

export const RELATED_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,card_image_url,backdrop_image_url,is_featured,is_premium";

/** How many same-category candidates to pull before the related rail is built. */
export const RELATED_CANDIDATE_LIMIT = 20;
