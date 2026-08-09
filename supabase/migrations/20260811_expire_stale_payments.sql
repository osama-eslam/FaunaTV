-- ==================================================================
-- Retire abandoned checkouts.
--
-- Additive and non-destructive: one new function, no schema change, no policy
-- change, and no row rewritten except the ones this is for.
--
-- ------------------------------------------------------------------
-- The problem
-- ------------------------------------------------------------------
-- app/api/premium/checkout/route.ts writes a 'pending' row before sending the
-- customer to Paymob, then moves it to 'processing' once the intention is
-- created. Both of those are correct — the row has to exist before the
-- redirect, or a notification arriving first would have nothing to activate.
--
-- But a customer who simply closes the Paymob tab produces no notification at
-- all. Nothing ever moves that row again. Observed on the live database: three
-- transactions sitting at 'processing' since they were created, with no
-- payment behind any of them.
--
-- That is not merely untidy. The result screen polls the row and shows
-- "confirming your payment" for as long as it says 'processing', so an
-- abandoned checkout reads to the customer as money in limbo; and the same
-- rows would misreport revenue in any admin view built over this table.
--
-- ------------------------------------------------------------------
-- What this does, and what it deliberately does not
-- ------------------------------------------------------------------
-- 'expired' is already in the status check constraint from 20260808 and is
-- the honest description: the attempt timed out without an outcome. It grants
-- nothing and revokes nothing — access lives in entitlements and
-- user_subscriptions, neither of which this touches.
--
-- The guard that matters is `status in ('pending','processing')`. A row that
-- reached 'paid' is never eligible, so a payment that settled while the sweep
-- ran cannot be expired out from under the customer. The window is also
-- generous: Paymob's own intentions live well under an hour, and a
-- 3-D Secure challenge plus a slow bank can legitimately take many minutes.
-- Expiring a real payment early would be far worse than leaving a dead row a
-- little longer, so the default errs long.
--
-- Safe to call repeatedly and safe to call concurrently — it is a single
-- UPDATE with a predicate, and re-running it changes nothing further.
-- ==================================================================

create or replace function public.expire_stale_payments(
  p_older_than interval default interval '2 hours'
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  affected integer;
begin
  update public.payment_transactions
     set status = 'expired',
         failure_reason = coalesce(failure_reason, 'abandoned_checkout'),
         updated_at = now()
   where status in ('pending', 'processing')
     and created_at < now() - p_older_than;

  get diagnostics affected = row_count;
  return affected;
end;
$$;

comment on function public.expire_stale_payments(interval) is
  'Marks checkouts that were started and never settled as expired. Never touches a paid row. Called from the checkout route through the service role.';

-- Same posture as activate_payment and expire_due_subscriptions: reachable
-- only through the service role. A user able to call this could not grant
-- themselves anything, but they could mark another customer''s in-flight
-- payment expired, and there is no reason for that to be possible.
revoke all on function public.expire_stale_payments(interval) from public, anon, authenticated;


-- ==================================================================
-- Retire the rows that are already stranded.
--
-- Scoped by the same predicate as the function, so it cannot touch a paid or
-- refunded transaction. Re-running the migration is a no-op once they are
-- expired.
-- ==================================================================
select public.expire_stale_payments(interval '2 hours');
