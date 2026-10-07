"use client";

import { useEffect, useRef } from "react";

/**
 * TEMPORARY — remove once the AdSense preview crash is diagnosed.
 *
 * The AdSense dashboard preview renders the site on Google's side and sends
 * back a script-free DOM snapshot, so neither its console nor /api/track is
 * reachable. Writing the error into a hidden element is the one channel that
 * survives into that snapshot. Never visible on screen.
 */
export default function ErrorDiagnostics({ error }: { error: Error & { digest?: string } }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    let href = "";
    try {
      href = window.location.href;
    } catch {
      href = "(unreadable)";
    }
    const info = JSON.stringify({
      message: error.message,
      name: error.name,
      digest: error.digest,
      stack: (error.stack ?? "").split("\n").slice(0, 12).join("\n"),
      href,
      baseURI: document.baseURI,
      secure: window.isSecureContext,
      ua: navigator.userAgent,
      framed: window.self !== window.top,
    });
    if (ref.current) {
      ref.current.textContent = info;
      ref.current.setAttribute("data-diag", info);
    }
  }, [error]);

  return <pre hidden id="fauna-error-diagnostics" ref={ref} />;
}
