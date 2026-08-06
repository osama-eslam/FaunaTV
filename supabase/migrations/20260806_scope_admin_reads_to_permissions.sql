-- ------------------------------------------------------------------
-- Scope what an admin can READ to their permissions
-- ------------------------------------------------------------------
-- Run this in the Supabase SQL editor AFTER
-- 20260806_enforce_admin_permissions_rls.sql, which did the same for writes.
--
--
-- WHY
-- The dashboard now hides sections an admin has no permission to open. That
-- is presentation, not security: the browser still holds the public anon key
-- and can query PostgREST directly. Two read paths currently ignore
-- permissions entirely and answer "yes" to any active admin:
--
--   create policy "Admins can view analytics events" on public.analytics_events
--     for select using (public.is_active_admin());
--
-- So an account whose role grants only content editing can still read the
-- full analytics event stream — every path, referrer, country and session.
-- This migration ties that read to can_view_analytics.
--
--
-- SCOPE
-- Replaces the SELECT policy on analytics_events and on admin_users. No
-- column, index, constraint or row is altered, no data is read or deleted,
-- and no other table is touched. Public content tables are untouched, so the
-- site stays readable to anonymous visitors.
--
--
-- READ THIS BEFORE RUNNING — the admin_users policy is load-bearing
-- The dashboard resolves the signed-in admin's own permissions by selecting
-- their own admin_users row (lib/superAdmin/access.ts). If that read were
-- restricted to permission managers, every other admin would resolve to "no
-- permissions" and see an empty dashboard. The policy below therefore always
-- allows an admin to read THEIR OWN row, and only a manager to read everyone
-- else's. Do not remove the `user_id = auth.uid()` clause.
-- ------------------------------------------------------------------


-- ==================================================================
-- SECTION 1 — analytics_events: reading requires can_view_analytics
-- ==================================================================

drop policy if exists "Admins can view analytics events" on public.analytics_events;
create policy "Admins can view analytics events"
  on public.analytics_events
  for select
  using (public.admin_has_permission('can_view_analytics'));


-- ==================================================================
-- SECTION 2 — admin_users: own row always, everyone else's if manager
-- ==================================================================
-- can_manage_users is included so a user-manager can see the roster without
-- also holding can_manage_permissions.

drop policy if exists "Admins can view admin_users" on public.admin_users;
create policy "Admins can view admin_users"
  on public.admin_users
  for select
  using (
    user_id = auth.uid()
    or public.admin_has_permission('can_manage_permissions')
    or public.admin_has_permission('can_manage_users')
  );


-- ==================================================================
-- SECTION 3 — VERIFY (read-only)
-- ==================================================================
-- Both policies should now name admin_has_permission, and the admin_users one
-- must still contain `user_id = auth.uid()`:
--
--   select tablename, policyname, cmd, qual
--   from pg_policies
--   where schemaname = 'public'
--     and tablename in ('analytics_events','admin_users')
--     and cmd = 'SELECT';
--
-- Sanity-check that you can still resolve your own permissions:
--
--   select role_id, custom_permissions, status
--   from public.admin_users
--   where user_id = auth.uid();


-- ==================================================================
-- WHAT THIS STILL DOES NOT COVER — read before assuming you are done
-- ==================================================================
-- The analytics RPCs (admin_overview_stats, admin_geo_breakdown,
-- admin_most_active_users, admin_database_stats, admin_recent_events and the
-- rest) each open with:
--
--   if not public.is_active_admin() then raise exception 'not authorized'; end if;
--
-- That is "are you any active admin?", not "may this admin see this". They
-- are SECURITY DEFINER, so they bypass RLS and the policies above do not
-- constrain them. An admin with no analytics permission can still call them
-- directly and read the results.
--
-- Fixing this properly means redefining roughly fifteen functions so the
-- guard reads, for example:
--
--   if not public.admin_has_permission('can_view_analytics') then
--     raise exception 'not authorized';
--   end if;
--
-- Postgres has no way to patch a single line of a function body, so each one
-- has to be recreated in full — and their current definitive source is split
-- across 20260804_analysis_and_permissions.sql and
-- 20260804_fix_analytics_rpc_column_types.sql, where the later file
-- supersedes several of the earlier definitions. Reproducing all of them from
-- memory is exactly how a working dashboard gets broken, so it is
-- deliberately NOT bundled here. Ask for it as its own migration and it can
-- be done carefully, function by function, against the real definitions.
--
-- Until then: the UI hides what a lower-privileged admin may not see, and the
-- tables above refuse it, but a deliberately crafted RPC call can still reach
-- analytics data. That is a real gap, stated plainly rather than left implied.


-- ==================================================================
-- ROLLBACK — restores the previous "any active admin" reads
-- ==================================================================
--   drop policy if exists "Admins can view analytics events" on public.analytics_events;
--   create policy "Admins can view analytics events" on public.analytics_events
--     for select using (public.is_active_admin());
--
--   drop policy if exists "Admins can view admin_users" on public.admin_users;
--   create policy "Admins can view admin_users" on public.admin_users
--     for select using (public.is_active_admin());
-- ------------------------------------------------------------------
