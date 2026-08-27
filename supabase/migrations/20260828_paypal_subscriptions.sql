-- ==================================================================
-- PayPal Subscriptions, alongside Paymob.
--
-- ------------------------------------------------------------------
-- The modelling problem this solves
-- ------------------------------------------------------------------
-- Everything in this schema was built for **one-off, fixed-period** payments:
-- a customer pays once, `activate_payment` adds an interval to `expires_at`,
-- and nothing recurs. PayPal Subscriptions are the opposite — PayPal holds the
-- mandate and bills again on its own schedule, and each successful cycle
-- arrives as a separate webhook months apart.
--
-- Those two models are reconciled here by treating **every PayPal billing
-- cycle as one more fixed-period payment**. A cycle lands, a
-- `payment_transactions` row is written for it, and the same "extend from the
-- current expiry" arithmetic runs. The subscription is therefore never load-
-- bearing for access: `has_legend_access()` keeps asking the one question it
-- always asked — is there a live row in `user_subscriptions` — and neither it
-- nor any policy needs to know which provider paid.
--
-- The practical consequence is that a PayPal outage, a missed webhook or a
-- cancellation cannot silently revoke access. Access lapses only when time
-- runs out, which is exactly how the Paymob side already behaves.
--
-- ------------------------------------------------------------------
-- What is deliberately NOT done
-- ------------------------------------------------------------------
-- No column is renamed. `paymob_order_id` and `paymob_transaction_id` stay
-- exactly as they are: they hold real financial history, several files read
-- them by name, and a rename to something provider-neutral would be a large
-- diff whose only benefit is tidiness. PayPal's identifiers go in new columns
-- beside them.
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — which provider took the money
-- ==================================================================
alter table public.payment_transactions
  add column if not exists provider text not null default 'paymob';

alter table public.payment_transactions
  drop constraint if exists payment_transactions_provider_check;

alter table public.payment_transactions
  add constraint payment_transactions_provider_check
  check (provider in ('paymob', 'paypal'));

comment on column public.payment_transactions.provider is
  'Which gateway processed this payment. Existing rows default to paymob, which is what they are.';

-- PayPal's identifier for the thing that produced this row: the sale id for a
-- completed cycle, or the subscription id when a cycle arrives without one.
alter table public.payment_transactions
  add column if not exists paypal_subscription_id text;

alter table public.payment_transactions
  add column if not exists paypal_reference text;

-- ------------------------------------------------------------------
-- The idempotency key for PayPal, and the reason it is a partial index
-- ------------------------------------------------------------------
-- PayPal retries a webhook until it gets a 2xx, so the same sale will arrive
-- more than once and must credit the customer exactly once. This index is what
-- makes that a database guarantee rather than an application convention.
--
-- Partial (`where paypal_reference is not null`) so the several hundred
-- existing Paymob rows — every one of which has a null here — do not collide
-- with each other.
-- ------------------------------------------------------------------
create unique index if not exists payment_transactions_paypal_reference_idx
  on public.payment_transactions (paypal_reference)
  where paypal_reference is not null;

create index if not exists payment_transactions_paypal_subscription_idx
  on public.payment_transactions (paypal_subscription_id)
  where paypal_subscription_id is not null;


-- ==================================================================
-- SECTION 2 — the live mandate on the subscription row
-- ==================================================================
alter table public.user_subscriptions
  add column if not exists provider text not null default 'paymob';

alter table public.user_subscriptions
  drop constraint if exists user_subscriptions_provider_check;

alter table public.user_subscriptions
  add constraint user_subscriptions_provider_check
  check (provider in ('paymob', 'paypal'));

alter table public.user_subscriptions
  add column if not exists paypal_subscription_id text;

-- Whether PayPal will bill again. Distinct from `status`: a customer who
-- cancels keeps the access they have already paid for until `expires_at`, so
-- the row stays 'active' and only this turns false. Conflating the two would
-- revoke paid access the moment somebody cancelled, which is both wrong and
-- the kind of wrong that produces chargebacks.
alter table public.user_subscriptions
  add column if not exists auto_renew boolean not null default false;

comment on column public.user_subscriptions.auto_renew is
  'True while PayPal holds a live mandate. Cancelling sets this false and leaves status/expires_at alone — paid time is never taken back.';

create index if not exists user_subscriptions_paypal_idx
  on public.user_subscriptions (paypal_subscription_id)
  where paypal_subscription_id is not null;


-- ==================================================================
-- SECTION 3 — the PayPal plan behind each of our plans
--
-- One column, not a table. A PayPal plan id is an attribute of a plan we
-- already have a row for, and giving it its own table would mean a join on
-- every pricing read to answer a question with exactly one answer per plan.
-- Null means "not created on PayPal yet", which is what the bootstrap endpoint
-- (POST /api/paypal/plans) fills in.
-- ==================================================================
alter table public.subscription_plans
  add column if not exists paypal_plan_id text;

comment on column public.subscription_plans.paypal_plan_id is
  'PayPal billing plan id (P-xxxxxxxx). Null until created via POST /api/paypal/plans. Live and sandbox ids differ — switching PAYPAL_MODE means re-creating them.';


-- ==================================================================
-- SECTION 4 — credit one PayPal billing cycle
--
-- Mirrors activate_payment: one atomic call that records the money and
-- extends access, returning false for a replay rather than raising. All the
-- reasoning there applies here, so it is not repeated.
--
-- The one genuine difference: activate_payment is handed a transaction row
-- that checkout already wrote, because a Paymob payment starts on our side.
-- A PayPal renewal does not — the first this server hears of a cycle three
-- months from now is the webhook — so this function writes the row itself.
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

  -- Replay check. The unique index below is the real guarantee; this is the
  -- cheap path that avoids raising an exception for the common case of PayPal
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
    -- PayPal bills in the plan's own currency, so there is no conversion to
    -- record. The ratio is kept for the same reason it is on the Paymob side:
    -- it is what ties the charge to the canonical USD list price.
    greatest(p_charged_amount_minor::numeric / nullif(p_amount_usd_minor, 0), 0.00000001),
    'paypal',
    'paypal', p_subscription_id, p_reference,
    now()
  )
  returning id into tx_id;

  -- Extend from the current expiry when a live subscription exists, so a
  -- renewal adds time instead of discarding what was already paid for.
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
        auto_renew = true,
        updated_at = now()
    where id = existing.id;
  else
    insert into public.user_subscriptions
      (user_id, plan_id, transaction_id, status, started_at, expires_at,
       provider, paypal_subscription_id, auto_renew)
    values
      (p_user_id, plan.id, tx_id, 'active', now(), new_expiry,
       'paypal', p_subscription_id, true);
  end if;

  return true;
end;
$$;

revoke all on function public.activate_paypal_cycle(uuid, text, text, text, integer, integer, text)
  from public, anon, authenticated;


-- ==================================================================
-- SECTION 5 — a cancellation stops renewal, it does not revoke access
-- ==================================================================
create or replace function public.cancel_paypal_subscription(p_subscription_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  touched integer;
begin
  update public.user_subscriptions
  set auto_renew = false,
      cancelled_at = coalesce(cancelled_at, now()),
      updated_at = now()
  where paypal_subscription_id = p_subscription_id;

  get diagnostics touched = row_count;

  -- `status` and `expires_at` are untouched on purpose. The customer paid for
  -- a period and keeps it; the row lapses on its own when the time runs out.
  return touched > 0;
end;
$$;

revoke all on function public.cancel_paypal_subscription(text)
  from public, anon, authenticated;
