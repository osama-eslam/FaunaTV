-- Moves the super-admin passcode out of the SUPER_ADMIN_PASSCODE env var and
-- into Supabase, so it can be rotated from the SQL editor without a
-- redeploy — without ever exposing the hash to any client. The table has
-- RLS enabled with NO policies (default-deny for every role, anon or
-- authenticated); the only way to check a passcode is the security-definer
-- RPC below, which runs with the function owner's privilege regardless of
-- who calls it and only ever returns true/false.
--
-- Run this once in the Supabase SQL editor, same as the other migrations.

create extension if not exists pgcrypto;

create table if not exists public.super_admin_credentials (
  id boolean primary key default true,
  passcode_hash text not null,
  updated_at timestamptz not null default now(),
  constraint super_admin_credentials_singleton check (id)
);

alter table public.super_admin_credentials enable row level security;
-- Deliberately no policies — see comment above.

create or replace function public.verify_super_admin_passcode(passcode text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  stored_hash text;
begin
  select passcode_hash into stored_hash from public.super_admin_credentials where id = true;
  if stored_hash is null then
    return false;
  end if;
  return stored_hash = crypt(passcode, stored_hash);
end;
$$;

revoke all on function public.verify_super_admin_passcode(text) from public;
grant execute on function public.verify_super_admin_passcode(text) to anon, authenticated;

-- Seeds the same "123456" dev-fallback the old env var used, so nothing
-- breaks immediately after running this migration. Change it right after:
--   update public.super_admin_credentials
--   set passcode_hash = crypt('your-new-passcode', gen_salt('bf')), updated_at = now()
--   where id = true;
insert into public.super_admin_credentials (id, passcode_hash)
values (true, crypt('123456', gen_salt('bf')))
on conflict (id) do nothing;
