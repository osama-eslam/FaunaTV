"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getSafeRedirectPath } from "@/lib/auth/safeRedirect";
import { useT } from "@/lib/i18n/useT";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import { FormField, Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { trackSecurityEvent } from "@/lib/analytics/track";

function LoginForm() {
  const t = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [destination, setDestination] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setLoading(false);
      trackSecurityEvent("login_failed", { email: email.trim() });
      setError(t.auth.errors.invalidCredentials);
      return;
    }
    // No-op if this account isn't in admin_users — harmless either way.
    void supabase.rpc("touch_admin_last_login");
    // proxy.ts sends unauthenticated /super-admin visitors here with
    // ?redirect=/super-admin so they land back where they meant to go.
    // getSafeRedirectPath rejects absolute/protocol-relative URLs so this
    // param can never send a logged-in user off-site (open redirect).
    const redirect = searchParams.get("redirect");
    const target = getSafeRedirectPath(redirect, "/profile");

    // Confirm before navigating. Previously this redirected the instant the
    // call resolved, so a successful sign-in was indistinguishable from
    // nothing having happened — the page simply changed under you. The
    // explicit link is there in case the redirect doesn't land.
    setDestination(target);
    setTimeout(() => router.replace(target), 1200);
  };

  if (destination) {
    return (
      <AuthPageShell>
        <AuthCard
          eyebrow={t.brand}
          title={t.auth.login.successTitle}
          subtitle={t.auth.login.successMessage}
        >
          <Button
            variant="accent"
            className="w-full"
            onClick={() => router.replace(destination)}
          >
            {t.auth.login.goToProfile}
          </Button>
        </AuthCard>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell>
      <AuthCard eyebrow={t.brand} title={t.auth.login.title} subtitle={t.auth.login.subtitle}>
        <form onSubmit={submit} className="space-y-4">
          <FormField label={t.auth.login.emailLabel}>
            <Input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <FormField label={t.auth.login.passwordLabel}>
            <Input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormField>
          <AuthError message={error} />
          <Button type="submit" variant="accent" className="w-full" disabled={loading}>
            {loading ? t.auth.login.submitting : t.auth.login.submit}
          </Button>
        </form>
        <div className="mt-6 flex items-center justify-between text-xs text-neutral-400">
          <Link href="/forgot-password" className="transition-colors duration-300 hover:text-accent-gold">
            {t.auth.login.forgotPassword}
          </Link>
          <span>
            {t.auth.login.noAccount}{" "}
            <Link href="/register" className="font-semibold text-accent-gold hover:text-accent-gold-bright">
              {t.auth.login.registerLink}
            </Link>
          </span>
        </div>
      </AuthCard>
    </AuthPageShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
