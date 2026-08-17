-- ==================================================================
-- The published price list, reduced to two paid plans.
--
--   Weekly   $1.50   (was $3.99)
--   Monthly  $3.99   (was $10.00)
--   Yearly   withdrawn
--
-- Requested by Paymob as a condition of the merchant review, so the figures
-- here are the ones the reviewer will check against the pricing page. The
-- page derives everything it shows from these rows — nothing in the front-end
-- hard-codes an amount — so this file is the only place the numbers change.
--
-- ------------------------------------------------------------------
-- Non-destructive, and deliberately so
-- ------------------------------------------------------------------
-- The yearly plan is deactivated, never deleted. `payment_transactions` and
-- `user_subscriptions` both carry a foreign key to `subscription_plans`, so
-- deleting the row would either fail or orphan the payment history of every
-- customer who ever bought a year. `is_active = false` removes it from the
-- pricing page (which selects on is_active) and from checkout (which selects
-- on is_active before building a Paymob intention), while the historical
-- record stays intact and readable.
--
-- Nobody loses access: has_legend_access() asks whether a live subscription
-- exists, not whether its plan is still on sale.
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the two plans that remain
--
-- Descriptions are rewritten alongside the prices. A plan described as
-- "Full access for one month" beside a changed figure is the kind of
-- half-updated copy a payment reviewer reads as carelessness.
-- ==================================================================
update public.subscription_plans
set price_usd_minor = 150,
    description_ar  = 'وصول كامل لمدة أسبوع، بدفعة واحدة',
    description_en  = 'Full access for one week, paid once',
    is_active       = true,
    sort_order      = 1,
    updated_at      = now()
where id = 'weekly';

update public.subscription_plans
set price_usd_minor = 399,
    description_ar  = 'وصول كامل لمدة شهر، بدفعة واحدة',
    description_en  = 'Full access for one month, paid once',
    is_active       = true,
    sort_order      = 2,
    updated_at      = now()
where id = 'monthly';


-- ==================================================================
-- SECTION 2 — withdraw the yearly plan
-- ==================================================================
update public.subscription_plans
set is_active  = false,
    updated_at = now()
where id = 'yearly';


-- ==================================================================
-- SECTION 3 — no reference ("was") prices are invented
--
-- `compare_at_usd_minor` is left exactly as it is. These are real price cuts,
-- but a struck-through figure is a regulated factual claim, and the person who
-- administers pricing is the one who gets to make it — not a migration. To put
-- a plan on offer explicitly:
--
--   update public.subscription_plans
--      set compare_at_usd_minor = 399
--    where id = 'weekly';
--
-- The check constraint from 20260809 still refuses any reference price that is
-- not strictly above the price actually charged.
-- ==================================================================


-- ==================================================================
-- SECTION 4 — keep a withdrawn plan readable to the people who bought it
--
-- The old policy exposed only `is_active` rows. That was correct while every
-- plan was on sale, but the moment one is withdrawn, a customer who is still
-- inside their paid year can no longer read the row their own subscription
-- points at: lib/premium/access.ts joins `subscription_plans` through the
-- user's own session, so the join silently returns NULL and their profile
-- stops naming the plan they are actually holding.
--
-- The added clause is narrow — a user may read a plan row *they have a
-- subscription to*, and nothing else. It reveals no withdrawn pricing to
-- anyone who never bought it.
-- ==================================================================
drop policy if exists "Anyone can view active plans" on public.subscription_plans;
create policy "Anyone can view active plans"
  on public.subscription_plans for select
  using (
    is_active
    or exists (
      select 1
      from public.user_subscriptions s
      where s.plan_id = subscription_plans.id
        and s.user_id = auth.uid()
    )
    or public.admin_has_permission('can_manage_payments')
  );
