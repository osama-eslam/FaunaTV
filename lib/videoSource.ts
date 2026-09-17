import { extractYouTubeId, youTubeThumbnail } from "@/lib/youtube";

/**
 * Turns any pasted video link into something the site can actually play.
 *
 * The platform used to be YouTube and only YouTube: an editor pasted a watch
 * URL, an 11-character id was extracted from it, and every surface — the
 * theatre iframe, the shelf thumbnails, the JSON-LD — rebuilt a YouTube URL
 * from that id. A film hosted anywhere else could not be entered at all.
 *
 * This module replaces the id with the URL as the unit of truth. Nothing is
 * stored beyond what the editor typed; the provider, the embed URL and the
 * poster are all derived here, at render time. That ordering matters: when a
 * platform changes its embed path, one function changes and all 70-odd rows
 * follow, with no migration and no re-entry.
 *
 * ---------------------------------------------------------------------------
 * Never throws, never refuses
 * ---------------------------------------------------------------------------
 * An unrecognised host is not an error. It falls through to `generic`, which
 * frames the URL as given — plenty of platforms serve a working embed from
 * their canonical URL, and one we have never heard of should not be
 * un-enterable. The only input that returns null is one that is not a URL at
 * all. Callers must still handle null, but they will not see it for anything
 * an editor could reasonably paste.
 *
 * The cost of that openness is paid in the CSP: `frame-src`/`media-src` in
 * next.config.ts are correspondingly broad, and the note there explains why.
 */

export type VideoProviderId =
  | "youtube"
  | "vimeo"
  | "dailymotion"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "twitch"
  | "rumble"
  | "odysee"
  | "archive"
  | "streamable"
  | "wistia"
  | "loom"
  | "drive"
  | "bunny"
  | "cloudflare"
  | "file"
  | "generic";

export type VideoSource = {
  provider: VideoProviderId;
  /** Human-readable provider name, for the admin preview. */
  label: string;
  /**
   * `iframe` plays through the platform's own player; `file` is a media file
   * we hand to a native <video> element.
   */
  kind: "iframe" | "file";
  /** The `src` for whichever element `kind` selects. */
  url: string;
  /**
   * Whether `startSeconds` was actually honoured. Chapter lists are hidden
   * when it is false rather than rendering buttons that do nothing.
   */
  supportsSeek: boolean;
  /** Poster derivable from the URL alone, or null when only the platform knows it. */
  thumbnail: string | null;
  /** The canonical watch page — schema.org VideoObject.contentUrl. */
  watchUrl: string;
};

export type ResolveOptions = {
  /** Seek target. Ignored by providers whose player takes no start parameter. */
  startSeconds?: number | null;
  autoplay?: boolean;
  /**
   * The hostname embedding the player. Twitch refuses to frame without it.
   * Client callers should pass `window.location.hostname`.
   */
  host?: string;
};

/** Extensions we hand to a native <video> rather than to an iframe. */
const FILE_EXTENSIONS = [
  ".mp4",
  ".m4v",
  ".webm",
  ".ogv",
  ".ogg",
  ".mov",
  ".mkv",
  ".avi",
  // Adaptive manifests. Native playback only where the browser supports it
  // (Safari and iOS for HLS); adding hls.js/dash.js would mean a bundle and a
  // script-src entry, which is not worth it until a row actually needs one.
  ".m3u8",
  ".mpd",
];

export const PROVIDER_LABELS: Record<VideoProviderId, string> = {
  youtube: "YouTube",
  vimeo: "Vimeo",
  dailymotion: "Dailymotion",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  twitch: "Twitch",
  rumble: "Rumble",
  odysee: "Odysee",
  archive: "Internet Archive",
  streamable: "Streamable",
  wistia: "Wistia",
  loom: "Loom",
  drive: "Google Drive",
  bunny: "Bunny Stream",
  cloudflare: "Cloudflare Stream",
  file: "Direct file",
  generic: "Embedded link",
};

function parse(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    // A bare "example.com/x" is a URL an editor would expect to work.
    return new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }
}

/** Strips "www." so one comparison covers both forms. */
function hostOf(url: URL): string {
  return url.hostname.replace(/^www\./i, "").toLowerCase();
}

function isHost(url: URL, ...domains: string[]): boolean {
  const host = hostOf(url);
  return domains.some((domain) => host === domain || host.endsWith(`.${domain}`));
}

/** Appends query params without clobbering any the editor's URL already carried. */
function withParams(base: string, params: Record<string, string | undefined>): string {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, value);
  }
  return url.toString();
}

