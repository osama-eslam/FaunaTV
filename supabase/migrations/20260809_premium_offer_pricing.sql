-- ==================================================================
-- Reference ("was") pricing for premium plans and single-legend purchases.
--
-- Additive and non-destructive: two nullable columns, no data rewritten, no
-- policy changed. Every existing row keeps NULL, and NULL means "this item is
-- not on offer" — so until someone deliberately sets a figure, the UI shows a
-- single price and no discount at all.
--
-- ------------------------------------------------------------------
-- Why a column rather than a constant in the front-end
-- ------------------------------------------------------------------
-- A struck-through "was $450" beside a "$200" offer is a factual claim about
-- what this product costs, and in most jurisdictions a legally regulated one.
-- Hard-coding it in a component would let anyone edit a marketing claim by
-- changing a string, with no record of who set it or when. Keeping it in the
-- database means the claim is configured once, by whoever administers pricing,
-- and read by the server — the same path the payable amount already takes.
--
-- The check constraint is the part that does the real work: a reference price
-- that is not strictly greater than the price actually charged is not a
-- discount, it is a false one, and Postgres refuses to store it. That makes
-- the fabricated-discount case unrepresentable rather than merely discouraged.
--
-- NOTE: this does not change what anyone is charged. `price_usd_minor` remains
-- the only column the checkout route reads when it builds a Paymob intention;
-- the columns below are display-only, and the server never sums or subtracts
-- them to reach a payable amount.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — reference price on subscription plans
-- ==================================================================
alter table public.subscription_plans
  add column if not exists compare_at_usd_minor integer;

comment on column public.subscription_plans.compare_at_usd_minor is
  'Optional reference ("was") price in USD cents, shown struck through beside the live price. NULL = not on offer. Must exceed price_usd_minor. Display only — never charged.';

-- Dropped first so the migration is safely re-runnable.
alter table public.subscription_plans
  drop constraint if exists subscription_plans_compare_at_is_higher;

alter table public.subscription_plans
  add constraint subscription_plans_compare_at_is_higher
  check (
    compare_at_usd_minor is null
    or compare_at_usd_minor > price_usd_minor
  );


-- ==================================================================
-- SECTION 2 — reference price for a single-legend purchase
-- ==================================================================
alter table public.premium_settings
  add column if not exists legend_compare_at_usd_minor integer;

comment on column public.premium_settings.legend_compare_at_usd_minor is
  'Optional reference ("was") price for buying one legend, in USD cents. NULL = not on offer. Must exceed legend_price_usd_minor. Display only — never charged.';

alter table public.premium_settings
  drop constraint if exists premium_settings_compare_at_is_higher;

alter table public.premium_settings
  add constraint premium_settings_compare_at_is_higher
  check (
    legend_compare_at_usd_minor is null
    or legend_compare_at_usd_minor > legend_price_usd_minor
  );


-- ==================================================================
-- SECTION 3 — nothing is seeded
--
-- No UPDATE runs here on purpose. Seeding a reference price would invent a
-- discount that nobody authorised, which is exactly what the constraint above
-- exists to prevent. To put a plan on offer, set the column explicitly:
--
--   update public.subscription_plans
--      set compare_at_usd_minor = 4500   -- $45.00, shown struck through
--    where price_usd_minor = 2000;       -- against the real $20.00 charge
--
-- Setting it back to NULL removes the offer everywhere it is displayed.
-- ==================================================================
