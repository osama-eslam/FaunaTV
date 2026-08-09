import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * A Supabase client authenticated with the service-role key, which bypasses
 * RLS entirely.
 *
 * This exists for exactly two callers, both of which run on the server with no
 * user session and therefore cannot act as the user:
 *
 *   - the Paymob webhook, which must write entitlements and subscriptions for
 *     a user who is not making the request;
 *   - the exchange-rate cache, which writes a table no client may touch.
 *
 * Rules for anything that imports this:
 *
 *   1. Never import it into a Client Component, or anything a Client
 *      Component imports. The key would be inlined into the browser bundle.
 *   2. Never derive the acted-upon user from request input. The webhook takes
 *      the user from the transaction row it looked up by Paymob order id —
 *      never from the request body, which an attacker controls.
 *   3. Keep its use to the narrowest possible surface. Every query it runs is
 *      a query with no authorisation check behind it.
 *
 * Throws rather than falling back to the anon key: silently degrading to a
 * client that cannot write would turn a misconfiguration into a payment that
 * is taken but never activated.
 */
export function createSupabaseServiceClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL are required for " +
        "server-side payment processing. Set them in .env.local — see .env.example."
    );
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** True when the service role is configured — lets callers degrade with a clear message. */
export function hasServiceRole(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
