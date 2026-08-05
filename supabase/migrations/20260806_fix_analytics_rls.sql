-- ------------------------------------------------------------------
-- Tighten the analytics_events INSERT policy
-- ------------------------------------------------------------------
-- Run this once in the Supabase SQL editor, same as the other migrations.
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
-- skipped. `type` already has a column-level CHECK constraint from the
-- original migration, so it is deliberately not repeated here.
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

drop policy if exists "Anyone can log analytics events" on public.analytics_events;
drop policy if exists "Anyone can log a well-formed analytics event" on public.analytics_events;

create policy "Anyone can log a well-formed analytics event"
  on public.analytics_events
  for insert
  with check (
    -- An event may be anonymous, or attributed to the caller who is actually
    -- signed in — never to a third party. This is the security-critical line.
    (user_id is null or user_id = auth.uid())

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
