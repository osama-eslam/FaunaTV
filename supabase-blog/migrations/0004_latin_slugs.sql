-- ===========================================================================
-- Fauna TV Blog — Latin slugs, and the redirects that keep the old ones alive
--
-- TARGET PROJECT: cyoajsxcqeqaotfhmike  (the DEDICATED blog project)
-- NOT the application project (gkxcuxdzlgabirqdfnbt), which is never touched.
--
-- Arabic pages used to carry Arabic slugs. Migration 0002's own comment said
-- why ("Arabic articles need an Arabic slug for the same reason blog articles
-- do"), and the reasoning was that an Arabic reader benefits from a readable
-- Arabic URL. In practice the browser was the only place that stayed readable:
-- every other consumer of the URL — canonical tags, sitemaps, hreflang pairs,
-- shared links, analytics, external hrefs — saw the percent-encoded form,
-- roughly 60 characters of noise for a four-word title. At least one row had
-- shipped with a literal space inside the slug, which the Arabic-preserving
-- regex allowed and the URL grammar does not.
--
-- Every Arabic row now takes its English counterpart's slug. The two languages
-- of one article already share a translation group, so the counterpart always
-- exists; the Arabic page keeps its Arabic identity where it is actually read
-- — title, description, body, hreflang — and gives up only the encoded URL.
--
-- Nothing here is a schema change to the content tables. The slug columns and
-- their unique constraints are unchanged; only the values move, in
-- scripts/blog-engine/latinize-slugs.mjs. This migration adds the one table
-- that move needs.
-- ===========================================================================

-- ---------------------------------------------------------------------------
-- Slug redirects
--
-- A renamed URL that 404s loses whatever ranking and inbound links it had, so
-- every rename records its old slug here and the route serves a 308 to the new
-- one. Keyed by (entity_type, language, old_slug) because slugs are unique per
-- language, not globally, and because an animal and an article may legitimately
-- share a slug.
--
-- `entity_type` deliberately mirrors content_kind's vocabulary plus the two
-- knowledge entities, so a route can pass the kind it already has.
--
-- Rows are permanent. This is not a log of a one-off migration — any future
-- rename writes here too, and the routes read it forever.
-- ---------------------------------------------------------------------------
create table if not exists blog_slug_redirects (
  entity_type  text not null
               check (entity_type in ('article','event','legend','extinct',
                                      'endangered','animal','comparison')),
  language     text not null check (language in ('en','ar')),
  old_slug     text not null,
  new_slug     text not null,
  reason       text,
  created_at   timestamptz not null default now(),

  constraint blog_slug_redirects_pkey primary key (entity_type, language, old_slug),
  -- A redirect to itself would be an infinite loop the moment a route follows
  -- it, and is always a bug in whatever wrote the row.
  constraint blog_slug_redirects_not_self check (old_slug <> new_slug)
);

-- The routes' only query shape: "given this kind, language and slug, where
-- should I send the reader?" The primary key already serves it.

-- ---------------------------------------------------------------------------
-- RLS: public read, writes only via the secret key (which bypasses RLS),
-- matching every other table in this project.
-- ---------------------------------------------------------------------------
alter table blog_slug_redirects enable row level security;

drop policy if exists blog_slug_redirects_public_read on blog_slug_redirects;
create policy blog_slug_redirects_public_read on blog_slug_redirects
  for select to anon, authenticated using (true);
