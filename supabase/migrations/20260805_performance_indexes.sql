-- Performance: Add indexes on commonly-queried foreign keys and filter columns
-- These indexes optimize the queries in lib/cache/server.ts and reduce database load

create index if not exists idx_legend_videos_legend_id on legend_videos(legend_id);
create index if not exists idx_story_chapters_legend_id on story_chapters(legend_id);
create index if not exists idx_legend_timelines_legend_id on legend_timelines(legend_id);
create index if not exists idx_legend_worlds_legend_id on legend_worlds(legend_id);
create index if not exists idx_legend_slug on legends(slug);
create index if not exists idx_legend_category on legends(category);
create index if not exists idx_analytics_events_session_id on analytics_events(session_id);
create index if not exists idx_analytics_events_created_at on analytics_events(created_at desc);

-- Composite index for analytics queries by date range and type
create index if not exists idx_analytics_events_type_created on analytics_events(type, created_at desc);
