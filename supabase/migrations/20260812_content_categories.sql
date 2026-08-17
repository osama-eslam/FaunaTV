-- ==================================================================
-- Content categories as data, not as a TypeScript union
-- ==================================================================
--
-- Until now a category was `LegendCategory = "predators" | "battles" |
-- "survival" | "ocean"` — a compile-time union threaded through ten files:
-- two label maps in lib/i18n/strings.ts, a third duplicated map in
-- useHomeFeed.ts, the per-category theming in worldTheme.ts, the admin
-- dropdown, the homepage shelves, the profile types. Adding a category meant
-- a developer editing six files and shipping a build.
--
-- That is the thing this migration removes. After it, a category is a row.
-- Adding "Night Hunters" next year is an INSERT: the shelf appears, the label
-- resolves in both languages, the route works, the sitemap picks it up, and
-- the admin dropdown offers it — with no code change and no deploy.
--
-- ------------------------------------------------------------------
-- What this migration deliberately does NOT do
-- ------------------------------------------------------------------
-- It does not touch `legends.is_premium`, `has_legend_access()`, or any RLS
-- policy on story_chapters / legend_videos / legend_timelines. Those already
-- enforce premium access correctly at the database layer, and the whole point
-- of routing the new sections through the existing `legends` table is that
-- they inherit that enforcement for free rather than getting a second,
-- weaker copy of it.
--
-- `legends.category` stays a text column holding the same values it holds
-- today. It gains a foreign key, not a new type. Every existing row keeps its
-- category, its slug, its URL and its tier.
-- ==================================================================


-- ==================================================================
-- SECTION 1 — the category table
-- ==================================================================
create table if not exists public.content_categories (
  -- The slug is the primary key rather than a surrogate uuid: it is what
  -- legends.category already stores, what the URL carries, and what an
  -- editor recognises. A uuid here would force a rewrite of every existing
  -- legend row for no gain.
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  name_ar text not null,
  name_en text not null,
  description_ar text,
  description_en text,

  -- Applied to new legends in this category at insert time (SECTION 4).
  -- A default, not a lock: an editor can still publish a free teaser inside
  -- a premium section by clearing the flag after creation.
  default_is_premium boolean not null default false,

  -- Whether the category is offered in the admin dropdown and rendered as a
  -- public shelf. Retiring a category is `is_active = false`, which hides it
  -- without orphaning the legends that still point at it.
  is_active boolean not null default true,

  -- Shelf order on the homepage and in the admin dropdown. Ascending.
  sort_order integer not null default 0,

  -- "R G B", consumed by lib/worldTheme.ts. Null falls back to the existing
  -- per-category hash, so seeding a category without one changes nothing.
  theme_tint text check (theme_tint ~ '^\d{1,3} \d{1,3} \d{1,3}$'),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.content_categories is
  'Content sections, as data. Drives labels, shelves, routes, admin options and the premium default. Adding a section is an INSERT, not a deploy.';

comment on column public.content_categories.default_is_premium is
  'Applied to new legends in this category by trg_legends_default_premium. A starting value an editor may override, not an invariant.';


-- ==================================================================
-- SECTION 2 — seed, existing categories first
-- ==================================================================
-- The four values legends.category already contains have to exist as rows
-- before the foreign key in SECTION 3 can be trusted. Labels match the ones
-- currently hard-coded in lib/i18n/strings.ts so nothing visibly changes.
insert into public.content_categories
  (id, name_ar, name_en, default_is_premium, sort_order, theme_tint)
values
  ('predators', 'الشخصيات الأسطورية', 'Legendary Characters', false, 10, null),
  ('survival',  'قصص النجاة',          'Survival Stories',    false, 20, null),
  ('ocean',     'أعماق المحيط',        'Ocean Depths',        false, 30, '86 176 214'),
  ('battles',   'معارك الحياة البرية', 'Battles of the Wild', false, 40, null)
on conflict (id) do nothing;

-- Defensive: any category value in the wild that the union never knew about
-- would break the foreign key below. Seed it as inactive rather than fail the
-- migration — an unknown category is a data question, not a deploy blocker.
insert into public.content_categories (id, name_ar, name_en, is_active, sort_order)
select distinct l.category, l.category, l.category, false, 900
from public.legends l
where l.category is not null
  and not exists (select 1 from public.content_categories c where c.id = l.category)
on conflict (id) do nothing;

-- ---- The three new premium sections -------------------------------
insert into public.content_categories
  (id, name_ar, name_en, description_ar, description_en,
   default_is_premium, sort_order, theme_tint)
values
  ('one-vs-one', 'مواجهة فردية', 'One vs One',
   'مواجهات فردية موثّقة بين الحيوانات، وجهًا لوجه.',
   'Documented one-on-one encounters between animals, face to face.',
   true, 50, '214 104 84'),

  ('scary', 'مرعب', 'Scary',
   'وقائع حقيقية لهجمات ومواجهات خطرة مع الحياة البرية — تُروى كوثائق، لا كخيال.',
   'Real accounts of dangerous wildlife attacks and encounters — told as documented record, not fiction.',
   true, 60, '158 128 214'),

  ('documentary', 'وثائقي', 'Documentary',
   'أفلام وثائقية طويلة عن الحياة البرية.',
   'Long-form wildlife documentary films.',
   true, 70, '110 189 132')
on conflict (id) do nothing;


-- ==================================================================
-- SECTION 3 — tie legends to the table
-- ==================================================================
-- `on update cascade` so renaming a category slug carries its legends with it
-- rather than stranding them. No `on delete cascade`: deleting a category
-- must not silently delete content. Retire with is_active = false instead.
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'legends_category_fkey'
  ) then
    alter table public.legends
      add constraint legends_category_fkey
      foreign key (category) references public.content_categories (id)
      on update cascade
      on delete restrict;
  end if;
