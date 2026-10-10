/**
 * FaunaTV's machine-readable identity — the one place that answers
 * "what is this thing?" for Google, Bing and every AI answer engine.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS MODULE EXISTS
 * ---------------------------------------------------------------------------
 * The site's entity signals used to be scattered and, worse, mutually
 * contradictory:
 *
 *   - `Organization.url` was always `SITE_URL` — the ARABIC home page — even
 *     in the graph emitted on an English page, so an English URL told a
 *     crawler that the organisation behind it lives at an Arabic address.
 *   - `WebSite.inLanguage` was a single scalar that followed the current page,
 *     so no document anywhere on the site ever stated that FaunaTV publishes
 *     in two languages. Only `app/[lang]/contact/page.tsx` mentioned both, and
 *     it attached them to a contact point rather than to the site.
 *   - Two different language trees shared ONE `WebSite` `@id`, so the same
 *     identifier described an Arabic site on one page and an English site on
 *     the next.
 *   - `buildJsonLd()` in the blog layer emitted its own anonymous
 *     `Organization` for `author`/`publisher` instead of referencing the
 *     site-wide node, which fragments one publisher into thousands of
 *     disconnected copies.
 *
 * Everything that describes the entity now comes from here, so those four
 * cannot drift apart again.
 *
 * ---------------------------------------------------------------------------
 * THE SHAPE, AND WHY
 * ---------------------------------------------------------------------------
 * One Organization, two WebSites:
 *
 *   Organization  @id <site>/#organization   — the publisher. One entity with
 *                                              two names, an Arabic and an
 *                                              English description, and the
 *                                              languages it actually works in.
 *   WebSite (ar)  @id <site>/#website        — the Arabic property.
 *   WebSite (en)  @id <site>/en#website      — the English property.
 *
 * Two WebSite nodes rather than one is the load-bearing decision. It is what
 * lets each tree carry its own `inLanguage`, its own `url` and its own name
 * WITHOUT two pages disagreeing about what a single `@id` means, and it lets
 * the pair be tied together with `workTranslation` / `translationOfWork` —
 * schema.org's own way of saying "these are the same work in two languages".
 * That relationship is the single most explicit bilingual statement the
 * vocabulary offers, and the site previously made none.
 *
 * The Arabic `@id` is deliberately unchanged (`<site>/#website`). Every
 * article, listing and legend page in the codebase already references it via
 * `isPartOf`, and renaming it would orphan all of them at once.
 */

import { legalPath } from "@/lib/legal/paths";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  LANGS,
  localizedUrl,
  type MetadataLang,
} from "./site";

/* -------------------------------------------------------------------------- */
/* Stable node identifiers                                                     */
/* -------------------------------------------------------------------------- */

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * The `@id` of one language tree's WebSite node.
 *
 * Arabic keeps `<site>/#website` — the identifier every existing `isPartOf`
 * on the site already points at.
 */
export function websiteId(lang: MetadataLang): string {
  return lang === "en" ? `${SITE_URL}/en#website` : `${SITE_URL}/#website`;
}

/* -------------------------------------------------------------------------- */
/* Verified external properties                                                */
/* -------------------------------------------------------------------------- */

/**
 * `sameAs` — the profiles that prove this entity is the same entity elsewhere.
 *
 * **Read this before adding anything.** `sameAs` is the strongest
 * entity-disambiguation signal in the vocabulary precisely because it is
 * checkable: a search engine fetches each URL and looks for the link back. A
 * profile that does not exist, or that does not visibly belong to FaunaTV, is
 * not a neutral extra — it is a contradiction that devalues every other claim
 * in the graph, and it is exactly the kind of fabricated signal that gets a
 * site's structured data ignored wholesale.
 *
 * So this list is **empty by default and populated from the environment**,
 * never from a guess. At the time of writing FaunaTV publishes no social
 * profile: the four icons in the footer are `<button>` placeholders labelled
 * "coming soon" (see components/layout/Footer.tsx), so there was nothing
 * truthful to put here. A TikTok verification file does sit in `public/`, but
 * a verification token is not a profile URL and cannot be turned into one.
 *
 * To add profiles, set `NEXT_PUBLIC_SITE_SAME_AS` to a comma-separated list of
 * absolute URLs you control and that link back to faunatv.com:
 *
 *   NEXT_PUBLIC_SITE_SAME_AS=https://www.youtube.com/@faunatv,https://www.tiktok.com/@faunatv
 *
 * Anything that is not a well-formed absolute http(s) URL is dropped rather
 * than emitted, so a typo degrades to a missing profile instead of a broken
 * graph.
 */
