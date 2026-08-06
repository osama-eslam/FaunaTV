"use client";

import { useMemo, useState } from "react";
import { useRecentEvents } from "@/lib/analysis/useRecentEvents";
import { useDatabaseStats } from "@/lib/analysis/useDatabaseStats";
import PermissionsDashboard from "../permissions/PermissionsDashboard";
import { useAdminPermissions } from "../PermissionsProvider";
import type { Permission } from "@/lib/permissions/definitions";
import { PageSection } from "../mission/PageSection";
import { SectionNav } from "../mission/SectionNav";
import { KpiTile } from "../mission/KpiTile";
import { ChartCard, InfoBanner } from "../analysis/ui/ChartCard";
import { DataTable } from "../analysis/ui/DataTable";
import { RpcBoundary } from "../analysis/ui/RpcBoundary";
import { AlertIcon, ShieldIcon, ZapIcon, DatabaseIcon } from "@/components/ui/Icon";

/**
 * This page mixes three different authorities, so it is gated per section
 * rather than as a whole: the permissions panel belongs to whoever manages
 * permissions, the security/errors/performance readouts to the security
 * dashboard holder, and storage to the database dashboard holder. An analyst
 * with only can_access_database_dashboard therefore sees storage and nothing
 * else — neither the section nor its anchor in the nav.
 */
const NAV_ITEMS: { id: string; label: string; requires: Permission }[] = [
  { id: "access", label: "صلاحيات الإدارة", requires: "can_manage_permissions" },
  { id: "security", label: "الأمان", requires: "can_access_security_dashboard" },
  { id: "errors", label: "الأخطاء", requires: "can_access_security_dashboard" },
  { id: "performance", label: "الأداء", requires: "can_access_security_dashboard" },
  { id: "database", label: "قاعدة البيانات", requires: "can_access_database_dashboard" },
  { id: "backup", label: "النسخ الاحتياطي", requires: "can_access_database_dashboard" },
];

const SUBTYPE_LABELS: Record<string, string> = {
  login_failed: "محاولة دخول فاشلة",
  admin_access_denied: "محاولة وصول للإدارة مرفوضة",
};

const VITAL_LABELS: Record<string, string> = {
  LCP: "أكبر عنصر مرئي (LCP)",
  CLS: "انزياح التخطيط (CLS)",
  INP: "زمن الاستجابة (INP)",
  TTFB: "زمن أول بايت (TTFB)",
  FCP: "أول عرض للمحتوى (FCP)",
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function SecuritySectionContent() {
  const { state } = useRecentEvents("security", 300);
  const counts = useMemo(() => {
    if (state.status !== "ready") return { failedLogins: 0, accessDenied: 0 };
    let failedLogins = 0;
    let accessDenied = 0;
    for (const e of state.data) {
      if (e.metadata.subtype === "login_failed") failedLogins += 1;
      if (e.metadata.subtype === "admin_access_denied") accessDenied += 1;
    }
    return { failedLogins, accessDenied };
  }, [state]);

  return (
    <>
      <InfoBanner message="تحديد المعدل (Rate limiting) الفعلي وفحوصات JWT التفصيلية غير مُنفَّذين كلوحة مستقلة — موصى بهما كتحسين مستقبلي." />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <KpiTile label="محاولات دخول فاشلة" value={counts.failedLogins} icon={<AlertIcon className="h-4 w-4" />} />
        <KpiTile label="وصول للإدارة مرفوض" value={counts.accessDenied} icon={<ShieldIcon className="h-4 w-4" />} />
      </div>
      <div className="mt-4">
        <ChartCard title="السجل الكامل للأحداث الأمنية">
          <RpcBoundary state={state} skeletonRows={1}>
            {(events) => (
              <DataTable
                rowKey={(r) => r.id}
                emptyMessage="لا توجد أحداث أمنية مسجَّلة بعد."
                rows={events}
                columns={[
                  {
                    key: "subtype",
                    label: "النوع",
                    render: (r) => SUBTYPE_LABELS[String(r.metadata.subtype)] ?? String(r.metadata.subtype ?? "—"),
                  },
                  { key: "email", label: "البريد الإلكتروني", render: (r) => String(r.metadata.email ?? "—") },
                  { key: "occurred_at", label: "الوقت", render: (r) => new Date(r.occurred_at).toLocaleString("ar") },
                ]}
              />
            )}
          </RpcBoundary>
        </ChartCard>
      </div>
    </>
  );
}

function ErrorsSectionContent() {
  const { state } = useRecentEvents("error", 200);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <ChartCard title="سجل الأخطاء الكامل">
      <RpcBoundary state={state} skeletonRows={1}>
        {(events) =>
          events.length === 0 ? (
            <p className="py-8 text-center text-xs text-neutral-500">لا توجد أخطاء مسجَّلة — سيظهر هنا أي خطأ فعلي فور حدوثه.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => {
                const message = String(e.metadata.message ?? "خطأ غير معروف");
                const stack = e.metadata.stack ? String(e.metadata.stack) : null;
                const isOpen = expanded === e.id;
                return (
                  <li key={e.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : e.id)}
                      className="flex w-full items-start justify-between gap-3 text-start"
                    >
                      <span className="flex min-w-0 items-start gap-2">
                        <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-white">{message}</span>
                          <span className="mt-0.5 block text-xs text-neutral-500">
                            {e.path ?? "—"} · {new Date(e.occurred_at).toLocaleString("ar")}
                          </span>
                        </span>
                      </span>
                    </button>
                    {isOpen && stack && (
                      <pre dir="ltr" className="mt-3 max-h-48 overflow-auto rounded-lg bg-black/40 p-3 text-[11px] text-neutral-400">
                        {stack}
                      </pre>
                    )}
                  </li>
                );
              })}
            </ul>
          )
        }
      </RpcBoundary>
    </ChartCard>
  );
}

