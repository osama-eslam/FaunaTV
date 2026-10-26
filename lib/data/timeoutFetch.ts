/**
 * How long one Supabase round trip may take before it counts as an outage.
 * See lib/data/safe.ts.
 */
export const SUPABASE_TIMEOUT_MS = 5_000;

/**
 * `fetch` with a hard timeout, for the `global.fetch` option of every
 * server-side Supabase client. A restricted project answers fast with an
 * error, but a project that is down or unreachable can hold a connection open
 * long enough to stall a whole build — this turns that into an ordinary error.
 *
 * Its own module, free of Next imports, because lib/supabase.ts (which ships
 * to the browser) needs it too.
 */
export const timeoutFetch: typeof fetch = (input, init) => {
  const timeout = AbortSignal.timeout(SUPABASE_TIMEOUT_MS);
  const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  return fetch(input, { ...init, signal });
};
