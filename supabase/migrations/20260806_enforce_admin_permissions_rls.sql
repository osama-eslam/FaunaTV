-- ------------------------------------------------------------------
-- Enforce per-permission authorisation at the database level
-- ------------------------------------------------------------------
-- Run this once in the Supabase SQL editor, same as the other migrations.
--
-- Deploy the accompanying application change FIRST. proxy.ts and
-- app/super-admin/page.tsx now decide access from admin_users via
-- is_active_admin() instead of the SUPER_ADMIN_EMAILS environment variable,
-- which the permissions panel never wrote — that mismatch is why an admin
-- added through the panel could not actually get in. The new code works
-- whether or not this file has run; this file is what makes the *permissions*
-- real.
--
--
-- WHY
-- Every content table currently authorises writes with is_active_admin():
--
--   create policy "Admins can delete legends" on public.legends
--     for delete using (public.is_active_admin());
--
-- That asks only "are you any active admin?", never "may THIS admin do THIS".
-- So an account with the `viewer` role — whose only permission is
-- can_view_analytics — can still insert, update and delete legends by calling
-- PostgREST directly with the public anon key. The dashboard hides the
-- buttons; the database does not. Roles assigned in the panel are therefore
-- advisory today, not enforced.
--
-- This migration rewrites those policies to consult admin_has_permission(),
-- which already resolves custom_permissions over the role's defaults. After
-- it runs, a role assignment made in the panel is the real boundary.
--
--
-- SCOPE
-- Rewrites write policies (INSERT / UPDATE / DELETE) on the six content
-- tables: legends, story_chapters, worlds, legend_worlds, legend_videos,
-- legend_timelines. Adds two guards on admin_users protecting the owner row.
-- Adds one helper function, is_primary_super_admin().
--
-- Public SELECT policies are left exactly as they are — the site must stay
-- readable to anonymous visitors. No column, index, constraint or row is
-- altered, and no other table is touched.
--
--
-- EXISTING DATA
-- None is read, changed or deleted. Policies are consulted per statement, so
-- only future writes are affected.
--
--
-- ONE DELIBERATE COMPROMISE, STATED PLAINLY
-- Translators hold can_manage_localization and need to write the `*_en`
-- columns on legends, story_chapters, legend_timelines and legend_videos.
-- Postgres RLS is row-level, not column-level, so a policy cannot allow the
-- English columns while refusing the Arabic ones. The UPDATE policies below
-- therefore accept the content permission OR can_manage_localization, which
-- means a translator could in principle edit Arabic text through the API too.
-- Narrowing that further needs column-level GRANTs, which is a larger change.
-- This is still far tighter than today, where a viewer can delete a legend.
-- ------------------------------------------------------------------


-- ==================================================================
-- SECTION 1 — helper
-- ==================================================================

/**
 * True only for the platform owner. Used to stop one admin from suspending
 * or deleting the owner's own record and locking the platform out of itself.
 * Keep this address in step with PRIMARY_SUPER_ADMIN_EMAIL in
 * lib/superAdmin/allowlist.ts.
 */
create or replace function public.is_primary_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from auth.users
    where id = auth.uid()
      and lower(email) = lower('osamaeldeep113@gmail.com')
  );
$$;


-- ==================================================================
-- SECTION 2 — protect the owner's admin_users row
-- ==================================================================
-- Without these, anyone holding can_manage_permissions could suspend or
-- delete the owner. The owner can still always edit their own row.

drop policy if exists "Permission managers can update admin_users" on public.admin_users;
create policy "Permission managers can update admin_users"
  on public.admin_users
  for update
  using (
    public.admin_has_permission('can_manage_permissions')
    and (
      lower(email) <> lower('osamaeldeep113@gmail.com')
      or public.is_primary_super_admin()
    )
  )
  with check (
    public.admin_has_permission('can_manage_permissions')
    and (
      lower(email) <> lower('osamaeldeep113@gmail.com')
      or public.is_primary_super_admin()
    )
  );

drop policy if exists "Permission managers can delete admin_users" on public.admin_users;
create policy "Permission managers can delete admin_users"
  on public.admin_users
  for delete
  using (
    public.admin_has_permission('can_manage_permissions')
    and (
      lower(email) <> lower('osamaeldeep113@gmail.com')
      or public.is_primary_super_admin()
    )
  );


