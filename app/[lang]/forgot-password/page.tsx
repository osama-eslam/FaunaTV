"use client";

// Phase 1 routing mirror of app/forgot-password/page.tsx under the new
// /[lang]/ prefix — see app/[lang]/layout.tsx for why this file exists and
// duplicates its unprefixed sibling verbatim.

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import { FormField, Input } from "@/components/ui/Input";
import { Button, LinkButton } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/seo/site";

export default function ForgotPasswordPage() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const origin = typeof window !== "undefined" ? window.location.origin : SITE_URL;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${origin}/reset-password`,
    });
    setLoading(false);
    if (resetError) {
      setError(resetError.message || t.auth.errors.generic);
      return;
    }
    setSent(true);
  };

  return (
    <AuthPageShell>
      <AuthCard
        eyebrow={t.brand}
        title={sent ? t.auth.forgotPassword.sentTitle : t.auth.forgotPassword.title}
        subtitle={sent ? t.auth.forgotPassword.sentMessage : t.auth.forgotPassword.subtitle}
      >
        {sent ? (
          <LinkButton href="/login" variant="ghost" className="w-full">
            {t.auth.forgotPassword.backToLogin}
          </LinkButton>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <FormField label={t.auth.forgotPassword.emailLabel}>
              <Input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>
            <AuthError message={error} />
            <Button type="submit" variant="accent" className="w-full" disabled={loading}>
              {loading ? t.auth.forgotPassword.submitting : t.auth.forgotPassword.submit}
            </Button>
            <Link
              href="/login"
              className="block text-center text-xs text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
            >
              {t.auth.forgotPassword.backToLogin}
            </Link>
          </form>
        )}
      </AuthCard>
    </AuthPageShell>
  );
}
