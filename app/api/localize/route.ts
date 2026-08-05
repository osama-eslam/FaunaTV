import { FinishReason, GoogleGenAI, Type } from "@google/genai";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * AI localization endpoint for the admin panel's "Generate by AI" button.
 *
 * Accepts a flat list of Arabic text fields ("texts") plus an optional list
 * of label:value pairs ("pairs", used for the free-form `stats` JSON on a
 * legend) and returns a professional, cinematic English translation of both
 * — modeled after Netflix / National Geographic / BBC Earth documentary
 * copy, not a literal word-for-word conversion.
 *
 * `texts[].key` is an internal field identifier (e.g. "title", "quote") and
 * is echoed back unchanged so the client can map the translation onto the
 * right form field. `pairs[].key` is itself Arabic display text (a stat
 * label like "سنوات الهيمنة"), so it IS translated in the response.
 */

// Pool of API keys, one per free-tier Google AI Studio project — each has
// its own quota. When a key hits its quota (or errors for any other reason)
// we fall through to the next one instead of failing the request outright.
const API_KEYS = (process.env.GEMINI_API_KEYS ?? process.env.GEMINI_API_KEY ?? "")
  .split(",")
  .map((key) => key.trim())
  .filter(Boolean);

// Remembers the last key that worked so subsequent requests (within this
// server process) start there instead of re-trying already-exhausted keys
// from the top every time.
let activeKeyIndex = 0;

// "gemini-2.5-flash" is blocked for newly created API projects (Google returns
// 404 "no longer available to new users"), so we use Google's rolling Flash
// alias instead — it tracks their current-best Flash model automatically.
const MODEL = "gemini-flash-latest";

type LocalizePair = { key: string; value: string };

type LocalizeRequestBody = {
  texts?: LocalizePair[];
  pairs?: LocalizePair[];
};

const SYSTEM_PROMPT = `You are a professional Arabic-to-English localization editor for a cinematic wildlife documentary platform (think Netflix, National Geographic, BBC Earth). You translate admin-entered Arabic content into natural, professional, cinematic English — never a literal word-for-word conversion.

You will receive a JSON object with two arrays:
- "texts": free-form field values. Each item is {"key": <internal field id>, "value": <Arabic text>}. Copy "key" back EXACTLY unchanged — it is an identifier, not content. Translate "value" into English.
- "pairs": short label:value statistic entries (e.g. {"key": "سنوات الهيمنة", "value": "14"}). Both "key" (the label) and "value" are visible display text — translate both into concise English. Keep bare numbers as numbers; only add a unit or word if it is already implied by the Arabic label.

Translation rules:
- Prioritize meaning, register, and cinematic tone over literal accuracy. Example: "ملك الغابة" referring to a lion becomes "The King of the Savannah", NOT "The King of the Forest".
- A word like "أسطورة" should become "Legend", "Myth", or "Icon" depending on which fits the surrounding context best — pick contextually, don't default to one.
- Preserve every line break and paragraph break inside a "value" exactly as given — do not collapse, merge, or add paragraph breaks.
- Preserve markdown formatting characters (e.g. **bold**, *italic*, lists, headings) exactly where they appear.
- Preserve JSON structure, arrays, and any embedded quotation marks inside a "value" — only translate the human-readable text.
- Keep animal species names and the names of real or famous individuals accurate — transliterate proper names correctly, never invent alternate names.
- If a "value" is an empty string, return it as an empty string unchanged.
- Never merge, drop, reorder, or add items — the output arrays must have exactly the same number of items, in the same order, as the input arrays.

Respond with ONLY the JSON object matching the required schema — no commentary.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    texts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: { type: Type.STRING },
          value: { type: Type.STRING },
        },
        required: ["key", "value"],
      },
    },
    pairs: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: { type: Type.STRING },
          value: { type: Type.STRING },
        },
        required: ["key", "value"],
      },
    },
  },
  required: ["texts", "pairs"],
};

/** Finish reasons that mean the model refused/blocked the output rather than completing it. */
const REFUSAL_FINISH_REASONS = new Set<FinishReason>([
  FinishReason.SAFETY,
  FinishReason.RECITATION,
  FinishReason.BLOCKLIST,
  FinishReason.PROHIBITED_CONTENT,
  FinishReason.SPII,
  FinishReason.LANGUAGE,
]);

function isPairArray(value: unknown): value is LocalizePair[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof (item as LocalizePair).key === "string" &&
        typeof (item as LocalizePair).value === "string"
    )
  );
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "يجب تسجيل الدخول." }, { status: 401 });
  }

  const { data: isAdmin, error: adminCheckError } = await supabase.rpc("is_active_admin");
  if (adminCheckError || !isAdmin) {
    return NextResponse.json({ error: "غير مصرَّح لك بتنفيذ هذا الإجراء." }, { status: 403 });
  }

  let body: LocalizeRequestBody;
  try {
    body = (await request.json()) as LocalizeRequestBody;
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  const texts = isPairArray(body.texts) ? body.texts : [];
  const pairs = isPairArray(body.pairs) ? body.pairs : [];

  if (texts.length === 0 && pairs.length === 0) {
    return NextResponse.json({ texts: [], pairs: [] });
  }

  if (API_KEYS.length === 0) {
    return NextResponse.json(
      { error: "لم يتم إعداد مفتاح Gemini API." },
      { status: 500 }
    );
  }

  let response: Awaited<ReturnType<GoogleGenAI["models"]["generateContent"]>> | undefined;
  let lastError: unknown;

  for (let attempt = 0; attempt < API_KEYS.length; attempt++) {
    const keyIndex = (activeKeyIndex + attempt) % API_KEYS.length;
    const client = new GoogleGenAI({ apiKey: API_KEYS[keyIndex] });
    try {
      response = await client.models.generateContent({
        model: MODEL,
        contents: JSON.stringify({ texts, pairs }),
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
        },
      });
      activeKeyIndex = keyIndex;
      lastError = undefined;
      break;
    } catch (err) {
      lastError = err;
      // Try the next key in the pool.
    }
  }

  if (!response) {
    const message =
      lastError instanceof Error ? lastError.message : "خطأ غير معروف أثناء الاتصال بالذكاء الاصطناعي.";
    return NextResponse.json(
      { error: `فشل توليد الترجمة: ${message}` },
      { status: 502 }
    );
  }

  const finishReason = response.candidates?.[0]?.finishReason;
  if (finishReason && REFUSAL_FINISH_REASONS.has(finishReason)) {
    return NextResponse.json(
      { error: "رفض الذكاء الاصطناعي توليد هذه الترجمة. حاول تعديل النص." },
      { status: 422 }
    );
  }

  const text = response.text;
  if (!text) {
    return NextResponse.json(
      { error: "لم يُرجع الذكاء الاصطناعي أي نص قابل للاستخدام." },
      { status: 502 }
    );
  }

  try {
    const parsed = JSON.parse(text) as {
      texts: LocalizePair[];
      pairs: LocalizePair[];
    };
    return NextResponse.json({
      texts: isPairArray(parsed.texts) ? parsed.texts : [],
      pairs: isPairArray(parsed.pairs) ? parsed.pairs : [],
    });
  } catch {
    return NextResponse.json(
      { error: "تعذّر قراءة استجابة الذكاء الاصطناعي." },
      { status: 502 }
    );
  }
}
