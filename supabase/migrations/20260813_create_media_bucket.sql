-- ==================================================================
-- Create the faunatv-media storage bucket
-- ==================================================================
--
-- Every image upload in the admin panel has been failing with
-- "Bucket not found". The reason is that `faunatv-media` was never
-- created: 20260805_secure_content_tables_rls.sql wrote four RLS
-- policies naming that bucket, but a policy on storage.objects does not
-- bring a bucket into existence. The policies have been sitting there
-- guarding a bucket that isn't there.
--
-- The name is the giveaway. admin_database_stats() in
-- 20260804_analysis_and_permissions.sql still counts bytes in
-- 'wild-legends-media' — the pre-rebrand name. The application constant
-- (lib/supabase.ts, MEDIA_BUCKET) and the RLS policies moved to
-- 'faunatv-media' during the rename; storage itself never did.
--
-- This migration is written to be correct either way: whether the old
-- bucket still exists with artwork in it, or no bucket exists at all.
-- It creates `faunatv-media` and does NOT touch, rename or empty
-- `wild-legends-media`. Any legend row whose card_image_url points at
-- the old bucket keeps resolving, because that bucket and its objects
-- are left exactly as they are.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the bucket
-- ==================================================================
-- `public = true` is required, not incidental: lib/supabase.ts builds
-- URLs with getPublicUrl() and next/image fetches them unauthenticated
-- from the browser. A private bucket would need signed URLs everywhere
-- and would break the next.config.ts remotePatterns entry, which
-- allowlists the /storage/v1/object/public/** path specifically.
--
-- The size limit mirrors MAX_UPLOAD_BYTES in lib/supabase.ts and in
-- app/api/import-image/route.ts. It is a backstop, not the primary
-- check — both call sites reject oversized files before the network.
--
-- allowed_mime_types mirrors ALLOWED_IMAGE_TYPES in those same two
-- files. IMPORTANT: this list and the two TypeScript lists must move
-- together. Adding image/gif to the app without adding it here fails
-- at upload with a Supabase-worded "mime type ... is not supported",
-- which looks nothing like the app's own Arabic rejection and is
-- correspondingly confusing to debug.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'faunatv-media',
  'faunatv-media',
  true,
  5242880, -- 5 MB
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public            = excluded.public,
      file_size_limit   = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;


-- ==================================================================
-- SECTION 2 — make the storage figure in the admin panel real
-- ==================================================================
-- admin_database_stats() reports storage usage on the Super Admin
-- dashboard. It counts 'wild-legends-media' only, so once uploads start
-- landing in 'faunatv-media' it would report 0 bytes forever while the
-- bucket fills up.
--
-- It counts both names rather than swapping one for the other: if the
-- old bucket still holds artwork, that artwork is still being served
-- and still costs storage, so excluding it would under-report just as
-- badly. When the old bucket is eventually confirmed empty and dropped,
-- the extra name here becomes harmless dead weight.
--
-- Redefined in full because Postgres has no way to patch a function
-- body. Identical to the 20260804 definition except for the bucket
-- filter below.
create or replace function public.admin_database_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  tables jsonb;
  storage_bytes bigint;
begin
  if not public.is_active_admin() then
    raise exception 'not authorized';
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'table', c.relname,
    'rows', c.reltuples::bigint,
    'size_bytes', pg_total_relation_size(c.oid)
  ) order by pg_total_relation_size(c.oid) desc), '[]'::jsonb)
  into tables
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r';

  select coalesce(sum(coalesce((metadata->>'size')::bigint, 0)), 0) into storage_bytes
  from storage.objects
  where bucket_id in ('faunatv-media', 'wild-legends-media');

  return jsonb_build_object('tables', tables, 'storage_bytes', storage_bytes);
end;
$$;


-- ==================================================================
-- SECTION 3 — verification
-- ==================================================================
-- Expect one row: faunatv-media, public = true, limit 5242880.
select id, public, file_size_limit, allowed_mime_types
from storage.buckets
order by id;

-- The four policies from 20260805 should already be here, and now they
-- finally guard a bucket that exists. Expect: one public SELECT, plus
-- INSERT / UPDATE / DELETE gated on is_active_admin().
select policyname, cmd
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
  and (coalesce(qual, '') ilike '%faunatv-media%'
    or coalesce(with_check, '') ilike '%faunatv-media%')
order by cmd, policyname;
