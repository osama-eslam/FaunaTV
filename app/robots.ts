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
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
