-- ===========================================================================
-- Fauna TV Blog — knowledge platform extension
--
-- TARGET PROJECT: cyoajsxcqeqaotfhmike  (the DEDICATED blog project)
-- NOT the application project (gkxcuxdzlgabirqdfnbt), which is never touched.
--
-- Adds: animal encyclopedia, animal comparisons, and a content-kind
-- discriminator that lets wildlife events and legends reuse blog_articles.
--
-- ---------------------------------------------------------------------------
-- WHY EVENTS AND LEGENDS ARE *NOT* NEW TABLES
-- ---------------------------------------------------------------------------
-- The brief proposes wildlife_events / event_translations and legends /
-- legend_translations. Inspection says don't: a wildlife event and a wildlife
-- legend are, structurally, articles. They have a title, a body, an excerpt,
-- sources, SEO fields, a featured image, key takeaways, an FAQ, and an
-- Arabic/English pair — which is blog_articles, column for column.
--
-- Creating parallel tables would duplicate ~25 columns three times over and,
-- worse, fork the machinery that already works: the generator, the validator,
-- the internal-linking pass, the sitemap, and the article renderer would each
-- need a second and third implementation, and they would drift.
--
-- So events and legends become KINDS of article, distinguished by
-- `content_kind`, with the handful of genuinely event-specific fields added as
-- nullable columns. Animals and comparisons DO get their own tables, because
-- their shape is genuinely different — structured, largely numeric, and
-- language-neutral, with only the prose varying by language.
--
-- The brief's own instruction governs this: "Do not blindly create these exact
-- tables if the existing schema already provides equivalent functionality."
-- ===========================================================================

-- ---------------------------------------------------------------------------
-- 1. Content kinds on blog_articles
--
-- Existing rows are all 'article', which is the default, so this is additive
-- and cannot disturb the 100 published pages.
-- ---------------------------------------------------------------------------
alter table blog_articles
  add column if not exists content_kind text not null default 'article'
    check (content_kind in ('article', 'event', 'legend'));

-- Event-specific, nullable, and meaningless on other kinds. Kept on the
-- article row rather than in a side table because they are 1:1 with it and a
-- join for three columns buys nothing.
alter table blog_articles
  add column if not exists event_start_date date,
  add column if not exists event_end_date   date,
  add column if not exists event_location   text,
  -- Timeline entries: [{ date, label, detail }]. Rendered as an ordered list
  -- on event pages and emitted into structured data.
  add column if not exists event_timeline   jsonb not null default '[]'::jsonb;

/**
 * The link back to the Fauna TV application.
 *
 * A legend article about Scarface should send the reader to the Scarface
 * legend page on the main site. That page lives in the APPLICATION Supabase
 * project, which this database has no connection to and must not query.
 *
 * So the link is stored as a plain slug string, resolved to a URL at render
 * time. No foreign key, no cross-project join, no coupling — if the
 * application ever renames a slug the link degrades to a 404 rather than
 * breaking a query, which is the correct failure mode for a soft reference.
 *
 * `faunatv_is_premium` mirrors the application's flag so the UI can say
 * "watch on Fauna TV" honestly without the article reproducing gated content.
 */
alter table blog_articles
  add column if not exists faunatv_legend_slug text,
  add column if not exists faunatv_is_premium  boolean not null default false;

create index if not exists blog_articles_kind_idx
  on blog_articles (content_kind, language, status, published_at desc);
create index if not exists blog_articles_faunatv_slug_idx
  on blog_articles (faunatv_legend_slug) where faunatv_legend_slug is not null;

