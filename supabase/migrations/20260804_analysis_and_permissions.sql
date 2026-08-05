-- Enterprise Analysis + Permissions admin panels — adds:
--   1. analytics_events: one generic, extensible event log (pageview/search/
--      vital/error/security) instead of five separate tables.
--   2. admin_roles / admin_users: the Permissions system's data model.
--   3. RPC functions the Analysis dashboard reads from — all security
--      definer, all gated by is_active_admin(), mirroring the pattern
--      already established by verify_super_admin_passcode.
-- Run this once in the Supabase SQL editor, same as the other migrations.
-- Does not touch legends/worlds/story_chapters/legend_videos/legend_timelines
-- or any existing table's columns.

-- ------------------------------------------------------------------
-- analytics_events
-- ------------------------------------------------------------------
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('pageview', 'search', 'vital', 'error', 'security')),
  session_id text not null,
  user_id uuid references auth.users (id) on delete set null,
  path text,
  referrer text,
  country text,
  city text,
  device_type text,
  browser text,
  os text,
  screen_width int,
  screen_height int,
  language text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_type_created_idx on public.analytics_events (type, created_at desc);
create index if not exists analytics_events_session_idx on public.analytics_events (session_id);
create index if not exists analytics_events_path_idx on public.analytics_events (path);

alter table public.analytics_events enable row level security;

-- ------------------------------------------------------------------
-- admin_roles / admin_users
-- ------------------------------------------------------------------
create table if not exists public.admin_roles (
  id text primary key,
  name_ar text not null,
  name_en text not null,
  default_permissions text[] not null default '{}'
);

create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role_id text not null references public.admin_roles (id),
  custom_permissions text[],
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

alter table public.admin_roles enable row level security;
alter table public.admin_users enable row level security;

-- security definer helpers — wrapping the self-referential admin_users check
-- in a function is Supabase's documented way to avoid "infinite recursion
-- detected in policy" when a table's own RLS policy needs to query itself.
create or replace function public.is_active_admin()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  return exists (select 1 from public.admin_users where user_id = auth.uid() and status = 'active');
end;
$$;

create or replace function public.admin_has_permission(check_permission text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  au record;
  role_defaults text[];
  effective text[];
begin
  select * into au from public.admin_users where user_id = auth.uid() and status = 'active';
  if au is null then
    return false;
  end if;
  if au.custom_permissions is not null then
    effective := au.custom_permissions;
  else
    select default_permissions into role_defaults from public.admin_roles where id = au.role_id;
    effective := coalesce(role_defaults, '{}');
  end if;
  return check_permission = any(effective);
end;
$$;

-- analytics_events policies
create policy "Anyone can log analytics events" on public.analytics_events
  for insert with check (true);
create policy "Admins can view analytics events" on public.analytics_events
  for select using (public.is_active_admin());

-- admin_roles policies
create policy "Admins can view roles" on public.admin_roles
  for select using (public.is_active_admin());
create policy "Permission managers can write roles" on public.admin_roles
  for all using (public.admin_has_permission('can_manage_permissions'))
  with check (public.admin_has_permission('can_manage_permissions'));

-- admin_users policies
create policy "Admins can view admin_users" on public.admin_users
  for select using (public.is_active_admin());
create policy "Permission managers can insert admin_users" on public.admin_users
  for insert with check (public.admin_has_permission('can_manage_permissions'));
create policy "Permission managers can update admin_users" on public.admin_users
  for update using (public.admin_has_permission('can_manage_permissions'));
create policy "Permission managers can delete admin_users" on public.admin_users
  for delete using (public.admin_has_permission('can_manage_permissions'));

-- Lets a freshly-linked admin record their own login without needing
-- can_manage_permissions — called once from the login flow.
create or replace function public.touch_admin_last_login()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.admin_users set last_login_at = now() where user_id = auth.uid();
end;
$$;

-- ------------------------------------------------------------------
-- Extends handle_new_user() (from 20260804_add_user_auth_and_activity.sql)
-- to auto-link a pending admin_users row — created by email via the
-- Permissions panel before that person had an account — the moment they
-- register with the matching email. Full original body preserved.
-- ------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, date_of_birth)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'date_of_birth', '')::date
  )
  on conflict (id) do nothing;

  update public.admin_users
  set user_id = new.id
  where lower(email) = lower(new.email) and user_id is null;

  return new;
end;
$$;

