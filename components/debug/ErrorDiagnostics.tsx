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

function describe(s: string) {
  let nonAscii = 0;
  let surrogates = 0;
  let replacement = 0;
  let presentationForms = 0;
  let combining = 0;
  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    sum = (sum + c * (i + 1)) % 2147483647;
    if (c > 127) nonAscii++;
    if (c >= 0xd800 && c <= 0xdfff) surrogates++;
    if (c === 0xfffd) replacement++;
    if ((c >= 0xfb50 && c <= 0xfdff) || (c >= 0xfe70 && c <= 0xfeff)) presentationForms++;
    if ((c >= 0x0300 && c <= 0x036f) || (c >= 0x064b && c <= 0x065f)) combining++;
  }
  return [s.length, new TextEncoder().encode(s).length, nonAscii, surrogates, replacement, presentationForms, combining, sum];
}

export default function ErrorDiagnostics({ error }: { error: Error & { digest?: string } }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    let href = "";
    try {
      href = window.location.href;
    } catch {
      href = "(unreadable)";
    }
    const pushes: unknown[] = [];
    try {
      document.querySelectorAll("script:not([src])").forEach((el) => {
        const text = el.textContent ?? "";
        const m = /^self\.__next_f\.push\((\[[\s\S]*\])\)$/.exec(text.trim());
        if (!m) return;
        try {
          const arr = JSON.parse(m[1]) as [number, string?];
          if (arr[0] === 1 && typeof arr[1] === "string") pushes.push(describe(arr[1]));
        } catch {
          pushes.push("unparseable");
        }
      });
    } catch {
      pushes.push("scan-failed");
    }
    let env: unknown = null;
    try {
      const enc = new TextEncoder();
      env = {
        teNative: /native code/.test(Function.prototype.toString.call(TextEncoder)),
        tdNative: /native code/.test(Function.prototype.toString.call(TextDecoder)),
        emoji: enc.encode("\u{1F9A1}").length,
        arabic: enc.encode("غ").length,
        normNative: /native code/.test(Function.prototype.toString.call(String.prototype.normalize)),
        charset: document.characterSet,
      };
    } catch (e) {
      env = String(e);
    }
    const info = JSON.stringify({
      message: error.message,
      name: error.name,
      digest: error.digest,
      stack: (error.stack ?? "").split("\n").slice(0, 6).join("\n"),
      href,
      ua: navigator.userAgent,
      env,
      pushes,
    });
    if (ref.current) {
      ref.current.textContent = info;
      ref.current.setAttribute("data-diag", info);
    }
  }, [error]);

  return <pre hidden id="fauna-error-diagnostics" ref={ref} />;
}
