import "server-only";

import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import {
  LEGEND_VIDEO_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
} from "@/lib/legendColumns";
import type { LegendVideoRow, StoryChapterRow, TimelineRow } from "@/lib/supabase";
import type { RawLegendData } from "@/lib/useLegendData";
import { hasLegendAccess } from "./access";
import { getLegendPrice } from "./plans";
import type { PremiumAccess } from "./types";

/**
 * The single entry point every legend route uses to resolve premium state.
 *
 * It exists because there are two legend routes — /legend/[slug] and
 * /ocean/[id] — rendering the identical LegendScreen, and the premium gate was
 * wired into only one of them. LegendScreen defaults `access` to
 * `{ hasAccess: true }`, so the ocean route showed a premium legend's page
 * with four silently empty sections instead of the paywall: not a leak (RLS
 * had already withheld the rows) but a broken page, and exactly the kind of
 * divergence a shared helper prevents from recurring.
 *
 * ------------------------------------------------------------------
 * Why this also re-reads the content
 * ------------------------------------------------------------------
 * getLegendPageForHydration() fetches with a bare anon client that carries no
 * cookies — correct, because it lets free legends stay cacheable. But it means
 * RLS evaluates auth.uid() as NULL, so a *paying subscriber's* server-rendered
 * HTML contained none of the content they had paid for. The browser refetched
 * it a moment later under their real session, so the page worked; it just
 * arrived empty first and filled in after hydration.
 *
 * So when — and only when — the legend is premium and the viewer is entitled,
 * the three gated tables are re-read through the session-aware client and
 * merged in. Free legends take neither the access check nor this second read,
 * which keeps the ordinary path exactly as fast and as cacheable as it was.
 *
 * The re-read is still RLS-governed: it returns rows because the database
 * agrees this user may have them, not because this code decided so.
 */
export async function resolveLegendGate(
  pageData: RawLegendData,
  lang: "ar" | "en"
): Promise<{ access: PremiumAccess; pageData: RawLegendData }> {
  if (!pageData.legend.is_premium) {
    return { access: { hasAccess: true, legendPrice: null }, pageData };
  }

  const hasAccess = await hasLegendAccess(pageData.legend.id);

  if (!hasAccess) {
    // The lock needs a price to offer; nothing else about the page changes,
    // because the payload it would have shown is already empty.
    const legendPrice = await getLegendPrice(lang);
    return {
      access: {
        hasAccess: false,
        legendPrice: legendPrice
          ? {
              display: legendPrice.price.display,
              compareAtDisplay: legendPrice.compareAt?.display ?? null,
            }
          : null,
      },
      pageData,
    };
  }

  return {
    access: { hasAccess: true, legendPrice: null },
    pageData: await withEntitledPayload(pageData),
  };
}

/**
 * Re-reads the gated tables under the caller's own session and merges them in.
 *
 * Columns and ordering mirror getLegendPageForHydration() and
 * lib/useLegendData.ts exactly. That is load-bearing rather than tidy: the
 * client reuses this payload for its first render and rebuilds the related
 * rail from a seeded shuffle over these rows, so a row set differing even in
 * order would hydrate to different markup.
 *
 * A failed read degrades to whatever was already there — an entitled reader
 * briefly seeing the client fill the page in is a far better outcome than the
 * route throwing.
 */
async function withEntitledPayload(pageData: RawLegendData): Promise<RawLegendData> {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const legendId = pageData.legend.id;

    const [chaptersRes, timelineRes, videosRes] = await Promise.all([
      supabase
        .from("story_chapters")
        .select(STORY_CHAPTER_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_timelines")
        .select(TIMELINE_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_videos")
        .select(LEGEND_VIDEO_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
    ]);

    return {
      ...pageData,
      chapters: (chaptersRes.data ?? pageData.chapters) as StoryChapterRow[],
      timeline: (timelineRes.data ?? pageData.timeline) as TimelineRow[],
      videos: (videosRes.data ?? pageData.videos) as LegendVideoRow[],
    };
  } catch {
    return pageData;
  }
}
