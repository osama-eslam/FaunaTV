-- ==================================================================
-- Put the storage RLS policies on the bucket that actually exists
-- ==================================================================
--
-- 20260805_secure_content_tables_rls.sql created four policies on
-- storage.objects scoped to bucket_id = 'faunatv-media'. That bucket has
-- never existed. The FaunaTV rename (2a98294) moved the application
-- constant and the policy names to the new brand; the bucket itself was
-- never renamed or recreated, and nobody noticed because a policy naming
-- a nonexistent bucket is perfectly valid SQL that simply never matches.
--
-- Two consequences, one cosmetic and one not:
--
--   1. Every admin upload since the rename failed with "Bucket not
--      found". Fixed in the application by pointing MEDIA_BUCKET back at
--      the real bucket (lib/supabase.ts, app/api/import-image/route.ts).
--
--   2. The real bucket, `wild-legends-media`, never received the write
--      protection 20260805 was written to apply. That migration opens by
--      describing the gap it closes: storage.objects "currently allow
--      public write access". It closed that gap on a bucket that wasn't
--      there, and left it open on the one holding every image on the
--      site. The anon key is public — it ships in the client bundle — so
--      any policy permitting anon writes here is reachable by anyone.
--      That is what this migration is really for.
--
-- The bucket is NOT renamed to match the code. Every legend row stores a
-- fully-qualified public URL containing the bucket name, so renaming
-- breaks all of them simultaneously. The name is data, not branding.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — replace the policies on wild-legends-media
-- ==================================================================
-- Same approach as 20260805: only policies that already name this
-- bucket are dropped, so a policy belonging to some other bucket in this
-- shared system table is left alone.
--
-- Note what this deliberately cannot catch — a policy that grants access
-- to storage.objects WITHOUT naming a bucket applies to every bucket at
-- once and will not match this filter. Section 3 lists every policy on
-- the table so one can be spotted by eye; dropping such a policy blindly
-- from here would be reckless, since it may be carrying another bucket.
do $$
declare pol record;
begin
  for pol in
    select policyname
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and (
        coalesce(qual, '') ilike '%wild-legends-media%'
        or coalesce(with_check, '') ilike '%wild-legends-media%'
      )
  loop
    execute format('drop policy if exists %I on storage.objects', pol.policyname);
  end loop;
end $$;

-- Public read: the site serves artwork unauthenticated through
-- getPublicUrl(), and next/image fetches it from the browser with no
-- session at all.
create policy "Public can view wild-legends-media"
  on storage.objects for select
  using (bucket_id = 'wild-legends-media');

-- Writes are admin-only, reusing the same public.is_active_admin()
-- helper every other content policy uses.
create policy "Admins can upload to wild-legends-media"
  on storage.objects for insert
  with check (bucket_id = 'wild-legends-media' and public.is_active_admin());

create policy "Admins can update wild-legends-media"
  on storage.objects for update
  using (bucket_id = 'wild-legends-media' and public.is_active_admin())
  with check (bucket_id = 'wild-legends-media' and public.is_active_admin());

create policy "Admins can delete wild-legends-media"
  on storage.objects for delete
  using (bucket_id = 'wild-legends-media' and public.is_active_admin());


-- ==================================================================
-- SECTION 2 — retire the policies guarding the phantom bucket
-- ==================================================================
-- Harmless but misleading: they are why the gap went unnoticed for this
-- long, since a policy list that mentions faunatv-media reads as though
-- the bucket is protected. Dropping them keeps the next person from
-- drawing the same wrong conclusion.
--
-- If a `faunatv-media` bucket is ever genuinely created, re-run
-- 20260805_secure_content_tables_rls.sql to restore these.
do $$
declare pol record;
begin
  for pol in
    select policyname
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and (
        coalesce(qual, '') ilike '%faunatv-media%'
        or coalesce(with_check, '') ilike '%faunatv-media%'
      )
  loop
    execute format('drop policy if exists %I on storage.objects', pol.policyname);
  end loop;
end $$;


-- ==================================================================
-- SECTION 3 — verification
-- ==================================================================
-- Expect exactly four rows, all naming wild-legends-media: one SELECT
-- with no admin check, and INSERT / UPDATE / DELETE all gated on
-- is_active_admin().
--
-- READ THE WHOLE LIST, not just the four. Any other policy here that
-- permits INSERT / UPDATE / DELETE to `anon` or `public` without
-- restricting bucket_id applies to this bucket too and reopens exactly
-- the hole this migration closes. If one appears, do not drop it from
-- this file — check which bucket depends on it first.
select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by cmd, policyname;

-- Confirms the bucket is real and public. `public = true` is required:
-- getPublicUrl() and the /storage/v1/object/public/** entry in
-- next.config.ts both depend on it.
select id, public, file_size_limit, allowed_mime_types
from storage.buckets
order by id;
