-- ==================================================================
-- PayPal moves from Subscriptions to one-off Orders.
--
-- ------------------------------------------------------------------
-- Why this is a simplification rather than a feature loss
-- ------------------------------------------------------------------
-- The Subscriptions API needed a catalogue product, a billing plan per tariff,
-- a bootstrap endpoint to create them, and a mandate whose lifecycle had to be
-- tracked through five webhook events. None of that described what this site
-- actually sells: a fixed period of access, paid for once.
--
-- The rest of the schema already knew that. `activate_payment` adds an interval
-- to `expires_at` and nothing recurs; `has_legend_access()` asks only whether a
-- live row exists. The PayPal side was the one part modelling something else.
--
-- So the change here is small on purpose. `activate_paypal_cycle` keeps its
-- name, its signature and its idempotency — a capture is credited exactly as a
-- billing cycle was — and the single behavioural difference is that it no
-- longer claims a renewal is coming.
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — a PayPal payment never renews itself
--
-- `auto_renew` meant "PayPal holds a live mandate and will bill again". With
-- Orders there is no mandate: each payment buys one period and the customer
-- comes back for the next one. Writing true would tell the profile screen a
-- renewal is coming that will never arrive.
--
-- Everything else about the function is unchanged, including the replay check
-- and the unique index behind it, so a redelivered capture still credits once.
-- ==================================================================
create or replace function public.activate_paypal_cycle(
  p_user_id uuid,
  p_plan_id text,
  p_subscription_id text,
  p_reference text,
  p_amount_usd_minor integer,
  p_charged_amount_minor integer,
  p_charged_currency text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  plan public.subscription_plans;
  existing public.user_subscriptions;
  new_expiry timestamptz;
  tx_id uuid;
begin
  select * into plan from public.subscription_plans where id = p_plan_id;
  if plan is null then
    raise exception 'unknown plan %', p_plan_id;
  end if;

  -- Replay check. The unique index on paypal_reference is the real guarantee;
  -- this is the cheap path that avoids raising for the common case of PayPal
  -- redelivering a webhook it already delivered.
  if exists (
    select 1 from public.payment_transactions
    where paypal_reference = p_reference
  ) then
    return false;
  end if;

  insert into public.payment_transactions (
    user_id, kind, plan_id, legend_id, status,
    amount_usd_minor, charged_amount_minor, charged_currency,
    fx_rate, fx_source,
    provider, paypal_subscription_id, paypal_reference,
    paid_at
  )
  values (
    p_user_id, 'subscription', p_plan_id, null, 'paid',
    p_amount_usd_minor, p_charged_amount_minor, upper(p_charged_currency),
    greatest(p_charged_amount_minor::numeric / nullif(p_amount_usd_minor, 0), 0.00000001),
    'paypal',
    -- Now the PayPal *order* id rather than a subscription id. The column name
    -- is left alone: it holds real payment history, several files read it by
    -- name, and renaming it would be a large diff whose only benefit is tidiness.
    'paypal', p_subscription_id, p_reference,
    now()
  )
  returning id into tx_id;

  -- Extend from the current expiry when a live subscription exists, so buying
  -- again adds time instead of discarding what was already paid for.
  select * into existing
  from public.user_subscriptions
  where user_id = p_user_id and status = 'active' and expires_at > now()
  limit 1;

  new_expiry := coalesce(existing.expires_at, now())
    + (plan.interval_count || ' ' || plan.billing_interval)::interval;

  if existing.id is not null then
    update public.user_subscriptions
    set plan_id = plan.id,
        expires_at = new_expiry,
        transaction_id = tx_id,
        provider = 'paypal',
        paypal_subscription_id = p_subscription_id,
        -- The one line that changed.
        auto_renew = false,
        updated_at = now()
    where id = existing.id;
  else
    insert into public.user_subscriptions
      (user_id, plan_id, transaction_id, status, started_at, expires_at,
       provider, paypal_subscription_id, auto_renew)
    values
      (p_user_id, plan.id, tx_id, 'active', now(), new_expiry,
       'paypal', p_subscription_id, false);
  end if;

  return true;
end;
$$;

revoke all on function public.activate_paypal_cycle(uuid, text, text, text, integer, integer, text)
  from public, anon, authenticated;


-- ==================================================================
-- SECTION 2 — retire the plan mirror, without deleting anything
--
-- `subscription_plans.paypal_plan_id` is no longer read: an order carries its
-- own amount, so there is no plan object to point at. The column stays, and so
-- do the P- ids already in it.
--
-- Dropping it would be the tidier-looking choice and the wrong one. Those ids
-- name billing plans that genuinely exist on the live PayPal account — PayPal
-- plans cannot be deleted, only deactivated — and keeping the record of which
-- ones were created is what makes them findable later. A column that is merely
-- unread costs nothing; a live object nobody can name costs an afternoon.
-- ==================================================================
comment on column public.subscription_plans.paypal_plan_id is
  'LEGACY. Billing plan ids from the withdrawn PayPal Subscriptions integration. No longer read — PayPal payments are one-off Orders whose amount travels on the order. Kept because these plans still exist on the PayPal account and cannot be deleted there.';

comment on column public.payment_transactions.paypal_subscription_id is
  'PayPal order id for payments taken through the Orders API. Named for the withdrawn Subscriptions integration, whose ids it also still holds for historical rows.';

comment on column public.user_subscriptions.auto_renew is
  'True only while a provider holds a live recurring mandate. Always false for PayPal since the move to one-off Orders: each payment buys one period.';


-- ==================================================================
-- SECTION 3 — cancellation no longer has anything to cancel
--
-- Kept, not dropped: rows created by the Subscriptions integration may still
-- carry auto_renew = true, and if one of those mandates is cancelled at
-- PayPal's end the notification still has to be honoured. It does the same
-- thing it always did — stops renewal, never revokes paid time.
-- ==================================================================
comment on function public.cancel_paypal_subscription(text) is
  'Stops renewal for a legacy PayPal Subscriptions mandate. Never revokes access: status and expires_at are untouched, so paid time is kept. Not reached by one-off Orders payments, which never renew.';