-- ------------------------------------------------------------------
-- Seed roles + the current owner as the first Super Admin.
-- ------------------------------------------------------------------
insert into public.admin_roles (id, name_ar, name_en, default_permissions) values
  ('super_admin', 'مشرف عام', 'Super Admin', array[
    'can_upload_legends','can_edit_legends','can_delete_legends','can_manage_worlds',
    'can_manage_localization','can_upload_videos','can_edit_stories','can_edit_timelines',
    'can_view_analytics','can_manage_users','can_manage_permissions','can_access_settings',
    'can_access_security_dashboard','can_access_database_dashboard','can_export_analytics',
    'can_import_data','can_publish_content','can_archive_content'
  ]),
  ('admin', 'مدير', 'Admin', array[
    'can_upload_legends','can_edit_legends','can_delete_legends','can_manage_worlds',
    'can_manage_localization','can_upload_videos','can_edit_stories','can_edit_timelines',
    'can_view_analytics','can_manage_users','can_access_settings',
    'can_access_database_dashboard','can_export_analytics','can_import_data',
    'can_publish_content','can_archive_content'
  ]),
  ('editor', 'محرر', 'Editor', array[
    'can_upload_legends','can_edit_legends','can_upload_videos','can_edit_stories',
    'can_edit_timelines','can_publish_content','can_archive_content','can_view_analytics'
  ]),
  ('translator', 'مترجم', 'Translator', array[
    'can_manage_localization','can_view_analytics'
  ]),
  ('moderator', 'مشرف محتوى', 'Moderator', array[
    'can_edit_legends','can_edit_stories','can_edit_timelines','can_archive_content','can_view_analytics'
  ]),
  ('analyst', 'محلل', 'Analyst', array[
    'can_view_analytics','can_export_analytics','can_access_database_dashboard'
  ]),
  ('content_manager', 'مدير محتوى', 'Content Manager', array[
    'can_upload_legends','can_edit_legends','can_manage_worlds','can_upload_videos',
    'can_edit_stories','can_edit_timelines','can_publish_content','can_archive_content',
    'can_view_analytics','can_import_data'
  ]),
  ('viewer', 'مشاهد', 'Viewer', array['can_view_analytics'])
on conflict (id) do update set
  name_ar = excluded.name_ar,
  name_en = excluded.name_en,
  default_permissions = excluded.default_permissions;

insert into public.admin_users (user_id, full_name, email, role_id, status)
select u.id, coalesce(u.raw_user_meta_data ->> 'full_name', 'Owner'), u.email, 'super_admin', 'active'
from auth.users u
where lower(u.email) = lower('osamaeldeep113@gmail.com')
on conflict (email) do nothing;

-- ------------------------------------------------------------------
-- RPCs — Overview
-- ------------------------------------------------------------------
create or replace function public.admin_overview_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
  avg_session numeric;
  total_sessions int;
  bounced_sessions int;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select count(*), count(*) filter (where cnt = 1)
    into total_sessions, bounced_sessions
  from (
    select session_id, count(*) as cnt
    from public.analytics_events
    where type = 'pageview'
    group by session_id
  ) s;

  select avg(duration) into avg_session
  from (
    select session_id, extract(epoch from (max(created_at) - min(created_at))) as duration
    from public.analytics_events
    where type = 'pageview'
    group by session_id
    having count(*) > 1
  ) d;

  select jsonb_build_object(
    'total_users', (select count(*) from auth.users),
    'active_users_today', (select count(distinct session_id) from public.analytics_events where type = 'pageview' and created_at >= current_date),
    'new_users_today', (select count(*) from auth.users where created_at >= current_date),
    'total_legends', (select count(*) from public.legends),
    'total_videos', (select count(*) from public.legend_videos),
    'total_stories', (select count(*) from public.story_chapters),
    'total_timeline_events', (select count(*) from public.legend_timelines),
    'total_worlds', (select count(*) from public.worlds),
    'total_pageviews', (select count(*) from public.analytics_events where type = 'pageview'),
    'total_video_plays', (select count(*) from public.video_watches),
    'avg_session_seconds', coalesce(round(avg_session), 0),
    'bounce_rate_percent', case when total_sessions > 0 then round(bounced_sessions::numeric / total_sessions * 100, 1) else 0 end,
    'returning_users', (
      select count(*) from (
        select user_id from public.analytics_events
        where type = 'pageview' and user_id is not null
        group by user_id
        having count(distinct created_at::date) > 1
      ) r
    ),
    'new_visitors_today', (
      select count(distinct session_id) from public.analytics_events e1
      where type = 'pageview' and created_at >= current_date
      and not exists (
        select 1 from public.analytics_events e2
        where e2.session_id = e1.session_id and e2.created_at < current_date
      )
    )
  ) into result;

  return result;
