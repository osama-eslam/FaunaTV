import { lookup } from "node:dns/promises";

/**
 * SSRF guards for the endpoints that fetch an admin-supplied URL server-side.
 *
 * Shared rather than copied because there are two such endpoints now
 * (app/api/import-image and app/api/video-probe) and this is exactly the kind
 * of code that must not drift: a fix applied to one copy and not the other is
 * a hole nobody notices until it is used.
 */

/** True for any address that isn't a normal public internet destination. */
export function isBlockedAddress(address: string): boolean {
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
 * past. Acceptable because both endpoints are already behind an admin check.
 */
export async function isBlockedHost(hostname: string): Promise<boolean> {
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