-- ---------------------------------------------------------------------------
-- 2. Animals
--
-- Split into a language-neutral fact table and a per-language text table.
-- This differs deliberately from blog_articles, where the whole row is
-- duplicated per language: an animal's mass, speed and lifespan are the same
-- number in every language, and storing them twice invites the two copies to
-- disagree.
--
-- EVERY measurement is nullable, and each has a companion `*_note` for the
-- cases the brief calls out: unknown, disputed, or not meaningful for the
-- species. A null with a note is the honest representation of "nobody has
-- measured this"; a fabricated number is not.
-- ---------------------------------------------------------------------------
create table if not exists blog_animals (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,

  scientific_name text,
  taxon_class     text,
  taxon_order     text,
  taxon_family    text,
  taxon_genus     text,
  taxon_species   text,

  -- Broad grouping for browse pages: 'mammal', 'bird', 'reptile', 'fish', etc.
  animal_group    text,

  -- Ranges rather than single values: an "average weight" for a species with
  -- heavy sexual dimorphism is a number that describes no actual animal.
  weight_min_kg      numeric,
  weight_max_kg      numeric,
  weight_note        text,
  length_min_cm      numeric,
  length_max_cm      numeric,
  length_note        text,
  height_min_cm      numeric,
  height_max_cm      numeric,
  height_note        text,
  lifespan_wild_years    numeric,
  lifespan_max_years     numeric,
  lifespan_note          text,
  top_speed_kmh          numeric,
  speed_note             text,
  bite_force_psi         numeric,
  -- Bite force is the single most-fabricated figure in popular wildlife
  -- writing. This column is only populated where a direct measurement exists;
  -- everything else goes in the note.
  bite_force_note        text,

  is_venomous     boolean not null default false,
  venom_note      text,

  -- IUCN code: LC, NT, VU, EN, CR, EW, EX, DD, NE.
  conservation_status text
    check (conservation_status is null or conservation_status in
      ('LC','NT','VU','EN','CR','EW','EX','DD','NE')),
  population_note     text,

  featured_image_id uuid references blog_media(id) on delete set null,

  sources         jsonb not null default '[]'::jsonb,
  metadata        jsonb not null default '{}'::jsonb,

  -- Soft reference to the application's legend page, same reasoning as above.
  faunatv_legend_slug text,

  status          text not null default 'draft'
                  check (status in ('draft','reviewed','ready','published','failed')),
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists blog_animals_status_idx on blog_animals (status, animal_group);
create index if not exists blog_animals_group_idx  on blog_animals (animal_group);

create table if not exists blog_animal_translations (
  id            uuid primary key default gen_random_uuid(),
  animal_id     uuid not null references blog_animals(id) on delete cascade,
  language      text not null check (language in ('en','ar')),

  common_name   text not null,
  -- Arabic articles need an Arabic slug for the same reason blog articles do.
  slug          text not null,
  summary       text not null,

  habitat            text,
  distribution       text,
  diet               text,
  hunting_behaviour  text,
  predators          text,
  threats            text,
  defences           text,
  senses             text,
  abilities          text,
  reproduction       text,
  social_behaviour   text,
  facts              text[] not null default '{}',

  seo_title       text,
  seo_description text,
  canonical_url   text,
  keywords        text[] not null default '{}',
  image_alt       text,

  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),

  constraint blog_animal_tr_unique      unique (animal_id, language),
  constraint blog_animal_tr_slug_unique unique (language, slug)
);

create index if not exists blog_animal_tr_lookup_idx on blog_animal_translations (language, slug);

-- ---------------------------------------------------------------------------
-- 3. Comparisons
--
-- Ordered pair. `animal_a_id < animal_b_id` is enforced by a check on the text
-- form of the uuids so that "lion vs tiger" and "tiger vs lion" cannot both
-- exist as separate rows — duplicate comparison pages would be the easiest
-- possible way to generate near-identical content, which the brief forbids.
-- ---------------------------------------------------------------------------
create table if not exists blog_comparisons (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,

  animal_a_id   uuid not null references blog_animals(id) on delete cascade,
  animal_b_id   uuid not null references blog_animals(id) on delete cascade,

  featured_image_id uuid references blog_media(id) on delete set null,
  sources       jsonb not null default '[]'::jsonb,

  faunatv_legend_slug text,

  status        text not null default 'draft'
                check (status in ('draft','reviewed','ready','published','failed')),
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),

  constraint blog_comparisons_distinct check (animal_a_id <> animal_b_id),
  constraint blog_comparisons_ordered  check (animal_a_id < animal_b_id),
  constraint blog_comparisons_pair_unique unique (animal_a_id, animal_b_id)
);

create index if not exists blog_comparisons_a_idx on blog_comparisons (animal_a_id);
create index if not exists blog_comparisons_b_idx on blog_comparisons (animal_b_id);

create table if not exists blog_comparison_translations (
  id              uuid primary key default gen_random_uuid(),
  comparison_id   uuid not null references blog_comparisons(id) on delete cascade,
  language        text not null check (language in ('en','ar')),

  title           text not null,
  slug            text not null,
  summary         text not null,

  -- Editorial prose. Deliberately no "winner" column: the brief forbids
  -- fabricated winner statistics, and a schema with a winner field invites
  -- exactly that. Measurable differences come from the two animal rows;
  -- everything qualitative belongs in these fields, hedged in the writing.
  key_differences text,
  similarities    text,
  body            text,

  seo_title       text,
  seo_description text,
  canonical_url   text,
  keywords        text[] not null default '{}',
  image_alt       text,

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  constraint blog_comparison_tr_unique      unique (comparison_id, language),
  constraint blog_comparison_tr_slug_unique unique (language, slug)
);

create index if not exists blog_comparison_tr_lookup_idx
  on blog_comparison_translations (language, slug);

