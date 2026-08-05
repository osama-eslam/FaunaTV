"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Logo from "@/components/ui/Logo";
import AdminDashboard from "./AdminDashboard";
import CommandCenterPage from "./commandCenter/CommandCenterPage";
import ContentIntelligencePage from "./contentIntelligence/ContentIntelligencePage";
import SystemSecurityPage from "./systemSecurity/SystemSecurityPage";

const SECTIONS = [
  { id: "commandCenter", label: "مركز القيادة" },
  { id: "contentIntelligence", label: "ذكاء المحتوى" },
  { id: "systemSecurity", label: "النظام والأمان" },
  { id: "upload", label: "رفع المحتوى" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

function SectionHeader({ title, onLogout }: { title: string; onLogout: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-10">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <span className="font-heading text-lg font-black text-accent-gold [text-shadow:0_0_16px_rgba(201,169,106,0.4)]">
            فاونا تيفي
          </span>
          <span className="rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-[11px] font-bold text-accent-gold">
            {title}
          </span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-red-500/40 hover:text-red-300"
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
  const [active, setActive] = useState<SectionId>("commandCenter");

  const logout = () => {
    void supabase.auth.signOut().then(() => {
      window.location.href = "/login";
    });
  };

  const pageTitles: Record<Exclude<SectionId, "upload">, string> = {
    commandCenter: "مركز القيادة",
    contentIntelligence: "ذكاء المحتوى",
    systemSecurity: "النظام والأمان",
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-white/10 bg-black/90">
        <nav
          className="mx-auto flex w-full max-w-7xl items-center gap-2 px-4 py-3 md:px-10"
          aria-label="أقسام الإدارة العليا"
        >
          {SECTIONS.map((s) => {
            const isActive = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(s.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-accent-gold text-background shadow-[0_0_20px_rgba(201,169,106,0.35)]"
                    : "border border-white/15 bg-white/5 text-neutral-300 hover:border-accent-gold/50 hover:text-accent-gold"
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
