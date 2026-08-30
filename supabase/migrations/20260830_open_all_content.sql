-- ==================================================================
-- Open all content to every visitor (Free phase).
--
-- FaunaTV is completely free in this phase: no subscriptions, no paywalls,
-- no payments. Every legend — premium or not — is readable by everyone,
-- signed in or not.
--
-- NON-DESTRUCTIVE. This migration touches only the one access helper. No
-- table is dropped, no row is changed, and the entire commercial schema
-- (legends.is_premium, subscription_plans, user_subscriptions, entitlements,
-- payment_transactions, access_codes) is left intact and dormant for a
-- possible future reactivation.
--
-- HOW IT WORKS
-- The premium payload is gated by the RLS policies on story_chapters,
-- legend_videos and legend_timelines, which all call has_legend_access().
-- The same function backs the app's server-side presentation check
-- (lib/premium/access.ts -> hasLegendAccess) and the legend route's
-- payload merge (lib/premium/legendGate.ts). So redefining the ONE function
-- to grant access to everyone opens every path at once: the database stops
-- withholding premium rows, and the app stops rendering a lock for them.
--
-- HOW TO REVERT FOR A FUTURE PREMIUM LAUNCH
-- Restore the previous definition of has_legend_access(uuid) from
-- 20260808_premium_entitlements_and_payments.sql (SECTION 8), then re-apply
-- this site's product changes. All the entitlements, subscriptions and plans
-- that grant access today were preserved by this migration.
-- ==================================================================

create or replace function public.has_legend_access(p_legend_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  -- Free phase: every legend is publicly readable. No entitlement, no
  -- subscription, no session required. The argument is kept so the signature
  -- and every caller (RLS policies, lib/premium/access.ts) stay unchanged.
  select true;
$$;

comment on function public.has_legend_access(uuid) is
  'Free phase: returns true for every visitor so all legend content is publicly readable. Restore the guarded definition from 20260808_premium_entitlements_and_payments.sql to re-enable premium gating.';