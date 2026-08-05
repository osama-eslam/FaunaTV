"use client";

import { useRef, useState } from "react";
import { uploadLegendMedia } from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";
import { AdminField, AdminInput, GhostButton } from "./fields";

/**
 * Image field backed by Supabase Storage, with a direct-URL fallback
 * (useful for referencing existing /public assets) and a live preview.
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
  const [uploading, setUploading] = useState(false);

  const pickFile = () => fileInput.current?.click();

  const handleFile = async (file: File) => {
    setUploading(true);
    const result = await uploadLegendMedia(file);
    setUploading(false);
    if (result.success && result.publicUrl) {
      onChange(result.publicUrl);
      showToast("success", "تم رفع الصورة بنجاح.");
    } else {
      showToast("error", `فشل رفع الصورة: ${result.error ?? "خطأ غير معروف"}`);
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
          placeholder="https://... أو /scarface.png"
        />
        <GhostButton onClick={pickFile} disabled={uploading} className="shrink-0">
          {uploading ? "جارٍ الرفع..." : "رفع صورة ⇪"}
        </GhostButton>
      </div>
      {uploading && (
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