/** "3723" → "1h2m3s", the form Twitch's `time` parameter wants. */
function toHms(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h}h${m}m${s}s`;
}

export function resolveVideoSource(
  rawUrl: string | null | undefined,
  options: ResolveOptions = {}
): VideoSource | null {
  if (!rawUrl) return null;

  // A bare 11-character YouTube id — the shape the old `youtube_id` column
  // holds, and still what an editor pastes out of habit.
  const bareYouTubeId = /^[\w-]{11}$/.test(rawUrl.trim()) ? rawUrl.trim() : null;
  const url = bareYouTubeId ? parse(`https://www.youtube.com/watch?v=${bareYouTubeId}`) : parse(rawUrl);
  if (!url) return null;

  const { startSeconds, autoplay, host } = options;
  const start = typeof startSeconds === "number" && startSeconds > 0 ? Math.floor(startSeconds) : null;
  const autoplayParam = autoplay ? "1" : undefined;
  const canonical = url.toString();

  const make = (
    provider: VideoProviderId,
    fields: Partial<VideoSource> & Pick<VideoSource, "url">
  ): VideoSource => ({
    provider,
    label: PROVIDER_LABELS[provider],
    kind: "iframe",
    supportsSeek: false,
    thumbnail: null,
    watchUrl: canonical,
    ...fields,
  });

  /* ----------------------------- YouTube ----------------------------- */
  const youTubeId = extractYouTubeId(canonical);
  if (youTubeId) {
    return make("youtube", {
      url: withParams(`https://www.youtube-nocookie.com/embed/${youTubeId}`, {
        start: start ? String(start) : undefined,
        autoplay: autoplayParam,
      }),
      supportsSeek: true,
      thumbnail: youTubeThumbnail(youTubeId),
      watchUrl: `https://www.youtube.com/watch?v=${youTubeId}`,
    });
  }

  /* ------------------------------ Vimeo ------------------------------ */
  if (isHost(url, "vimeo.com")) {
    // /123456789, /123456789/privacyhash, or an already-embeddable
    // player.vimeo.com/video/123456789 link.
    const segments = url.pathname.split("/").filter(Boolean);
    const idIndex = segments.findIndex((s) => /^\d+$/.test(s));
    if (idIndex !== -1) {
      const id = segments[idIndex];
      const privacyHash = segments[idIndex + 1];
      const base = withParams(`https://player.vimeo.com/video/${id}`, {
        // Unlisted videos only embed when their hash travels with them.
        h: privacyHash && /^[0-9a-f]+$/i.test(privacyHash) ? privacyHash : undefined,
        autoplay: autoplayParam,
      });
      return make("vimeo", {
        // Vimeo takes its seek target as a fragment, not a query parameter.
        url: start ? `${base}#t=${start}s` : base,
        supportsSeek: true,
        watchUrl: `https://vimeo.com/${id}`,
      });
    }
  }

  /* --------------------------- Dailymotion --------------------------- */
  if (isHost(url, "dailymotion.com", "dai.ly")) {
    const id = isHost(url, "dai.ly")
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.pathname.split("/").filter(Boolean).pop();
    if (id) {
      return make("dailymotion", {
        url: withParams(`https://www.dailymotion.com/embed/video/${id}`, {
          start: start ? String(start) : undefined,
          autoplay: autoplayParam,
        }),
        supportsSeek: true,
        thumbnail: `https://www.dailymotion.com/thumbnail/video/${id}`,
        watchUrl: `https://www.dailymotion.com/video/${id}`,
      });
    }
  }

  /* ---------------------------- Facebook ----------------------------- */
  if (isHost(url, "facebook.com", "fb.watch")) {
    return make("facebook", {
      url: withParams("https://www.facebook.com/plugins/video.php", {
        href: canonical,
        show_text: "false",
        t: start ? String(start) : undefined,
        autoplay: autoplayParam,
      }),
      supportsSeek: true,
    });
  }

  /* ---------------------------- Instagram ---------------------------- */
  if (isHost(url, "instagram.com")) {
    const code = url.pathname.match(/\/(?:p|reel|reels|tv)\/([\w-]+)/)?.[1];
    if (code) {
      return make("instagram", {
        url: `https://www.instagram.com/p/${code}/embed`,
        watchUrl: `https://www.instagram.com/p/${code}/`,
      });
    }
  }

  /* ------------------------------ TikTok ----------------------------- */
  if (isHost(url, "tiktok.com")) {
    const id = url.pathname.match(/\/video\/(\d+)/)?.[1];
    if (id) return make("tiktok", { url: `https://www.tiktok.com/embed/v2/${id}` });
  }

  /* ------------------------------ Twitch ----------------------------- */
  if (isHost(url, "twitch.tv")) {
    const videoId = url.pathname.match(/\/videos\/(\d+)/)?.[1];
    const channel = url.pathname.split("/").filter(Boolean)[0];
    // Twitch refuses to frame unless the embedding hostname is declared.
    const parent = host ?? undefined;
    if (videoId) {
      return make("twitch", {
        url: withParams("https://player.twitch.tv/", {
          video: videoId,
          parent,
          time: start ? toHms(start) : undefined,
          autoplay: autoplay ? "true" : "false",
        }),
        supportsSeek: true,
      });
    }
    if (channel) {
      return make("twitch", {
        url: withParams("https://player.twitch.tv/", {
          channel,
          parent,
          autoplay: autoplay ? "true" : "false",
        }),
      });
    }
  }

  /* ------------------------------ Rumble ----------------------------- */
  if (isHost(url, "rumble.com")) {
    // Rumble's embeds are already /embed/<id>/; a watch URL cannot be
    // converted without their API, so only the embed form is recognised.
    const embedId = url.pathname.match(/\/embed\/([\w.-]+)/)?.[1];
    if (embedId) return make("rumble", { url: `https://rumble.com/embed/${embedId}/` });
  }

  /* ------------------------------ Odysee ----------------------------- */
  if (isHost(url, "odysee.com")) {
    if (url.pathname.startsWith("/$/embed/")) return make("odysee", { url: canonical });
    const path = url.pathname.replace(/^\//, "");
    if (path) return make("odysee", { url: `https://odysee.com/$/embed/${path}` });
  }

  /* ------------------------ Internet Archive ------------------------- */
  if (isHost(url, "archive.org")) {
    const id = url.pathname.match(/\/(?:details|embed|download)\/([^/]+)/)?.[1];
    if (id) {
      return make("archive", {
        url: withParams(`https://archive.org/embed/${id}`, {
          start: start ? String(start) : undefined,
        }),
        supportsSeek: true,
        thumbnail: `https://archive.org/services/img/${id}`,
        watchUrl: `https://archive.org/details/${id}`,
      });
    }
  }

  /* ---------------------------- Streamable --------------------------- */
  if (isHost(url, "streamable.com")) {
    const id = url.pathname.split("/").filter(Boolean).pop();
    if (id) return make("streamable", { url: `https://streamable.com/e/${id}` });
  }

  /* ------------------------------ Wistia ----------------------------- */
  if (isHost(url, "wistia.com", "wistia.net", "wi.st")) {
    const id = url.pathname.match(/\/(?:medias|embed\/iframe)\/([\w-]+)/)?.[1];
    if (id) return make("wistia", { url: `https://fast.wistia.net/embed/iframe/${id}` });
  }

  /* ------------------------------- Loom ------------------------------ */
  if (isHost(url, "loom.com")) {
    const id = url.pathname.match(/\/(?:share|embed)\/([\w-]+)/)?.[1];
    if (id) return make("loom", { url: `https://www.loom.com/embed/${id}` });
  }

  /* --------------------------- Google Drive -------------------------- */
  if (isHost(url, "drive.google.com")) {
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] ?? url.searchParams.get("id");
    if (id) return make("drive", { url: `https://drive.google.com/file/d/${id}/preview` });
  }

  /* ------------ Purpose-built video CDNs: already embeds ------------- */
  if (isHost(url, "mediadelivery.net")) return make("bunny", { url: canonical });
  if (isHost(url, "cloudflarestream.com") || isHost(url, "videodelivery.net")) {
    return make("cloudflare", { url: canonical });
  }

  /* --------------------------- Direct file --------------------------- */
  const pathname = url.pathname.toLowerCase();
  if (FILE_EXTENSIONS.some((ext) => pathname.endsWith(ext))) {
    return make("file", { kind: "file", url: canonical, supportsSeek: true });
  }

  /* ---------------------------- Fall-through -------------------------- */
  // Deliberately last and deliberately permissive: an unknown platform is
  // framed as given rather than rejected. If the platform sends
  // X-Frame-Options the browser will refuse it, which is a visible, honest
  // outcome — and strictly better than an editor being unable to save.
  return make("generic", { url: canonical });
}

