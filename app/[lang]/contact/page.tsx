import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import LegalContactPanel from "@/components/legal/LegalContactPanel";
import JsonLd from "@/components/seo/JsonLd";
import { LinkButton } from "@/components/ui/Button";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icon";
import { getStrings } from "@/lib/i18n/strings";
import { CONTACT, LEGAL_EMAILS, operatorName } from "@/lib/legal/entity";
import { legalPath } from "@/lib/legal/registry";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
} from "@/lib/seo/site";

/**
 * Contact Us.
 *
 * A standalone, indexable page rather than a section of the Trust Center. Two
 * separate reasons converge on that: a reader looking for a phone number does
 * not look inside a policy index, and a payment provider reviewing this
 * merchant expects "Contact Us" to be a page it can open from the footer and
 * find a postal address, a dialable number and a working mailbox on.
 *
 * Every one of those three facts comes from `CONTACT` in lib/legal/entity.ts.
 * None is written into this file, so changing a number changes it here, in the
 * structured data below, and in every legal document at once.
 *
 * The per-team address grid is LegalContactPanel — the same component the
 * Trust Center uses — so the published response times cannot drift between the
 * two pages that state them.
 */

const PATH = "/contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const title = t.contactPage.title;
  const description = clampDescription(t.contactPage.subtitle);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(PATH, lang),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl(PATH, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const feed = await getHomeFeedForHydration();

  /**
   * A ContactPage carrying a real ContactPoint and PostalAddress.
   *
   * This is the machine-readable half of the same three facts printed on the
   * page, which is what lets a search engine show the number and what a
   * reviewer's automated check looks for. `addressLocality` and
   * `addressCountry` are split out rather than shipped as one string because a
   * consumer that cannot parse the country cannot verify the merchant.
   */
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${localizedUrl(PATH, lang)}#webpage`,
    url: localizedUrl(PATH, lang),
    name: t.contactPage.title,
    description: t.contactPage.subtitle,
    inLanguage: lang,
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME[lang],
      legalName: operatorName(lang),
      url: localizedUrl("/", lang),
      email: CONTACT.email,
      telephone: CONTACT.phoneDial,
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.city[lang],
        addressCountry: "EG",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: CONTACT.phoneDial,
          email: LEGAL_EMAILS.support,
          areaServed: "EG",
          availableLanguage: ["ar", "en"],
        },
        {
          "@type": "ContactPoint",
          contactType: "billing support",
          email: LEGAL_EMAILS.billing,
          availableLanguage: ["ar", "en"],
        },
      ],
    },
  };

  /**
   * The three headline facts.
   *
   * Address is text; the other two are links, because a contact page whose
   * phone number cannot be tapped on a phone is a contact page that has half
   * failed. `dir="ltr"` on the values is load-bearing in the Arabic tree: a
   * `+20…` number rendered in an RTL paragraph has its sign relocated by the
   * bidi algorithm and comes out unreadable.
   */
  const details = [
    {
      key: "address",
      Icon: MapPinIcon,
      label: t.contactPage.addressLabel,
      value: CONTACT.address[lang],
      href: null as string | null,
      note: t.contactPage.mapLabel,
      ltr: false,
    },
    {
      key: "phone",
      Icon: PhoneIcon,
      label: t.contactPage.phoneLabel,
      value: CONTACT.phone,
      href: `tel:${CONTACT.phoneDial}`,
      note: t.contactPage.phoneNote,
      ltr: true,
    },
    {
      key: "email",
      Icon: MailIcon,
      label: t.contactPage.emailLabel,
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      note: t.contactPage.emailNote,
      ltr: true,
    },
  ];

  return (
    <LegalPageShell initialFeedData={feed}>
      <JsonLd data={contactSchema} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-[12px] font-bold tracking-[0.28em] text-accent-gold">
                {t.contactPage.eyebrow}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t.contactPage.title}
            </h1>

            <p className="mt-6 text-[15px] leading-[1.95] text-neutral-400 md:text-lg">
              {t.contactPage.subtitle}
            </p>
          </header>

          {/* ---- Address, phone, email --------------------------------- */}
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.map(({ key, Icon, label, value, href, note, ltr }) => {
              const body = (
                <>
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-accent-gold/70" />
                    <span className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                      {label}
                    </span>
                  </span>
                  <span
                    dir={ltr ? "ltr" : undefined}
                    className={`mt-4 font-heading text-[19px] font-black text-white transition-colors duration-300 group-hover:text-accent-gold ${
                      ltr ? "[unicode-bidi:isolate]" : ""
                    }`}
                  >
                    {value}
                  </span>
                  <span className="mt-3 text-[13px] leading-[1.7] text-neutral-500">
                    {note}
                  </span>
                </>
              );

              return (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      aria-label={key === "phone" ? t.contactPage.callAria : undefined}
                      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* ---- Response times, and the money questions --------------- */}
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <section
              aria-labelledby="contact-response"
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-7"
            >
              <h2
                id="contact-response"
                className="flex items-center gap-2.5 font-heading text-[16px] font-bold text-white"
              >
                <ClockIcon className="h-4 w-4 shrink-0 text-accent-gold/70" />
                {t.contactPage.responseTitle}
              </h2>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-neutral-400">
                {t.contactPage.responseBody}
              </p>
            </section>

            {/* Payment questions get their own panel and their own address.
                Someone chasing a charge is the least patient reader this page
                has, and routing them through a general mailbox is how a
                refund request becomes a chargeback. */}
            <section
              aria-labelledby="contact-billing"
              className="rounded-2xl border border-accent-gold/20 bg-gradient-to-b from-accent-gold/[0.06] to-transparent p-6 md:p-7"
            >
              <h2
                id="contact-billing"
                className="font-heading text-[16px] font-bold text-white"
              >
                {t.contactPage.billingTitle}
              </h2>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-neutral-400">
                {t.contactPage.billingBody}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${LEGAL_EMAILS.billing}`}
                  dir="ltr"
                  className="text-[13.5px] font-semibold text-accent-gold/90 underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold [unicode-bidi:isolate]"
                >
                  {LEGAL_EMAILS.billing}
                </a>
                <LinkButton href={legalPath("refunds")} variant="secondary" size="sm">
                  {t.contactPage.billingCta}
                </LinkButton>
              </div>
            </section>
          </div>

          <LegalContactPanel lang={lang} />
        </div>
      </main>
    </LegalPageShell>
  );
}
