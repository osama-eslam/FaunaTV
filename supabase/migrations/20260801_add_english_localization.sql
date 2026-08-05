-- AI localization feature: adds an "_en" column beside every translatable
-- Arabic column, on the same document/row (no separate collection).
-- Run this once in the Supabase SQL editor (or via `supabase db push` if the
-- project is linked to the Supabase CLI). Safe to re-run — every column uses
-- IF NOT EXISTS.

alter table legends
  add column if not exists name_en text,
  add column if not exists title_en text,
  add column if not exists sub_category_en text,
  add column if not exists quote_en text,
  add column if not exists badge_en text,
  add column if not exists desc_text_en text,
  add column if not exists stats_en jsonb;

alter table story_chapters
  add column if not exists title_en text,
  add column if not exists content_en text,
  add column if not exists quote_en text;

alter table legend_timelines
  add column if not exists title_en text,
  add column if not exists description_en text,
  add column if not exists badge_en text;

alter table worlds
  add column if not exists name_en text;

alter table legend_videos
  add column if not exists title_en text,
  add column if not exists youtube_url_en text,
  add column if not exists youtube_id_en text;