/* ------------------------------------------------------------------ */
/* Wikimedia Commons quality ladder                                     */
/* ------------------------------------------------------------------ */

/**
 * The heights offered in the quality menu, highest first.
 *
 * Commons also generates 1440p and 2160p for a 4K source, and they are
 * deliberately not here: the 1440p rendition of a seven-minute film is 281 MB,
 * which no direct-file playback can stream. The ladder stops where the file
 * sizes stop being usable.
 */
export const WIKIMEDIA_LADDER_HEIGHTS = [1080, 720, 480, 360, 240] as const;

export type VideoRendition = {
  height: number;
  /** "720p" — what the menu shows. */
  label: string;
  url: string;
  /** Byte size, when the probe learned it. Drives the Auto choice. */
  bytes: number | null;
};

/**
 * Commons serves each transcode at a predictable path built from the original
 * file's own name:
 *
 *   original    .../wikipedia/commons/5/5f/NAME.webm
 *   transcoded  .../wikipedia/commons/transcoded/5/5f/NAME.webm/NAME.webm.480p.vp9.webm
 *
 * Given either form this returns the shared prefix, so a height can be swapped
 * without re-deriving anything. Returns null for any URL that is not a Commons
 * media file — every other platform keeps its single source.
 */
export function wikimediaTranscodePrefix(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.hostname.toLowerCase() !== "upload.wikimedia.org") return null;

  const segments = url.pathname.split("/").filter(Boolean);
  const last = segments[segments.length - 1];
  if (!last) return null;

  // Already a transcode: strip the ".<height>p.<codec>.<container>" suffix and
  // the prefix is what remains, directory included.
  const transcodeMatch = last.match(/^(.+?)\.(\d{3,4})p\.(?:vp9|vp8|h264)\.(?:webm|mp4)$/i);
  if (transcodeMatch) {
    segments[segments.length - 1] = transcodeMatch[1];
    return `${url.origin}/${segments.join("/")}`;
  }

  // An original file. Commons nests transcodes in a directory named after the
  // file itself, under a "transcoded" sibling of the hashed path.
  if (!/\.(webm|ogv|ogg|mp4|mov)$/i.test(last)) return null;
  const commonsIndex = segments.indexOf("commons");
  if (commonsIndex === -1 || segments.includes("transcoded")) return null;

  const rebuilt = [
    ...segments.slice(0, commonsIndex + 1),
    "transcoded",
    ...segments.slice(commonsIndex + 1),
    last,
  ];
  return `${url.origin}/${rebuilt.join("/")}`;
}

