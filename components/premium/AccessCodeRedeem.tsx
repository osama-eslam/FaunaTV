"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/lib/i18n/useT";
import { LockIcon, CheckIcon } from "@/components/ui/Icon";

/**
 * "I have a code" — the reader's half of a promotional campaign.
 *
 * Sits beneath the subscribe button on the paywall, deliberately quieter than
 * it: most readers do not have a code, and a field competing with the primary
 * action would cost more subscriptions than it redeems.
 *
 * ------------------------------------------------------------------
 * This component grants nothing
 * ------------------------------------------------------------------
 * It posts a string and re-renders. The decision is made by
 * `redeem_access_code()` in Postgres, and the *content* is released by RLS
 * afterwards — so a reader who forges a success response here changes what
 * their own screen says and nothing else. The chapters stay exactly as absent
 * as they were, because the database, not this file, decides what rows come
 * back.
 *
 * On success it calls `router.refresh()`, which re-runs the server components
 * with the new entitlement in place. That is what makes the story appear
 * without a full reload — and it works precisely because the server is the one
 * fetching the content.
 */

export default function AccessCodeRedeem() {
  const t = useT();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      if (busy) return;

      setError(null);
      setBusy(true);

      try {
        const response = await fetch("/api/access-codes/redeem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        const body = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          reason?: string;
        };

        if (body.ok) {
          setDone(true);
          // Re-runs the server render, which re-reads the gated tables under
          // the reader's session — now holding the entitlement.
          router.refresh();
          return;
        }

        // Each refusal gets its own sentence, except the ones that must not be
        // distinguishable: "no such code", "switched off" and "campaign over"
        // all arrive as `invalid`, so a guesser cannot tell a near miss from a
        // wrong string.
        setError(
          body.reason === "already_redeemed"
            ? t.premium.codeAlreadyUsed
            : body.reason === "exhausted"
              ? t.premium.codeExhausted
              : body.reason === "rate_limited"
                ? t.premium.codeTooManyTries
                : body.reason === "unauthenticated"
                  ? t.premium.codeSignInFirst
                  : t.premium.codeInvalid
        );
      } catch {
        setError(t.premium.codeInvalid);
      } finally {
        setBusy(false);
      }
    },
    [busy, code, router, t]
  );

  if (done) {
    return (
      <p
        role="status"
        className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-300/[0.07] px-4 py-3 text-[13.5px] text-emerald-200"
      >
        <CheckIcon className="h-4 w-4 shrink-0" />
        {t.premium.codeAccepted}
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-neutral-400 underline-offset-4 transition-colors hover:text-accent-gold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
      >
        <LockIcon className="h-3.5 w-3.5" />
        {t.premium.codeHaveOne}
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 w-full max-w-sm">
      <label
        htmlFor="access-code"
        className="block text-[12.5px] font-bold text-neutral-200"
      >
        {t.premium.codeLabel}
      </label>

      <div className="mt-2 flex gap-2">
        <input
          id="access-code"
          name="access-code"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            if (error) setError(null);
          }}
          // `dir="ltr"` regardless of page language: the code is Latin and
          // digits, and in an RTL field the grouping hyphen jumps position.
          dir="ltr"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={16}
          placeholder="XXXXX-XXXXX"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "access-code-error" : undefined}
          className={`min-w-0 flex-1 rounded-xl border bg-black/30 px-4 py-2.5 text-center font-mono text-[15px] tracking-[0.15em] text-white uppercase transition-colors placeholder:tracking-normal placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-accent-gold/60 ${
            error ? "border-red-400/60" : "border-white/12"
          }`}
        />
        <button
          type="submit"
          disabled={busy || code.trim().length === 0}
          className="shrink-0 rounded-xl bg-accent-gold px-5 py-2.5 text-[13px] font-bold text-background transition-opacity disabled:opacity-50"
        >
          {busy ? t.premium.codeChecking : t.premium.codeSubmit}
        </button>
      </div>

      {error && (
        <p id="access-code-error" role="alert" className="mt-2 text-[12.5px] text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
