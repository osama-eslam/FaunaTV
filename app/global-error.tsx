"use client";

import { useEffect } from "react";
import { trackError } from "@/lib/analytics/track";

/** Next.js's root-layout error boundary — must render its own <html>/<body>, hardcoded colors rather than relying on the crashed layout's CSS context. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    trackError(error.message, error.stack);
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d0d0d",
          color: "#ffffff",
          textAlign: "center",
          padding: "0 24px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 900 }}>حدث خطأ غير متوقع</h1>
          <p style={{ marginTop: "12px", fontSize: "14px", color: "#a3a3a3" }}>
            نعتذر عن هذا الخلل. حاول مرة أخرى.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: "24px",
              borderRadius: "999px",
              background: "#c9a96a",
              color: "#0d0d0d",
              fontWeight: 700,
              fontSize: "14px",
              padding: "12px 24px",
              border: "none",
              cursor: "pointer",
            }}
          >
            إعادة المحاولة
          </button>
        </div>
      </body>
    </html>
  );
}