end;
$$;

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

-- ------------------------------------------------------------------
-- RPCs — Content
-- ------------------------------------------------------------------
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

-- ------------------------------------------------------------------
-- RPCs — Search / Traffic / Devices / Geo
-- ------------------------------------------------------------------
create or replace function public.admin_search_stats(limit_count int default 10)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select jsonb_build_object(
    'total_searches', (select count(*) from public.analytics_events where type = 'search'),
    'no_result_searches', (select count(*) from public.analytics_events where type = 'search' and coalesce((metadata->>'resultsCount')::int, 0) = 0),
    'top_queries', (
      select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
        select metadata->>'query' as query, count(*)::bigint as count
        from public.analytics_events
        where type = 'search' and coalesce(metadata->>'query', '') <> ''
        group by metadata->>'query'
        order by count(*) desc
        limit limit_count
      ) t
    )
  ) into result;

  return result;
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

create or replace function public.admin_pageview_breakdown()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select jsonb_build_object(
    'devices', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select coalesce(device_type, 'unknown') as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' group by 1 order by 2 desc
    ) t),
    'browsers', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select coalesce(browser, 'unknown') as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' group by 1 order by 2 desc
    ) t),
    'os', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select coalesce(os, 'unknown') as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' group by 1 order by 2 desc
    ) t),
    'languages', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select coalesce(language, 'unknown') as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' group by 1 order by 2 desc
    ) t)
  ) into result;

  return result;
end;
$$;

create or replace function public.admin_geo_breakdown()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select jsonb_build_object(
    'countries', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select country as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' and country is not null
      group by country order by count(*) desc limit 25
    ) t),
    'cities', (select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select city as key, count(*)::bigint as count
      from public.analytics_events where type = 'pageview' and city is not null
      group by city order by count(*) desc limit 25
    ) t)
  ) into result;

  return result;
end;
$$;

-- ------------------------------------------------------------------
-- RPCs — Errors / Security / Performance (all read analytics_events by type)
-- ------------------------------------------------------------------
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

-- ------------------------------------------------------------------
-- RPCs — Localization / Database
-- ------------------------------------------------------------------
create or replace function public.admin_localization_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select jsonb_build_object(
    'legends', jsonb_build_object(
      'total', (select count(*) from public.legends),
      'complete', (select count(*) from public.legends where name_en is not null and title_en is not null and desc_text_en is not null),
      'none', (select count(*) from public.legends where name_en is null and title_en is null and quote_en is null and badge_en is null and desc_text_en is null)
    ),
    'chapters', jsonb_build_object(
      'total', (select count(*) from public.story_chapters),
      'complete', (select count(*) from public.story_chapters where title_en is not null and content_en is not null),
      'none', (select count(*) from public.story_chapters where title_en is null and content_en is null and quote_en is null)
    ),
    'timeline', jsonb_build_object(
      'total', (select count(*) from public.legend_timelines),
      'complete', (select count(*) from public.legend_timelines where title_en is not null and description_en is not null),
      'none', (select count(*) from public.legend_timelines where title_en is null and description_en is null and badge_en is null)
    ),
    'videos', jsonb_build_object(
      'total', (select count(*) from public.legend_videos),
      'complete', (select count(*) from public.legend_videos where title_en is not null),
      'none', (select count(*) from public.legend_videos where title_en is null)
    ),
    'worlds', jsonb_build_object(
      'total', (select count(*) from public.worlds),
      'complete', (select count(*) from public.worlds where name_en is not null),
      'none', (select count(*) from public.worlds where name_en is null)
    )
  ) into result;

  return result;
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

create or replace function public.admin_database_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  tables jsonb;
  storage_bytes bigint;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'table', c.relname,
    'rows', c.reltuples::bigint,
    'size_bytes', pg_total_relation_size(c.oid)
  ) order by pg_total_relation_size(c.oid) desc), '[]'::jsonb)
  into tables
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r';

  select coalesce(sum(coalesce((metadata->>'size')::bigint, 0)), 0) into storage_bytes
  from storage.objects
  where bucket_id = 'wild-legends-media';

  return jsonb_build_object('tables', tables, 'storage_bytes', storage_bytes);
end;
$$;
