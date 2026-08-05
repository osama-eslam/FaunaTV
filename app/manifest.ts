import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "فاونا تيفي | أرشيف الأساطير البرية",
    short_name: "فاونا تيفي",
    description:
      "فاونا تيفي: منصة سينمائية توثّق القصص الحقيقية الكاملة لأعظم الأساطير البرية في العالم.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D0D0D",
    theme_color: "#0D0D0D",
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
