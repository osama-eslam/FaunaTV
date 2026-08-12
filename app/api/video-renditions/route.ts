import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { wikimediaLadderCandidates, type VideoRendition } from "@/lib/videoSource";

/**
 * Which quality renditions a Wikimedia Commons film actually has.
 *
 * Commons generates transcodes only up to the source resolution, and the set
 * differs per file, so the quality menu cannot be a fixed list — it has to be
 * asked. This asks once per file and caches the answer.
 *
 * ---------------------------------------------------------------------------
 * Why the server asks, and not the browser
 * ---------------------------------------------------------------------------
 * Commons sends `access-control-allow-origin: *`, so the browser *could* HEAD
 * these itself. It should not. Probing five URLs in quick succession draws
 * 429s from upload.wikimedia.org — measured, repeatedly, while building this:
 * alternating requests came back rate-limited even with seconds between them.
 * Done in the browser that cost is paid again by every visitor, and a 429
 * arriving at the wrong moment would silently delete a real quality from the
 * menu. Asking here means one probe per film for the whole site, cached.
 *
 * ---------------------------------------------------------------------------
 * A 429 is not an absence
 * ---------------------------------------------------------------------------
 * The load-bearing rule. Only a 404 proves a rendition does not exist;
 * everything else — 429, a 5xx, a timeout — means "unknown", and an unknown
 * rendition is kept rather than dropped. Treating a rate-limit as absence is
 * exactly how 720p would vanish from a film that has it.
 *
 * ---------------------------------------------------------------------------
 * Not an open proxy
 * ---------------------------------------------------------------------------
 * This route is public, because the player needs it for signed-out readers.
 * It is safe to be public because it never fetches a caller-supplied URL: the
 * caller passes a URL, the ladder is *rebuilt* from it by
 * wikimediaLadderCandidates, and only URLs that function produces — always
 * `upload.wikimedia.org`, always a transcode path — are ever requested. A URL
 * that is not a Commons media file yields an empty ladder and no fetch at all.
 */

export const runtime = "nodejs";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * One rendition: does it exist, and how big is it? Only a 404 answers "no".
 *
 * Retries once on a 429 because that status is both common here and costly:
 * the rendition survives it either way, but its size does not, and Auto needs
 * sizes to choose on bitrate rather than on a height guess.
 */
async function probe(rendition: VideoRendition, attempt = 0): Promise<VideoRendition | null> {
  try {
    const response = await fetch(rendition.url, {
      method: "HEAD",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTV/1.0)" },
      signal: AbortSignal.timeout(8000),
    });

    if (response.status === 404) return null;

    if (response.status === 429 && attempt === 0) {
      await sleep(1200);
      return probe(rendition, 1);
    }

    // Size is only believable on a success. A 429 or a 5xx carries the
    // content-length of its own error body — a few hundred bytes — and
    // recording that as the film's size would tell Auto that a 70 MB
    // rendition is featherweight and safe to pick on any connection.
    if (!response.ok) return { ...rendition, bytes: null };

    const length = response.headers.get("content-length");
    const bytes = length ? Number(length) : null;
    return { ...rendition, bytes: Number.isFinite(bytes) ? bytes : null };
  } catch {
    // Timed out or the connection failed — unknown, so kept. The player finds
    // out for certain if the viewer selects it.
    return rendition;
  }
}

const laddersFor = unstable_cache(
  async (sourceUrl: string): Promise<VideoRendition[]> => {
    const candidates = wikimediaLadderCandidates(sourceUrl);
    if (candidates.length === 0) return [];

    // Sequential, not parallel. Five simultaneous HEADs is precisely the burst
    // that triggers the rate limiting described above, and this runs once per
    // film — there is nothing to gain by rushing it.
    const found: VideoRendition[] = [];
    for (const [index, candidate] of candidates.entries()) {
      // Paced. Back-to-back HEADs draw 429s from upload.wikimedia.org — every
      // second request, measured — and a rate-limited probe loses the file
      // size even though the rendition is kept. Half a second between them is
      // free on a result cached for a week, and it is the difference between
      // Auto choosing on real bitrates and Auto guessing from heights.
      if (index > 0) await sleep(500);
      const result = await probe(candidate);
      if (result) found.push(result);
    }
    return found;
  },
  ["wikimedia-renditions"],
  { revalidate: 60 * 60 * 24 * 7 }
);

export async function GET(request: Request) {
  const sourceUrl = new URL(request.url).searchParams.get("url")?.trim();
  if (!sourceUrl) {
    return NextResponse.json({ renditions: [] });
  }

  const renditions = await laddersFor(sourceUrl);
  return NextResponse.json(
    { renditions },
    // The ladder for a given file changes essentially never.
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } }
  );
}
