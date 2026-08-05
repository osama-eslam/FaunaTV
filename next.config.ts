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
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' gkxcuxdzlgabirqdfnbt.supabase.co cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' gkxcuxdzlgabirqdfnbt.supabase.co",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
