"use client";

// Phase 1 routing mirror of app/register/page.tsx under the new /[lang]/
// prefix — see app/[lang]/layout.tsx for why this file exists and
// duplicates its unprefixed sibling verbatim.

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import { FormField, Input } from "@/components/ui/Input";
import { Button, LinkButton } from "@/components/ui/Button";

export default function RegisterPage() {
  const t = useT();
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim(), date_of_birth: dateOfBirth || null },
      },
    });
    setLoading(false);
    if (signUpError) {
      setError(signUpError.message || t.auth.errors.generic);
      return;
    }
    setDone(true);
  };

  if (done) {
    return (
      <AuthPageShell>
        <AuthCard
          eyebrow={t.brand}
          title={t.auth.register.checkEmailTitle}
          subtitle={t.auth.register.checkEmailMessage}
        >
          <LinkButton href="/login" variant="ghost" className="w-full">
            {t.auth.register.loginLink}
          </LinkButton>
        </AuthCard>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell>
      <AuthCard eyebrow={t.brand} title={t.auth.register.title} subtitle={t.auth.register.subtitle}>
        <form onSubmit={submit} className="space-y-4">
          <FormField label={t.auth.register.fullNameLabel}>
            <Input
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </FormField>
          <FormField label={t.auth.register.dateOfBirthLabel}>
            <Input
              type="date"
              required
              dir="ltr"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
          </FormField>
          <FormField label={t.auth.register.emailLabel}>
            <Input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <FormField label={t.auth.register.passwordLabel}>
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
            {loading ? t.auth.register.submitting : t.auth.register.submit}
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-neutral-400">
          {t.auth.register.hasAccount}{" "}
          <Link href="/login" className="font-semibold text-accent-gold hover:text-accent-gold-bright">
            {t.auth.register.loginLink}
          </Link>
        </p>
      </AuthCard>
    </AuthPageShell>
  );
}
