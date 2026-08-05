-- Reverts 20260804_super_admin_credentials.sql — the super-admin passcode
-- system has been replaced with the same Supabase Auth used by regular
-- users, gated by an email allowlist (SUPER_ADMIN_EMAILS env var) checked in
-- proxy.ts and app/super-admin/page.tsx. Nothing in this table/function was
-- ever readable by any client, so dropping it removes unused surface only —
-- no data migration needed.
--
-- Run this once in the Supabase SQL editor, same as the other migrations.
-- Skip this if you haven't run 20260804_super_admin_credentials.sql yet.

drop function if exists public.verify_super_admin_passcode(text);
drop table if exists public.super_admin_credentials;
