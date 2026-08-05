"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/Toast";

export type LocalizeField = { key: string; value: string };

export type LocalizeInput = {
  texts: LocalizeField[];
  pairs?: LocalizeField[];
};

export type LocalizeResult = {
  texts: Record<string, string>;
  pairs: Record<string, string>;
};

/** Drives the admin panel's "Generate by AI" button against /api/localize. */
export function useAiLocalize() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const generate = async (input: LocalizeInput): Promise<LocalizeResult | null> => {
    setLoading(true);
    try {
      const res = await fetch("/api/localize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts: input.texts, pairs: input.pairs ?? [] }),
      });
      const data: { texts?: LocalizeField[]; pairs?: LocalizeField[]; error?: string } =
        await res.json();
      if (!res.ok) {
        showToast("error", data.error ?? "فشل توليد الترجمة الإنجليزية.");
        return null;
      }
      return {
        texts: Object.fromEntries((data.texts ?? []).map((t) => [t.key, t.value])),
        pairs: Object.fromEntries((data.pairs ?? []).map((p) => [p.key, p.value])),
      };
    } catch {
      showToast("error", "تعذّر الاتصال بخدمة الترجمة بالذكاء الاصطناعي.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { generate, loading };
}
