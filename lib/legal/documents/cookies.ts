import type { LegalDoc } from "../types";

/**
 * The cookie inventory. Every entry here is a thing the deployed site actually
 * stores, named exactly as it appears in the browser — `wl:analytics:session`,
 * the Supabase auth token, the language preference. A cookie policy listing
 * plausible-sounding names nobody can find in devtools is the version
 * regulators and reviewers treat as evidence of a copied template.
 *
 * Note the honest distinction this document keeps making: most of what we
 * store is *not* a cookie at all but Web Storage. That matters legally — the
 * ePrivacy consent rules cover both — and it matters to a reader who opens
 * their cookie jar and finds it nearly empty.
 */
export const cookies: LegalDoc = {
  slug: "cookies",
  group: "privacy",
  updated: "2026-08-25",
  related: ["privacy", "advertising-policy", "data-retention", "trust-center"],
  content: {
    ar: {
      title: "سياسة ملفات الارتباط",
      short: "سياسة الكوكيز",
      summary:
        "جرد كامل لكل ما تخزّنه فاونا تيفي في متصفحك — بأسمائه الحقيقية ومدته والغرض منه — وكيف تقبل الكوكيز الإعلانية أو ترفضها في أي وقت.",
      keywords: [
        "ملفات الارتباط",
        "الكوكيز",
        "الموافقة",
        "AdSense",
        "Monetag",
        "تتبّع",
        "فاونا تيفي",
      ],
      sections: [
        {
          id: "what",
          heading: "1. ما الذي نتحدث عنه",
          blocks: [
            {
              kind: "p",
              text: "«الكوكيز» في هذه الوثيقة تشمل ملفات الارتباط التقليدية وكذلك تخزين المتصفح (localStorage و sessionStorage). قانونًا تخضع الفئتان للقواعد نفسها، ومن الأنزه أن نجردهما معًا بدل الاختباء وراء التسمية.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الحقيقة قد تفاجئك",
              text: "فاونا تيفي لا تضع أي كوكي تتبّع خاص بها. تحليلاتنا تعتمد على معرّف جلسة في sessionStorage يُمحى بإغلاق التبويب. الكوكيز الفعلية الوحيدة الآتية من طرف ثالث هي كوكيز الإعلانات. وننبّهك هنا إلى فارق نفصّله في القسم 4: نحن نستخدم شبكتين إعلانيتين، واحدة تنتظر موافقتك والأخرى لا تنتظرها.",
            },
          ],
        },
        {
          id: "essential",
          heading: "2. الفئة الأولى: ضرورية (لا تحتاج موافقة)",
          blocks: [
            {
              kind: "p",
              text: "بدون هذه لا تعمل الخدمة أصلًا، ولا يمكن إيقافها من داخل الموقع:",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "رمز مصادقة Supabase",
                  text: "**النوع:** localStorage · **المدة:** حتى تسجيل الخروج أو انتهاء الصلاحية · **الغرض:** إبقاؤك مسجّل الدخول بين الصفحات. لا يوجد للزائر غير المسجَّل.",
                },
                {
                  term: "wl:lang",
                  text: "**النوع:** localStorage · **المدة:** دائم حتى تمسحه · **الغرض:** تذكّر اختيارك للعربية أو الإنجليزية حتى لا يُعاد سؤالك في كل زيارة.",
                },
                {
                  term: "wl:consent",
                  text: "**النوع:** localStorage · **المدة:** 12 شهرًا · **الغرض:** تذكّر قرارك بشأن الكوكيز الإعلانية. حذفه يعني أننا سنسألك من جديد.",
                },
              ],
            },
          ],
        },
        {
          id: "analytics",
          heading: "3. الفئة الثانية: قياس الأداء (مصلحة مشروعة)",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "wl:analytics:session",
                  text: "**النوع:** sessionStorage · **المدة:** حتى إغلاق التبويب · **الغرض:** ربط الصفحات التي زرتها في الجلسة نفسها لنعرف أي أقسام الأرشيف تُقرأ فعلًا. معرّف عشوائي لا يحمل اسمك ولا يُمكِّننا من التعرف عليك في زيارة قادمة.",
                },
                {
                  term: "wl:feed",
                  text: "**النوع:** sessionStorage · **المدة:** حتى إغلاق التبويب · **الغرض:** تخزين مؤقت لبيانات الأرشيف حتى لا يُعاد تحميلها في كل تنقّل. بيانات محتوى عامة، لا بيانات عنك.",
                },
              ],
            },
            {
              kind: "p",
              text: "هذه الفئة قائمة على مصلحتنا المشروعة في فهم استخدام المنصة، وقد صُمّمت لتكون أقل ما يمكن: بلا كوكيز، وبلا استمرارية عبر الزيارات. تفاصيل ما يُسجَّل في [[privacy]].",
            },
          ],
        },
        {
          id: "advertising",
          heading: "4. الفئة الثالثة: إعلانات",
          blocks: [
            {
              kind: "p",
              text: "نعرض إعلانات من شبكتين، وتعاملهما مع موافقتك ليس واحدًا. الفرق حقيقي ويخصّك، فنفصله بدل جمعهما تحت عنوان واحد مطمئن.",
            },
            {
              kind: "p",
              text: "**أولًا: Google AdSense — لا تعمل إلا بموافقتك.**",
            },
            {
              kind: "p",
              text: "حين تقبل، نُحمّل نصوص Google AdSense البرمجية. عندها يضع Google ومزوّدوه كوكيز على نطاقاتهم لقياس الأداء ومنع الاحتيال وعرض إعلانات أوثق صلة بك.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "‎__gads / ‎__gpi",
                  text: "**الجهة:** Google · **المدة:** حتى 13 شهرًا · **الغرض:** قياس عدد مرات ظهور الإعلان ومنع تكراره، وتمييز الطلبات الاحتيالية.",
                },
                {
                  term: "‎_gcl_*",
                  text: "**الجهة:** Google · **المدة:** حتى 90 يومًا · **الغرض:** قياس التحويلات المنسوبة إلى إعلان.",
                },
                {
                  term: "كوكيز مزوّدي Google",
                  text: "**الجهة:** شبكات شريكة لـGoogle · **المدة:** تختلف · **الغرض:** اختيار الإعلان وقياسه. القائمة الكاملة والمحدَّثة ينشرها Google في صفحة مزوّديه الإعلانيين.",
                },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "لا شيء من AdSense يُحمَّل قبل قرارك",
              text: "نُشغّل «وضع الموافقة» من Google بحالة رفض افتراضية: إلى أن تقبل، لا تُوضع كوكيز إعلانية ولا تُرسل معرّفات إعلانية. إن رفضت، تبقى الإعلانات ممكنة لكن غير مخصّصة وبلا كوكيز تتبّع.",
            },
            {
              kind: "p",
              text: "**ثانيًا: Monetag — تعمل دون أن تنتظر موافقتك.**",
            },
            {
              kind: "p",
              text: "Monetag شبكة إعلانية ثانية نستخدمها إلى جانب AdSense، وتخضع لقواعد مختلفة: ليس لديها ما يعادل «وضع الموافقة» من Google. نصوصها البرمجية إمّا أن تعمل بكل ما تفعله، وإمّا ألّا تعمل أصلًا؛ لا توجد حالة ثالثة تعرض إعلانًا بلا تخزين. ولهذا نُحمّلها اليوم لكل زائر غير مشترك دون انتظار ردّك على شريط الكوكيز.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "نصوص Monetag البرمجية",
                  text: "**الجهة:** Monetag · **المدة:** تحدّدها الشبكة · **الغرض:** اختيار الإعلان وعرضه وقياسه ومنع الاحتيال. ما تخزّنه يوضَع على نطاقات Monetag لا على نطاقنا، ولا نملك قائمة نهائية به — ومن غير الأمانة أن نسرد لك أسماء لا نتحقق منها بأنفسنا.",
                },
                {
                  term: "عامل خدمة إشعارات الدفع",
                  text: "**الجهة:** Monetag · **المدة:** حتى تُلغي التسجيل أو تسحب الإذن · **الغرض:** إشعارات إعلانية. نُسجّل عامل خدمة (service worker) على نطاقنا يستورد شيفرة Monetag. التسجيل وحده لا يعرض شيئًا ولا يطلب شيئًا؛ لا تصلك إشعارات إلا إن منحت متصفحك إذن الإشعارات صراحةً.",
                },
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "نقولها كما هي",
              text: "معنى ما سبق أن طرفًا ثالثًا قد يخزّن شيئًا على جهازك قبل أن تقبل أنت أي شيء. هذه أضعف نقطة في هذه الصفحة، ونفضّل أن تقرأها هنا لا أن تكتشفها في متصفحك. أمّا من جانبنا نحن فلا نخزّن أي مفتاح خاص بـ Monetag: لا كوكي ولا مفتاح في تخزين المتصفح.",
            },
            {
              kind: "note",
              tone: "info",
              title: "اشتراك Premium يوقف هذا فعليًا لا شكليًا",
              text: "وسم Monetag موجود في شيفرة كل صفحة لأن الشبكة تشترط ذلك، لكنه للمشترك يُنزَع قبل أن يُنفَّذ: لا يُحمَّل إعلان، ولا يُطلب شيء من خوادمها، ولا يُسجَّل عامل الخدمة. نحن لا نكتفي بإخفاء إعلان بعد تحميله. ويعود كل ذلك تلقائيًا إن انتهى اشتراكك أو أُلغي.",
            },
          ],
        },
        {
          id: "embeds",
          heading: "5. المحتوى المضمّن",
          blocks: [
            {
              kind: "p",
              text: "جزء من الأفلام على المنصة يُعرض مضمّنًا من منصات ثالثة، ولكل منصة سلوكها الخاص مع الكوكيز (راجع القسم الخاص بالمصادر الخارجية في [[copyright]]).",
            },
            {
              kind: "p",
              text: "أفلام YouTube تُعرض عبر youtube-nocookie.com، وهو نطاق الخصوصية المعزّز من YouTube: لا يضع كوكيز تتبّع حتى تضغط «تشغيل» فعليًا. بعد التشغيل تسري سياسة خصوصية Google على تلك الجلسة.",
            },
            {
              kind: "p",
              text: "المنصات الأخرى — فيميو، ديلي موشن، فيسبوك، أرشيف الإنترنت وغيرها — لا تتيح جميعها نطاقًا معزّزًا مماثلًا، وقد يضع بعضها كوكيز بمجرد تحميل المشغّل داخل الصفحة، أي قبل أن تضغط «تشغيل». هذه الكوكيز يضعها ذلك الطرف الثالث وتخضع لسياسته وحده، ولا تصل إلينا بياناتها.",
            },
            {
              kind: "note",
              tone: "info",
              title: "ما الذي يمكنك فعله",
              text: "المشغّلات لا تُحمَّل إلا على صفحة فيها فيلم فعلًا — لا يُحمَّل أي مشغّل على صفحة لا تحتوي على فيديو. وإن أردت منع ذلك تمامًا، فإعدادات المتصفح الخاصة بكوكيز الطرف الثالث توقفها قبل أن توضع، وهو ما يشرحه القسم التالي.",
            },
          ],
        },
        {
          id: "control",
          heading: "6. كيف تتحكم",
          blocks: [
            {
              kind: "list",
              items: [
                "**من الموقع:** افتح لوحة تفضيلات الكوكيز من تذييل أي صفحة، وغيّر قرارك متى شئت. السحب فوري ويسري على التحميلات التالية. وهذه اللوحة تحكم AdSense، لا Monetag.",
                "**بخصوص Monetag تحديدًا:** لوحة التفضيلات لا توقفها، لأنها لا تنتظر الموافقة من الأساس. ما يوقفها عمليًا: مانع إعلانات، أو سحب إذن الإشعارات من إعدادات الموقع في متصفحك، أو اشتراك Premium — وعندها لا يُنفَّذ وسمها أصلًا.",
                "**من متصفحك:** يمكنك حظر الكوكيز أو حذفها كليًا من إعدادات المتصفح. حظر الفئة الضرورية قد يمنعك من تسجيل الدخول.",
                "**من إعدادات Google:** يمكنك ضبط الإعلانات المخصّصة على مستوى حسابك في Google بمعزل عن قرارك هنا.",
              ],
            },
            {
              kind: "p",
              text: "رفضك للكوكيز الإعلانية لا يقلّل من المحتوى المتاح لك على المنصة. المقابل الوحيد أن الإعلانات ستكون أقل صلة بك.",
            },
          ],
        },
        {
          id: "contact",
          heading: "7. أسئلة",
          blocks: [
            { kind: "contact", email: "privacy", label: "أسئلة حول الكوكيز والتتبّع" },
          ],
        },
      ],
    },
    en: {
      title: "Cookie Policy",
      short: "Cookie Policy",
      summary:
        "A complete inventory of everything FaunaTV stores in your browser — real names, real lifetimes, real purposes — and how to accept or refuse advertising cookies at any time.",
      keywords: [
        "cookie policy",
        "cookies",
        "consent",
        "AdSense",
        "Monetag",
        "tracking",
        "FaunaTV",
      ],
      sections: [
        {
          id: "what",
          heading: "1. What we are talking about",
          blocks: [
            {
              kind: "p",
              text: "\"Cookies\" in this document covers both traditional cookies and browser storage (localStorage and sessionStorage). Legally the two are subject to the same rules, and it is more honest to inventory them together than to hide behind the terminology.",
            },
            {
              kind: "note",
              tone: "info",
              title: "This may surprise you",
              text: "FaunaTV sets no tracking cookie of its own. Our analytics rely on a session identifier in sessionStorage that is erased when you close the tab. The only genuine third-party cookies are advertising cookies. One distinction to carry into section 4, though: we use two advertising networks, and only one of them waits for your consent.",
            },
          ],
        },
        {
          id: "essential",
          heading: "2. Category one: essential (no consent required)",
          blocks: [
            {
              kind: "p",
              text: "Without these the service does not function, and they cannot be switched off from within the site:",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "Supabase auth token",
                  text: "**Type:** localStorage · **Lifetime:** until sign-out or expiry · **Purpose:** keeping you signed in across pages. Does not exist for a signed-out visitor.",
                },
                {
                  term: "wl:lang",
                  text: "**Type:** localStorage · **Lifetime:** until you clear it · **Purpose:** remembering whether you chose Arabic or English so you are not asked on every visit.",
                },
                {
                  term: "wl:consent",
                  text: "**Type:** localStorage · **Lifetime:** 12 months · **Purpose:** remembering your decision about advertising cookies. Deleting it means we will ask you again.",
                },
              ],
            },
          ],
        },
        {
          id: "analytics",
          heading: "3. Category two: measurement (legitimate interests)",
          blocks: [
            {
              kind: "definitions",
              items: [
                {
                  term: "wl:analytics:session",
                  text: "**Type:** sessionStorage · **Lifetime:** until the tab closes · **Purpose:** linking the pages you viewed within one session so we can tell which parts of the archive are actually read. A random identifier that carries no name and cannot recognise you on a later visit.",
                },
                {
                  term: "wl:feed",
                  text: "**Type:** sessionStorage · **Lifetime:** until the tab closes · **Purpose:** caching archive data so it is not refetched on every navigation. Public content data, not data about you.",
                },
              ],
            },
            {
              kind: "p",
              text: "This category rests on our legitimate interest in understanding how the platform is used, and is deliberately built to be the minimum: no cookies, and no persistence across visits. What gets recorded is detailed in [[privacy]].",
            },
          ],
        },
        {
          id: "advertising",
          heading: "4. Category three: advertising",
          blocks: [
            {
              kind: "p",
              text: "We carry advertising from two networks, and they do not treat your consent the same way. The difference is real and it is yours to know, so we set it out rather than filing both under one reassuring heading.",
            },
            {
              kind: "p",
              text: "**First: Google AdSense — runs only with your consent.**",
            },
            {
              kind: "p",
              text: "When you accept, we load the Google AdSense scripts. Google and its vendors then set cookies on their own domains to measure performance, prevent fraud, and serve advertising more relevant to you.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "__gads / __gpi",
                  text: "**Set by:** Google · **Lifetime:** up to 13 months · **Purpose:** counting ad impressions and capping repetition, and distinguishing fraudulent requests.",
                },
                {
                  term: "_gcl_*",
                  text: "**Set by:** Google · **Lifetime:** up to 90 days · **Purpose:** measuring conversions attributed to an advertisement.",
                },
                {
                  term: "Google vendor cookies",
                  text: "**Set by:** Google's partner networks · **Lifetime:** varies · **Purpose:** ad selection and measurement. Google publishes the complete, current list on its advertising vendors page.",
                },
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "None of AdSense loads before you decide",
              text: "We run Google Consent Mode denied by default: until you accept, no advertising cookie is set and no advertising identifier is sent. If you refuse, advertising remains possible but is non-personalised and carries no tracking cookies.",
            },
            {
              kind: "p",
              text: "**Second: Monetag — runs without waiting for your consent.**",
            },
            {
              kind: "p",
              text: "Monetag is a second advertising network we use alongside AdSense, and it works to different rules: it has no equivalent of Google Consent Mode. Its scripts either run and do everything they do, or do not run at all — there is no third state that serves an advertisement without storing anything. So today we load them for every non-subscribing visitor without waiting for your answer to the cookie banner.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "Monetag scripts",
                  text: "**Set by:** Monetag · **Lifetime:** determined by the network · **Purpose:** selecting, serving and measuring advertising, and preventing fraud. What they store is placed on Monetag's domains rather than ours, and we do not hold a definitive list of it — it would not be honest to recite names to you that we have not verified ourselves.",
                },
                {
                  term: "Push notification service worker",
                  text: "**Set by:** Monetag · **Lifetime:** until you unregister it or withdraw the permission · **Purpose:** advertising notifications. We register a service worker on our own domain that imports Monetag's code. Registration on its own displays nothing and asks for nothing; no notification reaches you unless you have explicitly granted your browser's notification permission.",
                },
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "Said plainly",
              text: "What the above means is that a third party may store something on your device before you have accepted anything. This is the weakest point on this page, and we would rather you read it here than discover it in your browser. On our own side we store no Monetag key at all: no cookie, and nothing in browser storage.",
            },
            {
              kind: "note",
              tone: "info",
              title: "A Premium subscription stops this in fact, not in appearance",
              text: "The Monetag tag is present in the source of every page because the network requires it to be — but for a subscriber it is removed before it can execute: no advertisement is loaded, nothing is requested from their servers, and the service worker is not registered. We do not merely hide an advertisement after loading it. All of it returns automatically if your subscription lapses or is cancelled.",
            },
          ],
        },
        {
          id: "embeds",
          heading: "5. Embedded content",
          blocks: [
            {
              kind: "p",
              text: "Part of the film archive is embedded from third-party platforms, and each platform behaves differently with cookies (see the section on outside sources in [[copyright]]).",
            },
            {
              kind: "p",
              text: "YouTube films are served through youtube-nocookie.com, YouTube's privacy-enhanced domain: it sets no tracking cookie until you actually press play. Once you do, Google's privacy policy governs that session.",
            },
            {
              kind: "p",
              text: "Other platforms — Vimeo, Dailymotion, Facebook, the Internet Archive and others — do not all offer an equivalent enhanced domain, and some may set cookies as soon as their player loads in the page, before you press play. Those cookies are set by that third party under its own policy alone, and none of that data reaches us.",
            },
            {
              kind: "note",
              tone: "info",
              title: "What you can do about it",
              text: "A player only loads on a page that actually has a film on it — no page without a video loads one. If you want to prevent it entirely, your browser's third-party cookie settings stop them before they are set, which the next section explains.",
            },
          ],
        },
        {
          id: "control",
          heading: "6. How to control it",
          blocks: [
            {
              kind: "list",
              items: [
                "**On the site:** open the cookie preferences panel from the footer of any page and change your decision whenever you like. Withdrawal is immediate and applies to subsequent loads. That panel governs AdSense, not Monetag.",
                "**About Monetag specifically:** the preferences panel does not stop it, because it does not wait for consent in the first place. What stops it in practice: an ad blocker, withdrawing the notification permission in your browser's site settings, or a Premium subscription — at which point its tag is never executed at all.",
                "**In your browser:** you can block or delete cookies entirely in your browser settings. Blocking the essential category may prevent you signing in.",
                "**In Google's settings:** you can configure personalised advertising at the level of your Google account, independently of your decision here.",
              ],
            },
            {
              kind: "p",
              text: "Refusing advertising cookies does not reduce the content available to you. The only trade-off is that advertising will be less relevant.",
            },
          ],
        },
        {
          id: "contact",
          heading: "7. Questions",
          blocks: [
            { kind: "contact", email: "privacy", label: "Questions about cookies and tracking" },
          ],
        },
      ],
    },
  },
};
