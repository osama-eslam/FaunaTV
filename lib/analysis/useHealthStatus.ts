"use client";

import { useEffect, useState } from "react";

export type SubsystemStatus = "operational" | "degraded" | "down";
export type CheckResult = { status: SubsystemStatus; latencyMs: number | null };
export type HealthStatus = {
  website: CheckResult;
  api: CheckResult;
  supabase: CheckResult;
  auth: CheckResult;
  storage: CheckResult;
};

type State = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: HealthStatus };

const POLL_MS = 30_000;

export function useHealthStatus() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    const check = () => {
      void fetch("/api/health")
        .then((res) => {
          if (!res.ok) throw new Error(`${res.status}`);
          return res.json() as Promise<HealthStatus>;
        })
        .then((data) => {
          if (!cancelled) setState({ status: "ready", data });
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setState({ status: "error", message: err instanceof Error ? err.message : "تعذر الفحص" });
          }
        });
    };

    check();
    const interval = window.setInterval(check, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  return state;
}