/** Every rendition Commons *might* have for this file, before availability is known. */
export function wikimediaLadderCandidates(rawUrl: string | null | undefined): VideoRendition[] {
  const prefix = wikimediaTranscodePrefix(rawUrl);
  if (!prefix) return [];
  return WIKIMEDIA_LADDER_HEIGHTS.map((height) => ({
    height,
    label: `${height}p`,
    url: `${prefix}.${height}p.vp9.webm`,
    bytes: null,
  }));
}

/**
 * The URL to play for a video row, tolerating rows written before the
 * multi-platform migration.
 *
 * `source_url` is the field editors write now. Rows created earlier have only
 * the YouTube columns, and a database that has not had the migration applied
 * yet returns no `source_url` at all — both read through here rather than
 * making every call site remember the fallback chain.
 */
export function videoSourceUrl(row: {
  source_url?: string | null;
  youtube_url?: string | null;
  youtube_id?: string | null;
}): string | null {
  return (
    row.source_url?.trim() || row.youtube_url?.trim() || row.youtube_id?.trim() || null
  );
}

/**
 * The poster for a video, in priority order: the editor's explicit override,
 * then whatever the provider's URL scheme gives away, then nothing.
 *
 * Callers supply their own last-resort image (the legend's artwork); this
 * returns null rather than inventing one, because a wrong poster is worse
 * than a caller-chosen fallback.
 */
export function videoThumbnail(
  rawUrl: string | null | undefined,
  posterOverride?: string | null
): string | null {
  const override = posterOverride?.trim();
  // An override that is itself a video file is skipped, not trusted. One row
  // carried a 239MB Wikimedia .webm as its poster; rendered in an <img>, the
  // phone started downloading the whole film the moment the card scrolled into
  // view, and mobile browsers crashed.
  if (override && !isVideoFileUrl(override)) return override;
  return resolveVideoSource(rawUrl)?.thumbnail ?? null;
}

/** True when a URL's path ends in one of the native video/manifest extensions. */
export function isVideoFileUrl(raw: string): boolean {
  const url = parse(raw);
  if (!url) return false;
  const path = url.pathname.toLowerCase();
  return FILE_EXTENSIONS.some((ext) => path.endsWith(ext));
}
