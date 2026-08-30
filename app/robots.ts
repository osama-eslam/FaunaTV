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
    // Six sitemaps, not one: the archive's (app/sitemap.ts), the blog's, the
    // animal encyclopedia's, the comparisons', the wildlife events', and the
    // wildlife legends'. Each is a separate corpus owned by the
    // CMS/knowledge-platform generators and grows on its own schedule, so
    // each is submitted and reported on separately.
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/blog/sitemap.xml`,
      `${SITE_URL}/animals/sitemap.xml`,
      `${SITE_URL}/compare/sitemap.xml`,
      `${SITE_URL}/events/sitemap.xml`,
      `${SITE_URL}/legends/sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
