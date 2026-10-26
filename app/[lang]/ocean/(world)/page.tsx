import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { getChromeNav } from "@/lib/chromeServer";
import JsonLd from "@/components/seo/JsonLd";
import EmptyNotice from "@/components/ui/EmptyNotice";
import OceanHero, { type OceanStat } from "@/components/ocean/OceanHero";
import { DepthMeter, OceanZone } from "@/components/ocean/OceanChrome";
import {
  DispatchCard,
  DuelCard,
  LegendTile,
  OceanLink,
  SpeciesCard,
  WorldDoorway,
} from "@/components/ocean/OceanCards";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { safe } from "@/lib/data/safe";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";
import { getOceanWorld, OCEAN_CLADES, type OceanSpecies } from "@/lib/ocean/content";
import { formatDepth, OCEAN_ZONES, zoneLabel } from "@/lib/ocean/zones";
import { getStrings } from "@/lib/i18n/strings";
import { collectionPageGraph, type ListingItem } from "@/lib/seo/structuredData";
import { postPath } from "@/app/[lang]/blog/lib/blog";
import { animalPath } from "@/app/[lang]/blog/lib/knowledge";
import {
  SITE_NAME,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  resolveRouteLang,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

/**
 * /ocean — the marine section.
 *
 * ------------------------------------------------------------------
 * What this page is, and what it deliberately is not
 * ------------------------------------------------------------------
 * It is not a category listing. `/category/ocean` already exists and does that
 * job for the nineteen ocean legends, and this page links to it rather than
 * replacing it. What did not exist was anywhere that treated the site's marine
 * material as one subject: the legends sit in the application database, the
 * species files and the articles sit in a second Supabase project that the
 * first one cannot join to, and the events and extinctions are rows of a third
 * kind in that same project. A reader interested in the sea had no single
 * place to stand.
 *
 * So the page is a descent. Each band is one depth zone of the real water
 * column (lib/ocean/zones.ts), and the material is placed at the depth it
 * belongs to — legends in the sunlit water, species through the twilight, the
 * documented confrontations and events in the dark, the extinctions at the
 * bottom. Nothing here is invented content: every card is a row that was
 * already published, gathered by lib/ocean/content.ts.
 *
 * ------------------------------------------------------------------
 * The route lives in a `(world)` group
 * ------------------------------------------------------------------
 * `/ocean/[id]` was already a route — it serves ocean-category legends under
 * the prefix their URLs were indexed at. Putting this page in a route group
 * keeps the two apart: the group contributes nothing to the URL, so this is
 * still `/ocean`, but its `loading.tsx` belongs to this page alone and does
 * not become a fallback for the detail route, which has its own. Same reason
 * /animals and the other knowledge indexes use `(listing)`.
 *
 * ------------------------------------------------------------------
 * Rendering cost
 * ------------------------------------------------------------------
 * Every card on the page is a Server Component; the only client JavaScript the
 * section adds is the depth meter and the per-band reveal
 * (components/ocean/OceanChrome.tsx). The atmosphere is CSS gradients, not
 * video and not canvas. Bands below the fold carry `content-visibility: auto`,
 * so a first paint renders the hero and stops.
 */

/**
 * Cached and regenerated at most every five minutes, matching the detail routes.
 *
 * This page aggregates nine reads across two Supabase projects, which makes it
 * the most expensive single render on the site — precisely the page that must
 * not be recomputed per visitor. An hour is safe for the same reason it is on
 * `/ocean/[id]`: this is an archive written in batches by scripts/blog-engine,
 * not a feed. The literal is required — Next 16 evaluates segment config
 * statically and rejects an imported binding.
 *
 * Five minutes rather than an hour: the expensive reads underneath are cached
 * across requests on their own (the feed for an hour, the blog reads for five
 * minutes), so a regeneration mostly rebuilds from cache. The short window is
 * what bounds the life of the ContentUnavailable fallback rendered while the
 * application database is unreachable.
 */
export const revalidate = 300;

const PATH = "/ocean";

/** Every band's images capped, so the JSON-LD stays a map and not a dump. */
const JSONLD_ITEM_CAP = 40;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: langParam } = await params;
  const lang = resolveRouteLang(langParam);
  if ((await safe("ocean feed", getHomeFeedForHydration)).error) return unavailableMetadata(lang);
  const t = getStrings(lang).ocean;

  const title = t.title;
  const description = clampDescription(t.description);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(PATH, lang),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl(PATH, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function OceanPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: langParam } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang);
  const o = t.ocean;
  const locale = lang === "en" ? "en-US" : "ar-EG";

  // The feed is already `cache()`d and is needed anyway for the header and
  // footer, so passing it into the aggregator costs nothing and saves the
  // worlds/links/legends reads from happening twice on one render.
  const [feedResult, chrome] = await Promise.all([
    safe("ocean feed", getHomeFeedForHydration),
    getChromeNav(lang),
  ]);
  if (feedResult.error) return <ContentUnavailable lang={lang} />;
  const feed = feedResult.data;
  const world = await getOceanWorld(lang, feed);

  const tintOf = (id: string) =>
    OCEAN_ZONES.find((zone) => zone.id === id)?.tint ?? "86 176 214";

  /*
   * Roughly how tall a band will render, for its skipped-paint placeholder
   * (see OceanZone). Modelled on the narrow viewport — two columns of ~300px
   * cards — because that is where `content-visibility` matters most and where
   * a bad guess is most visible, and rounded up: a placeholder slightly too
   * tall settles by shrinking, which reads far better than a scroll position
   * that jumps forward under the reader's thumb.
   */
  const bandHeight = (cards: number, extra = 0) =>
    360 + Math.ceil(cards / 2) * 300 + extra;

  /* ---------------------------------------------------------------- */
  /* Header figures                                                    */
  /* ---------------------------------------------------------------- */

  const dispatches = [
    ...world.articles,
    ...world.events,
    ...world.extinct,
    ...world.endangered,
  ];

  // Counted from what the page actually holds, never estimated — the same
  // rule the rest of the site applies to the numbers on a species file. A
  // stat with nothing behind it is dropped rather than shown as zero.
  const stats: OceanStat[] = [
    { id: "legends", value: world.legends.length, label: o.stats.legends },
    { id: "species", value: world.species.length, label: o.stats.species },
    { id: "records", value: dispatches.length, label: o.stats.records },
    { id: "worlds", value: world.doorways.length, label: o.stats.worlds },
  ].filter((stat) => stat.value > 0);

  /* ---------------------------------------------------------------- */
  /* Chrome                                                            */
  /* ---------------------------------------------------------------- */

  // Only the bands that actually rendered get a mark, so the gauge can never
  // point at a section that is not on the page.
  const present = new Set<string>(["surface"]);
  if (world.legends.length > 0) present.add("sunlight");
  if (world.species.length > 0) present.add("twilight");
  if (world.duels.length > 0 || world.events.length > 0) present.add("midnight");
  if (world.extinct.length > 0 || world.endangered.length > 0) present.add("abyss");
  if (world.articles.length > 0) present.add("ascent");

  const marks = OCEAN_ZONES.filter((zone) => present.has(zone.id)).map((zone) => ({
    id: zone.id,
    label: zoneLabel(t, zone.id),
    depth: formatDepth(t, zone.depth, locale),
  }));

  /* ---------------------------------------------------------------- */
  /* Structured data                                                   */
  /* ---------------------------------------------------------------- */

  /*
   * One ItemList naming the real pages this hub points at, rather than naming
   * its own six bands. A list of in-page fragments would describe the layout;
   * a list of destinations describes what the hub is *for*, and is the reason
   * a section page like this earns its place in an index at all.
   */
  const items: ListingItem[] = [
    ...world.legends.map((legend) => ({
      name: legend.title,
      path: legend.href,
      image: legend.image,
    })),
    ...world.species.map((species) => ({
      name: species.name,
      path: animalPath(lang, species.slug),
      image: species.image,
    })),
    ...dispatches.map((post) => ({
      name: post.title,
      path: postPath(lang, post.content_kind, post.slug),
      image: post.media?.public_url ?? null,
    })),
  ].slice(0, JSONLD_ITEM_CAP);

  const graph = collectionPageGraph({
    lang,
    path: PATH,
    name: `${o.title} — ${o.eyebrow}`,
    description: clampDescription(o.description),
    trail: [{ name: o.title }],
    items,
  });

  /* ---------------------------------------------------------------- */

  const backdrop =
    world.legends.find((legend) => legend.featured)?.backdrop ??
    world.legends[0]?.backdrop ??
    null;

  const byClade = (clade: OceanSpecies["clade"]) =>
    world.species.filter((species) => species.clade === clade);

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={graph} />

      {/*
        `ocean-world` declares the section's palette and `ocean-deep` paints the
        water column over the whole scroll, so descending the page descends the
        gradient. Both are scoped to this element: nothing here leaks into the
        rest of the site's styling.
      */}
      <main className="ocean-world ocean-deep relative isolate flex-1">
        <DepthMeter marks={marks} label={o.depthMeterAria} />

        <OceanHero backdrop={backdrop} stats={stats} lang={lang} />

        {/* ---- 0–200 m: the legends ------------------------------------ */}
        {world.legends.length > 0 && (
          <OceanZone
            id="sunlight"
            tint={tintOf("sunlight")}
            eyebrow={o.legends.eyebrow}
            title={o.legends.title}
            lede={o.legends.lede}
            cta={<OceanLink href="/category/ocean" label={o.legends.cta} lang={lang} />}
            /* The band immediately under the hero can already be on screen on
               a short viewport, so it is the one band that does not defer. */
            deferPaint={false}
          >
            {/*
              A rail rather than a grid: nineteen posters in a grid is a wall,
              and the horizontal run is what makes them read as plates in an
              archive. Scroll-snap does all of it — no carousel script, no
              arrows to maintain, and the browser's own momentum, keyboard and
              trackpad handling for free. The negative margins let it bleed to
              the viewport edge while its items stay on the page gutter.
            */}
            {/* No `snap-x` utility here: `.ocean-rail` already declares
                `scroll-snap-type`, and two rules of equal specificity are
                settled by their order in the generated stylesheet rather than
                by anything visible at this call site. */}
            <ul className="ocean-rail -mx-[var(--page-gutter)] flex gap-4 overflow-x-auto px-[var(--page-gutter)] pb-4 md:-mx-[var(--page-gutter-lg)] md:gap-5 md:px-[var(--page-gutter-lg)]">
              {world.legends.map((legend) => (
                <li key={legend.id} className="flex">
                  <LegendTile item={legend} />
                </li>
              ))}
            </ul>

            {world.doorways.length > 0 && (
              <div className="mt-16">
                <h3 className="font-heading text-h3 font-black text-white">{o.worlds.title}</h3>
                <p className="mt-2.5 max-w-xl text-body leading-body text-neutral-400">
                  {o.worlds.lede}
                </p>
                <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {world.doorways.map((doorway) => (
                    <li key={doorway.id}>
                      <WorldDoorway world={doorway} lang={lang} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </OceanZone>
        )}

        {/* ---- 200–1,000 m: the species -------------------------------- */}
        {world.species.length > 0 ? (
          <OceanZone
            id="twilight"
            tint={tintOf("twilight")}
            eyebrow={o.species.eyebrow}
            title={o.species.title}
            lede={o.species.lede}
            cta={<OceanLink href="/animals" label={o.species.cta} lang={lang} />}
            /* Seven sub-headings on top of the grid itself. */
            intrinsicHeight={bandHeight(world.species.length, OCEAN_CLADES.length * 90)}
          >
            {/*
              Grouped by clade rather than listed alphabetically. Thirty-nine
              portraits in one run is an inventory; seven named groups of four
              to seven is a place with inhabitants, and it is also how a reader
              actually looks for an animal — they know they want a shark before
              they know which one.
            */}
            <div className="space-y-12">
              {OCEAN_CLADES.map((clade) => {
                const members = byClade(clade);
                if (members.length === 0) return null;

                return (
                  <section key={clade} aria-labelledby={`clade-${clade}`}>
                    <div className="mb-5 flex items-baseline gap-3">
                      <h3
                        id={`clade-${clade}`}
                        className="font-heading text-[1.3rem] font-black text-white"
                      >
                        {o.species.clades[clade]}
                      </h3>
                      <span
                        dir="ltr"
                        className="ocean-gauge rounded-full px-2.5 py-0.5 text-nano font-bold tabular-nums"
                      >
                        {members.length.toLocaleString(locale)}
                      </span>
                      <span aria-hidden="true" className="ocean-rule h-px flex-1 opacity-45" />
                    </div>

                    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                      {members.map((species) => (
                        <li key={species.id} className="flex">
                          <div className="flex w-full">
                            <SpeciesCard species={species} lang={lang} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </OceanZone>
        ) : (
          <OceanZone
            id="twilight"
            tint={tintOf("twilight")}
            eyebrow={o.species.eyebrow}
            title={o.species.title}
          >
            <EmptyNotice>{o.species.empty}</EmptyNotice>
          </OceanZone>
        )}

        {/* ---- 1,000–4,000 m: confrontations and the record ------------ */}
        {(world.duels.length > 0 || world.events.length > 0) && (
          <OceanZone
            id="midnight"
            tint={tintOf("midnight")}
            eyebrow={o.duels.eyebrow}
            title={o.duels.title}
            lede={o.duels.lede}
            cta={
              world.duels.length > 0 ? (
                <OceanLink href="/compare" label={o.duels.cta} lang={lang} />
              ) : undefined
            }
            intrinsicHeight={bandHeight(world.duels.length + world.events.length, 140)}
          >
            {world.duels.length > 0 && (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {world.duels.map((duel) => (
                  <li key={duel.id} className="flex">
                    <div className="flex w-full">
                      <DuelCard duel={duel} lang={lang} />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {world.events.length > 0 && (
              <div className={world.duels.length > 0 ? "mt-16" : ""}>
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-heading text-h3 font-black text-white">
                      {o.events.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-body leading-body text-neutral-400">
                      {o.events.lede}
                    </p>
                  </div>
                  <OceanLink href="/events" label={o.events.cta} lang={lang} />
                </div>

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {world.events.map((post) => (
                    <li key={post.id} className="flex">
                      <div className="flex w-full">
                        <DispatchCard post={post} lang={lang} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </OceanZone>
        )}

        {/* ---- 4,000 m and below: what is gone ------------------------- */}
        {(world.extinct.length > 0 || world.endangered.length > 0) && (
          <OceanZone
            id="abyss"
            tint={tintOf("abyss")}
            eyebrow={o.abyss.eyebrow}
            title={o.abyss.title}
            lede={o.abyss.lede}
            intrinsicHeight={bandHeight(world.extinct.length + world.endangered.length, 120)}
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
              {world.extinct.length > 0 && (
                <section aria-labelledby="abyss-extinct">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="abyss-extinct"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {o.abyss.extinctHeading}
                    </h3>
                    <OceanLink href="/extinct" label={o.abyss.extinctCta} lang={lang} />
                  </div>
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {world.extinct.map((post) => (
                      <li key={post.id} className="flex">
                        <div className="flex w-full">
                          {/* Desaturated and dated-suppressed — see DispatchCard. */}
                          <DispatchCard post={post} lang={lang} tone="abyss" />
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {world.endangered.length > 0 && (
                <section aria-labelledby="abyss-endangered">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="abyss-endangered"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {o.abyss.endangeredHeading}
                    </h3>
                    <OceanLink href="/endangered" label={o.abyss.endangeredCta} lang={lang} />
                  </div>
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {world.endangered.map((post) => (
                      <li key={post.id} className="flex">
                        <div className="flex w-full">
                          <DispatchCard post={post} lang={lang} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </OceanZone>
        )}

        {/* ---- back to the surface: the reading ------------------------ */}
        {world.articles.length > 0 && (
          <OceanZone
            id="ascent"
            tint={tintOf("ascent")}
            eyebrow={o.dispatches.eyebrow}
            title={o.dispatches.title}
            lede={o.dispatches.lede}
            cta={<OceanLink href="/blog" label={o.dispatches.cta} lang={lang} />}
            intrinsicHeight={bandHeight(world.articles.length)}
          >
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {world.articles.map((post) => (
                <li key={post.id} className="flex">
                  <div className="flex w-full">
                    <DispatchCard post={post} lang={lang} />
                  </div>
                </li>
              ))}
            </ul>
          </OceanZone>
        )}

        {/* A reader who reaches the floor with nothing above them is looking
            at a failed render, not an empty section — say so rather than
            ending the page on silence. */}
        {world.legends.length === 0 &&
          world.species.length === 0 &&
          dispatches.length === 0 && (
            <div className="page-container pb-24">
              <EmptyNotice>{o.sectionUnavailable}</EmptyNotice>
            </div>
          )}
      </main>
    </LegalPageShell>
  );
}
