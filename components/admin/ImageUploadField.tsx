"use client";

import { useRef, useState } from "react";
import { importImageFromUrl, isOwnMediaUrl, uploadLegendMedia } from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";
import { AdminField, AdminInput, GhostButton } from "./fields";

/**
 * Image field backed by Supabase Storage, with a direct-URL fallback
 * (useful for referencing existing /public assets) and a live preview.
 *
 * A pasted external link is imported into our own bucket rather than
 * stored as-is. That is not tidiness — it is the only way the image ever
 * renders. The site draws artwork with next/image, which refuses any host
 * missing from `remotePatterns` in next.config.ts (our Supabase project and
 * img.youtube.com, nothing else). A raw third-party URL saved to the row
 * therefore shows up as nothing at all on the live page, while still looking
 * perfectly fine in the preview below — the preview is a plain <img> and
 * never touches the optimizer. Importing collapses that gap: whatever the
 * admin pastes ends up as a storage URL identical to a direct upload.
 */
export default function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const { showToast } = useToast();
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState<null | "upload" | "import">(null);

  const pickFile = () => fileInput.current?.click();

  const handleFile = async (file: File) => {
    setBusy("upload");
    const result = await uploadLegendMedia(file);
    setBusy(null);
    if (result.success && result.publicUrl) {
      onChange(result.publicUrl);
      showToast("success", "تم رفع الصورة بنجاح.");
    } else {
      showToast("error", `فشل رفع الصورة: ${result.error ?? "خطأ غير معروف"}`);
    }
  };

  /**
   * Runs on blur rather than on every keystroke: mid-typing a URL is
   * half a URL, and importing it would fire a server fetch per character.
   *
   * Values that are already ours are left alone — a storage URL, or a
   * "/scarface.png" pointing into /public, is served fine as-is and
   * re-importing it would fork a second copy on every edit of the form.
   * Anything that isn't an http(s) URL is left alone too, so a half-typed
   * or malformed value stays put for the admin to finish rather than
   * being wiped by a failed import.
   */
  const handleExternalUrl = async () => {
    const url = value.trim();
    if (!/^https?:\/\//i.test(url) || isOwnMediaUrl(url)) return;

    setBusy("import");
    const result = await importImageFromUrl(url);
    setBusy(null);
    if (result.success && result.publicUrl) {
      onChange(result.publicUrl);
      showToast("success", "تم استيراد الصورة إلى مخزن الموقع.");
    } else {
      // The pasted URL is deliberately left in the field. It is what the
      // admin meant to use, and clearing it would destroy the only copy
      // of it while explaining nothing.
      showToast(
        "error",
        `فشل استيراد الصورة: ${result.error ?? "خطأ غير معروف"}`
      );
    }
  };

  return (
    <AdminField label={label}>
      <div className="flex items-center gap-2">
        <AdminInput
          type="text"
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => void handleExternalUrl()}
          disabled={busy !== null}
          placeholder="https://... أو /scarface.png"
        />
        <GhostButton onClick={pickFile} disabled={busy !== null} className="shrink-0">
          {busy === "upload"
            ? "جارٍ الرفع..."
            : busy === "import"
              ? "جارٍ الاستيراد..."
              : "رفع صورة ⇪"}
        </GhostButton>
      </div>
      {busy !== null && (
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-accent-gold" />
        </div>
      )}
      {value && (
        <div className="mt-3 h-28 w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
          {/* Arbitrary admin-entered URLs can't go through next/image without config; plain img is intentional here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="معاينة الصورة"
            className="h-full w-full object-contain"
          />
        </div>
      )}
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />
    </AdminField>
  );
}
