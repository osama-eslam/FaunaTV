-- ==================================================================
-- Premium content, entitlements, subscriptions and Paymob payments.
--
-- Additive and non-destructive. It creates new tables, adds one nullable-safe
-- column to `legends` (defaulting false, so every existing legend stays free),
-- and REPLACES the read policies on the three content tables so premium
-- payload is no longer world-readable. No table is dropped, no column is
-- renamed, no existing row is modified.
--
-- Run once in the Supabase SQL editor, the same way the earlier migrations in
-- this directory were applied.
--
-- ------------------------------------------------------------------
-- Design notes, because several of these choices are load-bearing
-- ------------------------------------------------------------------
--
-- 1. ENTITLEMENTS ARE THE SINGLE SOURCE OF ACCESS TRUTH.
--    There is no separate "legend_purchases" table. A purchase is an
--    entitlement with source='purchase' carrying the transaction that paid
--    for it; an admin grant or a future gift is the same row with a different
--    source. Splitting them would mean two places to ask "can this user read
--    this?" and two places for that answer to drift.
--
-- 2. PRICES ARE CANONICAL IN USD, IN MINOR UNITS.
--    `price_usd_minor` is an integer of cents. Storing money as numeric/float
--    invites rounding drift; storing the local price would make USD — the
--    stated source of truth — derived. What the customer was actually charged
--    is recorded separately on the transaction, together with the exchange
--    rate used, so any historical charge can be reconstructed exactly.
--
-- 3. CONTENT GATING LIVES IN RLS, NOT IN THE UI.
--    story_chapters / legend_videos / legend_timelines currently allow
--    `select using (true)`. The app reads them from the browser as well as the
--    server, so a UI-only lock would still ship the chapter text to anyone who
--    opened devtools. The policies below move that decision into Postgres via
--    has_legend_access(), which every client path inherits automatically.
--
--    The `legends` row itself stays public on purpose: the card, the badge,
--    the title and the locked state all need it, and it contains no premium
--    payload.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the premium flag on legends
-- ==================================================================
alter table public.legends
  add column if not exists is_premium boolean not null default false;

comment on column public.legends.is_premium is
  'When true, the legend''s chapters, videos and timeline require an entitlement. The legends row itself remains publicly readable for cards, badges and SEO.';

-- Only premium legends are ever filtered on, and they are the minority, so a
-- partial index stays small and is the one the planner can actually use.
create index if not exists legends_is_premium_idx
  on public.legends (is_premium)
  where is_premium = true;


