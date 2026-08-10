import { lookup } from "node:dns/promises";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Lets the admin panel's image fields accept an external URL exactly like a
 * direct upload: fetches the remote image server-side (avoids the browser
 * CORS restriction a client-side fetch would hit), then re-uploads the bytes
 * into the same bucket `uploadLegendMedia` uses — so the
 * saved value is always our own storage URL, whether the admin picked a file
 * or pasted a link.
 *
 * Authenticated via the caller's real cookie-based Supabase session (same
 * mechanism app/super-admin/page.tsx uses) rather than a throwaway anonymous
 * client — no service-role key involved. This is what lets the storage RLS
 * policy (bucket_id = MEDIA_BUCKET and is_active_admin()) actually
 * see who's calling and pass for a real admin on its own merits.
 */

export const runtime = "nodejs";

/**
 * Must stay identical to MEDIA_BUCKET in lib/supabase.ts — see the note there
 * for why the bucket keeps its pre-rebrand name. Duplicated rather than
 * imported because that module instantiates the browser client at import time.
 */
const MEDIA_BUCKET = "wild-legends-media";
const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/avif"];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

/** True for any address that isn't a normal public internet destination. */
function isBlockedAddress(address: string): boolean {
  const host = address.toLowerCase().replace(/^\[|\]$/g, "");

  // An IPv4-mapped IPv6 address (::ffff:169.254.169.254) reaches exactly the
  // same host as the bare IPv4 form, so unwrap it before testing.
  const mapped = host.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/);
  const candidate = mapped ? mapped[1] : host;

  const ipv4 = candidate.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true; // link-local, incl. cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // carrier-grade NAT
    if (a === 198 && (b === 18 || b === 19)) return true; // benchmarking range
    if (a >= 224) return true; // multicast + reserved
    return false;
  }

  if (candidate === "::" || candidate === "::1") return true;
  if (/^f[cd]/.test(candidate)) return true; // unique local, fc00::/7
  if (/^fe[89ab]/.test(candidate)) return true; // link-local, fe80::/10
  return false;
}

/**
 * A hostname is only safe if the address it actually resolves to is safe.
 * Testing the literal text alone let `metadata.example.com` through even when
 * it pointed straight at 169.254.169.254. A failed lookup counts as blocked:
 * the fetch would fail anyway, so refusing is the safe default.
 *
 * This narrows SSRF rather than eliminating it — a name that resolves
 * differently here than it does inside fetch (DNS rebinding) still slips
 * past. Acceptable because the endpoint is already behind an admin check.
 */
async function isBlockedHost(hostname: string): Promise<boolean> {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost")) return true;
  if (isBlockedAddress(host)) return true;

  try {
    const resolved = await lookup(host, { all: true });
    return resolved.some((entry) => isBlockedAddress(entry.address));
  } catch {
    return true;
  }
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
  if (await isBlockedHost(parsedUrl.hostname)) {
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
