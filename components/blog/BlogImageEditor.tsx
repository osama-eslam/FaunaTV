"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { useAuth } from "@/lib/auth/useAuth";

const OWNER_EMAIL = "osamaeldeep113@gmail.com";

/**
 * Featured-image renderer for blog articles/events/legends that also acts as
 * an editor — but ONLY for the platform owner.
 *
 * For every other reader it renders exactly the same figure the page already
 * showed (image + required attribution), so the markup never changes for
 * non-owners. For the owner it adds an edit menu overlaying the image:
 * swap/upload a new image, or delete the current one. All three operations go
 * through /api/blog/image, which re-validates the sender's email on the
 * server and writes to the blog project with its secret key — the client's
 * email check here only decides what the UI shows.
 */
export default function BlogImageEditor({
  articleId,
  currentImageUrl,
  currentImageAlt,
  currentImageWidth,
  currentImageHeight,
  currentAttribution,
  currentSourcePage,
  imageCreditPrefix,
  onImageUpdated,
}: {
  articleId: string;
  currentImageUrl: string | null;
  currentImageAlt: string | null;
  currentImageWidth: number | null;
  currentImageHeight: number | null;
  currentAttribution?: string | null;
  currentSourcePage?: string | null;
  imageCreditPrefix?: string;
  onImageUpdated?: (newUrl: string | null) => void;
}) {
  const { user, loading: authLoading } = useAuth();
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState<"upload" | "replace" | "delete" | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const isOwner = !authLoading && user?.email?.toLowerCase() === OWNER_EMAIL;

  const flash = useCallback((kind: "success" | "error", text: string) => {
    setNotice({ kind, text });
    window.setTimeout(() => setNotice(null), 4000);
  }, []);

  const upload = useCallback(
    async (file: File, mode: "upload" | "replace") => {
      setBusy(mode);
      const fd = new FormData();
      fd.append("file", file);
      fd.append("articleId", articleId);

      try {
        const res = await fetch("/api/blog/image", {
          method: mode === "replace" ? "PUT" : "POST",
          body: fd,
        });
        const data = (await res.json()) as { publicUrl?: string; error?: string };
        if (!res.ok) throw new Error(data.error ?? "خطأ غير معروف");

        if (data.publicUrl) {
          setPreviewUrl(data.publicUrl);
          onImageUpdated?.(data.publicUrl);
        }
        flash("success", mode === "replace" ? "تم تبديل الصورة." : "تم رفع الصورة.");
      } catch (err) {
        flash("error", err instanceof Error ? err.message : "فشل العملية.");
      } finally {
        setBusy(null);
        setShowMenu(false);
      }
    },
    [articleId, onImageUpdated, flash]
  );

  const handleFile = (file: File) => {
    const mode = currentImageUrl ? "replace" : "upload";
    void upload(file, mode);
  };

  const handleDelete = async () => {
    setBusy("delete");
    try {
      const res = await fetch("/api/blog/image", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articleId }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "خطأ غير معروف");

      setPreviewUrl(null);
      onImageUpdated?.(null);
      flash("success", "تم حذف الصورة.");
    } catch (err) {
      flash("error", err instanceof Error ? err.message : "فشل الحذف.");
    } finally {
      setBusy(null);
      setShowMenu(false);
    }
  };

  const caption = currentAttribution ? (
    <figcaption className="mt-3 text-micro leading-relaxed text-neutral-500">
      {imageCreditPrefix}{" "}
      {currentSourcePage ? (
        <a
          href={currentSourcePage}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
        >
          {currentAttribution}
        </a>
      ) : (
        currentAttribution
      )}
    </figcaption>
  ) : null;

  if (!isOwner) {
    if (!currentImageUrl) return null;
    return (
      <figure className="mt-10">
        <Image
          src={currentImageUrl}
          alt={currentImageAlt ?? ""}
          width={currentImageWidth ?? 1200}
          height={currentImageHeight ?? 675}
          priority
          className="w-full rounded-2xl border border-edge-hairline object-cover"
        />
        {caption}
      </figure>
    );
  }

  const displayUrl = previewUrl ?? currentImageUrl;

  return (
    <figure className="mt-10">
      <div className="group relative">
        {displayUrl ? (
          <Image
            src={displayUrl}
            alt={currentImageAlt ?? ""}
            width={currentImageWidth ?? 1200}
            height={currentImageHeight ?? 675}
            priority
            className="w-full rounded-2xl border border-edge-hairline object-cover"
          />
        ) : (
          <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-edge-strong bg-white/[0.02] text-sm text-neutral-500">
            لا توجد صورة مميزة
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowMenu((v) => !v)}
          disabled={busy !== null}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-accent-gold group-hover:opacity-100 disabled:opacity-40"
          aria-label="تعديل الصورة"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>

        {showMenu && (
          <div className="absolute right-3 top-14 z-20 w-44 overflow-hidden rounded-xl border border-edge bg-neutral-900/95 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={busy !== null}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-neutral-200 hover:bg-white/5 disabled:opacity-40"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent-gold" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              {currentImageUrl ? "تبديل الصورة" : "إضافة صورة"}
            </button>
            {currentImageUrl && (
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={busy !== null}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-40"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                حذف الصورة
              </button>
            )}
          </div>
        )}

        {busy && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/50">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" />
          </div>
        )}

        {notice && (
          <div
            className={`absolute inset-x-3 bottom-3 z-20 rounded-lg px-3 py-2 text-xs font-semibold backdrop-blur-sm ${
              notice.kind === "success"
                ? "bg-emerald-950/80 text-emerald-300"
                : "bg-red-950/80 text-red-300"
            }`}
          >
            {notice.text}
          </div>
        )}

        <input
          ref={fileInput}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </div>
      {displayUrl && caption}
    </figure>
  );
}