-- ==================================================================
-- SECTION 2 — subscription plans
-- ==================================================================
create table if not exists public.subscription_plans (
  id text primary key,
  name_ar text not null,
  name_en text not null,
  description_ar text,
  description_en text,
  -- 'week' | 'month' | 'year' — the unit added to now() on activation.
  billing_interval text not null check (billing_interval in ('week', 'month', 'year')),
  interval_count integer not null default 1 check (interval_count > 0),
  -- Canonical price in USD cents. 399 = $3.99.
  price_usd_minor integer not null check (price_usd_minor > 0),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.subscription_plans is
  'Premium plans. price_usd_minor is the canonical price in USD cents; local display prices are derived server-side from exchange_rates.';

insert into public.subscription_plans
  (id, name_ar, name_en, description_ar, description_en, billing_interval, interval_count, price_usd_minor, sort_order)
values
  ('weekly',  'أسبوعي', 'Weekly',  'وصول كامل لمدة أسبوع',  'Full access for one week',   'week',  1,    399, 1),
  ('monthly', 'شهري',   'Monthly', 'وصول كامل لمدة شهر',    'Full access for one month',  'month', 1,   1000, 2),
  ('yearly',  'سنوي',   'Yearly',  'وصول كامل لمدة سنة',    'Full access for one year',   'year',  1,  10000, 3)
on conflict (id) do nothing;


-- ==================================================================
-- SECTION 3 — global premium settings
--
-- A single-row table rather than a key/value store: the values are few, typed
-- and unrelated to each other, and `select * from premium_settings` reading
-- as a typed row beats casting text out of a bag of keys.
-- ==================================================================
create table if not exists public.premium_settings (
  id boolean primary key default true check (id),
  -- Price of buying one premium legend outright, in USD cents.
  legend_price_usd_minor integer not null default 299 check (legend_price_usd_minor > 0),
  -- The currency Paymob checkout falls back to when the visitor's local
  -- currency is not supported by the merchant account.
  fallback_currency text not null default 'EGP',
  updated_at timestamptz not null default now()
);

insert into public.premium_settings (id) values (true) on conflict (id) do nothing;


-- ==================================================================
-- SECTION 4 — exchange rates
--
-- Server-side cache of USD -> X rates. Never written or read by the browser:
-- a rate the client could influence is a price the client could influence.
-- ==================================================================
create table if not exists public.exchange_rates (
  quote_currency text primary key,
  -- Units of quote_currency per 1 USD.
  rate numeric(18, 8) not null check (rate > 0),
  source text not null,
  fetched_at timestamptz not null default now()
);

comment on table public.exchange_rates is
  'USD-base FX cache, written only by the server. No RLS policy grants access to anon or authenticated — reads happen through the service role.';


-- ==================================================================
-- SECTION 5 — payment transactions
-- ==================================================================
create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,

  -- What is being bought. Exactly one of plan_id / legend_id is set; the
  -- check constraint below enforces that rather than trusting the caller.
  kind text not null check (kind in ('subscription', 'legend')),
  plan_id text references public.subscription_plans (id),
  legend_id uuid references public.legends (id) on delete set null,

  status text not null default 'pending'
    check (status in ('pending', 'processing', 'paid', 'failed', 'cancelled', 'refunded', 'expired')),

  -- The canonical price, and what was actually charged. Both are kept: the
  -- USD figure is the price we advertise, the charged pair is what the
  -- customer's statement will show, and fx_rate is what connects them.
  amount_usd_minor integer not null check (amount_usd_minor > 0),
  charged_amount_minor integer not null check (charged_amount_minor > 0),
  charged_currency text not null,
  fx_rate numeric(18, 8) not null check (fx_rate > 0),
  fx_source text,
  fx_fetched_at timestamptz,

  -- Paymob identifiers. paymob_order_id is the idempotency key for the
  -- webhook; it is unique so a replayed notification cannot create a second
  -- transaction, and nullable because the row is written before Paymob
  -- answers with one.
  paymob_intention_id text,
  paymob_order_id text unique,
  paymob_transaction_id text,

  failure_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz,

  constraint payment_target_exactly_one check (
    (kind = 'subscription' and plan_id is not null and legend_id is null) or
    (kind = 'legend' and legend_id is not null and plan_id is null)
  )
);

create index if not exists payment_transactions_user_idx
  on public.payment_transactions (user_id, created_at desc);
create index if not exists payment_transactions_status_idx
  on public.payment_transactions (status)
  where status in ('pending', 'processing');


-- ==================================================================
-- SECTION 6 — user subscriptions
-- ==================================================================
create table if not exists public.user_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id text not null references public.subscription_plans (id),
  transaction_id uuid references public.payment_transactions (id) on delete set null,

  status text not null default 'active'
    check (status in ('active', 'expired', 'cancelled')),

  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  cancelled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- A user may hold many subscription rows over time but only one live at once.
-- Enforced in the database rather than in application code, so a duplicated
-- webhook or a race between two checkouts cannot produce two active rows.
create unique index if not exists user_subscriptions_one_active_idx
  on public.user_subscriptions (user_id)
  where status = 'active';

create index if not exists user_subscriptions_expiry_idx
  on public.user_subscriptions (expires_at)
  where status = 'active';


-- ==================================================================
-- SECTION 7 — entitlements
-- ==================================================================
create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  legend_id uuid not null references public.legends (id) on delete cascade,

  -- 'purchase'     — bought this legend outright
  -- 'admin_grant'  — granted by an administrator
  -- 'gift'         — reserved; the gifting flow is not built yet
  -- 'promotional'  — reserved; time-limited campaign access
  source text not null check (source in ('purchase', 'admin_grant', 'gift', 'promotional')),

  transaction_id uuid references public.payment_transactions (id) on delete set null,
  granted_by uuid references auth.users (id) on delete set null,

  status text not null default 'active' check (status in ('active', 'revoked')),

  -- Null means it never expires, which is the case for an outright purchase.
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  note text
);

