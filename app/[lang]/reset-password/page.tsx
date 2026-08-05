"use client";

// Phase 1 routing mirror of app/reset-password/page.tsx under the new
// /[lang]/ prefix — see app/[lang]/layout.tsx for why this file exists and
// duplicates its unprefixed sibling verbatim.

import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import { FormField, Input } from "@/components/ui/Input";
import { Button, LinkButton } from "@/components/ui/Button";

/**
 * Reached from the emailed reset link — supabase-js's default
 * detectSessionInUrl already parses the recovery token in the URL and
 * establishes a session before this component mounts, so updateUser() below
 * just needs a password.
 */
export default function ResetPasswordPage() {
  const t = useT();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message || t.auth.errors.generic);
      return;
    }
    setDone(true);
  };

  return (
    <AuthPageShell>
      <AuthCard
        eyebrow={t.brand}
        title={done ? t.auth.resetPassword.successTitle : t.auth.resetPassword.title}
        subtitle={done ? t.auth.resetPassword.successMessage : t.auth.resetPassword.subtitle}
      >
        {done ? (
          <LinkButton href="/login" variant="accent" className="w-full">
            {t.auth.resetPassword.goToLogin}
          </LinkButton>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <FormField label={t.auth.resetPassword.newPasswordLabel}>
              <Input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormField>
            <AuthError message={error} />
            <Button type="submit" variant="accent" className="w-full" disabled={loading}>
              {loading ? t.auth.resetPassword.submitting : t.auth.resetPassword.submit}
            </Button>
          </form>
        )}
      </AuthCard>
    </AuthPageShell>
  );
}
