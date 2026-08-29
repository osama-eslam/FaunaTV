-- ===========================================================================
-- Fauna TV Blog — initial schema
--
-- TARGET PROJECT: cyoajsxcqeqaotfhmike  (the DEDICATED blog project)
-- NOT the application project (gkxcuxdzlgabirqdfnbt).
--
-- This directory is deliberately NOT supabase/migrations/. That tree belongs
-- to the application database — legends, worlds, premium entitlements, payment
-- rows — and running one tree against the other project is the single worst
-- thing that could happen here. Two directories, two projects, no ambiguity.
--
-- Everything is prefixed `blog_` so that even if these tables ever landed in a
-- shared database they could not collide with application tables.
-- ===========================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Topics: the research ledger.
--
-- Written BEFORE any article exists. It holds all ~100 researched candidates
-- with their scoring, not just the 50 that were selected, so a later run can
-- pick up the next-best unselected topic instead of re-researching from
-- scratch. `topic_key` is the deterministic identity used for resumability:
-- re-running the generator matches on it and skips work already done.
-- ---------------------------------------------------------------------------
create table if not exists blog_topics (
  id                  uuid primary key default gen_random_uuid(),
  topic_key           text not null unique,
  title_en            text not null,
  title_ar            text,
  angle               text,
  cluster             text not null,
  content_type        text not null,
  intent              text,
  primary_keyword_en  text,
  primary_keyword_ar  text,
  -- Why this topic was scored the way it was; see the generator's scoring
  -- notes. Kept so a human can audit the selection rather than trust it.
  score               numeric,
  score_breakdown     jsonb not null default '{}'::jsonb,
  selected            boolean not null default false,
  selection_rank      integer,
  notes               text,
  created_at          timestamptz not null default now()
);

create index if not exists blog_topics_selected_idx on blog_topics (selected, selection_rank);
create index if not exists blog_topics_cluster_idx  on blog_topics (cluster);

-- ---------------------------------------------------------------------------
-- Categories and tags. Bilingual by column rather than by row: a category is
-- one concept with two labels, and splitting it into an `en` row and an `ar`
-- row would make every join language-aware for no benefit.
-- ---------------------------------------------------------------------------
create table if not exists blog_categories (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  name_en        text not null,
  name_ar        text not null,
  description_en text,
  description_ar text,
  created_at     timestamptz not null default now()
);

