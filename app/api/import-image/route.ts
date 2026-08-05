import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Lets the admin panel's image fields accept an external URL exactly like a
 * direct upload: fetches the remote image server-side (avoids the browser
 * CORS restriction a client-side fetch would hit), then re-uploads the bytes
 * into the same `faunatv-media` bucket `uploadLegendMedia` uses — so the
 * saved value is always our own storage URL, whether the admin picked a file
 * or pasted a link.
 *
 * Authenticated via the caller's real cookie-based Supabase session (same
 * mechanism app/super-admin/page.tsx uses) rather than a throwaway anonymous
 * client — no service-role key involved. This is what lets the storage RLS
 * policy (bucket_id = 'faunatv-media' and is_active_admin()) actually
 * see who's calling and pass for a real admin on its own merits.
 */

export const runtime = "nodejs";

const MEDIA_BUCKET = "faunatv-media";
const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/avif"];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

/** Blocks the obvious SSRF targets (loopback/link-local/private ranges) — this is an admin-only tool, not a public proxy. */
function isBlockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "::1" || host === "0.0.0.0") return true;
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 127) return true;
    if (a === 10) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  return false;
}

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
    return NextResponse.json({ error: "رابط الصورة مطلوب." }, { status: 400 });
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
  if (isBlockedHost(parsedUrl.hostname)) {
    return NextResponse.json({ error: "هذا الرابط غير مسموح به." }, { status: 400 });
  }

  let response: Response;
  try {
    response = await fetch(parsedUrl.toString(), {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTVAdmin/1.0)" },
    });
  } catch {
    return NextResponse.json({ error: "تعذر الوصول إلى هذا الرابط." }, { status: 400 });
  }

  if (!response.ok) {
    return NextResponse.json(
      { error: `فشل تحميل الصورة من الرابط (${response.status}).` },
      { status: 400 }
    );
  }

  const contentType = response.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  if (!ALLOWED_IMAGE_TYPES.includes(contentType)) {
    return NextResponse.json(
      { error: "نوع الملف غير مدعوم. المسموح: PNG, JPEG, WebP, AVIF." },
      { status: 400 }
    );
  }

  const declaredLength = Number(response.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "حجم الملف يتجاوز الحد الأقصى (5MB)." },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.byteLength > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "حجم الملف يتجاوز الحد الأقصى (5MB)." },
      { status: 400 }
    );
  }

  const extension = contentType.split("/")[1] ?? "png";
  const path = `${Date.now()}-${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, buffer, { contentType, upsert: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return NextResponse.json({ publicUrl: data.publicUrl });
}
