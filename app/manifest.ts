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
    /**
     * Both entries are built by scripts/assets/build-logo-variants.mjs.
     *
     * The maskable one is its own file rather than the same icon twice. The
     * master artwork is 984x930, so the `512x512` this used to declare was
     * never true, and a maskable icon is cropped to the platform's launcher
     * shape — the shared file had no safe-zone margin and no opaque
     * background, so the monogram was clipped on a round launcher.
     *
     * Neither is named `/icon.png`, and that is deliberate: Next serves
     * app/icon.png (the favicon) from exactly that path, and a /public file of
     * the same name shadows it. See the note in lib/seo/entity.ts.
     */
    icons: [
      { src: "/icon-512.png", sizes: "512x484", type: "image/png", purpose: "any" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
