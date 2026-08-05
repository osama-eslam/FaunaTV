-- Closes RLS gap on legend_videos and legend_timelines tables.
-- These tables were excluded from the 20260805_secure_content_tables_rls.sql
-- migration but have the same public-read, admin-write pattern as the other
-- content tables. This migration applies matching RLS policies.
--
-- Both tables need:
--  - Public SELECT (read) for the site rendering
--  - Admin-only INSERT/UPDATE/DELETE (write) via is_active_admin()
--
-- Idempotent: existing policies are dropped before new ones are created.

-- ------------------------------------------------------------------
-- legend_videos
-- ------------------------------------------------------------------
alter table public.legend_videos enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'legend_videos'
  loop
    execute format('drop policy if exists %I on public.legend_videos', pol.policyname);
  end loop;
end $$;

create policy "Public can view legend_videos"
  on public.legend_videos for select
  using (true);

create policy "Admins can insert legend_videos"
  on public.legend_videos for insert
  with check (public.is_active_admin());

create policy "Admins can update legend_videos"
  on public.legend_videos for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete legend_videos"
  on public.legend_videos for delete
  using (public.is_active_admin());

-- ------------------------------------------------------------------
-- legend_timelines
-- ------------------------------------------------------------------
alter table public.legend_timelines enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'legend_timelines'
  loop
    execute format('drop policy if exists %I on public.legend_timelines', pol.policyname);
  end loop;
end $$;

create policy "Public can view legend_timelines"
  on public.legend_timelines for select
  using (true);

create policy "Admins can insert legend_timelines"
  on public.legend_timelines for insert
  with check (public.is_active_admin());

create policy "Admins can update legend_timelines"
  on public.legend_timelines for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete legend_timelines"
  on public.legend_timelines for delete
  using (public.is_active_admin());
