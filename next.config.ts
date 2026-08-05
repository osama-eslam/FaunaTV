import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
