import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/seo/site";

/**
 * Arabic, matching the default language served from `/`. `lang`/`dir` were
 * missing entirely, so an installed shortcut had no declared direction and
 * rendered its own name left-to-right.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${SITE_NAME.ar} | ${SITE_TAGLINE.ar}`,
    short_name: SITE_NAME.ar,
    description: SITE_DESCRIPTION.ar,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0D0D0D",
    theme_color: "#0D0D0D",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
