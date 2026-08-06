-- ------------------------------------------------------------------
-- Link a pending admin_users row to an account that already existed
-- ------------------------------------------------------------------
-- Run this in the Supabase SQL editor. It is independent of the other two
-- 20260806 migrations and can be run before or after them.
--
--
-- WHY — this is the "I added the email and granted everything, but it says
-- I'm not authorised" bug.
--
-- The permissions panel inserts an admin_users row from an email address and
-- deliberately leaves user_id NULL, because the person may not have an
-- account yet. The row shows as "بانتظار التسجيل" until it is linked.
--
-- The only thing that ever links it is handle_new_user(), and that is a
-- trigger on INSERT into auth.users — it fires exactly once, when that email
-- registers for the FIRST time. If the person already had an account before
-- you added them to the panel, the trigger has already fired and will never
-- fire again. Their user_id stays NULL forever.
--
-- is_active_admin() checks `user_id = auth.uid()`. NULL never equals anything,
-- so the account is refused no matter how many permissions it was granted.
--
-- This adds link_admin_account(), which claims a pending row for the caller
-- by matching their verified email. lib/superAdmin/access.ts calls it when
-- the access check fails, then re-checks — so an already-registered person
-- added through the panel is linked automatically the first time they open
-- /super-admin, with nothing to do by hand.
--
--
-- SECURITY
-- The email is read from auth.users using auth.uid(); it is never taken from
-- the client, so a caller cannot claim someone else's row by asserting an
-- address. The update touches only rows where user_id IS NULL, so an
-- already-linked admin can never be hijacked. SECURITY DEFINER is required
-- because the caller is not yet an admin and RLS would otherwise hide the
-- very row being claimed.
--
--
-- SCOPE
-- Adds one function. Section 2 fills user_id on already-matching rows. No
-- column, index, constraint or policy is altered, and nothing is deleted.
-- ------------------------------------------------------------------


-- ==================================================================
-- SECTION 1 — the function
-- ==================================================================

create or replace function public.link_admin_account()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_email text;
  linked_count int;
begin
  if auth.uid() is null then
    return false;
  end if;

  -- Authoritative: the address Supabase Auth holds for this session, not
  -- anything the caller sent.
  select lower(email) into caller_email from auth.users where id = auth.uid();
  if caller_email is null then
    return false;
  end if;

  update public.admin_users
  set user_id = auth.uid()
  where user_id is null
    and lower(email) = caller_email;

  get diagnostics linked_count = row_count;
  return linked_count > 0;
end;
$$;

grant execute on function public.link_admin_account() to authenticated;


-- ==================================================================
-- SECTION 1b — link on behalf of someone else, from the panel
-- ==================================================================
-- link_admin_account() above claims the CALLER's own row, which only helps
-- once that person visits the dashboard themselves. This variant lets the
-- Super Admin link the row at the moment they create it, so an admin added
-- from an address that already has an account can sign in immediately
-- instead of being refused until their first visit.
--
-- Restricted to can_manage_permissions — the same permission the INSERT
-- policy on admin_users requires, so it grants nothing extra. It still only
-- touches rows where user_id IS NULL, so it cannot re-point an existing
-- admin at a different account.

create or replace function public.link_admin_account_by_email(target_email text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  linked_count int;
begin
  if not public.admin_has_permission('can_manage_permissions') then
    raise exception 'not authorized';
  end if;

  update public.admin_users a
  set user_id = u.id
  from auth.users u
  where a.user_id is null
    and lower(a.email) = lower(target_email)
    and lower(u.email) = lower(a.email);

  get diagnostics linked_count = row_count;
  return linked_count > 0;
end;
$$;

grant execute on function public.link_admin_account_by_email(text) to authenticated;


-- ==================================================================
-- SECTION 2 — repair every pending row that already has an account
-- ==================================================================
-- One-off backfill. Links any admin_users row whose email already belongs to
-- a registered auth account — including the Gmail address you just added.
-- Safe to re-run: it only touches rows where user_id is still NULL.

update public.admin_users a
set user_id = u.id
from auth.users u
where a.user_id is null
  and lower(a.email) = lower(u.email);


-- ==================================================================
-- SECTION 3 — VERIFY (read-only, run after the above)
-- ==================================================================
-- Anything still showing linked = false has no registered account under that
-- exact address yet. That person must sign up at /register with the SAME
-- email; handle_new_user() links them at that moment. Check for typos and for
-- a different address than the one they actually use.
--
--   select email, role_id, status,
--          user_id is not null as linked
--   from public.admin_users
--   order by linked, email;
--
-- Confirm one specific address resolves as an active, linked admin:
--
--   select a.email, a.status, a.role_id, a.user_id is not null as linked
--   from public.admin_users a
--   where lower(a.email) = lower('PUT_THE_EMAIL_HERE');


-- ==================================================================
-- ROLLBACK
-- ==================================================================
-- The function can simply be dropped:
--
--   drop function if exists public.link_admin_account();
--
-- Section 2 only filled in a user_id that was previously NULL. Undoing it is
-- not recommended, since a NULL user_id is exactly what locks the account
-- out. To unlink one specific row anyway:
--
--   update public.admin_users set user_id = null
--   where lower(email) = lower('PUT_THE_EMAIL_HERE');
-- ------------------------------------------------------------------