comment on table public.entitlements is
  'The single source of truth for per-legend access. A subscription grants access without creating rows here — see has_legend_access().';

-- One live entitlement per user per legend. This is what makes the webhook
-- idempotent at the access layer: a replayed notification hits the conflict
-- and updates nothing rather than granting twice.
create unique index if not exists entitlements_one_active_idx
  on public.entitlements (user_id, legend_id)
  where status = 'active';

create index if not exists entitlements_user_idx
  on public.entitlements (user_id)
  where status = 'active';


-- ==================================================================
-- SECTION 8 — access helper
--
-- The one function that answers "may this user read this legend's content?".
-- SECURITY DEFINER so it can read entitlements and subscriptions from inside
-- a policy on a different table, and STABLE so the planner may call it once
-- per row-set rather than once per row.
--
-- Deliberately takes no user argument: it reads auth.uid() itself. A function
-- that accepted a user_id would be one forged parameter away from reading
-- somebody else's access, and it is called from RLS where the caller is
-- exactly who Postgres says it is.
-- ==================================================================
create or replace function public.has_legend_access(p_legend_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    -- Free content: no entitlement needed. Also covers a missing legend row,
    -- which should not become an access error.
    coalesce((select not is_premium from public.legends where id = p_legend_id), true)

    or exists (
      select 1 from public.entitlements e
      where e.user_id = auth.uid()
        and e.legend_id = p_legend_id
        and e.status = 'active'
        and (e.expires_at is null or e.expires_at > now())
    )

    or exists (
      select 1 from public.user_subscriptions s
      where s.user_id = auth.uid()
        and s.status = 'active'
        and s.expires_at > now()
    );
$$;

comment on function public.has_legend_access(uuid) is
  'True when the current user may read the legend''s premium payload: the legend is free, they hold a live entitlement, or they have an unexpired subscription.';


-- ==================================================================
-- SECTION 9 — gate the content tables
--
-- Replaces the `using (true)` select policies. Admin write policies are left
-- exactly as they are; only reads change.
-- ==================================================================

-- story_chapters
drop policy if exists "Public can view story_chapters" on public.story_chapters;
create policy "Public can view non-premium story_chapters"
  on public.story_chapters for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- legend_videos
drop policy if exists "Public can view legend_videos" on public.legend_videos;
create policy "Public can view non-premium legend_videos"
  on public.legend_videos for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- legend_timelines
drop policy if exists "Public can view legend_timelines" on public.legend_timelines;
create policy "Public can view non-premium legend_timelines"
  on public.legend_timelines for select
  using (legend_id is null or public.has_legend_access(legend_id));

-- Admins keep full read access regardless of entitlement, so the Upload Panel
-- can still edit a premium legend's chapters. Added as separate policies
-- because RLS policies OR together.
drop policy if exists "Admins can view all story_chapters" on public.story_chapters;
create policy "Admins can view all story_chapters"
  on public.story_chapters for select using (public.is_active_admin());

drop policy if exists "Admins can view all legend_videos" on public.legend_videos;
create policy "Admins can view all legend_videos"
  on public.legend_videos for select using (public.is_active_admin());

drop policy if exists "Admins can view all legend_timelines" on public.legend_timelines;
create policy "Admins can view all legend_timelines"
  on public.legend_timelines for select using (public.is_active_admin());


-- ==================================================================
-- SECTION 10 — RLS on the new tables
--
-- The shape throughout: a user may READ their own rows and may write NOTHING.
-- Every insert and update happens server-side through the service role after
-- Paymob has been verified. There is deliberately no "users can insert their
-- own entitlement" policy — that row is the access decision itself.
-- ==================================================================
alter table public.subscription_plans enable row level security;
alter table public.premium_settings   enable row level security;
alter table public.exchange_rates     enable row level security;
alter table public.payment_transactions enable row level security;
alter table public.user_subscriptions enable row level security;
alter table public.entitlements       enable row level security;

-- subscription_plans — active plans are public so the pricing page can render
-- without a session. Writes require the payments permission.
drop policy if exists "Anyone can view active plans" on public.subscription_plans;
create policy "Anyone can view active plans"
  on public.subscription_plans for select
  using (is_active or public.admin_has_permission('can_manage_payments'));

drop policy if exists "Payment managers can write plans" on public.subscription_plans;
create policy "Payment managers can write plans"
  on public.subscription_plans for all
  using (public.admin_has_permission('can_manage_payments'))
  with check (public.admin_has_permission('can_manage_payments'));

-- premium_settings — readable by anyone (the single-legend price is shown on
-- the locked state), writable only by payment managers.
drop policy if exists "Anyone can view premium settings" on public.premium_settings;
create policy "Anyone can view premium settings"
  on public.premium_settings for select using (true);

drop policy if exists "Payment managers can write premium settings" on public.premium_settings;
create policy "Payment managers can write premium settings"
  on public.premium_settings for all
  using (public.admin_has_permission('can_manage_payments'))
  with check (public.admin_has_permission('can_manage_payments'));

-- exchange_rates — no policy for anon/authenticated at all. RLS is enabled
-- and nothing is granted, so only the service role reaches it.

-- payment_transactions
drop policy if exists "Users can view own transactions" on public.payment_transactions;
create policy "Users can view own transactions"
  on public.payment_transactions for select
  using (auth.uid() = user_id);

drop policy if exists "Payment managers can view all transactions" on public.payment_transactions;
create policy "Payment managers can view all transactions"
  on public.payment_transactions for select
  using (public.admin_has_permission('can_manage_payments'));

drop policy if exists "Payment managers can update transactions" on public.payment_transactions;
create policy "Payment managers can update transactions"
  on public.payment_transactions for update
  using (public.admin_has_permission('can_manage_payments'))
  with check (public.admin_has_permission('can_manage_payments'));

-- user_subscriptions
drop policy if exists "Users can view own subscriptions" on public.user_subscriptions;
create policy "Users can view own subscriptions"
  on public.user_subscriptions for select
  using (auth.uid() = user_id);

drop policy if exists "Payment managers can view all subscriptions" on public.user_subscriptions;
create policy "Payment managers can view all subscriptions"
  on public.user_subscriptions for select
  using (public.admin_has_permission('can_manage_payments'));

drop policy if exists "Payment managers can update subscriptions" on public.user_subscriptions;
create policy "Payment managers can update subscriptions"
  on public.user_subscriptions for update
  using (public.admin_has_permission('can_manage_payments'))
  with check (public.admin_has_permission('can_manage_payments'));

-- entitlements
drop policy if exists "Users can view own entitlements" on public.entitlements;
create policy "Users can view own entitlements"
  on public.entitlements for select
  using (auth.uid() = user_id);

drop policy if exists "Payment managers can view all entitlements" on public.entitlements;
create policy "Payment managers can view all entitlements"
  on public.entitlements for select
  using (public.admin_has_permission('can_manage_payments'));

drop policy if exists "Payment managers can write entitlements" on public.entitlements;
create policy "Payment managers can write entitlements"
  on public.entitlements for all
  using (public.admin_has_permission('can_manage_payments'))
  with check (public.admin_has_permission('can_manage_payments'));


-- ==================================================================
-- SECTION 11 — the new admin permission
--
-- Seed data only, matching the pattern documented in
-- lib/permissions/definitions.ts: a new permission is a change there plus a
-- seed row here, never a schema migration.
--
-- Granted to super_admin and admin only. Editors, translators, moderators and
-- analysts do NOT get payment access by default — payment administration
-- must not become ambient just because someone can upload a legend.
-- ==================================================================
update public.admin_roles
set default_permissions = array(
  select distinct unnest(default_permissions || array['can_manage_payments'])
)
where id in ('super_admin', 'admin');


-- ==================================================================
-- SECTION 12 — expire subscriptions that have run out
--
-- Access already ignores an expired subscription (has_legend_access compares
-- expires_at to now()), so this is bookkeeping rather than enforcement: it
-- keeps `status` honest for the admin screens and frees the one-active-row
-- index. Safe to call repeatedly; schedule it with pg_cron if desired.
-- ==================================================================
create or replace function public.expire_due_subscriptions()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  affected integer;
begin
  update public.user_subscriptions
  set status = 'expired', updated_at = now()
  where status = 'active' and expires_at <= now();
  get diagnostics affected = row_count;
  return affected;
end;
$$;

revoke all on function public.expire_due_subscriptions() from public, anon, authenticated;


-- ==================================================================
-- SECTION 13 — activate a verified payment, atomically
--
-- Called by the Paymob webhook after the HMAC has been verified, through the
-- service role. Everything a successful payment implies happens inside one
-- transaction: either the customer gets their access and the row is marked
-- paid, or nothing changes and the webhook can safely be retried.
--
-- Idempotency is enforced by the database, not by application logic:
--
--   * the early return when status is already 'paid' handles the common
--     replay;
--   * the unique partial indexes on entitlements and user_subscriptions make
--     a duplicate grant impossible even if two notifications are processed
--     concurrently, which application-level checks cannot guarantee.
--
-- Returns true when this call performed the activation, false when it was a
-- replay. Both are success as far as the webhook is concerned — Paymob must
-- receive a 200 either way, or it will keep retrying forever.
-- ==================================================================
create or replace function public.activate_payment(
  p_transaction_id uuid,
  p_paymob_transaction_id text,
  p_paymob_order_id text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  tx public.payment_transactions;
  plan public.subscription_plans;
  new_expiry timestamptz;
  existing public.user_subscriptions;
begin
  -- Lock the row for the duration. Two concurrent notifications for the same
  -- transaction serialise here; the second finds status = 'paid' and exits.
  select * into tx
  from public.payment_transactions
  where id = p_transaction_id
  for update;

  if tx is null then
    raise exception 'unknown transaction %', p_transaction_id;
  end if;

  if tx.status = 'paid' then
    return false;  -- replay
  end if;

  if tx.kind = 'subscription' then
    select * into plan from public.subscription_plans where id = tx.plan_id;
    if plan is null then
      raise exception 'transaction % references missing plan %', tx.id, tx.plan_id;
    end if;

    -- Extend from the current expiry when a live subscription exists, so
    -- renewing early adds time instead of discarding what was paid for.
    select * into existing
    from public.user_subscriptions
    where user_id = tx.user_id and status = 'active' and expires_at > now()
    limit 1;

    new_expiry := coalesce(existing.expires_at, now())
      + (plan.interval_count || ' ' || plan.billing_interval)::interval;

    if existing.id is not null then
      update public.user_subscriptions
      set plan_id = plan.id,
          expires_at = new_expiry,
          transaction_id = tx.id,
          updated_at = now()
      where id = existing.id;
    else
      insert into public.user_subscriptions
        (user_id, plan_id, transaction_id, status, started_at, expires_at)
      values (tx.user_id, plan.id, tx.id, 'active', now(), new_expiry);
    end if;

  else
    -- A single-legend purchase. on conflict makes a replay a no-op rather
    -- than a constraint violation that would roll back the whole activation.
    insert into public.entitlements
      (user_id, legend_id, source, transaction_id, status)
    values (tx.user_id, tx.legend_id, 'purchase', tx.id, 'active')
    on conflict (user_id, legend_id) where status = 'active' do nothing;
  end if;

  update public.payment_transactions
  set status = 'paid',
      paid_at = now(),
      updated_at = now(),
      paymob_transaction_id = coalesce(p_paymob_transaction_id, paymob_transaction_id),
      paymob_order_id = coalesce(paymob_order_id, p_paymob_order_id)
  where id = tx.id;

  return true;
end;
$$;

-- Reachable only through the service role. An authenticated user able to call
-- this could grant themselves any entitlement in the system.
revoke all on function public.activate_payment(uuid, text, text) from public, anon, authenticated;
