"use client";

import { useCallback, useEffect, useState } from "react";
import { useT } from "@/lib/i18n/useT";
import { CheckIcon, CloseIcon } from "@/components/ui/Icon";

/**
 * The owner's code generator, on the legend it applies to.
 *
 * ------------------------------------------------------------------
 * Why rendering this is not the security boundary
 * ------------------------------------------------------------------
 * The server decides whether to render it at all — `LegendScreen` receives an
 * `isOwner` flag resolved from the session on the server, and this component
 * is never sent to anyone else. But that is a convenience, not the protection.
 *
 * The protection is that `/api/access-codes` re-checks the owner's address
 * against the verified session on every single call, and answers **404** to
 * everyone else. Someone who forced this panel to render in their own devtools
 * would get a form whose every button returns "not found".
 *
 * The 404 rather than 403 is deliberate: a "forbidden" confirms the endpoint
 * exists and mints free access, which is an invitation.
 */

type AccessCode = {
  id: string;
  code: string;
  duration_hours: number;
  max_redemptions: number;
  redemption_count: number;
  is_active: boolean;
  created_at: string;
};

/** The durations the brief asked for, plus a day as the default. */
const DURATIONS = [
  { hours: 24, key: "d1" as const },
  { hours: 48, key: "d2" as const },
  { hours: 72, key: "d3" as const },
];

export default function AccessCodeOwnerPanel({ legendId }: { legendId: string }) {
  const t = useT();

  const [codes, setCodes] = useState<AccessCode[] | null>(null);
  const [durationHours, setDurationHours] = useState(24);
  const [maxRedemptions, setMaxRedemptions] = useState(10);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  /**
   * Loads the existing codes.
   *
   * Every setState here happens inside an async continuation, never
   * synchronously in the effect body — that is what React 19 objects to,
   * because a synchronous set during an effect is a second render before
   * the first has committed.
   */
  const load = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/access-codes?legendId=${encodeURIComponent(legendId)}`,
        { cache: "no-store" }
      );
      const body = response.ok
        ? ((await response.json()) as { codes: AccessCode[] })
        : { codes: [] };
      setCodes(body.codes);
    } catch {
      setCodes([]);
    }
  }, [legendId]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      if (!cancelled) await load();
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  const create = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/access-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ legendId, durationHours, maxRedemptions }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        code?: AccessCode;
        message?: string;
        error?: string;
      };
      if (!response.ok || !body.code) {
        setError(body.message ?? body.error ?? t.premium.errorGeneric);
        return;
      }
      setCodes((current) => [body.code!, ...(current ?? [])]);
    } catch {
      setError(t.premium.errorGeneric);
    } finally {
      setBusy(false);
    }
  }, [durationHours, legendId, maxRedemptions, t]);

  const toggle = useCallback(async (id: string, isActive: boolean) => {
    try {
      const response = await fetch("/api/access-codes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive }),
      });
      if (!response.ok) return;
      const body = (await response.json()) as { code: AccessCode };
      setCodes((current) =>
        (current ?? []).map((entry) => (entry.id === id ? body.code : entry))
      );
    } catch {
      // A failed toggle leaves the row as it was; the next load corrects it.
    }
  }, []);

  const copy = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard denied — the code is on screen and selectable anyway.
    }
  }, []);

  return (
    <section
      dir="rtl"
      className="mx-auto mt-10 w-full max-w-3xl rounded-[22px] border border-accent-gold/25 bg-accent-gold/[0.04] p-6"
    >
      <h2 className="font-heading text-[16px] font-black text-accent-gold">
        {t.premium.ownerCodesTitle}
      </h2>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-neutral-400">
        {t.premium.ownerCodesNote}
      </p>

      {/* ---- Create ---- */}
      <div className="mt-5 flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="block text-[11.5px] font-bold text-neutral-300">
            {t.premium.ownerDuration}
          </span>
          <select
            value={durationHours}
            onChange={(event) => setDurationHours(Number(event.target.value))}
            className="mt-1.5 rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white focus:outline-none focus:ring-2 focus:ring-accent-gold/60"
          >
            {DURATIONS.map((option) => (
              <option key={option.hours} value={option.hours}>
                {t.premium.ownerDurationOption(option.hours)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[11.5px] font-bold text-neutral-300">
            {t.premium.ownerUses}
          </span>
          <input
            type="number"
            min={1}
            max={100000}
            value={maxRedemptions}
            onChange={(event) => setMaxRedemptions(Number(event.target.value))}
            className="mt-1.5 w-28 rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white focus:outline-none focus:ring-2 focus:ring-accent-gold/60"
          />
        </label>

        <button
          type="button"
          onClick={create}
          disabled={busy}
          className="rounded-lg bg-accent-gold px-4 py-2 text-[13px] font-bold text-background transition-opacity disabled:opacity-50"
        >
          {busy ? t.premium.ownerGenerating : t.premium.ownerGenerate}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[12.5px] text-red-300">
          {error}
        </p>
      )}

      {/* ---- Existing codes ---- */}
      <div className="mt-6 space-y-2">
        {codes === null && (
          <p className="text-[12.5px] text-neutral-500">{t.premium.ownerLoading}</p>
        )}
        {codes?.length === 0 && (
          <p className="text-[12.5px] text-neutral-500">{t.premium.ownerNoCodes}</p>
        )}
        {codes?.map((entry) => {
          const spent = entry.redemption_count >= entry.max_redemptions;
          return (
            <div
              key={entry.id}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-white/10 bg-black/25 px-4 py-3"
            >
              <button
                type="button"
                onClick={() => copy(entry.code)}
                dir="ltr"
                title={t.premium.ownerCopy}
                className="font-mono text-[15px] tracking-[0.12em] text-white transition-colors hover:text-accent-gold"
              >
                {entry.code}
              </button>

              {copied === entry.code && (
                <span className="text-[11.5px] text-emerald-300">
                  {t.premium.ownerCopied}
                </span>
              )}

              <span className="text-[11.5px] text-neutral-400">
                {t.premium.ownerCodeMeta(
                  entry.duration_hours,
                  entry.redemption_count,
                  entry.max_redemptions
                )}
              </span>

              <span
                className={`ms-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[10.5px] font-bold ${
                  !entry.is_active
                    ? "bg-white/10 text-neutral-400"
                    : spent
                      ? "bg-amber-300/15 text-amber-200"
                      : "bg-emerald-300/15 text-emerald-200"
                }`}
              >
                {entry.is_active ? <CheckIcon className="h-3 w-3" /> : <CloseIcon className="h-3 w-3" />}
                {!entry.is_active
                  ? t.premium.ownerOff
                  : spent
                    ? t.premium.ownerSpent
                    : t.premium.ownerOn}
              </span>

              <button
                type="button"
                onClick={() => toggle(entry.id, !entry.is_active)}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-[11.5px] font-semibold text-neutral-300 transition-colors hover:border-accent-gold/50 hover:text-accent-gold"
              >
                {entry.is_active ? t.premium.ownerDeactivate : t.premium.ownerReactivate}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
