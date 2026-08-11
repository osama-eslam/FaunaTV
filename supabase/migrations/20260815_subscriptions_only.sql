-- ==================================================================
-- Two products, and no third: the Free tier, and a fixed-period Premium
-- subscription (weekly or monthly).
--
-- The single-legend purchase is withdrawn. The Refund & Cancellation Policy
-- now states in both languages that "the services offered are fixed-period
-- subscriptions (weekly and monthly), and there is no option to purchase an
-- individual legend or item". This migration is what makes that a property of
-- the database rather than a claim about the interface.
--
-- ------------------------------------------------------------------
-- What is deliberately NOT done here
-- ------------------------------------------------------------------
-- Nothing is deleted, and nobody loses access. Specifically:
--
--   * `entitlements` stays, with every row in it. Those rows are the access
--     somebody paid for, or that an administrator granted. Dropping the table
--     would revoke paid access — the single worst thing this change could do,
--     and precisely the opposite of what withdrawing a product is supposed to
--     mean for the people who already bought it.
--
--   * `has_legend_access()` is untouched and still consults entitlements, so
--     a past purchaser reads exactly what they read yesterday.
--
--   * `payment_transactions` keeps its 'legend' rows, its `legend_id` column
--     and the `payment_target_exactly_one` constraint that governs them.
--     Those are financial records. They still have to be readable, still have
--     to reconcile against Paymob, and still have to be refundable.
--
--   * Administrators can still grant an entitlement. That is not a sale; it
--     creates no transaction and takes no money, and it is how a support case
--     or a correction is settled.
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — no new legend purchase can be recorded
--
-- The application already refuses it: /api/premium/checkout answers
-- `kind: "legend"` with 410 and never reaches the insert. This is the second
-- lock, in the place that cannot be bypassed by a bug in a route handler.
--
-- NOT VALID is the whole trick. It applies the constraint to every future
-- INSERT and UPDATE while explicitly declining to check the rows already
-- there — so historical legend purchases remain perfectly legal residents of
-- the table, and the constraint still makes a new one impossible. A plain
-- CHECK would be rejected outright by Postgres the moment one such row exists.
--
-- Never VALIDATE this constraint. Validating it would scan the existing rows
-- and fail on exactly the history this migration exists to preserve.
-- ==================================================================
alter table public.payment_transactions
  drop constraint if exists payment_transactions_subscriptions_only;

alter table public.payment_transactions
  add constraint payment_transactions_subscriptions_only
  check (kind = 'subscription')
  not valid;

comment on constraint payment_transactions_subscriptions_only
  on public.payment_transactions is
  'Only subscriptions may be sold. NOT VALID on purpose: rows predating the withdrawal of the single-legend purchase stay readable and refundable. Do not VALIDATE.';


-- ==================================================================
-- SECTION 2 — retire the single-legend price
--
-- These two columns exist only to answer "what does one legend cost?", which
-- is no longer a question the site asks or answers. Nothing reads them any
-- more: lib/premium/plans.ts lost getLegendPrice(), the paywall lost its price
-- line, and the checkout route lost the branch that used them.
--
-- Dropped rather than left in place because a settings table that still holds
-- a price for a product that cannot be bought is exactly the sort of thing
-- that gets read back into the UI a year later by someone who assumes a
-- populated column means a live feature. No historical charge is lost: what a
-- customer actually paid lives on their payment_transactions row, together
-- with the exchange rate used.
-- ==================================================================
alter table public.premium_settings
  drop constraint if exists premium_settings_compare_at_is_higher;

alter table public.premium_settings
  drop column if exists legend_compare_at_usd_minor;

alter table public.premium_settings
  drop column if exists legend_price_usd_minor;

comment on table public.premium_settings is
  'Global premium configuration. Since the single-legend purchase was withdrawn this holds only the Paymob fallback currency; plan prices live on subscription_plans.';


-- ==================================================================
-- SECTION 3 — say so on the table that grants access
--
-- entitlements now has exactly two live sources: a purchase made before the
-- withdrawal, and an administrator's grant. Recording that here means the next
-- person to read this schema does not have to reconstruct it from a migration
-- history four files long.
-- ==================================================================
comment on table public.entitlements is
  'Per-legend access. Sources still in use: admin_grant. Historical: purchase, from the single-legend product withdrawn on 2026-08-15 — those rows remain valid and must not be removed. A subscription grants access without creating rows here; see has_legend_access().';
