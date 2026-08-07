import type { Language } from "@/lib/i18n/language";
import { getStrings } from "@/lib/i18n/strings";
import { LEGAL_EMAILS, RESPONSE_TIMES, type LegalEmailKey } from "@/lib/legal/entity";
import { ClockIcon } from "@/components/ui/Icon";

/**
 * The published contact routes, each with the response time we commit to.
 *
 * Pairing the address with its SLA in one component is the point: an address
 * listed without a stated turnaround is what generates the "has anyone read
 * this?" follow-up, and a turnaround promised in prose somewhere else drifts
 * out of sync with the address it describes. Both come from
 * lib/legal/entity.ts, so the page cannot contradict the contract.
 */

type Channel = {
  email: LegalEmailKey;
  sla: keyof typeof RESPONSE_TIMES;
  label: Record<Language, string>;
  description: Record<Language, string>;
};

const CHANNELS: Channel[] = [
  {
    email: "support",
    sla: "support",
    label: { ar: "الدعم العام", en: "General support" },
    description: {
      ar: "الحساب، المشاهدة، المشكلات التقنية، والاعتراض على قرارات المراجعة.",
      en: "Accounts, viewing, technical problems, and appeals against moderation decisions.",
    },
  },
  {
    email: "legal",
    sla: "legal",
    label: { ar: "الشؤون القانونية", en: "Legal" },
    description: {
      ar: "الاستفسارات التعاقدية، والإشعارات الرسمية، وطلبات الجهات الرسمية.",
      en: "Contractual enquiries, formal notices, and requests from authorities.",
    },
  },
  {
    email: "privacy",
    sla: "privacy",
    label: { ar: "الخصوصية والبيانات", en: "Privacy & data" },
    description: {
      ar: "الوصول إلى بياناتك أو تصحيحها أو حذفها، والاعتراض على المعالجة.",
      en: "Accessing, correcting or deleting your data, and objecting to processing.",
    },
  },
  {
    email: "copyright",
    sla: "legal",
    label: { ar: "حقوق النشر", en: "Copyright" },
    description: {
      ar: "إشعارات الانتهاك، والإشعارات المضادة، وطلبات الترخيص.",
      en: "Infringement notices, counter-notices, and licensing requests.",
    },
  },
];

export default function LegalContactPanel({ lang }: { lang: Language }) {
  const t = getStrings(lang);

  return (
    <section
      aria-labelledby="legal-contact"
      className="mt-24 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-l from-accent-gold/45 to-transparent"
        />
        <span className="text-[11px] font-bold tracking-[0.26em] text-accent-gold/70">
          {t.legal.contactEyebrow}
        </span>
      </div>

      <h2 id="legal-contact" className="mt-3 font-heading text-2xl font-black text-white md:text-[32px]">
        {t.legal.contactTitle}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
        {t.legal.contactSubtitle}
      </p>

      <ul className="mt-9 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((channel) => (
          <li key={channel.email}>
            <a
              href={`mailto:${LEGAL_EMAILS[channel.email]}`}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 md:p-6"
            >
              <span className="font-heading text-[15px] font-bold text-white transition-colors duration-300 group-hover:text-accent-gold">
                {channel.label[lang]}
              </span>
              <span
                dir="ltr"
                className="mt-1.5 text-[13.5px] font-semibold text-accent-gold/90 [unicode-bidi:isolate]"
              >
                {LEGAL_EMAILS[channel.email]}
              </span>
              <span className="mt-3 flex-1 text-[13px] leading-[1.75] text-neutral-500">
                {channel.description[lang]}
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-[12px] text-neutral-400">
                <ClockIcon className="h-3.5 w-3.5 text-accent-gold/60" />
                <span className="text-neutral-500">{t.legal.responseLabel}:</span>
                <span className="font-semibold text-neutral-300">
                  {RESPONSE_TIMES[channel.sla][lang]}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
