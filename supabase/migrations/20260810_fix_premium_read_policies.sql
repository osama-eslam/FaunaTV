-- ==================================================================
-- FIX: premium videos and timelines are still world-readable.
--
-- SEVERITY: content leak. Run this before treating premium content as gated.
--
-- ------------------------------------------------------------------
-- What went wrong
-- ------------------------------------------------------------------
-- 20260808_premium_entitlements_and_payments.sql revoked public read on the
-- three content tables like this:
--
--   drop policy if exists "Public can view legend_videos" on public.legend_videos;
--   create policy "Public can view non-premium legend_videos" ...
--
-- `drop policy if exists` is a no-op when no policy of that name exists — it
-- does not error, and it does not warn. Where the pre-existing policy had been
-- created under a different name, the drop silently did nothing and the old
-- `using (true)` policy survived.
--
-- RLS policies are **OR-ed**, not AND-ed. So adding a correct, restrictive
-- policy alongside a surviving permissive one grants *more* access, not less:
-- the new policy says "only entitled users", the old one still says "everyone",
-- and everyone wins.
--
-- Observed against the live database: for a legend with is_premium = true, the
-- anonymous role could read
--
--     story_chapters      0 of 5 rows   <- correctly blocked
--     legend_videos       1 of 1 rows   <- LEAKED
--     legend_timelines    5 of 5 rows   <- LEAKED
--
-- so the chapter policy's name happened to match and the other two did not.
--
-- ------------------------------------------------------------------
-- Why this migration drops by predicate rather than by name
-- ------------------------------------------------------------------
-- Fixing this with another hard-coded name would reproduce the original bug
-- the moment a name is off by a character. Instead the block below enumerates
-- pg_policies and drops every SELECT policy on these three tables that is not
-- one of the six this project intends to exist. That is correct whatever the
-- stale policies happen to be called, and it is safely re-runnable.
--
-- Scoped to `cmd = 'SELECT'` deliberately. The Upload Admin Panel's write
-- access is granted by INSERT/UPDATE/DELETE/ALL policies, and dropping an ALL
-- policy here would revoke admin writes as a side effect. Those are left
-- untouched — this migration changes who can *read*, and nothing else.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — remove every unintended SELECT policy on the gated tables
-- ==================================================================
do $$
declare
  pol record;
begin
  for pol in
    select policyname, tablename
      from pg_policies
     where schemaname = 'public'
       and tablename in ('story_chapters', 'legend_videos', 'legend_timelines')
       and cmd = 'SELECT'
       and policyname not in (
         'Public can view non-premium story_chapters',
         'Public can view non-premium legend_videos',
         'Public can view non-premium legend_timelines',
         'Admins can view all story_chapters',
         'Admins can view all legend_videos',
         'Admins can view all legend_timelines'
       )
  loop
    raise notice 'dropping stale read policy % on %', pol.policyname, pol.tablename;
    execute format('drop policy %I on public.%I', pol.policyname, pol.tablename);
  end loop;
end $$;


-- ==================================================================
-- SECTION 2 — (re)assert the intended read policies
--
-- Idempotent, and identical in meaning to 20260808. Repeated here so this file
-- is sufficient on its own: if the earlier migration only partly applied, this
-- leaves the database in the intended state regardless.
-- ==================================================================

-- story_chapters
drop policy if exists "Public can view non-premium story_chapters" on public.story_chapters;
create policy "Public can view non-premium story_chapters"
  on public.story_chapters for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- legend_videos
drop policy if exists "Public can view non-premium legend_videos" on public.legend_videos;
create policy "Public can view non-premium legend_videos"
  on public.legend_videos for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- legend_timelines
drop policy if exists "Public can view non-premium legend_timelines" on public.legend_timelines;
create policy "Public can view non-premium legend_timelines"
  on public.legend_timelines for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- Admins keep full read access regardless of entitlement, so the Upload Panel
-- can still edit a premium legend's chapters, videos and timeline.
drop policy if exists "Admins can view all story_chapters" on public.story_chapters;
create policy "Admins can view all story_chapters"
  on public.story_chapters for select using (public.is_active_admin());

drop policy if exists "Admins can view all legend_videos" on public.legend_videos;
create policy "Admins can view all legend_videos"
  on public.legend_videos for select using (public.is_active_admin());

drop policy if exists "Admins can view all legend_timelines" on public.legend_timelines;
create policy "Admins can view all legend_timelines"
  on public.legend_timelines for select using (public.is_active_admin());


-- ==================================================================
-- SECTION 3 — confirm the result
--
-- Run this afterwards. Exactly two SELECT policies should remain per table:
-- the entitlement-gated public one, and the admin one.
--
--   select tablename, policyname, cmd
--     from pg_policies
--    where schemaname = 'public'
--      and tablename in ('story_chapters','legend_videos','legend_timelines')
--      and cmd = 'SELECT'
--    order by tablename, policyname;
--
-- Anything else listed there is a policy that can still grant public reads.
-- ==================================================================
