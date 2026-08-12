/** Extracts the 11-character YouTube video id from any common URL form. */
export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /youtube\.com\/watch\?(?:.*&)?v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
    /youtube\.com\/live\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function youTubeThumbnail(id: string): string {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

/**
 * The embed and watch-page URL builders that used to live here now belong to
 * lib/videoSource.ts, alongside every other platform's. YouTube stopped being
 * a special case the moment a film could come from anywhere; what remains here
 * is only what is genuinely YouTube-specific (id extraction, the thumbnail
 * host) plus the timestamp helpers the chapter editor shares.
 */

/** Validates "mm:ss" or "hh:mm:ss" timestamps used by video chapters. */
export function isValidTimestamp(value: string): boolean {
  return /^(?:\d{1,2}:)?[0-5]?\d:[0-5]\d$/.test(value.trim());
}

/** "01:20" → 80 seconds; "1:02:03" → 3723 seconds. */
export function timestampToSeconds(value: string): number {
  const parts = value.trim().split(":").map(Number);
  return parts.reduce((total, part) => total * 60 + part, 0);
}
