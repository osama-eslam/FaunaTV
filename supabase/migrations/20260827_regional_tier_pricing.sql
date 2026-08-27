-- ==================================================================
-- Align the stored plan prices with the regional tiers.
--
-- ------------------------------------------------------------------
-- The problem this closes
-- ------------------------------------------------------------------
-- There are now two live checkout paths, and until this migration runs they
-- quote different prices for the same plan:
--
--   /api/pay/card, /api/pay/wallet  ->  the regional tier table in
--                                       lib/premium/geoPricing.ts
--                                       ($1 / $3, or 20 / 80 EGP in Egypt)
--
--   /api/premium/checkout           ->  subscription_plans.price_usd_minor
--                                       ($1.50 / $3.99, converted at FX)
--
-- A customer who reaches the hosted checkout is therefore charged the old
-- price, and the admin panel reports figures nobody is actually paying. This
-- sets the stored USD price to the international tier so both paths agree.
--
-- ------------------------------------------------------------------
-- What is deliberately NOT done here
-- ------------------------------------------------------------------
-- The *regional* amounts are not stored. 20 EGP is not $1 converted — it is a
-- separate published tier — and there is no column pair on this table that
-- could hold "one price per region" without inventing a schema for it. The
-- tiers stay in lib/premium/geoPricing.ts, where the two payment routes and
-- the pricing endpoint all read them from one place.
--
-- So `price_usd_minor` here means what it has always meant: the canonical
-- international list price. It is what /api/pay/* writes into
-- payment_transactions.amount_usd_minor, which is the column that makes an
-- Egyptian charge and a US charge comparable after the fact.
--
-- No historical row is touched. What a customer actually paid lives on their
-- payment_transactions row together with the rate used, so past charges keep
-- reading exactly as they did.
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the two plans, at the international tier
--
-- 100 = $1.00 per week, 300 = $3.00 per month. Minor units, as everywhere
-- else in this schema: there is no column here that means "dollars".
-- ==================================================================
update public.subscription_plans
set price_usd_minor = 100,
    is_active       = true,
    sort_order      = 1,
    updated_at      = now()
where id = 'weekly';

update public.subscription_plans
set price_usd_minor = 300,
    is_active       = true,
    sort_order      = 2,
    updated_at      = now()
where id = 'monthly';


-- ==================================================================
-- SECTION 2 — no invented reference prices
--
-- `compare_at_usd_minor` is left exactly as it is. These are real price cuts,
-- but a struck-through figure is a regulated factual claim, and the person who
-- administers pricing makes it — not a migration.
--
-- Note that the paid cards no longer render a "was" price at all: the regional
-- tiers have no former price to state, so the front-end stopped carrying the
-- markup for one. Setting this column will therefore not show anything until
-- that rendering is deliberately restored.
--
-- The check constraint from 20260809 still refuses any reference price that is
-- not strictly above the price actually charged. Lowering `price_usd_minor`
-- above cannot violate it — it only widens the gap — so no row is invalidated
-- by this migration.
-- ==================================================================


-- ==================================================================
-- SECTION 3 — say where the real numbers live
--
-- Recorded on the table itself so the next person to read this schema is not
-- left concluding that 100/300 is what an Egyptian customer pays. It is not;
-- they pay 2000 piastres a week or 8000 a month, and the only place that is
-- written down is the tier table in the application.
-- ==================================================================
comment on column public.subscription_plans.price_usd_minor is
  'Canonical INTERNATIONAL list price, in USD cents. Egypt is priced from a separate published tier (20/80 EGP) held in lib/premium/geoPricing.ts, not by converting this figure. Copied to payment_transactions.amount_usd_minor at checkout so charges in different currencies stay comparable.';
