"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { useAdminPermissions } from "./PermissionsProvider";
import type { Permission } from "@/lib/permissions/definitions";

// The exact curve behind --ease-cine — framer-motion needs a JS cubic-bezier
// array, not the CSS custom property (same convention used elsewhere, e.g.
// LegendVideoTheatre.tsx).
const EASE_CINE: [number, number, number, number] = [0.16, 1, 0.3, 1];
import {
  supabase,
  type LegendInsert,
  type LegendRow,
  type LegendVideoInsert,
  type LegendVideoRow,
  type StoryChapterInsert,
  type StoryChapterRow,
  type TimelineInsert,
  type TimelineRow,
  type WorldInsert,
  type WorldRow,
} from "@/lib/supabase";
import { useAdminCollection } from "@/lib/useAdminCollection";
import { useLegendWorldLinks } from "@/lib/useLegendWorldLinks";
import LegendsTab from "./LegendsTab";
import VideosTab from "./VideosTab";
import StoryTab from "./StoryTab";
import TimelineTab from "./TimelineTab";

/**
 * `requires` lists the permissions that can open a tab — holding any ONE is
 * enough. can_manage_localization appears on every content tab because a
 * translator edits the `_en` columns of these same records; that mirrors the
 * UPDATE policies in
 * supabase/migrations/20260806_enforce_admin_permissions_rls.sql, so a tab is
 * never offered that the database would then refuse to save.
 */
const TABS: { id: string; label: string; requires: Permission[] }[] = [
  {
    id: "legends",
    label: "إدارة الأساطير",
    requires: [
      "can_upload_legends",
      "can_edit_legends",
      "can_delete_legends",
      "can_manage_worlds",
      "can_manage_localization",
    ],
  },
  {
    id: "videos",
    label: "مكتبة الفيديوهات",
    requires: ["can_upload_videos", "can_manage_localization"],
  },
  {
    id: "story",
    label: "الفصول الروائية",
    requires: ["can_edit_stories", "can_manage_localization"],
  },
  {
    id: "timeline",
    label: "الخط الزمني",
    requires: ["can_edit_timelines", "can_manage_localization"],
  },
];

type TabId = string;

const NAME_ORDER = { column: "name", ascending: true } as const;
const DISPLAY_ORDER = { column: "display_order", ascending: true } as const;

export default function AdminDashboard() {
  const permissions = useAdminPermissions();
  const visibleTabs = useMemo(
    () => TABS.filter((tab) => tab.requires.some((p) => permissions.includes(p))),
    [permissions]
  );
  const [activeTab, setActiveTab] = useState<TabId>(() => visibleTabs[0]?.id ?? "");

  const legends = useAdminCollection<LegendRow, LegendInsert>(
    "legends",
    NAME_ORDER
  );
  const worlds = useAdminCollection<WorldRow, WorldInsert>(
    "worlds",
    NAME_ORDER
  );
  const legendWorldLinks = useLegendWorldLinks();
  const videos = useAdminCollection<LegendVideoRow, LegendVideoInsert>(
    "legend_videos",
    DISPLAY_ORDER
  );
  const chapters = useAdminCollection<StoryChapterRow, StoryChapterInsert>(
    "story_chapters",
    DISPLAY_ORDER
  );
  const timeline = useAdminCollection<TimelineRow, TimelineInsert>(
    "legend_timelines",
    DISPLAY_ORDER
  );

  const logout = () => {
    void supabase.auth.signOut().then(() => {
      window.location.href = "/login";
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-72 opacity-15"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgb(var(--accent-gold-rgb) / 0.4) 0%, transparent 70%)",
        }}
      />

      <header className="sticky top-0 z-40 border-b border-edge bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-10">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <span className="font-heading text-lg font-black text-accent-gold [text-shadow:0_0_16px_rgb(var(--accent-gold-rgb) / 0.4)]">
              فاونا تيفي
            </span>
            <span className="rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-micro font-bold text-accent-gold">
              الإدارة العليا
            </span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-red-500/40 hover:text-red-300"
          >
            تسجيل الخروج ⎋
          </button>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-7xl px-4 py-8 md:px-10">
        <nav
          className="flex flex-wrap items-center gap-2 md:gap-3"
          aria-label="أقسام لوحة التحكم"
        >
          {visibleTabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold backdrop-blur-md transition-all duration-300 md:px-5 ${
                  isActive
                    ? "bg-accent-gold text-background shadow-[0_0_20px_rgb(var(--accent-gold-rgb) / 0.35)]"
                    : "border border-edge-strong bg-white/5 text-neutral-300 hover:border-accent-gold/50 hover:text-accent-gold"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_CINE }}
          className="mt-8"
        >
          {activeTab === "legends" && (
            <LegendsTab
              collection={legends}
              worlds={worlds}
              legendWorldLinks={legendWorldLinks}
              chapters={chapters.rows}
              videos={videos.rows}
            />
          )}
          {activeTab === "videos" && (
            <VideosTab collection={videos} legends={legends.rows} />
          )}
          {activeTab === "story" && (
            <StoryTab collection={chapters} legends={legends.rows} />
          )}
          {activeTab === "timeline" && (
            <TimelineTab collection={timeline} legends={legends.rows} />
          )}
        </motion.div>
      </main>
    </div>
  );
}
