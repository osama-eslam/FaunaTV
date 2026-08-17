-- Videos from any platform, plus the rights declaration that has to accompany
-- them.
--
-- Run this once in the Supabase SQL editor (or via `supabase db push` if the
-- project is linked to the Supabase CLI). Safe to re-run — every statement is
-- guarded, and the backfill only touches rows that have not been backfilled.
--
-- ---------------------------------------------------------------------------
-- 1. The source URL replaces the YouTube id
-- ---------------------------------------------------------------------------
-- `youtube_url`/`youtube_id` could only ever describe one platform, and the
-- app rebuilt every embed, thumbnail and canonical link out of the id. The
-- unit of truth becomes the URL the editor pasted; the provider, the embed
-- URL and the poster are all derived at render time in lib/videoSource.ts, so
-- a platform changing its embed path is a code fix rather than a re-entry of
-- every row.
--
-- The old columns are deliberately KEPT and kept in sync for YouTube rows.
-- Dropping them would be a one-way door taken in the same change that
-- introduces their replacement, and they still carry the id cheaply for any
-- YouTube-specific path. They are made nullable because a Vimeo row has no
-- honest value to put in them.

alter table legend_videos
  add column if not exists source_url text,
  add column if not exists source_url_en text,
  -- Poster override. Required for the providers whose thumbnail cannot be
  -- derived from the URL (Vimeo, Facebook, a direct .mp4); ignored for the
  -- ones where it can (YouTube, Dailymotion, archive.org).
  add column if not exists poster_url text,
  add column if not exists poster_url_en text;

-- Backfill from the YouTube columns, so every existing row has a source_url
-- the moment the new code reads it. `where source_url is null` keeps a re-run
-- from overwriting an editor's later edit.
update legend_videos
   set source_url = youtube_url
 where source_url is null
   and youtube_url is not null;

update legend_videos
   set source_url_en = youtube_url_en
 where source_url_en is null
   and youtube_url_en is not null;

-- A non-YouTube row has nothing to put here.
alter table legend_videos alter column youtube_url drop not null;
alter table legend_videos alter column youtube_id  drop not null;

-- ---------------------------------------------------------------------------
-- 2. Rights declaration
-- ---------------------------------------------------------------------------
-- `license_cleared` is the switch the editor flips to assert that the film is
-- either licensed for commercial use or in the public domain.
--
-- It defaults to FALSE on purpose, including for all 70 existing rows. A
-- default of true would silently manufacture a rights assertion nobody made,
-- about material nobody re-checked — which is precisely the claim that has to
-- be deliberate. Existing rows therefore read as "not yet declared", and an
-- editor clears them one at a time.
--
-- This column records an assertion; it grants nothing and gates nothing. What
-- it is for is being able to answer a rights holder, a payment processor or a
-- platform review with a per-film record of the basis under which each film
-- was published.

alter table legend_videos
  add column if not exists license_cleared boolean not null default false,
  -- Which basis is being asserted. Free text rather than an enum so a basis
  -- nobody anticipated does not need a migration; the admin panel offers a
  -- fixed list. Expected values: 'owned', 'licensed', 'public_domain',
  -- 'creative_commons', 'permission', 'fair_use'.
  add column if not exists license_type text,
  -- Who holds the right, and where the grant can be seen — a rights holder's
  -- name, a licence number, a CC deed URL, the archive the film came from.
  add column if not exists license_source text,
  -- Anything the two fields above cannot hold: the scope of the grant, its
  -- expiry, the name required in an attribution line.
  add column if not exists license_note text;

comment on column legend_videos.license_cleared is
  'Editor assertion: this film is licensed for commercial use or is public domain. Records a claim; does not gate access.';

-- Finding everything still undeclared is the query this table will actually be
-- asked, both by an editor working through the backlog and by anyone auditing
-- the archive. Partial, so it stays small as the cleared rows accumulate.
create index if not exists legend_videos_license_pending_idx
  on legend_videos (created_at desc)
  where license_cleared = false;
