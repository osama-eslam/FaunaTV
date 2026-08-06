"use client";

// Routing mirror of app/register/page.tsx under the /[lang]/ prefix — see
// app/[lang]/layout.tsx. Kept identical to its unprefixed sibling.

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import AuthNotice from "@/components/auth/AuthNotice";
import { FormField, Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

/** Long enough to read the confirmation, short enough not to feel stuck. */
const REDIRECT_DELAY_MS = 2200;

export default function RegisterPage() {
  const t = useT();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim(), date_of_birth: dateOfBirth || null },
      },
    });
    if (signUpError) {
      setLoading(false);
      setError(signUpError.message || t.auth.errors.generic);
      return;
    }

    // signUp returns a session only when the project doesn't require email
    // confirmation. When it does, the account exists but isn't usable yet, so
    // the banner has to say so — otherwise someone lands on the home page
    // believing they're signed in and never checks their inbox.
    setNotice(
      data.session
        ? t.auth.register.createdBanner
        : t.auth.register.createdConfirmBanner
    );
    setTimeout(() => router.replace("/"), REDIRECT_DELAY_MS);
  };

  return (
    <AuthPageShell>
      <AuthNotice message={notice} />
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
