import type { NextConfig } from "next";

/**
 * The language served from unprefixed URLs. Deliberately a literal rather than
 * an import from lib/seo/site.ts: that module asserts NEXT_PUBLIC_SITE_URL is
 * present in production, and next.config.ts is evaluated early enough that
 * making the whole build depend on that assertion buys nothing.
 * Keep in sync with DEFAULT_LANG there.
 */
const DEFAULT_LANG = "ar";

const nextConfig: NextConfig = {
  experimental: {
    // Enables app/global-not-found.tsx. Required because the root layout sits
    // under a dynamic segment (app/[lang]/layout.tsx), which is one of the two
    // structures the Next.js docs name for this flag — without it, 404s render
    // a bare shell with no <html lang>, no styling and no way back into the
    // site. Still experimental in 16.2; if it is ever dropped, deleting this
    // flag and global-not-found.tsx restores that bare shell, nothing worse.
    globalNotFound: true,
  },

  images: {
    // Next.js 16 requires every `quality` used in the app to be allowlisted.
    // 30 is the deliberately low-fidelity source behind the ambient layer,
    // which is upscaled and dimmed to ~19% opacity — detail there is wasted
    // bytes. 75 remains the default for real artwork.
    qualities: [30, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gkxcuxdzlgabirqdfnbt.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        port: "",
        pathname: "/vi/**",
      },
    ],
  },

  /**
   * Arabic is the default language and keeps the unprefixed URLs that every
   * canonical tag, the sitemap and every already-shared link point at. All
   * pages now live under app/[lang]/ (the arrangement the Next.js i18n guide
   * prescribes, and the only way the root layout can put a real `lang`/`dir`
   * on <html>), so an unprefixed request is rewritten onto the `ar` tree
   * internally. The address bar never changes.
   *
   * `afterFiles` specifically: it runs after real files and static routes
   * (/robots.txt, /sitemap.xml, /icon.png, /api/*, /super-admin) but BEFORE
   * dynamic routes. That ordering is load-bearing — in `fallback` this would
   * run too late and `/login` would first match the one-segment `/[lang]`
   * route with lang="login" and 404.
   */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${DEFAULT_LANG}` },
        {
          // Everything except an existing language prefix and the route trees
          // that live outside app/[lang]. `en$|en/` rather than a bare `en`
          // so a legitimate path like /english-stuff is still rewritten.
          //
          // Deliberately does NOT exclude file-looking paths. Excluding them
          // sounds like an optimisation — keep /favicon.ico out of the React
          // tree — but it does the opposite: an excluded path matches no route
          // at all and Next answers it from its bare error shell, which pulls
          // the whole client bundle (~267KB) instead of the ~15KB branded 404
          // this tree renders. Real files (/robots.txt, /icon.png, /videos/*)
          // never reach this rule anyway; `afterFiles` runs after the
          // filesystem, which is what makes the broad pattern safe.
          source:
            "/:path((?!en$|en/|ar$|ar/|api/|super-admin$|super-admin/|_next/).*)",
          destination: `/${DEFAULT_LANG}/:path`,
        },
      ],
      fallback: [],
    };
  },

  /**
   * `/ar/...` renders identical content to the unprefixed URL, so leaving it
   * reachable published a second, crawlable copy of the entire Arabic site.
   * A permanent redirect folds any link or index entry back onto the
   * canonical URL instead.
   */
  async redirects() {
    return [
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // `frame-src` must be listed explicitly: with no frame-src, CSP
            // falls back to `default-src 'self'`, which refuses every
            // cross-origin frame — Chrome then replaces the documentary
            // player with its "This content is blocked" page. youtube.com is
            // allowed alongside youtube-nocookie.com because the privacy
            // player hands off to it for some playback paths.
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' gkxcuxdzlgabirqdfnbt.supabase.co cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' gkxcuxdzlgabirqdfnbt.supabase.co; frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
