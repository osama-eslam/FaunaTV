import type { Language } from "./language";

/**
 * Display labels for every enum-like value the knowledge database stores as a
 * raw English key — animal groups, IUCN Red List codes, measurement units.
 *
 * The database keeps `animal_group = 'marine mammal'` and
 * `conservation_status = 'CR'` because those are stable identifiers the
 * generator and the queries rely on. None of them is fit to show a reader:
 * "mammal (67)" on an Arabic page reads as an untranslated site, and "CR" is
 * an abbreviation even most English readers cannot decode. Every place that
 * renders one of these values goes through a function here.
 *
 * Unknown keys fall back to a humanised form of the key in English and to the
 * generic Arabic word for "other" in Arabic — never to the raw key on an
 * Arabic page.
 */

type Labels = Record<Language, string>;

const ANIMAL_GROUPS: Record<string, { singular: Labels; plural: Labels }> = {
  mammal: { singular: { ar: "ثديي", en: "Mammal" }, plural: { ar: "الثدييات", en: "Mammals" } },
  "marine mammal": {
    singular: { ar: "ثديي بحري", en: "Marine mammal" },
    plural: { ar: "الثدييات البحرية", en: "Marine mammals" },
  },
  bird: { singular: { ar: "طائر", en: "Bird" }, plural: { ar: "الطيور", en: "Birds" } },
  reptile: { singular: { ar: "زاحف", en: "Reptile" }, plural: { ar: "الزواحف", en: "Reptiles" } },
  amphibian: { singular: { ar: "برمائي", en: "Amphibian" }, plural: { ar: "البرمائيات", en: "Amphibians" } },
  fish: { singular: { ar: "سمكة", en: "Fish" }, plural: { ar: "الأسماك", en: "Fish" } },
  invertebrate: {
    singular: { ar: "لافقاري", en: "Invertebrate" },
    plural: { ar: "اللافقاريات", en: "Invertebrates" },
  },
  insect: { singular: { ar: "حشرة", en: "Insect" }, plural: { ar: "الحشرات", en: "Insects" } },
};

function humanise(key: string): string {
  const spaced = key.replace(/[_-]+/g, " ").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/** "Mammals" / "الثدييات" — for browse chips and section headings. */
export function animalGroupLabel(group: string, lang: Language): string {
  const entry = ANIMAL_GROUPS[group.trim().toLowerCase()];
  if (entry) return entry.plural[lang];
  return lang === "ar" ? "مجموعات أخرى" : humanise(group);
}

/** "Mammal" / "ثديي" — for a single animal's own group. */
export function animalGroupSingular(group: string, lang: Language): string {
  const entry = ANIMAL_GROUPS[group.trim().toLowerCase()];
  if (entry) return entry.singular[lang];
  return lang === "ar" ? "أخرى" : humanise(group);
}

/**
 * IUCN Red List categories, in the order the Red List itself uses (most to
 * least threatened, then the two "not assessed / insufficient data" codes).
 * Arabic names follow the terms used in IUCN's own Arabic-language material.
 */
export const IUCN_ORDER = ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "NE"] as const;
export type IucnCode = (typeof IUCN_ORDER)[number];

const IUCN: Record<IucnCode, { name: Labels; tone: "critical" | "threatened" | "safe" | "unknown" }> = {
  EX: { name: { ar: "منقرض", en: "Extinct" }, tone: "critical" },
  EW: { name: { ar: "منقرض في البرية", en: "Extinct in the Wild" }, tone: "critical" },
  CR: { name: { ar: "مهدد بالانقراض بشدة", en: "Critically Endangered" }, tone: "critical" },
  EN: { name: { ar: "مهدد بالانقراض", en: "Endangered" }, tone: "threatened" },
  VU: { name: { ar: "معرّض للخطر", en: "Vulnerable" }, tone: "threatened" },
  NT: { name: { ar: "قريب من التهديد", en: "Near Threatened" }, tone: "safe" },
  LC: { name: { ar: "غير مهدد", en: "Least Concern" }, tone: "safe" },
  DD: { name: { ar: "بيانات غير كافية", en: "Data Deficient" }, tone: "unknown" },
  NE: { name: { ar: "غير مُقيَّم", en: "Not Evaluated" }, tone: "unknown" },
};

export function isIucnCode(code: string | null | undefined): code is IucnCode {
  return Boolean(code && code.toUpperCase() in IUCN);
}

/** "مهدد بالانقراض بشدة" / "Critically Endangered" — never the bare code. */
export function iucnLabel(code: string, lang: Language): string {
  const key = code.toUpperCase();
  return isIucnCode(key) ? IUCN[key].name[lang] : lang === "ar" ? "غير مُقيَّم" : "Not evaluated";
}

/** The tooltip text: the full name plus the code and who assigns it. */
export function iucnTooltip(code: string, lang: Language): string {
  const key = code.toUpperCase();
  return lang === "ar"
    ? `${iucnLabel(key, lang)} — تصنيف القائمة الحمراء للاتحاد الدولي لحفظ الطبيعة (${key})`
    : `${iucnLabel(key, lang)} — IUCN Red List category (${key})`;
}

export function iucnTone(code: string): "critical" | "threatened" | "safe" | "unknown" {
  const key = code.toUpperCase();
  return isIucnCode(key) ? IUCN[key].tone : "unknown";
}

/** Units used by the animal fact sheet. */
export const UNITS: Record<"kg" | "cm" | "kmh" | "psi" | "years", Labels> = {
  kg: { ar: "كغ", en: "kg" },
  cm: { ar: "سم", en: "cm" },
  kmh: { ar: "كم/س", en: "km/h" },
  psi: { ar: "رطل/بوصة²", en: "PSI" },
  years: { ar: "سنة", en: "years" },
};

/** "٤ دقائق قراءة" / "4 min read" — the reading-time suffix on cards and articles. */
export function readingTime(minutes: number, lang: Language): string {
  if (lang === "en") return `${minutes} min read`;
  if (minutes === 1) return "دقيقة قراءة";
  if (minutes === 2) return "دقيقتان قراءة";
  if (minutes >= 3 && minutes <= 10) return `${minutes} دقائق قراءة`;
  return `${minutes} دقيقة قراءة`;
}
