-- Command Center redesign — three new RPCs, same security pattern as
-- 20260804_analysis_and_permissions.sql (security definer, gated by
-- is_active_admin(), every RETURNS TABLE column explicitly cast per the
-- lesson from 20260804_fix_analytics_rpc_column_types.sql).
-- Run this once in the Supabase SQL editor, after the earlier migrations.

-- Multi-series daily activity for the Command Center's single big chart —
-- replaces the old registrations-only growth chart so nothing is duplicated
-- between pages.
create or replace function public.admin_activity_timeseries(days int default 14)
returns table(day date, pageviews bigint, new_users bigint, video_plays bigint, chapter_reads bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select
      d::date as day,
      coalesce(pv.count, 0)::bigint as pageviews,
      coalesce(nu.count, 0)::bigint as new_users,
      coalesce(vw.count, 0)::bigint as video_plays,
      coalesce(cr.count, 0)::bigint as chapter_reads
    from generate_series((current_date - (days - 1))::timestamp, current_date::timestamp, interval '1 day') d
    left join (
      select created_at::date as day, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' group by created_at::date
    ) pv on pv.day = d::date
    left join (
      select created_at::date as day, count(*)::bigint as count
      from auth.users group by created_at::date
    ) nu on nu.day = d::date
    left join (
      select watched_at::date as day, count(*)::bigint as count
      from public.video_watches group by watched_at::date
    ) vw on vw.day = d::date
    left join (
      select read_at::date as day, count(*)::bigint as count
      from public.chapter_reads group by read_at::date
    ) cr on cr.day = d::date
    order by d;
end;
$$;

-- One chronological stream merging every real engagement signal — the
-- Command Center's live activity feed.
create or replace function public.admin_recent_activity_feed(limit_count int default 30)
returns table(kind text, label text, occurred_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select feed.kind, feed.label, feed.occurred_at
    from (
      select 'legend_view'::text as kind, ('مشاهدة أسطورة: ' || l.name)::text as label, v.viewed_at::timestamptz as occurred_at
      from public.legend_views v
      join public.legends l on l.id = v.legend_id

      union all

      select 'chapter_read'::text, ('قراءة فصل: ' || sc.title)::text, r.read_at::timestamptz
      from public.chapter_reads r
      join public.story_chapters sc on sc.id = r.chapter_id

      union all

      select 'video_watch'::text, ('مشاهدة فيديو: ' || lv.title)::text, w.watched_at::timestamptz
      from public.video_watches w
      join public.legend_videos lv on lv.id = w.video_id

      union all

      select 'search'::text, ('بحث: ' || coalesce(e.metadata ->> 'query', ''))::text, e.created_at::timestamptz
      from public.analytics_events e
      where e.type = 'search' and coalesce(e.metadata ->> 'query', '') <> ''
    ) feed
    order by feed.occurred_at desc
    limit limit_count;
end;
$$;

-- Day-of-week × hour engagement intensity — substitutes for a geographic
-- heatmap (react-simple-maps was already ruled out for React 19
-- incompatibility); this is real data, not decorative.
create or replace function public.admin_activity_heatmap()
returns table(dow int, hour int, count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select
      extract(dow from created_at)::int as dow,
      extract(hour from created_at)::int as hour,
      count(*)::bigint as count
    from public.analytics_events
    where type = 'pageview'
    group by 1, 2
    order by 1, 2;
end;
$$;
