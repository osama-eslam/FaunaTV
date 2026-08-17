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

/**
 * The public card projection, shared by the home feed and the category
 * landing pages.
 *
 * It lives here rather than in useHomeFeed.ts for the mechanical reason in the
 * header above: useHomeFeed became a client module the moment it started
 * calling a hook from a `"use client"` file, and the category page is a Server
 * Component. Importing the string from there handed supabase-js a client
 * reference and failed with the same "split is not a function" this module was
 * created to prevent.
 *
 * "PUBLIC" is load-bearing: every column here is safe for a signed-out reader.
 * Premium payload lives in the three gated tables, never in this list.
 */
export const CARD_COLUMNS_PUBLIC =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,is_featured,is_premium,created_at";

export const LEGEND_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,accent_color,stats,stats_en,is_featured,is_premium,created_at";

export const STORY_CHAPTER_COLUMNS =
  "id,legend_id,chapter_number,title,content,quote,image_url,display_order,title_en,content_en,quote_en";

export const TIMELINE_COLUMNS =
  "id,legend_id,year,title,description,badge,display_order,title_en,description_en,badge_en";

export const LEGEND_VIDEO_COLUMNS =
  "id,legend_id,title,video_type,source_url,source_url_en,poster_url,poster_url_en,youtube_url,youtube_id,chapters,display_order,created_at,title_en,youtube_url_en,youtube_id_en,audio_lang,license_cleared,license_type,license_source,license_note";

export const RELATED_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,card_image_url,backdrop_image_url,is_featured,is_premium";

/** How many same-category candidates to pull before the related rail is built. */
export const RELATED_CANDIDATE_LIMIT = 20;
