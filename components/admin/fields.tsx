"use client";

import type { ReactNode } from "react";
import type { LocalizationStatus } from "@/lib/localizationStatus";

const inputClass =
  "w-full rounded-xl border border-edge-strong bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-300 focus:border-accent-gold/60 focus:outline-none";

export function AdminField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-neutral-300">
        {label}
      </span>
      {children}
    </label>
  );
}

/** Same as AdminField but for the AI-generated English counterpart of an Arabic field. */
export function AdminFieldEn({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-neutral-400">
        {label}
        <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-1.5 py-0.5 text-nano font-black text-violet-300">
          EN
        </span>
      </span>
      {children}
    </label>
  );
}

export function AdminInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function AdminTextarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={`${inputClass} min-h-24 leading-relaxed ${props.className ?? ""}`}
    />
  );
}

export function AdminSelect(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  return (
    <select {...props} className={`${inputClass} ${props.className ?? ""}`}>
      {props.children}
    </select>
  );
}

export function ToggleSwitch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-edge-strong bg-black/40 px-4 py-2.5">
      <span className="text-xs font-bold text-neutral-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
          checked ? "bg-accent-gold" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background transition-transform duration-300 ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}

export function GoldButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full bg-accent-gold px-5 py-2.5 text-sm font-bold text-background shadow-[0_0_20px_rgb(var(--accent-gold-rgb) / 0.3)] transition-all duration-300 hover:bg-accent-gold-bright disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function AiGenerateButton({
  loading,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { loading: boolean }) {
  return (
    <button
      type="button"
      {...props}
      disabled={loading || props.disabled}
      className={`rounded-full border border-violet-400/40 bg-violet-500/10 px-5 py-2.5 text-sm font-bold text-violet-200 shadow-[0_0_20px_rgba(167,139,250,0.2)] transition-all duration-300 hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60 ${props.className ?? ""}`}
    >
      {loading ? "جارٍ توليد الترجمة الإنجليزية..." : "✨ توليد بالذكاء الاصطناعي"}
    </button>
  );
}

export function GhostButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function DangerButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition-colors duration-300 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function GlassPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-edge p-5 shadow-2xl md:p-6 ${className}`}
    >
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-edge-strong bg-white/[0.02] p-8 text-center text-sm text-neutral-500">
      {message}
    </div>
  );
}

export function LoadingRows() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-16 animate-pulse rounded-2xl border border-edge-hairline bg-white/[0.04]"
        />
      ))}
    </div>
  );
}

const LOCALIZATION_BADGE_STYLES: Record<LocalizationStatus, string> = {
  complete: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  partial: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  none: "border-edge-strong bg-white/5 text-neutral-500",
};

const LOCALIZATION_BADGE_LABELS: Record<LocalizationStatus, string> = {
  complete: "EN ✓ Localized",
  partial: "Draft",
  none: "Not Localized",
};

/** Per-card localization indicator, derived live from the existing `_en` fields — never a stored flag. */
export function LocalizationBadge({
  status,
  className = "",
}: {
  status: LocalizationStatus;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-nano font-bold whitespace-nowrap ${LOCALIZATION_BADGE_STYLES[status]} ${className}`}
    >
      {LOCALIZATION_BADGE_LABELS[status]}
    </span>
  );
}

/** Flags a legend that is missing its story chapter and/or video — content editors need to catch these before publishing. */
export function IncompleteBadge({
  missing,
  className = "",
}: {
  missing: string[];
  className?: string;
}) {
  if (missing.length === 0) return null;
  return (
    <span
      title={`ناقص: ${missing.join("، ")}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-nano font-bold whitespace-nowrap text-red-300 ${className}`}
    >
      ⚠ غير مكتمل
    </span>
  );
}

/**
 * Marks a row as paywalled in an admin list.
 *
 * Gold rather than the red of IncompleteBadge because this is a tier, not a
 * problem — the two sit side by side and must not read as the same class of
 * signal. Deliberately not the public `PremiumBadge`: that one asks the server
 * whether the *viewer* has access and swaps a lock for a tick accordingly,
 * which is meaningless here. An admin needs one fact — is this item premium —
 * and it must be true of the row regardless of who is signed in.
 */
export function AdminPremiumTag({ className = "" }: { className?: string }) {
  return (
    <span
      title="محتوى مميز — يتطلب اشتراكًا"
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-2.5 py-0.5 text-nano font-bold whitespace-nowrap text-accent-gold ${className}`}
    >
      ♛ مميز
    </span>
  );
}

/**
 * One tier filter chip. The count is rendered even when zero, so an empty
 * tier is visibly empty rather than absent — a missing chip reads as a bug.
 */
export function TierChip({
  label,
  count,
  active,
  onClick,
  tone = "neutral",
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  tone?: "neutral" | "gold";
}) {
  const activeClass =
    tone === "gold"
      ? "border-accent-gold/60 bg-accent-gold/15 text-accent-gold"
      : "border-white/30 bg-white/10 text-foreground";
  const idleClass =
    tone === "gold"
      ? "border-accent-gold/25 text-accent-gold/70 hover:border-accent-gold/45 hover:text-accent-gold"
      : "border-edge text-neutral-400 hover:border-white/25 hover:text-foreground";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-micro font-bold transition-colors duration-300 ${
        active ? activeClass : idleClass
      }`}
    >
      {label}
      <span className="tabular-nums opacity-70">{count}</span>
    </button>
  );
}

/** Collection-wide "N / total · X%" summary shown at the top of each admin tab. */
export function LocalizationProgressBar({
  filled,
  total,
  className = "",
}: {
  filled: number;
  total: number;
  className?: string;
}) {
  const percent = total > 0 ? Math.round((filled / total) * 100) : 0;
  return (
    <div
      className={`rounded-2xl border border-edge bg-white/[0.03] p-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-neutral-300">Localization Progress</p>
        <p dir="ltr" className="text-xs font-bold text-neutral-400">
          {filled} / {total} <span className="text-accent-gold">· {percent}%</span>
        </p>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-accent-gold transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function LoadErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
      <p className="text-sm text-red-300">تعذر تحميل البيانات: {message}</p>
      <GhostButton onClick={onRetry} className="mt-4">
        إعادة المحاولة ↻
      </GhostButton>
    </div>
  );
}