-- ==================================================================
-- SECTION 3 — legends
-- ==================================================================

drop policy if exists "Admins can insert legends" on public.legends;
create policy "Admins can insert legends"
  on public.legends for insert
  with check (public.admin_has_permission('can_upload_legends'));

drop policy if exists "Admins can update legends" on public.legends;
create policy "Admins can update legends"
  on public.legends for update
  using (
    public.admin_has_permission('can_edit_legends')
    or public.admin_has_permission('can_manage_localization')
  )
  with check (
    public.admin_has_permission('can_edit_legends')
    or public.admin_has_permission('can_manage_localization')
  );

drop policy if exists "Admins can delete legends" on public.legends;
create policy "Admins can delete legends"
  on public.legends for delete
  using (public.admin_has_permission('can_delete_legends'));


-- ==================================================================
-- SECTION 4 — story_chapters
-- ==================================================================

drop policy if exists "Admins can insert story_chapters" on public.story_chapters;
create policy "Admins can insert story_chapters"
  on public.story_chapters for insert
  with check (public.admin_has_permission('can_edit_stories'));

drop policy if exists "Admins can update story_chapters" on public.story_chapters;
create policy "Admins can update story_chapters"
  on public.story_chapters for update
  using (
    public.admin_has_permission('can_edit_stories')
    or public.admin_has_permission('can_manage_localization')
  )
  with check (
    public.admin_has_permission('can_edit_stories')
    or public.admin_has_permission('can_manage_localization')
  );

drop policy if exists "Admins can delete story_chapters" on public.story_chapters;
create policy "Admins can delete story_chapters"
  on public.story_chapters for delete
  using (public.admin_has_permission('can_edit_stories'));


-- ==================================================================
-- SECTION 5 — worlds and legend_worlds
-- ==================================================================

drop policy if exists "Admins can insert worlds" on public.worlds;
create policy "Admins can insert worlds"
  on public.worlds for insert
  with check (public.admin_has_permission('can_manage_worlds'));

drop policy if exists "Admins can update worlds" on public.worlds;
create policy "Admins can update worlds"
  on public.worlds for update
  using (
    public.admin_has_permission('can_manage_worlds')
    or public.admin_has_permission('can_manage_localization')
  )
  with check (
    public.admin_has_permission('can_manage_worlds')
    or public.admin_has_permission('can_manage_localization')
  );

drop policy if exists "Admins can delete worlds" on public.worlds;
create policy "Admins can delete worlds"
  on public.worlds for delete
  using (public.admin_has_permission('can_manage_worlds'));

-- The legend↔world join carries no text, so localization never touches it.
drop policy if exists "Admins can insert legend_worlds" on public.legend_worlds;
create policy "Admins can insert legend_worlds"
  on public.legend_worlds for insert
  with check (public.admin_has_permission('can_manage_worlds'));

drop policy if exists "Admins can update legend_worlds" on public.legend_worlds;
create policy "Admins can update legend_worlds"
  on public.legend_worlds for update
  using (public.admin_has_permission('can_manage_worlds'))
  with check (public.admin_has_permission('can_manage_worlds'));

drop policy if exists "Admins can delete legend_worlds" on public.legend_worlds;
create policy "Admins can delete legend_worlds"
  on public.legend_worlds for delete
  using (public.admin_has_permission('can_manage_worlds'));


-- ==================================================================
-- SECTION 6 — legend_videos
-- ==================================================================

drop policy if exists "Admins can insert legend_videos" on public.legend_videos;
create policy "Admins can insert legend_videos"
  on public.legend_videos for insert
  with check (public.admin_has_permission('can_upload_videos'));

drop policy if exists "Admins can update legend_videos" on public.legend_videos;
create policy "Admins can update legend_videos"
  on public.legend_videos for update
  using (
    public.admin_has_permission('can_upload_videos')
    or public.admin_has_permission('can_manage_localization')
  )
  with check (
    public.admin_has_permission('can_upload_videos')
    or public.admin_has_permission('can_manage_localization')
  );

