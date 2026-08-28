-- ==================================================================
-- Promotional access codes for a single legend.
--
-- The owner runs a campaign for one premium story, prints a code in the ad,
-- and a reader who enters it gets that story — and only that story — for a
-- fixed number of hours.
--
-- ------------------------------------------------------------------
-- Why this adds almost no new access machinery
-- ------------------------------------------------------------------
-- `entitlements` already models exactly this: it has a `source` of
-- 'promotional' reserved for "time-limited campaign access", an `expires_at`,
-- and a `status`. And `has_legend_access()` already honours both — it returns
-- true for an active entitlement whose expiry is in the future, and false the
-- moment that passes.
--
-- So redeeming a code writes one ordinary entitlement row. Every RLS policy on
-- story_chapters, legend_videos and timelines then works unchanged, the access
-- lapses on its own with no job to run, and there is no second code path that
-- could disagree with the first about who may read what. Nothing here touches
-- the gate itself.
--
-- ------------------------------------------------------------------
-- The four rules, and where each is enforced
-- ------------------------------------------------------------------
--   one legend only      `access_codes.legend_id`, copied to the entitlement
--   a fixed duration     `duration_hours`, added to now() at redemption
--   a capped number of   `max_redemptions` vs `redemption_count`, compared
--   redemptions          under a row lock so a race cannot exceed it
--   once per account     unique (code_id, user_id) — a database constraint,
--                        not an application check, and it holds even after the
--                        access has expired
--
-- Safe to run more than once.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the codes
-- ==================================================================
create table if not exists public.access_codes (
  id uuid primary key default gen_random_uuid(),

  -- Stored and compared upper-case so the reader can type it however they
  -- like. Generated server-side from a crypto RNG; see lib/promo/code.ts for
  -- the alphabet and why it excludes 0/O and 1/I/L.
  code text not null unique,

  -- What the code opens. Never null: a code that unlocked "premium" in
  -- general would be a subscription, and this is deliberately not that.
  legend_id uuid not null references public.legends (id) on delete cascade,

  -- How long the reader keeps access, from the moment they redeem. Bounded at
  -- 30 days: this is a promotion, and a code that granted a year would be a
  -- gift with no way to take it back.
  duration_hours integer not null check (duration_hours between 1 and 720),

  -- How many different accounts may redeem it in total.
  max_redemptions integer not null check (max_redemptions between 1 and 100000),
  redemption_count integer not null default 0 check (redemption_count >= 0),

  -- The owner's off switch. Stops new redemptions; deliberately does NOT
  -- revoke access already granted — see the note on deactivation below.
  is_active boolean not null default true,

  -- Optional campaign window. Null means "until deactivated or exhausted".
  -- Worth setting for a code printed in an advert: the advert outlives the
  -- campaign, and a code with no end date is one somebody finds in a year.
  valid_until timestamptz,

  created_by uuid references auth.users (id) on delete set null,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists access_codes_legend_idx
  on public.access_codes (legend_id, created_at desc);

comment on table public.access_codes is
  'Promotional codes, each opening exactly one legend for a fixed period. Redemption writes an ordinary entitlements row with source=promotional; the gate itself is unchanged.';

comment on column public.access_codes.is_active is
  'Stops NEW redemptions. Access already granted is untouched — someone who redeemed an hour ago keeps the hours they were promised, which is both fair and what avoids a support case per deactivation.';


-- ==================================================================
-- SECTION 2 — who redeemed what
--
-- The unique constraint is the whole "once per account" rule. Enforcing it in
-- the application would leave a race between two tabs; enforcing it here means
-- the second insert fails no matter how the first arrived.
--
-- Rows are kept after expiry on purpose: deleting them would let the same
-- account redeem the same code again, which is precisely what must not happen.
-- ==================================================================
create table if not exists public.access_code_redemptions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.access_codes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  entitlement_id uuid references public.entitlements (id) on delete set null,
  redeemed_at timestamptz not null default now(),
  expires_at timestamptz not null,
  constraint access_code_redemptions_once_per_user unique (code_id, user_id)
);

create index if not exists access_code_redemptions_user_idx
  on public.access_code_redemptions (user_id, redeemed_at desc);


-- ==================================================================
-- SECTION 3 — row level security
--
-- Both tables are closed by default. There is no public select policy on
-- `access_codes` at all, and that is the point: a reader who could list the
-- table would have every code on the platform. Codes are only ever created and
-- read through the service role, behind an owner check in the route.
--
-- A reader may see their OWN redemptions, so the interface can tell them when
-- their access runs out. They cannot see anyone else's, and they cannot see
-- the code row behind it.
-- ==================================================================
alter table public.access_codes enable row level security;
alter table public.access_code_redemptions enable row level security;

