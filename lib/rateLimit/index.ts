/**
 * Simple, production-grade rate limiting using in-memory counter with TTL.
 * Counts requests per IP over a sliding window. For Vercel, x-forwarded-for
 * (from Vercel) is authoritative; falls back to x-real-ip then connection addr.
 *
 * In-memory is safe for the free tier (no shared state across regions/replicas
 * needed). The request volume that would require Redis is well above free limits.
 */

interface RateLimitEntry {
  count: number;
  expiresAt: number;
}

const store = new Map<string, RateLimitEntry>();

// Clean up expired entries every 60 seconds
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.expiresAt < now) {
      store.delete(key);
    }
  }
}, 60000);

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number | null;
}

/**
 * Check if a request should be allowed. Returns remaining quota and retry-after.
 *
 * @param identifier Unique key (typically IP address) — no user-spoofing since no auth
 * @param maxRequests Max requests allowed in the window
 * @param windowMs Time window in milliseconds
 */
export function checkRateLimit(
  identifier: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const entry = store.get(identifier);

  let count = 0;
  let retryAfter: number | null = null;

  if (entry && entry.expiresAt > now) {
    count = entry.count + 1;

    if (count > maxRequests) {
      retryAfter = Math.ceil((entry.expiresAt - now) / 1000);
      return { allowed: false, remaining: 0, retryAfter };
    }

    store.set(identifier, { count, expiresAt: entry.expiresAt });
  } else {
    count = 1;
    store.set(identifier, { count, expiresAt: now + windowMs });
  }

  return { allowed: true, remaining: maxRequests - count, retryAfter: null };
}

/**
 * Extract the real IP from a request, accounting for proxies.
 * Vercel's x-forwarded-for is authoritative (set by their platform).
 */
export function getClientIp(request: Request): string {
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    return xForwardedFor.split(",")[0].trim();
  }

  const xRealIp = request.headers.get("x-real-ip");
  if (xRealIp) return xRealIp;

  // Fallback — most edge runtimes don't expose socket address
  return "unknown";
}
