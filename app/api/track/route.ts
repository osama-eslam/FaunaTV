import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/**
 * Analytics ingest endpoint — routed through the server (rather than a
 * direct client insert) specifically so Vercel's edge geo headers
 * (x-vercel-ip-country/-city) can be captured for the Geographic dashboard.
 * On any other host those headers simply aren't present and country/city
 * stay null — no geo-IP service is called, no location is guessed.
 *
 * Rate limited to 60 requests per minute per IP to protect against abuse.
 *
 * The insert runs through the caller's own session client rather than a
 * detached anonymous one, so `auth.uid()` is populated inside Postgres for a
 * signed-in visitor. That is what lets the row-level policy on
 * analytics_events tie `user_id` to the authenticated caller instead of
 * trusting whatever the request body claimed. Anonymous visitors carry no
 * session, so `auth.uid()` is null and `user_id` stays null — also allowed.
 */
export const runtime = "nodejs";

const VALID_TYPES = new Set(["pageview", "search", "vital", "error", "security"]);
const RATE_LIMIT_MAX = 60; // requests
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

// Every field below lands in a row an anonymous caller controls, so each one
// needs a ceiling — without them a single request can write an arbitrarily
// large blob, and the rate limit only caps how *often* that happens, not how
// big it gets. The limits are far above any value the client actually sends
// (a real `metadata` is a few hundred bytes) so legitimate events never trip.
const MAX_BODY_BYTES = 16 * 1024;
const MAX_METADATA_BYTES = 4 * 1024;
const MAX_SESSION_ID = 128;
const MAX_PATH = 512;
const MAX_REFERRER = 1024;
const MAX_SHORT_TEXT = 64; // device_type / browser / os / language
const MAX_SCREEN_DIMENSION = 20_000;

/** Trims a client-supplied string to its column's sane maximum; longer is abuse, not data. */
function clampText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

/** Screen size is the only numeric client input — keep it inside plausible device bounds. */
function clampDimension(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  return rounded > 0 && rounded <= MAX_SCREEN_DIMENSION ? rounded : null;
}

type TrackBody = {
  type?: string;
  path?: string;
  session_id?: string;
  /**
   * "There is a session cookie on this browser — go and check it."
   *
   * Replaces the old `user_id`, which was never used as an id: the handler
   * already refused to trust it and re-resolved the caller from the cookie,
   * so the only information it ever carried was whether to bother. Saying
   * that as a boolean lets the client answer it without loading supabase-js
   * (see lib/auth/sessionCookie.ts). `user_id` is still accepted so a page
   * served from cache before this change keeps being attributed correctly.
   */
  authenticated?: boolean;
  user_id?: string | null;
  referrer?: string | null;
  device_type?: string;
  browser?: string;
  os?: string;
  screen_width?: number;
  screen_height?: number;
  language?: string;
  metadata?: Record<string, unknown>;
};

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateLimitResult = checkRateLimit(ip, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW);

  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": rateLimitResult.retryAfter!.toString(),
        },
      }
    );
  }

  // Refuse oversized payloads before parsing them — reading the body first
  // would mean buffering whatever was sent.
  if (Number(request.headers.get("content-length") ?? "0") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let body: TrackBody;
  try {
    body = (await request.json()) as TrackBody;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const sessionId = clampText(body.session_id, MAX_SESSION_ID);
  if (!body.type || !VALID_TYPES.has(body.type) || !sessionId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const rawMetadata = body.metadata;
  if (
    rawMetadata !== undefined &&
    (typeof rawMetadata !== "object" || rawMetadata === null || Array.isArray(rawMetadata))
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const metadata = rawMetadata ?? {};
  if (JSON.stringify(metadata).length > MAX_METADATA_BYTES) {
    return NextResponse.json({ ok: false, error: "metadata_too_large" }, { status: 413 });
  }

  // `user_id` decides which account an event is attributed to, so it must
  // never be taken from the request body — any caller could otherwise write
  // events onto someone else's account. sendBeacon is same-origin, so the
  // session cookie rides along and we can resolve the real user from it.
  // Anonymous visitors claim no id and skip the auth round-trip entirely,
  // which keeps the overwhelmingly common path free of extra latency.
  // Read-only: this endpoint runs on every pageview via sendBeacon, and a
  // token refresh written back from a fire-and-forget response can invalidate
  // a live session. It only needs to identify the caller, never renew them.
  const supabase = await createSupabaseReadOnlyServerClient();

  let userId: string | null = null;
  if (body.authenticated === true || (typeof body.user_id === "string" && body.user_id.length > 0)) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userId = user?.id ?? null;
  }

  const country = request.headers.get("x-vercel-ip-country");
  const city = request.headers.get("x-vercel-ip-city");

  const { error } = await supabase.from("analytics_events").insert({
    type: body.type,
    session_id: sessionId,
    user_id: userId,
    path: clampText(body.path, MAX_PATH),
    referrer: clampText(body.referrer, MAX_REFERRER),
    country: country ? decodeURIComponent(country) : null,
    city: city ? decodeURIComponent(city) : null,
    device_type: clampText(body.device_type, MAX_SHORT_TEXT),
    browser: clampText(body.browser, MAX_SHORT_TEXT),
    os: clampText(body.os, MAX_SHORT_TEXT),
    screen_width: clampDimension(body.screen_width),
    screen_height: clampDimension(body.screen_height),
    language: clampText(body.language, MAX_SHORT_TEXT),
    metadata,
  });

  if (error) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