-- ---------------------------------------------------------------------------
-- 4. The knowledge graph
--
-- One polymorphic edge table rather than article_animals + event_animals +
-- comparison_animals + legend_animals. The alternative is four near-identical
-- two-column tables and four near-identical queries; this is one table and one
-- query, and "show me everything related to the lion" becomes a single scan
-- instead of a four-way union.
--
-- The cost of polymorphism is no foreign key on the entity side. That is
-- accepted deliberately: the integrity risk is a dangling edge, which the
-- render path already tolerates (a link target that does not resolve is simply
-- not shown), and the alternative costs a join per content type on every page.
-- ---------------------------------------------------------------------------
create table if not exists blog_entity_links (
  id            uuid primary key default gen_random_uuid(),

  -- 'article' | 'animal' | 'comparison'
  source_type   text not null check (source_type in ('article','animal','comparison')),
  source_id     uuid not null,
  target_type   text not null check (target_type in ('article','animal','comparison')),
  target_id     uuid not null,

  -- Why these two are connected. Drives section headings on the page:
  -- 'subject'   — the article is *about* this animal
  -- 'mentioned' — the animal appears but is not the subject
  -- 'related'   — editorially related content
  -- 'compares'  — a comparison's two participants
  relation      text not null default 'related'
                check (relation in ('subject','mentioned','related','compares')),
  weight        integer not null default 0,
  created_at    timestamptz not null default now(),

  constraint blog_entity_links_unique unique (source_type, source_id, target_type, target_id, relation),
  constraint blog_entity_links_no_self check (not (source_type = target_type and source_id = target_id))
);

create index if not exists blog_entity_links_source_idx on blog_entity_links (source_type, source_id, relation);
create index if not exists blog_entity_links_target_idx on blog_entity_links (target_type, target_id, relation, weight desc);

-- ---------------------------------------------------------------------------
-- 5. Media attachments beyond the single featured image
--
-- blog_media already stores the file, its licence and its attribution. This
-- table only says which entity uses it and in what order, so a photograph
-- reused across an animal profile and an article is still stored and
-- attributed exactly once.
-- ---------------------------------------------------------------------------
create table if not exists blog_entity_media (
  id           uuid primary key default gen_random_uuid(),
  entity_type  text not null check (entity_type in ('article','animal','comparison')),
  entity_id    uuid not null,
  media_id     uuid not null references blog_media(id) on delete cascade,
  role         text not null default 'gallery'
               check (role in ('featured','gallery','diagram')),
  sort_order   integer not null default 0,
  alt_en       text,
  alt_ar       text,
  caption_en   text,
  caption_ar   text,
  created_at   timestamptz not null default now(),

  constraint blog_entity_media_unique unique (entity_type, entity_id, media_id, role)
);

create index if not exists blog_entity_media_entity_idx
  on blog_entity_media (entity_type, entity_id, sort_order);

-- ---------------------------------------------------------------------------
-- 6. updated_at triggers
-- ---------------------------------------------------------------------------
drop trigger if exists blog_animals_touch on blog_animals;
create trigger blog_animals_touch before update on blog_animals
  for each row execute function blog_touch_updated_at();

drop trigger if exists blog_animal_tr_touch on blog_animal_translations;
create trigger blog_animal_tr_touch before update on blog_animal_translations
  for each row execute function blog_touch_updated_at();

drop trigger if exists blog_comparisons_touch on blog_comparisons;
create trigger blog_comparisons_touch before update on blog_comparisons
  for each row execute function blog_touch_updated_at();

drop trigger if exists blog_comparison_tr_touch on blog_comparison_translations;
create trigger blog_comparison_tr_touch before update on blog_comparison_translations
  for each row execute function blog_touch_updated_at();

-- ===========================================================================
-- 7. Row Level Security
--
-- Same posture as migration 0001: the publishable key may read PUBLISHED
-- content and nothing else. All writes go through the secret key, which
-- bypasses RLS. There is deliberately no public INSERT/UPDATE/DELETE policy.
--
-- Translations are gated on their parent's status, so a draft animal cannot
-- be reconstructed from its translation rows.
-- ===========================================================================
alter table blog_animals                enable row level security;
alter table blog_animal_translations    enable row level security;
alter table blog_comparisons            enable row level security;
alter table blog_comparison_translations enable row level security;
alter table blog_entity_links           enable row level security;
alter table blog_entity_media           enable row level security;

drop policy if exists blog_animals_public_read on blog_animals;
create policy blog_animals_public_read on blog_animals
  for select to anon, authenticated using (status = 'published');

drop policy if exists blog_animal_tr_public_read on blog_animal_translations;
create policy blog_animal_tr_public_read on blog_animal_translations
  for select to anon, authenticated
  using (exists (
    select 1 from blog_animals a
    where a.id = blog_animal_translations.animal_id and a.status = 'published'
  ));

drop policy if exists blog_comparisons_public_read on blog_comparisons;
create policy blog_comparisons_public_read on blog_comparisons
  for select to anon, authenticated using (status = 'published');

drop policy if exists blog_comparison_tr_public_read on blog_comparison_translations;
create policy blog_comparison_tr_public_read on blog_comparison_translations
  for select to anon, authenticated
  using (exists (
    select 1 from blog_comparisons c
    where c.id = blog_comparison_translations.comparison_id and c.status = 'published'
  ));

-- Edges and media attachments carry no content of their own; they are readable
-- so the graph can be traversed, and the render path filters to published
-- targets anyway.
drop policy if exists blog_entity_links_public_read on blog_entity_links;
create policy blog_entity_links_public_read on blog_entity_links
  for select to anon, authenticated using (true);

drop policy if exists blog_entity_media_public_read on blog_entity_media;
create policy blog_entity_media_public_read on blog_entity_media
  for select to anon, authenticated using (true);
