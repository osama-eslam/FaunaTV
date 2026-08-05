-- ------------------------------------------------------------------
-- Tighten the analytics_events INSERT policy  +  security audit queries
-- ------------------------------------------------------------------
-- THIS FILE HAS TWO SECTIONS. They are independent.
--
--   SECTION 1 — the migration. CHANGES the database. Run once, and only
--               after the application change is deployed (see ORDER OF
--               OPERATIONS below).
--
--   SECTION 2 — read-only audit. Changes nothing, safe to run any number
--               of times.
--
-- To inspect security WITHOUT applying the migration, scroll to SECTION 2,
-- select only those queries, and run the selection. The Supabase SQL Editor
-- runs just what is highlighted. Running the WHOLE file applies SECTION 1.
--
-- WHY
-- The policy created by 20260804_analysis_and_permissions.sql was:
--
--   create policy "Anyone can log analytics events" on public.analytics_events
--     for insert with check (true);
--
-- `with check (true)` accepts any row from any caller holding the anon key —
-- and the anon key is public, because it ships inside the browser bundle. So
-- the validation added to /api/track is bypassable: an attacker skips the
-- endpoint and writes straight to PostgREST. Two concrete consequences:
--
--   1. `user_id` could be set to ANY real account's uuid, so events could be
--      attributed to other people, corrupting the returning-user metrics.
--   2. No column had a size ceiling, so a single insert could carry an
--      arbitrarily large `metadata` blob or text field.
--
-- This migration replaces that policy with one that enforces the same rules
-- the API route enforces, at the database level, where they cannot be
-- skipped.
--
-- ORDER OF OPERATIONS — IMPORTANT
-- Deploy the accompanying application change FIRST, then run this file.
-- /api/track now inserts through the caller's own session client, so
-- `auth.uid()` is populated for a signed-in visitor and matches the `user_id`
-- being written. Running this SQL against the OLD code would reject events
-- from signed-in users, because the old code inserted through a detached
-- anonymous client where `auth.uid()` is always null.
--
-- SCOPE
-- Touches exactly one policy on exactly one table: the INSERT policy on
-- public.analytics_events. It does NOT alter any column, index, constraint or
-- row, does NOT touch the admin SELECT policy on the same table, and does NOT
-- touch legends / worlds / story_chapters / legend_videos / legend_timelines /
-- admin_users / admin_roles or any other table.
--
-- EXISTING DATA
-- No rows are read, modified or deleted. An INSERT policy is only consulted
-- when a new row is written, so historical analytics are untouched.
-- ------------------------------------------------------------------

-- ==================================================================
-- SECTION 1 — MIGRATION (changes the database; run once)
-- ==================================================================

drop policy if exists "Anyone can log analytics events" on public.analytics_events;
drop policy if exists "Anyone can log a well-formed analytics event" on public.analytics_events;

create policy "Anyone can log a well-formed analytics event"
  on public.analytics_events
  for insert
  with check (
    -- An event may be anonymous, or attributed to the caller who is actually
    -- signed in — never to a third party. This is the security-critical line.
    (user_id is null or user_id = auth.uid())

    -- Restated rather than left to the column-level CHECK from
    -- 20260804_analysis_and_permissions.sql: that migration used
    -- `create table if not exists`, so if the table already existed at the
    -- time, the CHECK was silently skipped and may not be present. Harmless
    -- duplication if it is there, a real gap closed if it is not.
    and type in ('pageview', 'search', 'vital', 'error', 'security')

    -- A session id is what groups events together; it must be present and
    -- must not be used to smuggle in a large payload.
    and session_id <> ''
    and length(session_id) <= 128

    -- Ceilings mirroring app/api/track/route.ts. Every limit sits far above
    -- any value the application actually sends.
    and coalesce(length(path), 0) <= 512
    and coalesce(length(referrer), 0) <= 1024
    and coalesce(length(country), 0) <= 128
    and coalesce(length(city), 0) <= 128
    and coalesce(length(device_type), 0) <= 64
    and coalesce(length(browser), 0) <= 64
    and coalesce(length(os), 0) <= 64
    and coalesce(length(language), 0) <= 64

    -- jsonb stored size, so deep nesting is bounded too, not just text length.
    and pg_column_size(metadata) <= 4096

    -- Screen dimensions are the only numeric client input; keep them inside
    -- plausible device bounds.
    and (screen_width is null or (screen_width > 0 and screen_width <= 20000))
    and (screen_height is null or (screen_height > 0 and screen_height <= 20000))
  );