end $$;

-- The homepage builds one shelf per category, so this is the hot path.
create index if not exists legends_category_idx on public.legends (category);


-- ==================================================================
-- SECTION 4 — the premium default, enforced in the database
-- ==================================================================
-- Requirement: content in the three new sections defaults to premium, and
-- that default must not live only in the admin form — a row inserted by any
-- other path (SQL console, import script, a future API) has to get it too.
--
-- Fires on INSERT only. On UPDATE the editor's explicit choice wins, which is
-- what makes this a default rather than a lock.
create or replace function public.apply_category_premium_default()
returns trigger
language plpgsql
as $$
begin
  if new.is_premium is not true then
    select c.default_is_premium into new.is_premium
    from public.content_categories c
    where c.id = new.category;

    new.is_premium := coalesce(new.is_premium, false);
  end if;
  return new;
end;
$$;

drop trigger if exists trg_legends_default_premium on public.legends;
create trigger trg_legends_default_premium
  before insert on public.legends
  for each row execute function public.apply_category_premium_default();

comment on function public.apply_category_premium_default() is
  'Seeds legends.is_premium from the category default at insert. INSERT only — an editor may clear the flag afterwards.';


-- ==================================================================
-- SECTION 5 — audio language on videos
-- ==================================================================
-- The Documentary section carries films whose audio may be English-only while
-- the site is bilingual. Stating that plainly is the requirement; implying an
-- Arabic track exists when it does not is the failure mode being avoided.
--
-- Nullable, with null meaning "unspecified" — every existing video keeps its
-- current meaning and no backfill is needed.
alter table public.legend_videos
  add column if not exists audio_lang text
  check (audio_lang in ('ar', 'en', 'both'));

comment on column public.legend_videos.audio_lang is
  'Spoken-audio language of the film. ''en'' drives the "English audio only" notice in both site languages. Null = unspecified, treated as no claim.';


-- ==================================================================
-- SECTION 6 — RLS
-- ==================================================================
-- Categories are public reference data: the label on a card, the heading on a
-- shelf and the <title> of a category page all need them, for signed-out
-- readers included. Only the active ones are public; the full set is
-- administrative.
alter table public.content_categories enable row level security;

-- `can_edit_legends` rather than a new permission of its own: an admin
-- trusted to change a legend's category is already trusted to decide what the
-- categories are, and a permission nobody has been granted yet would lock the
-- admin UI out of its own new screen on day one.
drop policy if exists "Anyone can view active categories" on public.content_categories;
create policy "Anyone can view active categories"
  on public.content_categories for select
  using (is_active or public.admin_has_permission('can_edit_legends'));

drop policy if exists "Legend editors can write categories" on public.content_categories;
create policy "Legend editors can write categories"
  on public.content_categories for all
  using (public.admin_has_permission('can_edit_legends'))
  with check (public.admin_has_permission('can_edit_legends'));


-- ==================================================================
-- SECTION 7 — keep updated_at honest
-- ==================================================================
create or replace function public.touch_content_categories()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_content_categories_touch on public.content_categories;
create trigger trg_content_categories_touch
  before update on public.content_categories
  for each row execute function public.touch_content_categories();
