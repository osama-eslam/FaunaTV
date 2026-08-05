"use client";

import { useEffect, useRef, type RefObject } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./useAuth";

/**
 * Fire-and-forget activity logging for the profile page's stats. No-ops
 * while logged out. The unique(user_id, <content>_id) constraint on each
 * table (see supabase/migrations/20260804_add_user_auth_and_activity.sql)
 * makes repeat visits a harmless no-op upsert; the loggedRef guard on top of
 * that just avoids firing a redundant network call within the same mount.
 */

function upsertOnce(
  table: "legend_views" | "chapter_reads" | "video_watches",
  column: "legend_id" | "chapter_id" | "video_id",
  userId: string,
  contentId: string
) {
  void supabase
    .from(table)
    .upsert({ user_id: userId, [column]: contentId }, { onConflict: `user_id,${column}`, ignoreDuplicates: true });
}

/** Logs a legend as viewed once its page data is ready. */
export function useTrackLegendView(legendId: string | null | undefined) {
  const { user } = useAuth();
  const loggedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!user || !legendId || loggedRef.current === legendId) return;
    loggedRef.current = legendId;
    upsertOnce("legend_views", "legend_id", user.id, legendId);
  }, [user, legendId]);
}

/** Logs a video as watched once it becomes the active/loaded video in the theatre. */
export function useTrackVideoWatch(videoId: string | null | undefined) {
  const { user } = useAuth();
  const loggedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!user || !videoId || loggedRef.current === videoId) return;
    loggedRef.current = videoId;
    upsertOnce("video_watches", "video_id", user.id, videoId);
  }, [user, videoId]);
}

/** Logs a chapter as read the moment it scrolls into view — reads the same node the caller's own useReveal() ref already attached to. */
export function useTrackChapterRead(
  chapterId: string,
  nodeRef: RefObject<HTMLElement | null>
) {
  const { user } = useAuth();
  const loggedRef = useRef(false);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node || !user || loggedRef.current) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        loggedRef.current = true;
        observer.disconnect();
        upsertOnce("chapter_reads", "chapter_id", user.id, chapterId);
      },
      { rootMargin: "0px 0px -20% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [user, chapterId, nodeRef]);
}