drop policy if exists "No public access to access_codes" on public.access_codes;
-- Deliberately no permissive policy. RLS with zero policies denies everything
-- to anon and authenticated, which is the intended posture.

drop policy if exists "Users can view their own redemptions" on public.access_code_redemptions;
create policy "Users can view their own redemptions"
  on public.access_code_redemptions for select
  using (user_id = auth.uid());


-- ==================================================================
-- SECTION 4 — redeeming
--
-- SECURITY DEFINER because it writes `entitlements`, which no ordinary user
-- may write. Everything it grants is derived from the code row, never from an
-- argument: the caller supplies a string and nothing else, and cannot name the
-- legend, the duration, or the account.
--
-- The user is `auth.uid()` — taken from the verified session, not passed in.
-- That is what stops this being a way to grant access to somebody else.
--
-- Returns a small json result rather than raising, because the failures here
-- are ordinary user-facing outcomes ("wrong code", "already used") rather than
-- exceptions. The messages are deliberately uniform in what they reveal: see
-- the note on enumeration below.
-- ==================================================================
create or replace function public.redeem_access_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_code public.access_codes;
  v_expires timestamptz;
  v_entitlement uuid;
  v_legend_slug text;
begin
  if v_user is null then
    return jsonb_build_object('ok', false, 'reason', 'unauthenticated');
  end if;

  -- Normalised the same way it is stored. `for update` is load-bearing: two
  -- readers redeeming the last remaining use at the same instant serialise
  -- here, and the second sees the incremented count.
  select * into v_code
  from public.access_codes
  where code = upper(btrim(p_code))
  for update;

  -- One answer for "no such code", "switched off" and "campaign over". A
  -- caller guessing codes learns only that the guess failed, never that it
  -- found a real code in the wrong state.
  if v_code.id is null
     or not v_code.is_active
     or (v_code.valid_until is not null and v_code.valid_until <= now())
  then
    return jsonb_build_object('ok', false, 'reason', 'invalid');
  end if;

  -- Already redeemed by this account. Distinct from 'invalid' because it is
  -- the reader's own history — it reveals nothing they did not already do,
  -- and telling them plainly is what stops a support message.
  if exists (
    select 1 from public.access_code_redemptions r
    where r.code_id = v_code.id and r.user_id = v_user
  ) then
    return jsonb_build_object('ok', false, 'reason', 'already_redeemed');
  end if;

  if v_code.redemption_count >= v_code.max_redemptions then
    return jsonb_build_object('ok', false, 'reason', 'exhausted');
  end if;

  v_expires := now() + make_interval(hours => v_code.duration_hours);

  -- The entitlement. `source` is 'promotional' — the value this table has
  -- reserved for exactly this since it was created.
  insert into public.entitlements
    (user_id, legend_id, source, granted_by, status, expires_at, note)
  values
    (v_user, v_code.legend_id, 'promotional', v_code.created_by, 'active', v_expires,
     'access code ' || v_code.code)
  returning id into v_entitlement;

  insert into public.access_code_redemptions
    (code_id, user_id, entitlement_id, expires_at)
  values (v_code.id, v_user, v_entitlement, v_expires);

  update public.access_codes
  set redemption_count = redemption_count + 1,
      updated_at = now()
  where id = v_code.id;

  select slug into v_legend_slug from public.legends where id = v_code.legend_id;

  return jsonb_build_object(
    'ok', true,
    'legendId', v_code.legend_id,
    'legendSlug', v_legend_slug,
    'expiresAt', v_expires
  );
end;
$$;

-- Callable by a signed-in reader — that is the whole point — but by nobody
-- anonymous. The function checks auth.uid() itself as well.
revoke all on function public.redeem_access_code(text) from public, anon;
grant execute on function public.redeem_access_code(text) to authenticated;


-- ==================================================================
-- SECTION 5 — an entitlement created by a code is never a purchase
--
-- Stated on the table so the next reader of this schema does not have to infer
-- it. A promotional row has an expiry and no transaction; a purchase has a
-- transaction and no expiry. Reporting that treats them alike would count
-- campaign access as revenue.
-- ==================================================================
comment on table public.entitlements is
  'Per-legend access. Sources in use: admin_grant, promotional (access codes — time-limited, no transaction), and historical purchase rows from the withdrawn single-legend product. A subscription grants access without creating rows here; see has_legend_access().';
