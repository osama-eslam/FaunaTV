import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { getChromeNav } from "@/lib/chromeServer";
import LegalContactPanel from "@/components/legal/LegalContactPanel";
import JsonLd from "@/components/seo/JsonLd";
import { ClockIcon, MailIcon, MapPinIcon } from "@/components/ui/Icon";
import { getStrings } from "@/lib/i18n/strings";
import { CONTACT, LEGAL_EMAILS, operatorName } from "@/lib/legal/entity";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/entity";
import {
  SITE_NAME,
  SITE_URL,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

/**
 * Contact Us.
 *
 * A standalone, indexable page rather than a section of the Trust Center: a
 * reader looking for how to reach the operator should not have to open a
 * policy index to find a postal address and a working mailbox.
 *
 * Support is email-only, deliberately — see the note on `CONTACT` in
 * lib/legal/entity.ts. Both published facts come from there; neither is
 * written into this file, so changing one changes it here, in the structured
 * data below, and in every legal document at once.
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
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const chrome = await getChromeNav(lang);

  /**
   * A ContactPage carrying a real ContactPoint and PostalAddress.
   *
   * This is the machine-readable half of the same facts printed on the page.
   * `addressLocality` and `addressCountry` are split out rather than shipped
   * as one string because a consumer that cannot parse the country cannot
   * verify the merchant. `contactPoint` names only email — there is no other
   * channel to publish here.
   */
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${localizedUrl(PATH, lang)}#webpage`,
    url: localizedUrl(PATH, lang),
    name: t.contactPage.title,
    description: t.contactPage.subtitle,
    inLanguage: lang,
    isPartOf: { "@id": websiteId(lang) },
    /*
      `@id` on the Organization, so this is the SAME entity the site-wide
      graph describes rather than a second one that merely shares its name.
      Without the identifier, every page carrying an inline Organization
      minted a fresh, disconnected copy — and thousands of copies of an
      entity is the opposite of an entity. The extra properties below are
      merged into that one node rather than describing a rival.
    */
    mainEntity: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME[lang],
      legalName: operatorName(lang),
      url: SITE_URL,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.city[lang],
        addressCountry: "EG",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: LEGAL_EMAILS.support,
          areaServed: "EG",
          availableLanguage: ["ar", "en"],
        },
      ],
    },
  };

  /**
   * The two headline facts.
   *
   * Address is text; email is a link. `dir="ltr"` on the value is load-bearing
   * in the Arabic tree: an `@`-address rendered in an RTL paragraph can have
   * its punctuation relocated by the bidi algorithm and come out unreadable.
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
    <LegalPageShell chrome={chrome}>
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

        <div className="relative reading-container pb-28 pt-32 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-caption font-bold tracking-[0.28em] text-accent-gold">
                {t.contactPage.eyebrow}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t.contactPage.title}
            </h1>

            <p className="mt-6 text-body leading-[1.95] text-neutral-400 md:text-lg">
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
                    <span className="text-micro font-bold tracking-[0.2em] text-neutral-500 uppercase">
                      {label}
                    </span>
                  </span>
                  <span
                    dir={ltr ? "ltr" : undefined}
                    className={`mt-4 font-heading text-h4 font-black text-white transition-colors duration-300 group-hover:text-accent-gold ${
                      ltr ? "[unicode-bidi:isolate]" : ""
                    }`}
                  >
                    {value}
                  </span>
                  <span className="mt-3 text-caption leading-[1.7] text-neutral-500">
                    {note}
                  </span>
                </>
              );

              return (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-6 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-6">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* ---- Response times ---------------------------------------- */}
          <section
            aria-labelledby="contact-response"
            className="mt-6 rounded-2xl border border-edge bg-white/[0.02] p-6 md:p-7"
          >
            <h2
              id="contact-response"
              className="flex items-center gap-2.5 font-heading text-h4 font-bold text-white"
            >
              <ClockIcon className="h-4 w-4 shrink-0 text-accent-gold/70" />
              {t.contactPage.responseTitle}
            </h2>
            <p className="mt-3 text-caption leading-[1.85] text-neutral-400">
              {t.contactPage.responseBody}
            </p>
          </section>

          <LegalContactPanel lang={lang} />
        </div>
      </main>
    </LegalPageShell>
  );
}
