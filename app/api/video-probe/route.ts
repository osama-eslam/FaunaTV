import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isBlockedHost } from "@/lib/net/ssrf";

/**
 * Reports what a direct video URL actually weighs, before an editor publishes
 * it.
 *
 * This exists because of a real failure. A 1080p VP9 file from Wikimedia was
 * added and played terribly — and nothing in the admin panel gave any hint
 * why, because the link was perfectly valid. The file was 147 MB. A direct
 * media file has no adaptive streaming: the browser pulls the single rendition
 * that exists, so a viewer on anything but a fast connection stalls, and the
 * editor has no way to know that from the URL alone.
 *
 * A size is the one fact that turns "the video is bad" into "the video is
 * 147 MB, use the 480p transcode". Cheap to obtain (a HEAD, no body) and
 * decisive.
 *
 * Server-side rather than a fetch from the admin page: `connect-src` in the
 * CSP is deliberately narrow, and widening it to every origin so the browser
 * could HEAD an arbitrary host would trade a real restriction for a
 * convenience. Same admin gate and the same SSRF guards as
 * app/api/import-image.
 */

export const runtime = "nodejs";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "يجب تسجيل الدخول." }, { status: 401 });
  }

  const { data: isAdmin, error: adminCheckError } = await supabase.rpc("is_active_admin");
  if (adminCheckError || !isAdmin) {
    return NextResponse.json({ error: "غير مصرَّح لك بتنفيذ هذا الإجراء." }, { status: 403 });
  }

  let body: { url?: string };
  try {
    body = (await request.json()) as { url?: string };
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  const rawUrl = typeof body.url === "string" ? body.url.trim() : "";
  if (!rawUrl) {
    return NextResponse.json({ error: "الرابط مطلوب." }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: "الرابط غير صالح." }, { status: 400 });
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return NextResponse.json({ error: "الرابط غير صالح." }, { status: 400 });
  }
  if (await isBlockedHost(parsedUrl.hostname)) {
    return NextResponse.json({ error: "هذا الرابط غير مسموح به." }, { status: 400 });
  }

  let response: Response;
  try {
    response = await fetch(parsedUrl.toString(), {
      method: "HEAD",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTVAdmin/1.0)" },
      // A probe must never hold the editor's form hostage; the field stays
      // usable whether or not this answers.
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return NextResponse.json({ error: "تعذر الوصول إلى هذا الرابط." }, { status: 400 });
  }

  if (!response.ok) {
    return NextResponse.json(
      { error: `الخادم رفض الرابط (${response.status}).` },
      { status: 400 }
    );
  }

  const contentType = response.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  const lengthHeader = response.headers.get("content-length");
  const bytes = lengthHeader ? Number(lengthHeader) : null;

  return NextResponse.json({
    contentType,
    bytes: Number.isFinite(bytes) ? bytes : null,
    // Whether the host will serve byte ranges. Without it a browser cannot
    // seek: it must download from the start every time, which turns a scrub
    // into a re-download.
    acceptsRanges: (response.headers.get("accept-ranges") ?? "").toLowerCase().includes("bytes"),
  });
}
