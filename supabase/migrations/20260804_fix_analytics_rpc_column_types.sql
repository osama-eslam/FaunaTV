-- Repairs "structure of query does not match function result type" on the
-- Analysis dashboard's RETURNS TABLE RPCs (from 20260804_analysis_and_permissions.sql).
--
-- Root cause: public.legends.category (and possibly other selected columns)
-- is a native Postgres type — most likely an enum — that isn't `text`.
-- Supabase's REST layer serializes it as a plain JSON string either way, so
-- this is invisible from the application/TypeScript side, but PL/pgSQL's
-- RETURN QUERY requires an exact match against the function's declared
-- RETURNS TABLE types, and that implicit cast doesn't happen there.
--
-- Fix: every selected column in every RETURNS TABLE function is now
-- explicitly cast to its declared output type. This is correct regardless
-- of the exact underlying column type — a no-op on columns that already
-- matched, and the actual fix for whichever didn't.
--
-- Only touches the 9 functions that use RETURNS TABLE + RETURN QUERY; the
-- jsonb-returning RPCs (admin_overview_stats, admin_search_stats,
-- admin_pageview_breakdown, admin_geo_breakdown, admin_localization_stats,
-- admin_database_stats) can't hit this error class and are untouched.
--
-- Run this once in the Supabase SQL editor, after 20260804_analysis_and_permissions.sql.

create or replace function public.admin_user_growth(days int default 30)
returns table(day date, count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select d::date as day, coalesce(u.count, 0)::bigint as count
    from generate_series(
      (current_date - (days - 1))::timestamp,
      current_date::timestamp,
      interval '1 day'
    ) d
    left join (
      select created_at::date as day, count(*)::bigint as count
      from auth.users
      group by created_at::date
    ) u on u.day = d::date
    order by d;
end;
$$;

create or replace function public.admin_top_legends(limit_count int default 10, ascending boolean default false)
returns table(legend_id uuid, name text, slug text, category text, view_count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  if ascending then
    return query
      select l.id::uuid, l.name::text, l.slug::text, l.category::text, count(v.id)::bigint
      from public.legends l
      left join public.legend_views v on v.legend_id = l.id
      group by l.id, l.name, l.slug, l.category
      order by count(v.id) asc
      limit limit_count;
  else
    return query
      select l.id::uuid, l.name::text, l.slug::text, l.category::text, count(v.id)::bigint
      from public.legends l
      left join public.legend_views v on v.legend_id = l.id
      group by l.id, l.name, l.slug, l.category
      order by count(v.id) desc
      limit limit_count;
  end if;
end;
$$;

create or replace function public.admin_trending_legends(limit_count int default 10)
returns table(legend_id uuid, name text, slug text, recent_views bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select l.id::uuid, l.name::text, l.slug::text, count(v.id)::bigint
    from public.legends l
    join public.legend_views v on v.legend_id = l.id and v.viewed_at >= now() - interval '7 days'
    group by l.id, l.name, l.slug
    order by count(v.id) desc
    limit limit_count;
end;
$$;

create or replace function public.admin_top_videos(limit_count int default 10)
returns table(video_id uuid, title text, legend_name text, watch_count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select lv.id::uuid, lv.title::text, l.name::text, count(w.id)::bigint
    from public.legend_videos lv
    left join public.legends l on l.id = lv.legend_id
    left join public.video_watches w on w.video_id = lv.id
    group by lv.id, lv.title, l.name
    order by count(w.id) desc
    limit limit_count;
end;
$$;

create or replace function public.admin_top_stories(limit_count int default 10)
returns table(chapter_id uuid, title text, legend_name text, read_count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select sc.id::uuid, sc.title::text, l.name::text, count(r.id)::bigint
    from public.story_chapters sc
    left join public.legends l on l.id = sc.legend_id
    left join public.chapter_reads r on r.chapter_id = sc.id
    group by sc.id, sc.title, l.name
    order by count(r.id) desc
    limit limit_count;
end;
$$;

create or replace function public.admin_top_worlds(limit_count int default 10)
returns table(world_id uuid, name text, view_count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select w.id::uuid, w.name::text, count(v.id)::bigint
    from public.worlds w
    left join public.legend_worlds lw on lw.world_id = w.id
    left join public.legend_views v on v.legend_id = lw.legend_id
    group by w.id, w.name
    order by count(v.id) desc
    limit limit_count;
end;
$$;

create or replace function public.admin_traffic_sources()
returns table(source text, count bigint)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select coalesce(metadata->>'source', 'other')::text as source, count(*)::bigint
    from public.analytics_events
    where type = 'pageview'
    group by coalesce(metadata->>'source', 'other')
    order by count(*) desc;
end;
$$;

create or replace function public.admin_recent_events(event_type text, limit_count int default 50)
returns table(id uuid, occurred_at timestamptz, path text, metadata jsonb)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select e.id::uuid, e.created_at::timestamptz, e.path::text, e.metadata::jsonb
    from public.analytics_events e
    where e.type = event_type
    order by e.created_at desc
    limit limit_count;
end;
$$;

create or replace function public.admin_most_active_users(limit_count int default 10)
returns table(user_id uuid, full_name text, pageview_count bigint, last_seen timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  return query
    select e.user_id::uuid, coalesce(p.full_name, 'زائر')::text, count(*)::bigint, max(e.created_at)::timestamptz
    from public.analytics_events e
    left join public.profiles p on p.id = e.user_id
    where e.type = 'pageview' and e.user_id is not null
    group by e.user_id, p.full_name
    order by count(*) desc
    limit limit_count;
end;
$$;
