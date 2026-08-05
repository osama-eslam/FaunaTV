-- Closes the confirmed critical RLS gap: legends / story_chapters / worlds /
-- legend_worlds / storage.objects (faunatv-media bucket) currently
-- allow public write access. This migration locks writes to active Super
-- Admins only (reusing the existing public.is_active_admin() helper from
-- 20260804_analysis_and_permissions.sql — not redefined here), while
-- keeping public SELECT where the live site actually needs it.
--
-- legend_videos and legend_timelines are intentionally NOT touched — they
-- were not in the approved scope for this migration. If they need the same
-- treatment, that's a separate migration.
--
-- Idempotent / safe to rerun: every table's existing policies are dropped
-- via a dynamic `drop policy if exists` loop (using DROP POLICY IF EXISTS
-- under the hood — exact pre-existing policy names were never seen by this
-- migration's author, so hardcoding guessed names would risk silently
-- leaving the real dangerous policy in place if the guess were wrong; a
-- dynamic sweep is the reliable way to guarantee every existing policy is
-- actually removed before the new ones are created) before the new policy
-- set is created fresh. Re-running this migration drops and recreates the
-- exact same end state.
--
-- Run this once in the Supabase SQL editor, after confirming the
-- introspection query results.

-- ------------------------------------------------------------------
-- legends
-- ------------------------------------------------------------------
alter table public.legends enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'legends'
  loop
    execute format('drop policy if exists %I on public.legends', pol.policyname);
  end loop;
end $$;

create policy "Public can view legends"
  on public.legends for select
  using (true);

create policy "Admins can insert legends"
  on public.legends for insert
  with check (public.is_active_admin());

create policy "Admins can update legends"
  on public.legends for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete legends"
  on public.legends for delete
  using (public.is_active_admin());

-- ------------------------------------------------------------------
-- story_chapters
-- ------------------------------------------------------------------
alter table public.story_chapters enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'story_chapters'
  loop
    execute format('drop policy if exists %I on public.story_chapters', pol.policyname);
  end loop;
end $$;

create policy "Public can view story_chapters"
  on public.story_chapters for select
  using (true);

create policy "Admins can insert story_chapters"
  on public.story_chapters for insert
  with check (public.is_active_admin());

create policy "Admins can update story_chapters"
  on public.story_chapters for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete story_chapters"
  on public.story_chapters for delete
  using (public.is_active_admin());

-- ------------------------------------------------------------------
-- worlds
-- ------------------------------------------------------------------
alter table public.worlds enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'worlds'
  loop
    execute format('drop policy if exists %I on public.worlds', pol.policyname);
  end loop;
end $$;

create policy "Public can view worlds"
  on public.worlds for select
  using (true);

create policy "Admins can insert worlds"
  on public.worlds for insert
  with check (public.is_active_admin());

create policy "Admins can update worlds"
  on public.worlds for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete worlds"
  on public.worlds for delete
  using (public.is_active_admin());

-- ------------------------------------------------------------------
-- legend_worlds (legend <-> world join table; public read needed for
-- world-grouping on the homepage/legend pages, per lib/useHomeFeed.ts)
-- ------------------------------------------------------------------
alter table public.legend_worlds enable row level security;

do $$
declare pol record;
begin
  for pol in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'legend_worlds'
  loop
    execute format('drop policy if exists %I on public.legend_worlds', pol.policyname);
  end loop;
end $$;

create policy "Public can view legend_worlds"
  on public.legend_worlds for select
  using (true);

create policy "Admins can insert legend_worlds"
  on public.legend_worlds for insert
  with check (public.is_active_admin());

create policy "Admins can update legend_worlds"
  on public.legend_worlds for update
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete legend_worlds"
  on public.legend_worlds for delete
  using (public.is_active_admin());

-- ------------------------------------------------------------------
-- storage.objects — scoped strictly to the faunatv-media bucket.
-- Only policies whose USING/WITH CHECK clause already references
-- 'faunatv-media' are dropped, so any policy belonging to a different
-- bucket in this project (if one exists) is left untouched, per "does not
-- touch unrelated tables" extended to unrelated buckets within this shared
-- system table.
-- ------------------------------------------------------------------
do $$
declare pol record;
begin
  for pol in
    select policyname
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and (
        coalesce(qual, '') ilike '%faunatv-media%'
        or coalesce(with_check, '') ilike '%faunatv-media%'
      )
  loop
    execute format('drop policy if exists %I on storage.objects', pol.policyname);
  end loop;
end $$;

create policy "Public can view faunatv-media"
  on storage.objects for select
  using (bucket_id = 'faunatv-media');

create policy "Admins can upload to faunatv-media"
  on storage.objects for insert
  with check (bucket_id = 'faunatv-media' and public.is_active_admin());

create policy "Admins can update faunatv-media"
  on storage.objects for update
  using (bucket_id = 'faunatv-media' and public.is_active_admin())
  with check (bucket_id = 'faunatv-media' and public.is_active_admin());

create policy "Admins can delete faunatv-media"
  on storage.objects for delete
  using (bucket_id = 'faunatv-media' and public.is_active_admin());
