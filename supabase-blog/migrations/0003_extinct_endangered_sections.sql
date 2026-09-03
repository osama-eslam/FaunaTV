-- ===========================================================================
-- Fauna TV Blog — extinct & endangered animal sections
--
-- TARGET PROJECT: cyoajsxcqeqaotfhmike  (the DEDICATED blog project)
-- NOT the application project (gkxcuxdzlgabirqdfnbt), which is never touched.
--
-- Adds two new content kinds — 'extinct' (animals that have gone extinct) and
-- 'endangered' (animals under real threat of extinction) — each with its own
-- top-level section (/extinct and /endangered), its own index, and its own
-- sitemap, mirroring how 'event' and 'legend' already reuse blog_articles.
--
-- A species reference is structurally an article (title, body, excerpt,
-- sources, SEO, image, FAQ), so sectioning it as a KIND of article — exactly
-- the reasoning that put events and legends in this table — is the right move
-- rather than new tables or a parallel pipeline.
--
-- The check constraint on content_kind is the only schema change: it must be
-- dropped and re-added to admit the two new values. Nothing else here is
-- structural, because every existing read path already filters on
-- content_kind, and the two new kinds slot straight into those queries.
-- ===========================================================================

alter table blog_articles
  drop constraint if exists blog_articles_content_kind_check;

alter table blog_articles
  add constraint blog_articles_content_kind_check
  check (content_kind in ('article', 'event', 'legend', 'extinct', 'endangered'));

-- The kind index already covers content_kind, language, status, published_at;
-- it was built generically in migration 0002 and needs no change.