export function sameAs(): string[] {
  const raw = process.env.NEXT_PUBLIC_SITE_SAME_AS;
  if (!raw) return [];

  const urls: string[] = [];
  for (const candidate of raw.split(",")) {
    const trimmed = candidate.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        urls.push(parsed.toString());
      }
    } catch {
      // Not a URL. Dropped in silence: a malformed sameAs is worse than none,
      // and a build should not fail over a misconfigured optional signal.
    }
  }
  return [...new Set(urls)];
}

/* -------------------------------------------------------------------------- */
/* What FaunaTV actually publishes                                             */
/* -------------------------------------------------------------------------- */

/**
 * The knowledge sections that genuinely exist on the site, each with the route
 * it is served at.
 *
 * This is the list an AI answer engine reads to work out what FaunaTV covers,
 * and it is also what `/llms.txt` is built from. Every entry corresponds to a
 * real route under `app/[lang]/` with a real corpus behind it — nothing here
 * is aspirational. Adding a section means adding a route first.
 *
 * Kept as data rather than prose so the sitemap listing, the llms.txt body and
 * the `Organization.knowsAbout` claim can never describe different sites.
 */
export const KNOWLEDGE_SECTIONS = [
  {
    path: "/animals",
    name: { ar: "موسوعة الحيوانات", en: "Animal encyclopedia" },
    summary: {
      ar: "ملفات الأنواع: الاسم العلمي والتصنيف والقياسات والموطن والغذاء والسلوك وحالة الحفظ.",
      en: "Species profiles: scientific name, taxonomy, measurements, habitat, diet, behaviour and conservation status.",
    },
  },
  {
    path: "/legends",
    name: { ar: "أساطير البرية", en: "Wildlife legends" },
    summary: {
      ar: "سير حيوانات بعينها عُرفت بالاسم ووُثّقت حياتها — لا ملخّصات عن الأنواع.",
      en: "Biographies of individual, named wild animals whose lives were documented — not species summaries.",
    },
  },
  {
    path: "/compare",
    name: { ar: "مقارنات الحيوانات", en: "Animal comparisons" },
    summary: {
      ar: "مقارنات مباشرة بين نوعين: الفروق الجوهرية وأوجه الشبه والأرقام جنبًا إلى جنب.",
      en: "Head-to-head comparisons of two species: key differences, similarities and the numbers side by side.",
    },
  },
  {
    path: "/events",
    name: { ar: "أحداث الحياة البرية", en: "Wildlife events" },
    summary: {
      ar: "أحداث موثّقة في عالم الحيوان بتواريخها ومواقعها وخطها الزمني.",
      en: "Documented events in the animal world, with their dates, locations and timelines.",
    },
  },
  {
    path: "/endangered",
    name: { ar: "حيوانات مهددة بالانقراض", en: "Endangered animals" },
    summary: {
      ar: "الأنواع المهددة: حجم التهديد وأسبابه وما يجري لحمايتها.",
      en: "Threatened species: the scale of the threat, its causes, and the work being done to counter it.",
    },
  },
  {
    path: "/extinct",
    name: { ar: "حيوانات منقرضة", en: "Extinct animals" },
    summary: {
      ar: "أنواع اختفت من الأرض: متى انقرضت وكيف ولماذا.",
      en: "Species lost from the Earth: when they went extinct, how, and why.",
    },
  },
  {
    path: "/blog",
    name: { ar: "مقالات الحياة البرية", en: "Wildlife articles" },
    summary: {
      ar: "مقالات طويلة عن سلوك الحيوان والافتراس والبيئة والحفاظ على الأنواع.",
      en: "Long-form articles on animal behaviour, predation, ecology and conservation.",
    },
  },
] as const;

/**
 * Subjects FaunaTV genuinely covers, for `Organization.knowsAbout`.
 *
 * Deliberately broad topical statements rather than a keyword list — the
 * property means "this entity has expertise in these subjects", and stuffing
 * it with query strings is the structured-data equivalent of a keyword meta
 * tag: ignored at best, treated as a spam signal at worst.
 */