-- ------------------------------------------------------------------
-- WHAT THIS DOES NOT FIX
-- ------------------------------------------------------------------
-- Row-level security authorises rows, it does not meter them. A caller
-- holding the public anon key can still insert a large NUMBER of well-formed
-- rows directly, bypassing the per-IP rate limit in the API route. Closing
-- that requires moving analytics writes to the service_role key and revoking
-- insert from anon entirely, which needs a new server-side environment
-- variable and a follow-up code change. This migration removes the spoofing
-- and payload-size problems; volume abuse remains open by design.
--
-- `created_at` is also left unconstrained: a direct caller can backdate an
-- event. Constraining it risks rejecting legitimate writes under clock skew,
-- so it is deliberately not bounded here.

-- ------------------------------------------------------------------
-- ROLLBACK — restores the previous behaviour exactly
-- ------------------------------------------------------------------
-- Run these two statements to undo this migration:
--
--   drop policy if exists "Anyone can log a well-formed analytics event"
--     on public.analytics_events;
--
--   create policy "Anyone can log analytics events" on public.analytics_events
--     for insert with check (true);
-- ------------------------------------------------------------------


-- ==================================================================
-- SECTION 2 — READ-ONLY SECURITY AUDIT
-- ==================================================================
-- Every statement below is a SELECT. Nothing is created, altered, dropped
-- or written, so this section is safe to run at any time, as often as you
-- like, before or after SECTION 1. Highlight just this section and run the
-- selection if you do not want to apply the migration above.
--
-- Run the queries one at a time so each result set stays readable.
--
-- HOW TO READ THE RESULTS
--
--   Signs of too LITTLE security:
--     - Query 1: rls_enabled = false. RLS off means anyone holding the
--       public anon key can read and write that table freely.
--     - Query 3: a `true` expression on anything not deliberately public.
--     - Query 4: INSERT / UPDATE / DELETE granted to `anon`.
--     - Query 5: a SECURITY DEFINER function with anon_can_execute = true.
--       Those run with the owner's privileges and bypass RLS entirely.
--
--   Signs of too MUCH security:
--     - Query 1: rls_enabled = true together with policy_count = 0. That
--       combination locks the table for everyone except service_role, and
--       is a common cause of a feature silently returning nothing.
--     - Query 2: a SELECT policy gated behind an admin check on a table
--       the public site needs to read.
-- ==================================================================


-- 1. Which tables have RLS enabled, and does each one have policies?
--    Sorted so any table with RLS switched off appears first.
select
  c.relname          as table_name,
  c.relrowsecurity   as rls_enabled,
  (select count(*) from pg_policies p
    where p.schemaname = 'public' and p.tablename = c.relname) as policy_count
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind = 'r'
order by c.relrowsecurity asc, c.relname;


-- 2. Every policy in the public schema, in full.
--    `using_expr` gates which existing rows are visible/affected;
--    `with_check` gates what new or updated rows may contain.
select
  tablename,
  policyname,
  cmd,
  roles,
  qual        as using_expr,
  with_check
from pg_policies
where schemaname = 'public'
order by tablename, cmd, policyname;


-- 3. Wide-open policies — anything evaluating to a bare `true`.
--    Some are legitimate (public content is meant to be readable by
--    everyone). The ones to question are INSERT / UPDATE / DELETE.
select
  tablename,
  policyname,
  cmd,
  roles,
  coalesce(qual, '(none)')       as using_expr,
  coalesce(with_check, '(none)') as check_expr
from pg_policies
where schemaname = 'public'
  and (qual = 'true' or with_check = 'true')
order by tablename, cmd;


-- 4. Direct table privileges held by the two public-facing roles.
--    RLS filters rows, but a role still needs the underlying grant. A write
--    privilege here that no policy is expected to allow is worth a look.
select
  table_name,
  grantee,
  string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public'
  and grantee in ('anon', 'authenticated')
group by table_name, grantee
order by table_name, grantee;


-- 5. SECURITY DEFINER functions and who may execute them.
--    These run as their owner and bypass RLS, so any row where
--    anon_can_execute is true is a privilege-escalation surface and should
--    be justified. is_active_admin() is expected to appear here.
select
  p.proname                                                 as function_name,
  pg_get_function_identity_arguments(p.oid)                 as args,
  pg_get_userbyid(p.proowner)                               as owner,
  has_function_privilege('anon', p.oid, 'execute')          as anon_can_execute,
  has_function_privilege('authenticated', p.oid, 'execute') as auth_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.prosecdef
order by p.proname;


-- 6. Storage policies for the media bucket.
--    Uploads should be admin-only; public read is expected, since the
--    bucket backs images served to every visitor.
select
  policyname,
  cmd,
  roles,
  qual        as using_expr,
  with_check
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
order by cmd, policyname;


-- 7. Bucket visibility. `public = true` means every object in the bucket is
--    readable by URL without a token — correct for site artwork, wrong for
--    anything private.
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
order by name;
