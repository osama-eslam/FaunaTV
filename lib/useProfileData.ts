"use client";

import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, type LegendCategory } from "@/lib/supabase";
import { legendHref } from "@/lib/useHomeFeed";

export type ProfileRow = {
  id: string;
  full_name: string;
  date_of_birth: string | null;
  created_at: string;
};

export type ActivityItem = {
  id: string;
  at: string;
  label: string;
  href: string;
};

export type ProfileData = {
  user: User;
  profile: ProfileRow | null;
  stats: { legendsViewed: number; storiesRead: number; videosWatched: number };
  reading: ActivityItem[];
  watching: ActivityItem[];
};

type State =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "error"; message: string }
  | { status: "ready"; data: ProfileData };

type ChapterReadRow = {
  id: string;
  read_at: string;
  story_chapters: {
    title: string;
    legends: { name: string; slug: string; category: LegendCategory } | null;
  } | null;
};

type VideoWatchRow = {
  id: string;
  watched_at: string;
  legend_videos: {
    title: string;
    legends: { name: string; slug: string; category: LegendCategory } | null;
  } | null;
};

const ACTIVITY_LIMIT = 5;

async function fetchProfileData(user: User): Promise<State> {
  const [
    { data: profile },
    legendViewsCount,
    chapterReadsCount,
    videoWatchesCount,
    { data: reading },
    { data: watching },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("legend_views").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("chapter_reads").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("video_watches").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase
      .from("chapter_reads")
      .select("id, read_at, story_chapters(title, legends(name, slug, category))")
      .eq("user_id", user.id)
      .order("read_at", { ascending: false })
      .limit(ACTIVITY_LIMIT),
    supabase
      .from("video_watches")
      .select("id, watched_at, legend_videos(title, legends(name, slug, category))")
      .eq("user_id", user.id)
      .order("watched_at", { ascending: false })
      .limit(ACTIVITY_LIMIT),
  ]);

  const readingRows = (reading ?? []) as unknown as ChapterReadRow[];
  const watchingRows = (watching ?? []) as unknown as VideoWatchRow[];

  return {
    status: "ready",
    data: {
      user,
      profile: (profile as ProfileRow) ?? null,
      stats: {
        legendsViewed: legendViewsCount.count ?? 0,
        storiesRead: chapterReadsCount.count ?? 0,
        videosWatched: videoWatchesCount.count ?? 0,
      },
      reading: readingRows
        .filter((row) => row.story_chapters?.legends)
        .map((row) => ({
          id: row.id,
          at: row.read_at,
          label: `${row.story_chapters!.legends!.name} — ${row.story_chapters!.title}`,
          href: legendHref(row.story_chapters!.legends!),
        })),
      watching: watchingRows
        .filter((row) => row.legend_videos?.legends)
        .map((row) => ({
          id: row.id,
          at: row.watched_at,
          label: `${row.legend_videos!.legends!.name} — ${row.legend_videos!.title}`,
          href: legendHref(row.legend_videos!.legends!),
        })),
    },
  };
}

/** No synchronous setState here — the first statement is always an await, so nothing runs before the caller's effect has already returned (keeps the react-hooks/set-state-in-effect rule happy). */
async function runFetch(onSettled: (state: State) => void) {
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    onSettled({ status: "signed-out" });
    return;
  }
  try {
    onSettled(await fetchProfileData(data.user));
  } catch (err) {
    onSettled({
      status: "error",
      message: err instanceof Error ? err.message : "Unexpected error.",
    });
  }
}

export function useProfileData() {
  const [state, setState] = useState<State>({ status: "loading" });

  const reload = useCallback(() => {
    setState({ status: "loading" });
    void runFetch(setState);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const onSettled = (next: State) => {
      if (!cancelled) setState(next);
    };

    void runFetch(onSettled);
    const { data: subscription } = supabase.auth.onAuthStateChange(() => void runFetch(onSettled));

    return () => {
      cancelled = true;
      subscription.subscription.unsubscribe();
    };
  }, []);

  return { state, reload };
}