export const KNOWS_ABOUT = {
  ar: [
    "الحياة البرية",
    "الأفلام الوثائقية عن الحيوانات",
    "علم الحيوان",
    "الحيوانات المفترسة",
    "الأنواع المهددة بالانقراض",
    "الحفاظ على الحياة البرية",
    "سلوك الحيوان",
  ],
  en: [
    "Wildlife",
    "Wildlife documentaries",
    "Zoology",
    "Predators",
    "Endangered species",
    "Wildlife conservation",
    "Animal behaviour",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* The nodes                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * The publisher. One entity, emitted identically on every page of both trees.
 *
 * `name` follows the page's language and `alternateName` carries the other, so
 * an English page names the organisation in English while still declaring that
 * the Arabic name refers to the same entity. `url` stays the apex — the
 * organisation's home is the site as a whole, and that is the one property
 * here that is genuinely language-neutral.
 *
 * `availableLanguage` and `knowsLanguage` are the explicit bilingual claim, in
 * the two properties consumers actually read for it.
 */
export function organizationNode(lang: MetadataLang): Record<string, unknown> {
  const other: MetadataLang = lang === "ar" ? "en" : "ar";
  const profiles = sameAs();

  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME[lang],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[lang],
    url: SITE_URL,
    // Both language homes, declared as properties of the one organisation.
    // This is what stops `/en` reading as a sub-section of an Arabic site.
    mainEntityOfPage: LANGS.map((l) => localizedUrl("/", l)),
    /**
     * `/icon-512.png`, not `/icon.png`.
     *
     * `/icon.png` is Next's own route for app/icon.png — the favicon — and a
     * file of the same name in /public shadows it, so whichever artwork sat in
     * public/ was what every browser downloaded as the tab icon. It was a
     * 984x930, 1.7MB export: a megabyte and a half fetched on every page load
     * of the site to be drawn at 16 pixels. Naming the publisher logo
     * separately is what keeps the two apart, so the favicon route serves the
     * small icon Next generates and this node still points at a full-size one.
     */
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/icon-512.png`,
      contentUrl: `${SITE_URL}/icon-512.png`,
      caption: SITE_NAME[lang],
    },
    // Referenced by every Article's `publisher`; Google reads the publisher's
    // logo for article results and finds nothing when it is only on the
    // Organization node under a different `@id`.
    image: { "@id": `${SITE_URL}/#logo` },
    availableLanguage: [...LANGS],
    knowsLanguage: [...LANGS],
    knowsAbout: [...KNOWS_ABOUT[lang]],
    // Omitted entirely when nothing is configured. An empty `sameAs: []` is a
    // claim that the entity has no external presence, which is not the same
    // statement as making no claim at all.
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
}

/**
 * One language tree's WebSite node.
 *
 * `workTranslation` / `translationOfWork` are what make the pair legible as
 * one bilingual property rather than two unrelated sites. Arabic is the
 * original — it is the unprefixed tree and the language the corpus is authored
 * in first — so Arabic declares `workTranslation: en` and English declares
 * `translationOfWork: ar`, which is the direction schema.org defines.
 */
export function websiteNode(lang: MetadataLang): Record<string, unknown> {
  const other: MetadataLang = lang === "ar" ? "en" : "ar";

  return {
    "@type": "WebSite",
    "@id": websiteId(lang),
    name: SITE_NAME[lang],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[lang],
    url: localizedUrl("/", lang),
    inLanguage: lang,
    publisher: { "@id": ORGANIZATION_ID },
    copyrightHolder: { "@id": ORGANIZATION_ID },
    ...(lang === "ar"
      ? { workTranslation: { "@id": websiteId("en") } }
      : { translationOfWork: { "@id": websiteId("ar") } }),
  };
}

/* -------------------------------------------------------------------------- */
/* Ownership, creator and licence metadata                                     */
/* -------------------------------------------------------------------------- */

/**
 * The copyright notice emitted on every page, in the reader's language.
 *
 * The year is read at render time rather than frozen into a string literal: a
 * notice still reading "2026" in 2027 is a factual error in the one property
 * whose entire job is to state a fact about ownership. The rest of the sentence
 * is brand copy, so it is built from SITE_NAME rather than retyped.
 */
export function copyrightNotice(lang: MetadataLang): string {
  const year = new Date().getFullYear();
  return lang === "ar"
    ? `© ${year} ${SITE_NAME.ar}. جميع الحقوق محفوظة.`
    : `© ${year} ${SITE_NAME.en}. All rights reserved.`;
}

/**
 * The licence a reader is granted over the content, and where they ask for one
 * that goes beyond it.
 *
 * Both point at a real legal document — the site's own policy on who owns what
 * and what a reader may do with it, and that document's licensing-request
 * section (`/legal/copyright#licensing`) — never at a placeholder. `license`
 * expects a URL to the licence itself, which is exactly what these are; the
 * `#licensing` fragment keeps `acquireLicensePage` a distinct, directly
 * actionable destination rather than a second copy of the same page.
 */
export const LICENSE_PATH = legalPath("copyright");
export const ACQUIRE_LICENSE_PATH = `${legalPath("copyright")}#licensing`;

/**
 * The creator / copyright / licence block shared by every `CreativeWork` node
 * on the site — articles, blog posts, listing, world and legal pages, the home
 * page.
 *
 * Centralised because a consumer reads these against each other: a site whose
 * article names one creator and whose listing names another has no answer at
 * all. Emitting them from one function is what stops them diverging, and it is
 * where the `@id` reference to the single Organization node belongs — for the
 * same reason `publisher` is a reference and not a fresh anonymous Organisation
 * on every page.
 *
 * `creator` carries the organisation's name and URL inline as well as its
 * `@id`, so a consumer that does not resolve references across blocks still
 * learns who made the page.
 */
export function contentRights(lang: MetadataLang): Record<string, unknown> {
  return {
    creator: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME[lang],
      url: SITE_URL,
    },
    copyrightHolder: { "@id": ORGANIZATION_ID },
    copyrightNotice: copyrightNotice(lang),
    license: localizedUrl(LICENSE_PATH, lang),
    acquireLicensePage: localizedUrl(ACQUIRE_LICENSE_PATH, lang),
  };
}

/**
 * The licence block for an `ImageObject` — the per-image half of the same
 * metadata.
 *
 * It is deliberately separate from `contentRights()` because an image's rights
 * are not the page's. `featured_image_id` rows carry the licence the image is
 * actually published under (`license_url`) and the page that documents its
 * reuse (`source_page`), and Wikimedia Commons content is reusable only under
 * that specific licence — stamping the site's own terms onto it would be a
 * false statement about a work the site does not own.
 *
 * So each field prefers the image's own recorded value and only falls back to
 * the site-wide licence when the row records none. `creator` is emitted only
 * when a photographer is actually recorded; a missing credit is left missing
 * rather than replaced with the publisher's name.
 */
export function imageRights(options: {
  lang: MetadataLang;
  /** The licence URL recorded for this exact image, when known. */
  licenseUrl?: string | null;
  /** The page documenting how this image may be acquired or reused. */
  sourcePage?: string | null;
  /** The photographer or rights holder, when the row records one. */
  author?: string | null;
}): Record<string, unknown> {
  const licenseUrl = options.licenseUrl?.trim() || null;
  const sourcePage = options.sourcePage?.trim() || null;
  const author = options.author?.trim() || null;
  return {
    license: licenseUrl ?? localizedUrl(LICENSE_PATH, options.lang),
    acquireLicensePage:
      sourcePage ?? localizedUrl(ACQUIRE_LICENSE_PATH, options.lang),
    ...(author ? { creator: { "@type": "Person", name: author } } : {}),
  };
}

/**
 * The site-wide graph emitted by the root layout on every page.
 *
 * Both WebSite nodes ship on both trees. That is deliberate and cheap (a few
 * hundred bytes): a crawler that only ever fetches Arabic URLs still learns
 * that an English property exists and where it lives, which is the discovery
 * problem hreflang alone was being asked to solve.
 *
 * No `SearchAction`/sitelinks-searchbox node. The site has no server-rendered
 * search route — `components/layout/SearchOverlay.tsx` is a client-side
 * overlay over already-loaded data with no URL of its own — and declaring a
 * search endpoint that cannot answer a GET is a fabricated capability.
 */
export function siteGraph(lang: MetadataLang): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(lang), websiteNode("ar"), websiteNode("en")],
  };
}
