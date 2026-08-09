import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PremiumResult from "@/components/premium/PremiumResult";
import { getStrings } from "@/lib/i18n/strings";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { reconcileTransaction } from "@/lib/premium/reconcile";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { resolveRouteLang } from "@/lib/seo/site";
import type { PaymentStatus, PaymentTransactionRow } from "@/lib/premium/types";

/**
 * Where Paymob returns the customer after checkout.
 *
 * ------------------------------------------------------------------
 * The redirect is not the authority. Paymob's own API is.
 * ------------------------------------------------------------------
 * The query string Paymob appends is a browser navigation the user controls —
 * anyone can type `?success=true` — so nothing in it is read. But reading our
 * own row was not sufficient either: that row only says `paid` once the
 * webhook has arrived, and when the webhook does not arrive the customer is
 * shown "confirming your payment" forever while their money sits captured.
 * That is the failure that was actually observed on the live account.
 *
 * So arriving here now triggers a server-to-server reconciliation: we ask
 * Paymob about *our* transaction id, verify the amount and currency it
 * reports, and activate through the same atomic `activate_payment` the webhook
 * uses. Whichever of the two gets there first wins; the other becomes a no-op.
 *
 * That happens here, in the Server Component, so the very first render already
 * reflects the true outcome — the customer usually never sees a pending state
 * at all. The client polls the same endpoint afterwards for the case where
 * the bank is genuinely still deciding.
 *
 * The row is then read under the user's own session, so RLS restricts it to
 * their transactions — a guessed id belonging to someone else returns nothing,
 * and reconciliation refuses it independently.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  return {
    title: getStrings(lang).premium.resultTitle.pending,
    // Never indexable: it is per-transaction, and it is behind a session.
    robots: { index: false, follow: false },
  };
}

export const dynamic = "force-dynamic";

export default async function PremiumResultPage({
  searchParams,
}: {
  searchParams: Promise<{ tx?: string }>;
}) {
  // No `lang` is read here on purpose: every string on this page comes from
  // useT() inside the client component, which takes the language from the
  // provider the route tree already established.
  const { tx } = await searchParams;

  const feed = await getHomeFeedForHydration();

  let transaction: PaymentTransactionRow | null = null;
  let reconciled: PaymentStatus | null = null;

  if (tx) {
    try {
      const supabase = await createSupabaseReadOnlyServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // Reconcile before reading, so the row we then load already carries the
      // activated state rather than the state the webhook has not written yet.
      if (user) {
        const result = await reconcileTransaction(tx, user.id);
        reconciled = result?.status ?? null;
      }

      const { data } = await supabase
        .from("payment_transactions")
        .select("*")
        .eq("id", tx)
        .maybeSingle();
      transaction = (data as PaymentTransactionRow | null) ?? null;
    } catch {
      transaction = null;
    }
  }

  return (
    <LegalPageShell initialFeedData={feed}>
      <PremiumResult
        transactionId={tx ?? null}
        // Reconciliation is the fresher of the two — the row was read in the
        // same request but the RPC may have updated it in between.
        initialStatus={reconciled ?? transaction?.status ?? null}
        kind={transaction?.kind ?? null}
      />
    </LegalPageShell>
  );
}