function PerformanceSectionContent() {
  const { state } = useRecentEvents("vital", 500);
  const averages = useMemo(() => {
    if (state.status !== "ready") return null;
    const byName = new Map<string, number[]>();
    for (const e of state.data) {
      const name = String(e.metadata.name ?? "");
      if (!name) continue;
      const list = byName.get(name) ?? [];
      list.push(Number(e.metadata.value ?? 0));
      byName.set(name, list);
    }
    return Object.fromEntries(
      Array.from(byName.entries()).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0) / v.length])
    );
  }, [state]);

  return (
    <>
      <InfoBanner message="القيم مأخوذة مباشرة من مكتبة web-vitals القياسية من متصفحات زوار فعليين. زمن استجابة API/Supabase واستخدام الذاكرة/المعالج غير مُتتبَّعين حاليًا." />
      <div className="mt-4">
        <RpcBoundary state={state} skeletonRows={5}>
          {() =>
            !averages || Object.keys(averages).length === 0 ? (
              <p className="py-8 text-center text-xs text-neutral-500">لا توجد قياسات أداء مسجَّلة بعد.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(averages).map(([name, value]) => (
                  <KpiTile
                    key={name}
                    label={VITAL_LABELS[name] ?? name}
                    value={Math.round(value * 100) / 100}
                    icon={<ZapIcon className="h-4 w-4" />}
                    suffix={name === "CLS" ? "" : " ms"}
                  />
                ))}
              </div>
            )
          }
        </RpcBoundary>
      </div>
    </>
  );
}

function DatabaseSectionContent() {
  const { state } = useDatabaseStats();
  return (
    <>
      <InfoBanner message="عدد الصفوف تقديري (pg_class.reltuples) لتفادي COUNT(*) بطيء على جداول كبيرة — الأسلوب المعتمد في أغلب لوحات قواعد البيانات." />
      <RpcBoundary state={state} skeletonRows={2}>
        {(s) => (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6">
                <div className="card-glass absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-gold/10 text-accent-gold">
                    <DatabaseIcon className="h-4 w-4" />
                  </span>
                  <p dir="ltr" className="mt-5 font-heading text-3xl font-black text-white sm:text-4xl">
                    {formatBytes(s.storage_bytes)}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-neutral-400">مساحة تخزين الوسائط</p>
                </div>
              </div>
              <KpiTile label="عدد الجداول" value={s.tables.length} icon={<DatabaseIcon className="h-4 w-4" />} />
            </div>
            <div className="mt-4">
              <ChartCard title="أحجام الجداول">
                <DataTable
                  rowKey={(r) => r.table}
                  emptyMessage="لا توجد جداول."
                  rows={s.tables}
                  columns={[
                    { key: "table", label: "الجدول" },
                    { key: "rows", label: "الصفوف (تقديري)" },
                    { key: "size_bytes", label: "الحجم", render: (r) => formatBytes(r.size_bytes) },
                  ]}
                />
              </ChartCard>
            </div>
          </>
        )}
      </RpcBoundary>
    </>
  );
}

export default function SystemSecurityPage() {
  const permissions = useAdminPermissions();
  const can = (permission: Permission) => permissions.includes(permission);
  const visibleNav = NAV_ITEMS.filter((item) => can(item.requires));

  return (
    <div>
      <SectionNav items={visibleNav} />

      <div className="mx-auto w-full max-w-7xl">
        {can("can_manage_permissions") && (
          <PageSection id="access" title="صلاحيات الإدارة" subtitle="حسابات الإدارة، الأدوار، والصلاحيات الدقيقة">
            <PermissionsDashboard />
          </PageSection>
        )}

        {can("can_access_security_dashboard") && (
          <>
            <PageSection id="security" title="الأمان">
              <SecuritySectionContent />
            </PageSection>

            <PageSection id="errors" title="الأخطاء والتحذيرات">
              <ErrorsSectionContent />
            </PageSection>

            <PageSection id="performance" title="الأداء و Core Web Vitals">
              <PerformanceSectionContent />
            </PageSection>
          </>
        )}

        {can("can_access_database_dashboard") && (
          <>
            <PageSection id="database" title="قاعدة البيانات والتخزين">
              <DatabaseSectionContent />
            </PageSection>

            <PageSection id="backup" title="النسخ الاحتياطي" subtitle="إدارة النسخ الاحتياطي التلقائي — قادم قريبًا">
              <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
                <p className="text-sm text-neutral-400">
                  إدارة النسخ الاحتياطي ليست مُفعَّلة بعد — محجوزة لتحسين مستقبلي. Supabase يحتفظ بنسخ احتياطية تلقائية على مستوى
                  المشروع بشكل مستقل عن هذه اللوحة.
                </p>
              </div>
            </PageSection>
          </>
        )}
      </div>
    </div>
  );
}
