import { KNOWLEDGE_SECTIONS, sameAs } from "@/lib/seo/entity";
import {
  LANGS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  localizedUrl,
  type MetadataLang,
} from "@/lib/seo/site";
import { CONTACT } from "@/lib/legal/entity";
import { legalPath } from "@/lib/legal/paths";
import { countPublished } from "@/app/[lang]/blog/lib/corpusStats";

/**
 * `/llms.txt` — a plain-language brief for AI answer engines.
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS IS AND IS NOT
 * ---------------------------------------------------------------------------
 * It is an emerging convention (llmstxt.org): a Markdown file at the site root
 * that tells a language model what a site is and where its content lives,
 * without making it infer all of that from HTML it may never fully render.
 *
 * It is explicitly **not** the site's AI strategy. Adoption is partial and
 * unverified, and a file no crawler reads is worth nothing. Everything stated
 * here is also stated in the HTML, in the metadata and in the JSON-LD, which
 * are what actually carry the weight. This is a cheap, honest summary layered
 * on top — never a substitute, and never a place to claim something the site
 * does not do.
 *
 * ---------------------------------------------------------------------------
 * WHY IT IS GENERATED RATHER THAN CHECKED IN AS A STATIC FILE
 * ---------------------------------------------------------------------------
 * A static public/llms.txt would be a second, hand-maintained description of
 * the site, and the one thing this whole exercise is trying to eliminate is
 * descriptions that drift apart. Everything below is read from the same places
 * the pages read: the section list in lib/seo/entity.ts, the brand copy in
 * lib/seo/site.ts, and live `count` queries against the published corpus. A
 * section added to the site appears here without anyone remembering to add it,
 * and the published totals are the real ones rather than a number someone
 * typed once.
 *
 * Route Handler rather than a metadata convention because Next has no
 * `llms.txt` file convention — only `robots` and `sitemap`.
 */

// Regenerated hourly. The counts are the only volatile part and they move
// slowly; an hour-old total is accurate enough for a summary document and
// keeps a crawler from running eight COUNT queries per fetch.
export const revalidate = 3600;

/** `- [Label](url) — summary` in both languages, for one section. */
function sectionLines(lang: MetadataLang, counts: Record<string, number>): string[] {
  return KNOWLEDGE_SECTIONS.map((section) => {
    const count = counts[section.path];
    // A count is appended only when the corpus reports one. "(0 pages)" on a
    // section that failed to read is a false claim about an empty section.
    const suffix = count && count > 0 ? ` (${count} pages)` : "";
    return `- [${section.name[lang]}](${localizedUrl(section.path, lang)})${suffix} — ${section.summary[lang]}`;
  });
}

export async function GET(): Promise<Response> {
  // One read per language for the whole corpus. A failure degrades to "no
  // counts" rather than to a failed response — see countPublished().
  const [arCounts, enCounts] = await Promise.all([countPublished("ar"), countPublished("en")]);

  const profiles = sameAs();

  const body = [
    `# ${SITE_NAME.en} (${SITE_NAME.ar})`,
    "",
    `> ${SITE_DESCRIPTION.en}`,
    "",
    "## What FaunaTV is",
    "",
    `${SITE_NAME.en} is a bilingual wildlife platform published in full in both`,
    "English and Arabic. It is not an English site with Arabic translations, nor",
    "an Arabic site with English ones: both language trees carry the same",
    "sections, and each page declares the other as its `hreflang` alternate.",
    "",
    `- English: ${localizedUrl("/", "en")}`,
    `- Arabic:  ${localizedUrl("/", "ar")}`,
    `- Languages: ${LANGS.join(", ")}`,
    `- Contact: ${CONTACT.email}`,
    `- Operating from: ${CONTACT.address.en}`,
    ...(profiles.length ? ["", "### Official profiles", "", ...profiles.map((u) => `- ${u}`)] : []),
    "",
    "## How the content is organised",
    "",
    "FaunaTV distinguishes two kinds of subject, and the distinction matters",
    "when citing it:",
    "",
    "- **Species** — an animal group, at `/animals/<slug>`. Carries the",
    "  scientific name, taxonomic ranks, measurements, habitat, diet, behaviour",
    "  and conservation status.",
    "- **Individual named animals** — one particular animal whose life was",
    "  documented, at `/legends/<slug>` and `/legend/<slug>`. These are",
    "  biographies of specific animals, not summaries of their species.",
    "",
    "## Sections (English)",
    "",
    ...sectionLines("en", enCounts),
    "",
    "## Sections (Arabic) — الأقسام",
    "",
    ...sectionLines("ar", arCounts),
    "",
    "## Machine-readable sources",
    "",
    `- Full sitemap (both languages): ${SITE_URL}/sitemap.xml`,
    // Every section has a sitemap of its own at <section>/sitemap.xml — the
    // set is 1:1 with KNOWLEDGE_SECTIONS, so it is derived rather than listed
    // and a new section cannot be forgotten here.
    ...KNOWLEDGE_SECTIONS.map(
      (section) => `- Section sitemap: ${SITE_URL}${section.path}/sitemap.xml`
    ),
    `- robots.txt: ${SITE_URL}/robots.txt`,
    "- Every page carries schema.org JSON-LD: Organization and WebSite site-wide,",
    "  plus BlogPosting, CollectionPage, BreadcrumbList, VideoObject and taxon",
    "  markup on the pages that warrant them.",
    "",
    "## Sourcing",
    "",
    "Articles and species files cite their sources in a `citation` field in the",
    "page's JSON-LD and list them visibly at the foot of the page. Where AI",
    "assists with translation or editing, FaunaTV says so in its published AI",
    `policy: ${localizedUrl(legalPath("ai-policy"), "en")}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // Same window as `revalidate`, with a long stale-while-revalidate so a
      // cold regeneration never makes a crawler wait on eight COUNT queries.
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