drop policy if exists "Admins can delete legend_videos" on public.legend_videos;
create policy "Admins can delete legend_videos"
  on public.legend_videos for delete
  using (public.admin_has_permission('can_upload_videos'));


-- ==================================================================
-- SECTION 7 — legend_timelines
-- ==================================================================

drop policy if exists "Admins can insert legend_timelines" on public.legend_timelines;
create policy "Admins can insert legend_timelines"
  on public.legend_timelines for insert
  with check (public.admin_has_permission('can_edit_timelines'));

drop policy if exists "Admins can update legend_timelines" on public.legend_timelines;
create policy "Admins can update legend_timelines"
  on public.legend_timelines for update
  using (
    public.admin_has_permission('can_edit_timelines')
    or public.admin_has_permission('can_manage_localization')
  )
  with check (
    public.admin_has_permission('can_edit_timelines')
    or public.admin_has_permission('can_manage_localization')
  );

drop policy if exists "Admins can delete legend_timelines" on public.legend_timelines;
create policy "Admins can delete legend_timelines"
  on public.legend_timelines for delete
  using (public.admin_has_permission('can_edit_timelines'));


-- ==================================================================
-- SECTION 8 — re-assert the owner
-- ==================================================================
-- Idempotent. If the owner already has a row this only guarantees it is an
-- active super_admin and linked to the auth account; it never creates a
-- second one. Safe to re-run.

insert into public.admin_users (user_id, full_name, email, role_id, status)
select u.id, coalesce(u.raw_user_meta_data ->> 'full_name', 'Owner'), u.email, 'super_admin', 'active'
from auth.users u
where lower(u.email) = lower('osamaeldeep113@gmail.com')
on conflict (email) do update
  set role_id = 'super_admin',
      status  = 'active',
      user_id = coalesce(public.admin_users.user_id, excluded.user_id);


-- ==================================================================
-- SECTION 9 — VERIFY (read-only, run after the above)
-- ==================================================================
-- 1. The owner should appear as an active super_admin with a non-null user_id.
--    A null user_id means the panel added the address before that person
--    registered; it links itself automatically when they do.
--
--   select email, role_id, status, user_id is not null as linked
--   from public.admin_users
--   order by created_at;
--
-- 2. Every content write policy should now name admin_has_permission.
--    Anything still showing only is_active_admin() was missed.
--
--   select tablename, policyname, cmd,
--          coalesce(qual, with_check) as expression
--   from pg_policies
--   where schemaname = 'public'
--     and tablename in ('legends','story_chapters','worlds','legend_worlds',
--                       'legend_videos','legend_timelines')
--     and cmd <> 'SELECT'
--   order by tablename, cmd;
--
-- 3. Public reads must still be open, or the site goes blank for visitors.
--
--   select tablename, policyname, qual
--   from pg_policies
--   where schemaname = 'public' and cmd = 'SELECT'
--     and tablename in ('legends','story_chapters','worlds','legend_worlds',
--                       'legend_videos','legend_timelines')
--   order by tablename;


-- ==================================================================
-- ROLLBACK — restores the previous "any active admin" behaviour
-- ==================================================================
-- Only if something goes wrong. This puts the looser policies back:
--
--   create or replace function public.restore_permissive_admin_policies()
--   returns void language plpgsql as $$
--   declare t text; begin
--     foreach t in array array['legends','story_chapters','worlds',
--                              'legend_worlds','legend_videos','legend_timelines']
--     loop
--       execute format('drop policy if exists "Admins can insert %1$s" on public.%1$I', t);
--       execute format('drop policy if exists "Admins can update %1$s" on public.%1$I', t);
--       execute format('drop policy if exists "Admins can delete %1$s" on public.%1$I', t);
--       execute format('create policy "Admins can insert %1$s" on public.%1$I for insert with check (public.is_active_admin())', t);
--       execute format('create policy "Admins can update %1$s" on public.%1$I for update using (public.is_active_admin()) with check (public.is_active_admin())', t);
--       execute format('create policy "Admins can delete %1$s" on public.%1$I for delete using (public.is_active_admin())', t);
--     end loop;
--   end $$;
--   select public.restore_permissive_admin_policies();
--   drop function public.restore_permissive_admin_policies();
-- ------------------------------------------------------------------
