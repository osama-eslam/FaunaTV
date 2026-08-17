"use client";

// Split out of app/[lang]/profile/page.tsx so that route can be a Server
// Component and export metadata — see lib/seo/utilityPage.ts.

import { useMemo } from "react";
import Link from "@/components/ui/Link";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { useProfileData, type ActivityItem } from "@/lib/useProfileData";
import AuthPageShell from "@/components/auth/AuthPageShell";
import { LinkButton, Button } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import PremiumProfileCard from "@/components/premium/PremiumProfileCard";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

function StatTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 p-5 text-center">
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <p className="font-heading text-3xl font-black text-accent-gold">{value}</p>
        <p className="mt-1 text-xs font-semibold text-neutral-400">{label}</p>
      </div>
    </div>
  );
}

function ActivityList({
  title,
  items,
  empty,
}: {
  title: string;
  items: ActivityItem[];
  empty: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 p-5">
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <h3 className="font-heading text-sm font-black text-white">{title}</h3>
        {items.length === 0 ? (
          <p className="mt-3 text-xs text-neutral-500">{empty}</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="block truncate text-xs text-neutral-300 transition-colors duration-300 hover:text-accent-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function ProfileScreen() {
  const t = useT();
  const { lang } = useLanguage();
  const { state } = useProfileData();

  const joinedLabel = useMemo(() => {
    if (state.status !== "ready") return "";
    const raw = state.data.profile?.created_at ?? state.data.user.created_at ?? "";
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
      year: "numeric",
      month: "long",
    }).format(date);
  }, [state, lang]);

  if (state.status === "loading") {
    return (
      <AuthPageShell>
        <div className="skeleton h-64 w-full max-w-2xl rounded-3xl" />
      </AuthPageShell>
    );
  }

  if (state.status === "signed-out") {
    return (
      <AuthPageShell>
        <div className="text-center">
          <Eyebrow label={t.brand} className="mb-4 justify-center" />
          <p className="text-sm text-neutral-400">{t.profile.signInPrompt}</p>
          <LinkButton href="/login" variant="accent" className="mt-6">
            {t.profile.signInCta}
          </LinkButton>
        </div>
      </AuthPageShell>
    );
  }

  if (state.status === "error") {
    return (
      <AuthPageShell>
        <p className="text-sm text-red-300">{state.message}</p>
      </AuthPageShell>
    );
  }

  const { user, profile, stats, reading, watching } = state.data;
  const name = profile?.full_name?.trim() || user.email || "";

  return (
    <AuthPageShell>
      <div className="w-full max-w-3xl">
        <Eyebrow label={t.profile.title} className="mb-4" />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-8 shadow-2xl md:p-10">
          <div className="card-glass absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-accent-gold/60 bg-accent-gold/10 font-heading text-2xl font-black text-accent-gold">
              {initials(name)}
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="font-heading text-2xl font-black text-white">{name}</h1>
              <p className="mt-1 truncate text-sm text-neutral-400">{user.email}</p>
              {joinedLabel && (
                <p className="mt-1 text-xs text-neutral-500">{t.profile.joinedOn(joinedLabel)}</p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0"
              onClick={() => void supabase.auth.signOut()}
            >
              {t.profile.logout}
            </Button>
          </div>
        </div>

        {/* Premium standing sits directly under the identity card, above the
            activity stats — it is part of who the account is, not a statistic
            about it. Server-verified inside the component. */}
        <PremiumProfileCard />

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatTile value={stats.legendsViewed} label={t.profile.stats.legendsViewed} />
          <StatTile value={stats.storiesRead} label={t.profile.stats.storiesRead} />
          <StatTile value={stats.videosWatched} label={t.profile.stats.videosWatched} />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <ActivityList
            title={t.profile.activity.readingTitle}
            items={reading}
            empty={t.profile.activity.empty}
          />
          <ActivityList
            title={t.profile.activity.watchingTitle}
            items={watching}
            empty={t.profile.activity.empty}
          />
        </div>
      </div>
    </AuthPageShell>
  );
}
