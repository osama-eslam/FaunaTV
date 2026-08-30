import type { Language } from "@/lib/i18n/language";
import type { LegalDoc, LegalGroup } from "./types";

import { terms } from "./documents/terms";
import { termsOfUse } from "./documents/termsOfUse";
import { acceptableUse } from "./documents/acceptableUse";
import { communityGuidelines } from "./documents/communityGuidelines";
import { privacy } from "./documents/privacy";
import { cookies } from "./documents/cookies";
import { copyright } from "./documents/copyright";
import { dmca } from "./documents/dmca";
import { contentRemoval } from "./documents/contentRemoval";
import { legalNotices } from "./documents/legalNotices";
import { disclaimer } from "./documents/disclaimer";
import { editorialPolicy } from "./documents/editorialPolicy";
import { aiPolicy } from "./documents/aiPolicy";

/**
 * The document set, and the only place that knows it exists.
 *
 * Routing, the sitemap, the Trust Center, the footer, the related-links
 * strip and `generateStaticParams` all read from here. Adding a policy is
 * therefore one content file plus one line in `DOCUMENTS` — it appears in
 * navigation, gets a URL, gets metadata and enters the sitemap with no other
 * edit. That property is the whole reason the content is data.
 */
/**
 * WITHDRAWN, and deliberately not listed below: `premium-subscription-scope`
 * and `refunds`.
 *
 * Both described a paid subscription — what the fee bought, and how to get it
 * back. FaunaTV takes no payments at all now (see Terms §5), so publishing
 * either would be describing a product that cannot be obtained, which is worse
 * than publishing nothing. Their content files are kept in documents/ rather
 * than deleted so a future paid launch restores them by re-adding one line
 * each, and next.config.ts permanently redirects both old URLs onto
 * /legal/terms so already-indexed links land on the clause that replaced them
 * instead of a 404.
 */
export const DOCUMENTS: readonly LegalDoc[] = [
  terms,
  termsOfUse,
  acceptableUse,
  communityGuidelines,
  privacy,
  cookies,
  copyright,
  dmca,
  contentRemoval,
  legalNotices,
  disclaimer,
  editorialPolicy,
  aiPolicy,
];

/** Slug → document, built once at module load rather than scanned per request. */
const BY_SLUG = new Map(DOCUMENTS.map((doc) => [doc.slug, doc]));

export function getLegalDoc(slug: string): LegalDoc | null {
  return BY_SLUG.get(slug) ?? null;
}

export function legalSlugs(): string[] {
  return DOCUMENTS.map((doc) => doc.slug);
}

// Re-exported for server-side callers, which already have the registry in
// scope. Client Components must import it from lib/legal/paths directly —
// importing it from here pulls the entire document corpus into the browser
// bundle. See the note in that file.
export { legalPath } from "./paths";

/**
 * Group display order and bilingual labels for the Trust Center. Ordered by
 * what a worried reader is most likely to have come for: what you do with my
 * data comes before how your editorial process works.
 */
export const GROUP_ORDER: readonly LegalGroup[] = [
  "agreement",
  "privacy",
  "rights",
  "conduct",
  "transparency",
];

export const GROUP_LABELS: Record<LegalGroup, Record<Language, { title: string; description: string }>> = {
  agreement: {
    ar: {
      title: "الاتفاقية والاشتراكات",
      description: "العقد الذي يحكم علاقتك بالمنصة، وكل ما يتعلق بالدفع والاشتراك والإلغاء.",
    },
    en: {
      title: "Agreement & subscriptions",
      description: "The contract governing your relationship with the platform, and everything about payment, subscription and cancellation.",
    },
  },
  privacy: {
    ar: {
      title: "الخصوصية والبيانات",
      description: "ما نجمعه ولماذا، وكم نحتفظ به، وكيف تمارس حقوقك عليه — بما في ذلك حذفه وتنزيله.",
    },
    en: {
      title: "Privacy & data",
      description: "What we collect and why, how long we keep it, and how you exercise your rights over it — including deleting and downloading it.",
    },
  },
  rights: {
    ar: {
      title: "الحقوق والملكية",
      description: "حقوق النشر، وآلية الإبلاغ عن الانتهاك، وطلبات إزالة المحتوى.",
    },
    en: {
      title: "Rights & ownership",
      description: "Copyright, the machinery for reporting infringement, and content removal requests.",
    },
  },
  conduct: {
    ar: {
      title: "السلوك والمجتمع",
      description: "ما يُسمح به وما يُمنع على المنصة، ومعايير النقاش، وكيف تُنفَّذ القواعد.",
    },
    en: {
      title: "Conduct & community",
      description: "What is permitted and what is prohibited, the standard for discussion, and how the rules are enforced.",
    },
  },
  transparency: {
    ar: {
      title: "الشفافية والمعايير",
      description: "كيف نصنع المحتوى ونصحّحه، وأين نستخدم الذكاء الاصطناعي، وكيف نتعامل مع الإعلانات وإتاحة الوصول.",
    },
    en: {
      title: "Transparency & standards",
      description: "How the content is made and corrected, where we use AI, and how we handle advertising and accessibility.",
    },
  },
};

/** Documents in a group, in registry order. */
export function docsInGroup(group: LegalGroup): LegalDoc[] {
  return DOCUMENTS.filter((doc) => doc.group === group);
}

/**
 * Resolves a document's `related` slugs to real documents, dropping any that
 * no longer exist. Silent dropping is deliberate: a broken related-link is a
 * worse outcome than a missing one, and content files are edited by hand.
 */
export function relatedDocs(doc: LegalDoc): LegalDoc[] {
  return doc.related.map((slug) => BY_SLUG.get(slug)).filter((d): d is LegalDoc => Boolean(d));
}

/** The most recent `updated` date across the whole set — shown on the hub. */
export function latestUpdate(): string {
  return DOCUMENTS.reduce((latest, doc) => (doc.updated > latest ? doc.updated : latest), "");
}
