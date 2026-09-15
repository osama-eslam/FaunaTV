"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import Logo from "@/components/ui/Logo";
import AdminDashboard from "./AdminDashboard";
import CommandCenterPage from "./commandCenter/CommandCenterPage";
import ContentIntelligencePage from "./contentIntelligence/ContentIntelligencePage";
import SystemSecurityPage from "./systemSecurity/SystemSecurityPage";
import { useAdminPermissions } from "./PermissionsProvider";
import type { Permission } from "@/lib/permissions/definitions";

/**
 * `requires` lists the permissions that can open a section — holding any ONE
 * is enough. A section nobody on this account can open is not rendered at
 * all, rather than shown and then refused.
 */
const SECTIONS: { id: string; label: string; requires: Permission[] }[] = [
  { id: "commandCenter", label: "مركز القيادة", requires: ["can_view_analytics"] },
  { id: "contentIntelligence", label: "ذكاء المحتوى", requires: ["can_view_analytics"] },
  {
    id: "systemSecurity",
    label: "النظام والأمان",
    requires: [
      "can_access_security_dashboard",
      "can_access_database_dashboard",
      "can_manage_permissions",
    ],
  },
  {
    id: "upload",
    label: "رفع المحتوى",
    requires: [
      "can_upload_legends",
      "can_edit_legends",
      "can_delete_legends",
      "can_manage_worlds",
      "can_upload_videos",
      "can_edit_stories",
      "can_edit_timelines",
      "can_manage_localization",
    ],
  },
];

type SectionId = string;

function SectionHeader({ title, onLogout }: { title: string; onLogout: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-10">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <span className="font-heading text-lg font-black text-accent-gold [text-shadow:0_0_16px_rgb(var(--accent-gold-rgb) / 0.4)]">
            فاونا تيفي
          </span>
          <span className="rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-micro font-bold text-accent-gold">
            {title}
          </span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-red-500/40 hover:text-red-300"
        >
          تسجيل الخروج ⎋
        </button>
      </div>
    </header>
  );
}

/**
 * Command Center is the new default landing tab — the Super Admin
 * experience's actual homepage. Upload keeps its own entry, completely
 * untouched (`<AdminDashboard />` imported and rendered exactly as before,
 * including its own header/logout). Content Intelligence and System &
 * Security are each one continuous scroll of large sections reached via
 * SectionNav anchor-jumps, not more tab-switching.
 */
export default function SuperAdminShell() {
  const permissions = useAdminPermissions();

  const visibleSections = useMemo(
    () => SECTIONS.filter((s) => s.requires.some((p) => permissions.includes(p))),
    [permissions]
  );

  // Landing tab is the first one this admin can actually open, so an account
  // without analytics access doesn't arrive on an empty Command Center.
  const [active, setActive] = useState<SectionId>(() => visibleSections[0]?.id ?? "");

  const logout = () => {
    void supabase.auth.signOut().then(() => {
      window.location.href = "/login";
    });
  };

  const pageTitles: Record<string, string> = {
    commandCenter: "مركز القيادة",
    contentIntelligence: "ذكاء المحتوى",
    systemSecurity: "النظام والأمان",
  };

  // An active admin whose role grants nothing this dashboard exposes. Better
  // an honest explanation than a shell with no navigation and a blank body.
  if (visibleSections.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-6 text-center">
        <div className="w-full max-w-md rounded-3xl border border-edge bg-white/[0.03] p-8">
          <h1 className="font-heading text-xl font-black text-accent-gold">لا توجد أقسام متاحة</h1>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            حسابك مُصرَّح له بالدخول، لكن دوره الحالي لا يمنح صلاحية فتح أي قسم من أقسام لوحة
            الإدارة. تواصل مع المشرف العام لتعديل صلاحياتك.
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-6 w-full rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-red-500/40 hover:text-red-300"
          >
            تسجيل الخروج ⎋
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-edge bg-black/90">
        <nav
          className="mx-auto flex w-full max-w-7xl items-center gap-2 px-4 py-3 md:px-10"
          aria-label="أقسام الإدارة العليا"
        >
          {visibleSections.map((s) => {
            const isActive = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(s.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-accent-gold text-background shadow-[0_0_20px_rgb(var(--accent-gold-rgb) / 0.35)]"
                    : "border border-edge-strong bg-white/5 text-neutral-300 hover:border-accent-gold/50 hover:text-accent-gold"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>
      </div>

      {active === "upload" && <AdminDashboard />}

      {active !== "upload" && (
        <>
          <SectionHeader title={pageTitles[active]} onLogout={logout} />
          <main className="w-full px-4 py-8 md:px-10">
            {active === "commandCenter" && (
              <div className="mx-auto w-full max-w-7xl">
                <CommandCenterPage />
              </div>
            )}
            {active === "contentIntelligence" && <ContentIntelligencePage />}
            {active === "systemSecurity" && <SystemSecurityPage />}
          </main>
        </>
      )}
    </div>
  );
}
