"use client";

// Split out of app/[lang]/register/page.tsx so that route can be a Server
// Component and export metadata — see lib/seo/utilityPage.ts.

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/ui/Link";
import { supabase } from "@/lib/supabase";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { localizeHref } from "@/lib/i18n/href";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AuthCard, { AuthError } from "@/components/auth/AuthCard";
import AuthNotice from "@/components/auth/AuthNotice";
import LegalConsent from "@/components/legal/LegalConsent";
import { FormField, Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

/** Long enough to read the confirmation, short enough not to feel stuck. */
const REDIRECT_DELAY_MS = 2200;

export default function RegisterScreen() {
  const t = useT();
  const { lang } = useLanguage();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  // Acceptance of the Terms, Privacy Policy and Premium subscription scope.
  // Unticked by default and never pre-ticked: consent that the user did not
  // perform is not consent, and a pre-ticked box is unenforceable in most of
  // the jurisdictions this site is read from.
  const [consented, setConsented] = useState(false);
  const [consentTouched, setConsentTouched] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    // Checked here as well as via the input's `required` attribute — the
    // native constraint blocks the common path, this blocks any path that
    // reaches submit without it.
    if (!consented) {
      setConsentTouched(true);
      return;
    }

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
    setTimeout(() => router.replace(localizeHref("/", lang)), REDIRECT_DELAY_MS);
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
          <LegalConsent
            context="register"
            checked={consented}
            onChange={(next) => {
              setConsented(next);
              if (next) setConsentTouched(false);
            }}
            showError={consentTouched && !consented}
            id="register-consent"
          />
          <AuthError message={error} />
          <Button
            type="submit"
            variant="accent"
            className="w-full"
            // Deliberately not disabled on `!consented`: a dead button gives no
            // reason, while a live one that refuses and names the missing
            // consent does. Submission is blocked in `submit` instead.
            disabled={loading}
          >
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
