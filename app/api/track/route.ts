import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/**
 * Analytics ingest endpoint — routed through the server (rather than a
 * direct client insert) specifically so Vercel's edge geo headers
 * (x-vercel-ip-country/-city) can be captured for the Geographic dashboard.
 * On any other host those headers simply aren't present and country/city
 * stay null — no geo-IP service is called, no location is guessed.
 *
 * Rate limited to 60 requests per minute per IP to protect against abuse.
 */
export const runtime = "nodejs";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const VALID_TYPES = new Set(["pageview", "search", "vital", "error", "security"]);
const RATE_LIMIT_MAX = 60; // requests
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

type TrackBody = {
  type?: string;
  path?: string;
  session_id?: string;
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

  let body: TrackBody;
  try {
    body = (await request.json()) as TrackBody;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!body.type || !VALID_TYPES.has(body.type) || !body.session_id) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const country = request.headers.get("x-vercel-ip-country");
  const city = request.headers.get("x-vercel-ip-city");

  const { error } = await supabase.from("analytics_events").insert({
    type: body.type,
    session_id: body.session_id,
    user_id: body.user_id ?? null,
    path: body.path ?? null,
    referrer: body.referrer ?? null,
    country: country ? decodeURIComponent(country) : null,
    city: city ? decodeURIComponent(city) : null,
    device_type: body.device_type ?? null,
    browser: body.browser ?? null,
    os: body.os ?? null,
    screen_width: body.screen_width ?? null,
    screen_height: body.screen_height ?? null,
    language: body.language ?? null,
    metadata: body.metadata ?? {},
  });

  if (error) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
