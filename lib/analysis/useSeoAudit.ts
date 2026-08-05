"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export type SeoAudit = {
  totalLegends: number;
  missingDescription: number;
  missingCardImage: number;
  missingBackdropImage: number;
  totalWorlds: number;
  missingWorldCover: number;
  score: number;
};

type State = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: SeoAudit };

/**
 * A real, computed completeness audit — not a crawled/fabricated "SEO
 * score". Checks actual content-completeness fields that feed the
 * metadata/OG generation in lib/seo/legendMetadata.ts. A full crawler for
 * broken links / live structured-data validation is a documented future
 * recommendation, not built here.
 */
export function useSeoAudit() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    void Promise.all([
      supabase.from("legends").select("id, desc_text, card_image_url, backdrop_image_url"),
      supabase.from("worlds").select("id, cover_image_url"),
    ]).then(([legendsRes, worldsRes]) => {
      if (cancelled) return;
      const firstError = legendsRes.error ?? worldsRes.error;
      if (firstError) {
        setState({ status: "error", message: firstError.message });
        return;
      }

      const legends = (legendsRes.data ?? []) as {
        desc_text: string | null;
        card_image_url: string | null;
        backdrop_image_url: string | null;
      }[];
      const worlds = (worldsRes.data ?? []) as { cover_image_url: string | null }[];

      const missingDescription = legends.filter((l) => !l.desc_text?.trim()).length;
      const missingCardImage = legends.filter((l) => !l.card_image_url?.trim()).length;
      const missingBackdropImage = legends.filter((l) => !l.backdrop_image_url?.trim()).length;
      const missingWorldCover = worlds.filter((w) => !w.cover_image_url?.trim()).length;

      const totalChecks = legends.length * 3 + worlds.length;
      const failedChecks = missingDescription + missingCardImage + missingBackdropImage + missingWorldCover;
      const score = totalChecks > 0 ? Math.round(((totalChecks - failedChecks) / totalChecks) * 100) : 100;

      setState({
        status: "ready",
        data: {
          totalLegends: legends.length,
          missingDescription,
          missingCardImage,
          missingBackdropImage,
          totalWorlds: worlds.length,
          missingWorldCover,
          score,
        },
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