create table if not exists blog_tags (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name_en    text not null,
  name_ar    text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Media: the physical image asset, once.
--
-- Deliberately NOT keyed by article_id + language. The English and Arabic
-- versions of an article are the same story and use the same photograph, so a
-- per-language row would store the identical file twice and double both the
-- storage bill and the licence-tracking surface. The per-language part of an
-- image is its ALT TEXT, which is genuinely different in each language — that
-- lives on blog_articles.featured_image_alt.
--
-- `checksum` is unique so the same photograph reused across articles is stored
-- and attributed exactly once.
--
-- The licence columns are not optional metadata. Wikimedia Commons content is
-- reusable only WITH attribution under most CC licences, so an image whose
-- attribution was not captured cannot legally be published — the validator
-- treats a missing licence as a hard failure.
-- ---------------------------------------------------------------------------
create table if not exists blog_media (
  id             uuid primary key default gen_random_uuid(),
  storage_path   text not null unique,
  public_url     text not null,
  original_url   text,
  source_name    text,
  source_page    text,
  license        text,
  license_url    text,
  attribution    text,
  author         text,
  width          integer,
  height         integer,
  mime_type      text,
  bytes          integer,
  checksum       text unique,
  metadata       jsonb not null default '{}'::jsonb,
  created_at     timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Articles.
--
-- One row per LANGUAGE VERSION. The English and Arabic versions of a topic are
-- siblings sharing a translation_group_id, which is what makes correct
-- hreflang possible: each page can name its counterpart without a lookup table.
--
-- Two unique constraints carry the resumability guarantee:
--   (language, slug)                 — no duplicate URLs, ever
--   (translation_group_id, language) — one English and one Arabic per topic,
--                                      so a re-run cannot create a second
--                                      English version of an existing story
-- ---------------------------------------------------------------------------
create table if not exists blog_articles (
  id                   uuid primary key default gen_random_uuid(),
  translation_group_id uuid not null,
  topic_id             uuid references blog_topics(id) on delete set null,
  language             text not null check (language in ('en','ar')),

  title                text not null,
  slug                 text not null,
  excerpt              text not null,
  -- Markdown. Rendered by the existing react-markdown + remark-gfm pipeline,
  -- including the {#slug} heading anchors remarkHeadingId already understands.
  content              text not null,

  status               text not null default 'draft'
                       check (status in ('draft','reviewed','ready','published','failed')),

  category_id          uuid references blog_categories(id) on delete set null,
  featured_image_id    uuid references blog_media(id) on delete set null,
  featured_image_alt   text,

  seo_title            text,
  seo_description      text,
  canonical_url        text,
  og_title             text,
  og_description       text,
  keywords             text[] not null default '{}',

  key_takeaways        text[] not null default '{}',
  faq                  jsonb  not null default '[]'::jsonb,

  reading_minutes      integer,
  word_count           integer,

  -- Fact-checking trail: where the claims in this article came from.
  sources              jsonb not null default '[]'::jsonb,
  research_metadata    jsonb not null default '{}'::jsonb,
  generation_metadata  jsonb not null default '{}'::jsonb,
  validation           jsonb not null default '{}'::jsonb,

  published_at         timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),

  constraint blog_articles_slug_unique unique (language, slug),
  constraint blog_articles_translation_unique unique (translation_group_id, language)
);

create index if not exists blog_articles_status_idx
  on blog_articles (language, status, published_at desc);
create index if not exists blog_articles_group_idx    on blog_articles (translation_group_id);
create index if not exists blog_articles_category_idx on blog_articles (category_id);
create index if not exists blog_articles_topic_idx    on blog_articles (topic_id);

-- ---------------------------------------------------------------------------
-- Tag join table.
-- ---------------------------------------------------------------------------
create table if not exists blog_article_tags (
  article_id uuid not null references blog_articles(id) on delete cascade,
  tag_id     uuid not null references blog_tags(id)     on delete cascade,
  primary key (article_id, tag_id)
);

create index if not exists blog_article_tags_tag_idx on blog_article_tags (tag_id);

-- ---------------------------------------------------------------------------
-- Explicit internal links.
--
-- The link also lives inline in the Markdown, which is what a reader and a
-- crawler actually follow. This table is the INDEX of those links: it is what
-- makes "which articles are orphans?" and "which cluster is weakly connected?"
-- answerable with a query instead of by parsing 100 Markdown documents.
--
-- The self-link check exists because an article that links to itself is always
-- a generator bug, never an editorial choice.
-- ---------------------------------------------------------------------------
create table if not exists blog_article_links (
  source_article_id uuid not null references blog_articles(id) on delete cascade,
  target_article_id uuid not null references blog_articles(id) on delete cascade,
  anchor_text       text,
  relation          text not null default 'contextual'
                    check (relation in ('contextual','related','cluster','pillar')),
  created_at        timestamptz not null default now(),
  primary key (source_article_id, target_article_id, relation),
  constraint blog_article_links_no_self check (source_article_id <> target_article_id)
);

create index if not exists blog_article_links_target_idx on blog_article_links (target_article_id);

-- ---------------------------------------------------------------------------
-- Generation log — one row per (topic, language) attempt.
--
-- The pipeline's memory. A crash mid-run leaves this table as the record of
-- what finished, so the next run resumes instead of regenerating. Failures are
-- rows too: a failed article is logged and the run continues.
-- ---------------------------------------------------------------------------
create table if not exists blog_generation_log (
  id                uuid primary key default gen_random_uuid(),
  topic_key         text not null,
  language          text,
  article_id        uuid references blog_articles(id) on delete set null,
  batch             integer,
  status            text not null default 'started'
                    check (status in ('started','succeeded','failed','skipped')),
  image_status      text,
  seo_status        text,
  validation_status text,
  error             text,
  started_at        timestamptz not null default now(),
  completed_at      timestamptz
);

create index if not exists blog_generation_log_topic_idx  on blog_generation_log (topic_key, language);
create index if not exists blog_generation_log_status_idx on blog_generation_log (status);

-- ---------------------------------------------------------------------------
-- updated_at maintenance.
-- ---------------------------------------------------------------------------
create or replace function blog_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists blog_articles_touch_updated_at on blog_articles;
create trigger blog_articles_touch_updated_at
  before update on blog_articles
  for each row execute function blog_touch_updated_at();

-- ===========================================================================
-- Row Level Security
--
-- The public (publishable key) may read PUBLISHED content and nothing else.
-- Drafts, the research ledger and the generation log are invisible to it — an
-- unpublished article is not a secret exactly, but a half-written one being
-- readable is how unfinished work ends up indexed.
--
-- Every write path uses the secret key, which bypasses RLS entirely. There is
-- deliberately no public INSERT/UPDATE/DELETE policy anywhere in this file.
-- ===========================================================================
alter table blog_topics          enable row level security;
alter table blog_categories      enable row level security;
alter table blog_tags            enable row level security;
alter table blog_media           enable row level security;
alter table blog_articles        enable row level security;
alter table blog_article_tags    enable row level security;
alter table blog_article_links   enable row level security;
alter table blog_generation_log  enable row level security;

drop policy if exists blog_articles_public_read on blog_articles;
create policy blog_articles_public_read on blog_articles
  for select to anon, authenticated
  using (status = 'published');

drop policy if exists blog_categories_public_read on blog_categories;
create policy blog_categories_public_read on blog_categories
  for select to anon, authenticated using (true);

drop policy if exists blog_tags_public_read on blog_tags;
create policy blog_tags_public_read on blog_tags
  for select to anon, authenticated using (true);

drop policy if exists blog_media_public_read on blog_media;
create policy blog_media_public_read on blog_media
  for select to anon, authenticated using (true);

-- Join rows are readable only when the article they belong to is published,
-- so a draft cannot be inferred from its tags or its outbound links.
drop policy if exists blog_article_tags_public_read on blog_article_tags;
create policy blog_article_tags_public_read on blog_article_tags
  for select to anon, authenticated
  using (exists (
    select 1 from blog_articles a
    where a.id = blog_article_tags.article_id and a.status = 'published'
  ));

drop policy if exists blog_article_links_public_read on blog_article_links;
create policy blog_article_links_public_read on blog_article_links
  for select to anon, authenticated
  using (exists (
    select 1 from blog_articles a
    where a.id = blog_article_links.source_article_id and a.status = 'published'
  ));

-- blog_topics and blog_generation_log get NO public policy at all: RLS is on
-- and no policy means no anon access. They are operational tables.
