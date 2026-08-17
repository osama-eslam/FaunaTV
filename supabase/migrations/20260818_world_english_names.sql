-- ==================================================================
-- English names for the four worlds added through the admin panel
-- ==================================================================
--
-- All four were created with `name_en` null. `pickText` in
-- lib/useHomeFeed.ts falls back to the Arabic name when the English one is
-- empty — correct behaviour, since a blank world heading is worse than one in
-- the wrong language — so these four rendered Arabic on /en with no way to
-- change it: the admin panel's edit control was gated on the world being
-- attached to the legend open at the time (fixed in c8ff993).
--
-- This backfills the four rows that predate that fix. Worlds created from now
-- on can be translated in the panel, with the AI localize button beside the
-- field, so this should not need a sequel.
--
-- ------------------------------------------------------------------
-- Matched on id, deliberately
-- ------------------------------------------------------------------
-- Not on `name`. One of these ("المفترسات البحريه المرعبه") is stored with ه
-- where ة is expected, and a text match that looks right in a diff but misses
-- by one character fails *silently* — UPDATE ... WHERE name = '...' affecting
-- zero rows is not an error. The ids below were read from the table itself,
-- and the Arabic name sits in a comment beside each so this file stays
-- readable without becoming dependent on that spelling.
--
-- `where name_en is null` guards the other direction: if a name was filled in
-- through the panel between this file being written and being run, that entry
-- wins. Re-running this migration is a no-op rather than a revert.
-- ==================================================================

update public.worlds set name_en = 'The Antarctic'
  where id = '0dd2f2fd-6846-4d22-a06d-5e18d5b72f61' and name_en is null;
  -- القطب الجنوبي

update public.worlds set name_en = 'Terrifying Marine Predators'
  where id = '5a696be6-6219-40e1-8176-2ee11392662e' and name_en is null;
  -- المفترسات البحريه المرعبه

update public.worlds set name_en = 'World of Whales'
  where id = '9f2fa3ea-5a55-4ed4-ae36-45dd8b0289fb' and name_en is null;
  -- عالم الحيتان

update public.worlds set name_en = 'Wonders of the Seas'
  where id = 'dbc1eca5-5408-463c-9f4f-3b91c621630f' and name_en is null;
  -- عجائب عالم البحار


-- Reports what the four look like afterwards. Every row should show a
-- non-null name_en; a null here means the id moved and that row needs doing
-- by hand in the panel.
select id, name, name_en
from public.worlds
order by name;
