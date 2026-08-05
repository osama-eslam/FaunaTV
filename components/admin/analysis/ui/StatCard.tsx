"use client";

import type { ReactNode } from "react";
import { useCountUp } from "@/lib/motionPresets";

export function StatCard({
  label,
  value,
  icon,
  trendPercent,
  suffix = "",
}: {
  label: string;
  value: number;
  icon?: ReactNode;
  trendPercent?: number | null;
  suffix?: string;
}) {
  const animated = useCountUp(value);
  const showTrend = trendPercent !== undefined && trendPercent !== null;
  const trendPositive = (trendPercent ?? 0) >= 0;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 p-5">
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          {icon && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-gold/10 text-accent-gold">
              {icon}
            </span>
          )}
          {showTrend && (
            <span
              dir="ltr"
              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                trendPositive ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
              }`}
            >
              {trendPositive ? "▲" : "▼"} {Math.abs(trendPercent ?? 0).toFixed(1)}%
            </span>
          )}
        </div>
        <p dir="ltr" className="mt-4 truncate font-heading text-2xl font-black text-white sm:text-3xl">
          {animated.toLocaleString()}
          {suffix}
        </p>
        <p className="mt-1 text-xs font-semibold text-neutral-400">{label}</p>
      </div>
    </div>
  );
}
