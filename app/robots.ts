import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Only paths that must never be *fetched* belong here. The auth and
      // profile screens are deliberately absent: they carry `noindex` instead
      // (see lib/seo/utilityPage.ts), and a crawler has to be allowed to
      // fetch a page in order to read that tag at all — disallowing them here
      // would leave them eligible for a URL-only listing forever.
      disallow: ["/super-admin", "/api"],
    },
    // Eight sitemaps, with /sitemap.xml first as the unified superset: it
    // carries every static page, section index, category hub, legend, world
    // and the full knowledge-project corpus (blog, events, extinct animals,
    // endangered animals, legends, animals, comparisons, tags) in both
    // languages. The seven section sitemaps that follow are the same URLs
    // grouped by corpus, kept so a CMS team can still submit and report on
    // each knowledge section on its own schedule.
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/blog/sitemap.xml`,
      `${SITE_URL}/animals/sitemap.xml`,
      `${SITE_URL}/compare/sitemap.xml`,
      `${SITE_URL}/events/sitemap.xml`,
      `${SITE_URL}/legends/sitemap.xml`,
      `${SITE_URL}/extinct/sitemap.xml`,
      `${SITE_URL}/endangered/sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
