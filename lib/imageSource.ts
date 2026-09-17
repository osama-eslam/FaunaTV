/**
 * Decides which artwork URLs next/image may hand to the site's image loader.
 *
 * Artwork URLs are admin-supplied and can therefore be anything. Only
 * Supabase Storage public objects can be resized (lib/imageLoader.ts);
 * anything else is rendered `unoptimized` — served as-is, exactly as the whole
 * site was served while it ran without an optimizer.
 *
 * This is a safety net, not the intended path. Pasted URLs are imported
 * into our own bucket on entry (components/admin/ImageUploadField.tsx), so
 * anything reaching this predicate as "unoptimizable" is either a row that
 * predates that import or one written directly to the database.
 */

const STORAGE_OBJECT_PATH = "/storage/v1/object/public/";

/**
 * True when the source must bypass the image loader: /public files, YouTube
 * thumbnails and hotlinked hosts. An unparseable or empty value also returns
 * true so the caller renders it rather than throwing — a broken <img> is a far
 * better outcome than a dead page.
 */
export function needsUnoptimized(src: string | null | undefined): boolean {
  if (!src) return true;
  try {
    const url = new URL(src);
    return !(
      url.hostname.endsWith(".supabase.co") && url.pathname.startsWith(STORAGE_OBJECT_PATH)
    );
  } catch {
    return true;
  }
}
