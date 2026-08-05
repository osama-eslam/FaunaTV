"use client";

import { onCLS, onFCP, onINP, onLCP, onTTFB } from "web-vitals";
import { trackVital } from "./track";

/** Real Core Web Vitals from actual visitor sessions — no synthetic/lab data. */
export function reportWebVitals() {
  onCLS((m) => trackVital("CLS", m.value));
  onLCP((m) => trackVital("LCP", m.value));
  onINP((m) => trackVital("INP", m.value));
  onTTFB((m) => trackVital("TTFB", m.value));
  onFCP((m) => trackVital("FCP", m.value));
}
