-- ===========================================================================
-- Fauna TV Blog — hard guarantee: every slug is a Latin URL slug
--
-- TARGET PROJECT: cyoajsxcqeqaotfhmike  (the DEDICATED blog project)
-- NOT the application project (gkxcuxdzlgabirqdfnbt), which is never touched.
--
-- Migration 0004 + latinize-slugs.mjs converted every Arabic slug to its
-- English counterpart and recorded a redirect for each moved URL. Until now
-- that conversion was the ONLY defence: the validator in the blog engine
-- (lib/validate.mjs) refuses non-Latin slugs at generation time, but nothing
-- in the database itself did. Any write path that bypassed the validator — a
-- hand edit in the dashboard, a future script that forgets validation, a bulk
-- import — could insert an Arabic slug and immediately reintroduce the
-- percent-encoded URLs 0004 removed.
--
-- These constraints make the earlier policy structural: a slug column now
-- rejects anything that is not lowercase Latin ([a-z0-9]) and hyphens, with a
-- word-shaped form (no leading/trailing hyphen, no doubled hyphen). This is
-- deliberately stricter than the engine's needsLatinizing() guard — the guard
-- only blocks percent-encodable characters, while these constraints also
-- reject the URL-degenerate shapes slugifyEn() already collapses.
--
-- An INSERT or UPDATE of a non-conforming slug now fails the row and the
-- transaction, which is exactly what should happen: a wrong URL is data the
-- validator would have stopped, and silent acceptance is how migration 0004's
-- problem returns.
--
-- old_slug in blog_slug_redirects is deliberately NOT constrained: it must
-- store the legacy Arabic slug so old URLs can 308 to their new home.
-- ===========================================================================

alter table blog_articles
  drop constraint if exists blog_articles_slug_latin_check;
alter table blog_articles
  add constraint blog_articles_slug_latin_check
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

alter table blog_animals
  drop constraint if exists blog_animals_slug_latin_check;
alter table blog_animals
  add constraint blog_animals_slug_latin_check
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

alter table blog_animal_translations
  drop constraint if exists blog_animal_tr_slug_latin_check;
alter table blog_animal_translations
  add constraint blog_animal_tr_slug_latin_check
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

alter table blog_comparisons
  drop constraint if exists blog_comparisons_slug_latin_check;
alter table blog_comparisons
  add constraint blog_comparisons_slug_latin_check
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

alter table blog_comparison_translations
  drop constraint if exists blog_comparison_tr_slug_latin_check;
alter table blog_comparison_translations
  add constraint blog_comparison_tr_slug_latin_check
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');