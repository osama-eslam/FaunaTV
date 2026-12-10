import type { LegendCategory, VideoType } from "@/lib/supabase";
import type { Language } from "./language";

/**
 * Every static UI string on the public site (chrome — nav, buttons,
 * aria-labels, section eyebrows/headings, empty states) in both languages.
 * Content that comes from Supabase (legend names, quotes, chapters, ...)
 * never lives here — see lib/i18n/localize.ts for that half.
 */
const ar = {
  brand: "فاونا تيفي",
  common: {
    home: "الرئيسية",
    backHome: "العودة للرئيسية",
    retry: "إعادة المحاولة",
    legendCountSuffix: "أسطورة",
    documentedLegendCountSuffix: "أسطورة موثّقة",
  },
  nav: {
    legends: "الأساطير",
    discover: "استكشف",
    worlds: "العوالم",
    documentaries: "الوثائقيات",
    knowledge: "المعرفة",
  },
  header: {
    homeAria: "فاونا تيفي — الصفحة الرئيسية",
    mainNavAria: "التنقل الرئيسي",
    searchAria: "ابحث في الأرشيف",
    openMenuAria: "افتح القائمة",
    mobileNavAria: "القائمة الرئيسية",
    mobileNavLabelAria: "التنقل في الجوال",
    closeMenuAria: "أغلق القائمة",
    languageAria: "تغيير لغة الموقع",
    loginAria: "تسجيل الدخول",
    profileAria: "الملف الشخصي",
  },
  footer: {
    tagline: "أرشيف تفاعلي سينمائي يوثّق سير وتاريخ أعظم مفترسي وسكان الطبيعة.",
    newsletterAria: "النشرة البريدية",
    newsletterTitle: "انضم إلى مجتمع المستكشفين",
    emailPlaceholder: "بريدك الإلكتروني...",
    emailAria: "البريد الإلكتروني",
    subscribe: "اشترك الآن",
    comingSoon: "قريبًا",
    quickLinks: "التنقل السريع",
    homeLink: "الواجهة الرئيسية",
    adminLink: "لوحة التحكم",
    /** Heading over the always-rendered link to the site's other language. */
    languageHeading: "اللغة",
    languageNote: "الموقع منشور كاملًا بالعربية والإنجليزية.",
    worldsHeading: "عوالم البرية",
    topLegendsHeading: "أبرز الأساطير",
    communityTitle: "مجتمع المستكشفين",
    communityDescription: "مساحة قادمة لمشاركة القصص والنقاش حول أساطير الطبيعة مع مستكشفين آخرين.",
    communityCta: "كن أول من ينضم",
    copyright: "جميع الحقوق محفوظة. صُنع بشغف لتوثيق عظمة البرية.",
    backToTop: "العودة إلى الأعلى",
    /**
     * Legal links are listed here with literal slugs rather than read from
     * lib/legal/registry: the Footer is a Client Component, and importing the
     * registry would ship the full text of every policy in the browser bundle
     * on every page of the site.
     */
    legalHeading: "الشفافية",
    legalNavAria: "روابط قانونية",
    /**
     * الصفحات الثلاث التي يجب بلوغها من فوتر أي صفحة بنقرة واحدة: من نحن،
     * واتصل بنا، وسياسة الخصوصية.
     *
     * لا رابط هنا لسياسة الاسترداد والإلغاء: الموقع مجاني بالكامل ولا يتقاضى
     * شيئًا، فسُحبت تلك السياسة من مجموعة المستندات كلها ولم تعد لها صفحة
     * (انظر lib/legal/registry.ts). وأحكام كلفة الخدمة صارت في البند 5 من
     * الشروط.
     *
     * مفصولة عن روابط «الشفافية» أدناه عمدًا لا تكرارًا لها: صفّ واحد قصير
     * يضم الثلاثة معًا هو ما يبحث عنه أغلب الزوار، وإذابتها داخل قائمة من
     * اثني عشر رابطًا قانونيًا تجعل العثور عليها مسألة حظ.
     */
    companyHeading: "عن الموقع",
    companyNavAria: "روابط الموقع الأساسية",
    companyLinks: [
      { href: "/about", label: "من نحن" },
      { href: "/contact", label: "اتصل بنا" },
      { href: "/legal/privacy", label: "سياسة الخصوصية" },
    ],
    legalLinks: [
      { href: "/legal", label: "مركز الثقة" },
      { href: "/legal/terms", label: "الشروط والأحكام" },
      { href: "/legal/privacy", label: "سياسة الخصوصية" },
      { href: "/legal/cookies", label: "سياسة الكوكيز" },
      { href: "/legal/copyright", label: "حقوق النشر" },
      { href: "/legal/dmca", label: "سياسة DMCA" },
    ],
  },
  search: {
    dialogAria: "البحث في الأرشيف",
    inputAria: "ابحث في الأرشيف",
    placeholder: "ابحث عن أسطورة، فئة أو فيديو...",
    close: "إغلاق",
    closeAria: "إغلاق البحث",
    resultsCount: "النتائج",
    suggestions: "مقترحات من الأرشيف",
    noResults: (query: string) => `لا توجد نتائج مطابقة لـ "${query}". جرّب كلمة أخرى.`,
    footerNote: "أقسام قادمة قريبًا إلى الأرشيف: مقالات موسّعة، وعالم أعماق المحيط.",
    groups: { legend: "الأساطير", category: "الفئات", video: "الفيديوهات" },
    eyebrow: "البحث في الأرشيف",
    popular: "عمليات بحث رائجة",
    clear: "مسح البحث",
    hints: { navigate: "للتنقل", open: "للفتح", close: "للإغلاق" },
  },
  breadcrumbs: { nav: "مسار التصفح" },
  hero: {
    title: "حيث تخلد أساطير الطبيعة",
    subtitle: "ملاحم حقيقية لأعظم من عرفته البرية — موثّقة بالاسم والتاريخ.",
    searchPlaceholder: "ابحث عن أسطورة... أسد، نمر، قرش، وثائقي، عالم...",
    exploreCta: "ابدأ الاستكشاف",
    documentariesCta: "شاهد الوثائقيات",
    eyebrow: "أرشيف سينمائي لأساطير البرية",
    scrollHint: "مرّر للاكتشاف",
    marquee: ["أسود", "نمور", "أسماك القرش", "الذئاب", "الفيلة", "النسور", "الدببة", "الحيتان"],
  },
  home: {
    emptyTitle: "الأرشيف قيد التوثيق حاليًا",
    emptyMessage: "لم تتم إضافة أي أساطير بعد — عد قريبًا لاستكشاف المجموعة.",
    legendsShowcase: {
      eyebrow: "قلب الأرشيف",
      title: "الشخصيات الأسطورية",
      subtitle: "أعظم من وثّقته الطبيعة — بأسمائهم، ومعاركهم، ونهاياتهم",
    },
    discover: {
      eyebrow: "الفصل الأول",
      title: "اكتشف عوالم البرية",
      description:
        "مزيج من كل أركان الأرشيف — سباع، طيور، زواحف وعمالقة البرية جنبًا إلى جنب. كل بطاقة باب إلى قصة مختلفة.",
    },
    newest: { eyebrow: "أحدث الإضافات", title: "أُضيف حديثًا إلى الأرشيف" },
    documentaryReel: {
      eyebrow: "أرشيف الأفلام",
      title: "مجموعة الوثائقيات",
      subtitle: "أفلام موثّقة لكل أسطورة، بجودة سينمائية كاملة",
    },
    categoryBanners: {
      eyebrow: "عوالم البرية",
      title: "اختر عالمك",
      subtitle: "كل عالم بوابة إلى سلالة مختلفة من أساطير الطبيعة",
    },
    featured: { badge: "عرض مميز", cta: "استكشف الأسطورة" },
    cta: {
      eyebrow: "الأرشيف مستمر في النمو",
      titleLine1: "كل أسطورة هنا فصل",
      titleLine2: "من تاريخ البرية الحقيقي",
      description: (count: number) => `${count} أسطورة موثّقة تنتظر من يكتشف قصتها الكاملة.`,
      exploreCta: "استكشف الأساطير",
      documentariesCta: "شاهد الوثائقيات",
    },
    knowledge: {
      eyebrow: "منصة المعرفة",
      title: "مكتبة المعرفة البرية",
      subtitle:
        "موسوعة موثّقة ومقارنات وأحداث بارزة في الحياة البرية — بعيدة عن العناوين المثيرة، قريبة من العلم الموثّق.",
      animals: {
        label: "دليل الحيوانات",
        lede: "ملفات موثّقة لكل كائن — التصنيف، والموئل، والسلوك، والقياسات الحقيقية كما توثّقها المصادر العلمية.",
        cta: "تصفّح الموسوعة",
      },
      compare: {
        label: "مقارنات الحيوانات",
        lede: "مواجهات علمية بين الأنواع المتقاربة، تُرتَّب وفق قياسات موثّقة تكشف الفروق الحقيقية بلا ضجيج.",
        cta: "شاهد المقارنات",
      },
      events: {
        label: "أحداث برية مشهورة",
        lede: "وقائع صارت جزءًا من تاريخ الحياة البرية، موثّقة بالزمان والمكان والأثر.",
        cta: "استكشف الأحداث",
      },
      /**
       * The fourth hub. Unlike the three above it, /ocean is not one corpus —
       * it gathers all of them for a single subject — so its copy promises a
       * place rather than a catalogue.
       */
      ocean: {
        label: "عالم المحيط",
        lede: "كل ما وثّقناه تحت سطح الماء — أساطير وأنواع وأحداث ومقالات — في رحلة واحدة من السطح إلى القاع.",
        cta: "انزل إلى الأعماق",
      },
    },
  },
  shelfRow: { prev: "السابق", next: "التالي" },
  videoCard: { liveNow: "يُعرض الآن" },
  legendPage: {
    loadErrorTitle: "تعذر تحميل الأسطورة",
    loadErrorMessage: (message: string) => `حدث خطأ أثناء الاتصال بالأرشيف: ${message}`,
    notFoundTitle: "أسطورة غير موجودة",
    notFoundMessage: "لم نعثر على هذه الأسطورة في الأرشيف. ربما لم تُوثَّق بعد، أو أن الرابط غير صحيح.",
    watchDocumentary: "شاهد الوثائقي",
    readFullStory: "اقرأ القصة الكاملة",
    story: { eyebrow: "الرواية الكاملة", chapterOf: (index: number, total: number) => `فصل ${index} من ${total}` },
    gallery: { eyebrow: "معرض الصور" },
    theatre: {
      eyebrow: "الأرشيف الوثائقي",
      enterFullscreen: "ملء الشاشة",
      exitFullscreen: "إنهاء ملء الشاشة",
      unavailable: "هذا الفيلم غير متاح للعرض حاليًا.",
      fileFailed: "تعذّر تشغيل هذا الملف في متصفحك.",
      openDirect: "فتح الملف مباشرة",
      quality: "الجودة",
      qualityAuto: "تلقائي",
      /** Appended to "تلقائي" once Auto has settled on a rendition. */
      qualityAutoAt: (label: string) => `تلقائي (${label})`,
      audioEnglishOnly: "الصوت متاح باللغة الإنجليزية فقط",
      audioEnglishOnlyAria: "هذا الفيلم صوته بالإنجليزية فقط",
    },
    timeline: { eyebrow: "التسلسل الزمني", heading: "محطات لا تُنسى" },
    related: {
      eyebrow: "استمر في الاستكشاف",
      title: "أساطير ذات صلة",
      subtitle: "من نفس عالم هذه الأسطورة، ثم بقية الأرشيف",
    },
  },
  worldPage: {
    notFoundTitle: "هذا العالم غير موجود",
    notFoundMessage: "ربما تغيّر الرابط، أو أن هذا العالم لم يُوثَّق بعد في الأرشيف.",
    eyebrow: "عالم بري",
    description: "توثيقٌ سينمائي كامل لأعظم الأساطير التي عرفتها هذه البرية — بصورها وقصصها الحقيقية.",
    introEyebrow: "المجموعة الكاملة",
    introTitle: "كل أسطورة في هذا العالم",
    introSubtitle: "رحلة بصرية عبر كل قصة موثّقة ضمن هذا العالم — أسطورة تلو الأخرى.",
    stats: { legends: "قصة موثّقة", documentaries: "فيلم وثائقي", events: "حدث تاريخي" },
    storiesEyebrow: "دليل هذا العالم",
    storiesTitle: "القصص الموثّقة في هذا العالم",
    storiesSubtitle: "ملخّص كل قصة في هذا العالم — اقرأ ما يميّزها قبل أن تفتح ملفها الكامل.",
    readStory: "اقرأ القصة كاملة",
  },
  notFound: {
    eyebrow: "خطأ 404",
    title: "الصفحة غير موجودة",
    body: "هذه الصفحة غير موجودة أو تم حذفها. ربما تغيّر الرابط، أو أن المحتوى انتقل إلى مكان آخر.",
    suggestionsHeading: "أو استكشف هذه الأقسام بدلاً من ذلك",
    cta: "العودة إلى الرئيسية",
  },
  errorPage: {
    title: "حدث خطأ غير متوقع",
    body: "نعتذر عن هذا الخلل. الفريق يعمل على مثل هذه المشاكل، ويمكنك إعادة المحاولة أو العودة إلى الرئيسية.",
    retry: "إعادة المحاولة",
    home: "العودة إلى الرئيسية",
  },
  /**
   * Shown in place of a page's content while its database is unreachable
   * (components/layout/ContentUnavailable.tsx). Served with a 200 and a short
   * revalidate window, so it is replaced by the real page on its own.
   */
  contentUnavailable: {
    title: "المحتوى قيد التحديث",
    body: "نقوم الآن بتحديث هذا القسم، وسيعود خلال دقائق. يمكنك تصفّح المقالات وموسوعة الحيوانات في هذه الأثناء.",
    home: "العودة إلى الرئيسية",
    browse: "تصفّح المقالات",
  },
  /** Browser-tab titles for the pages that carry no content of their own. */
  pageTitles: {
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    profile: "الملف الشخصي",
    forgotPassword: "استعادة كلمة المرور",
    resetPassword: "تعيين كلمة مرور جديدة",
  },
  /**
   * Chrome for the legal/trust document set. The documents themselves are
   * content and live in lib/legal/documents — only the furniture around them
   * (labels, headings, navigation) belongs here.
   */
  legal: {
    hubEyebrow: "مركز الثقة",
    hubTitle: "الشفافية والسياسات",
    hubSubtitle:
      "كل ما يحكم علاقتك بفاونا تيفي في مكان واحد: الاتفاقية، وما نفعله ببياناتك، وحقوقك، والمعايير التي نصنع بها المحتوى.",
    breadcrumb: "الشؤون القانونية",
    tocLabel: "محتويات الوثيقة",
    updatedLabel: "آخر تحديث",
    lastReviewed: "آخر مراجعة للسياسات",
    documentCount: (n: number) => `${n} وثيقة`,
    relatedEyebrow: "اقرأ أيضًا",
    relatedTitle: "وثائق ذات صلة",
    backToHub: "كل السياسات",
    readDocument: "اقرأ الوثيقة",
    contactEyebrow: "تواصل معنا",
    contactTitle: "لم تجد ما تبحث عنه؟",
    contactSubtitle:
      "راسل الفريق المختص مباشرة. نلتزم بمواعيد ردّ معلنة لكل نوع من الطلبات.",
    responseLabel: "زمن الرد",
    summaryLabel: "ملخص الوثيقة",
    filterPlaceholder: "ابحث في السياسات... خصوصية، إلغاء، حقوق نشر",
    filterAria: "تصفية السياسات",
    filterNoResults: "لا توجد سياسة مطابقة لبحثك. جرّب كلمة أخرى أو راسلنا مباشرة.",
    /**
     * A template pair rather than a function: this label is rendered by a
     * Client Component whose count changes as the reader types, and a function
     * cannot cross the server/client boundary. `{n}` is substituted at render.
     */
    filterCount: { one: "وثيقة واحدة", other: "{n} وثيقة" },
  },

  /**
   * صفحة «من نحن».
   *
   * صفحة مستقلة لا وثيقة قانونية: مركز الثقة يشرح ما نلتزم به، وهذه تشرح من
   * نحن ولماذا يوجد هذا الأرشيف أصلًا — وهو سؤال يسبق أي سياسة. وبوابات الدفع
   * تطلبها صراحةً ضمن صفحات التاجر الأساسية.
   *
   * كل جملة هنا وصف لما يفعله الموقع فعلًا. لا أرقام موظفين ولا تواريخ تأسيس
   * ولا شراكات — وهي بالضبط الادعاءات التي تُراجَع أولًا ولا يمكننا إثباتها.
   */
  aboutPage: {
    eyebrow: "من نحن",
    title: "أرشيف يوثّق أساطير البرية",
    // "ثنائي اللغة" rather than the "عربي" this used to say. The English
    // version of this same page already described FaunaTV as bilingual; the
    // Arabic one called it an Arabic archive, and it sits on the canonical,
    // unprefixed, higher-authority tree — so that was the sentence an AI
    // system found and quoted back when asked what this site is.
    lede: "فاونا تيفي أرشيف رقمي ثنائي اللغة (عربي وإنجليزي) يوثّق سير أشهر حيوانات البرية بالاسم والتاريخ والمصدر — لا ملخّصات عامة عن الأنواع، بل قصص أفراد بعينهم عاشوا وتركوا أثرًا مسجّلًا.",
    sections: [
      {
        title: "ما الذي نصنعه",
        body: "لكل أسطورة في الأرشيف صفحة كاملة: قصة مكتوبة فصلًا بفصل، وخط زمني للأحداث بتواريخها، وبطاقة حقائق موجزة، وما تيسّر من أفلام وثائقية مرتبطة بها. الهدف أن تخرج من الصفحة وأنت تعرف القصة كاملة، لا مقدّمتها.",
      },
      {
        title: "كيف نعدّ المحتوى",
        body: "نجمع المادة من التوثيق المنشور والتقارير الميدانية والأفلام الوثائقية، ثم نكتبها بالعربية والإنجليزية. حين نستعين بالذكاء الاصطناعي في الترجمة أو التحرير نقولها صراحةً في سياسة الذكاء الاصطناعي، ويظل القرار التحريري الأخير بشريًا.",
      },
      {
        title: "مجاني بالكامل",
        body: "الأرشيف كله مجاني ومموّل بالإعلانات وحدها. كل أسطورة بفصولها الكاملة وخطها الزمني وأفلامها، وكذلك الموسوعة والمقارنات والأحداث والمقالات، متاحة لكل زائر دون اشتراك ودون حساب ودون أي مقابل. ولا نبيع اشتراكات ولا محتوى، ولا نطلب بيانات بطاقة.",
      },
      {
        title: "أين نعمل",
        body: "نعمل من الإسكندرية في جمهورية مصر العربية. الموقع متاح بالعربية والإنجليزية، والتواصل معنا عبر البريد الإلكتروني وحده.",
      },
    ],
    editorialTitle: "من يحرّر هذا الأرشيف؟",
    editorialBody: "المقالات والملفات من إعداد فريق تحرير فاونا تيفي في الإسكندرية. نعمل من التوثيق المنشور والتقارير الميدانية والأفلام الوثائقية، ونذكر مصادر كل مقال في نهايته، ونفرّق بين القياس الموثّق والتقدير. حين نستعين بالذكاء الاصطناعي في الترجمة أو التحرير نعلن ذلك في سياسة الذكاء الاصطناعي، ويظل القرار التحريري الأخير بشريًا. التصحيحات مرحّب بها عبر صفحة التواصل، وتُوثَّق عند إجرائها.",
    ctaTitle: "لديك سؤال أو ملاحظة؟",
    ctaBody: "صفحة التواصل فيها عنواننا وعناوين البريد المخصّصة لكل نوع من الطلبات، مع زمن الرد المُعلن لكل منها.",
    ctaPrimary: "تواصل معنا",
    ctaSecondary: "استكشف الأرشيف",
  },

  /**
   * صفحة «اتصل بنا».
   *
   * العنوان والهاتف والبريد كلها من lib/legal/entity.ts، فلا تُكتب هنا حرفيًا:
   * تغيير رقم في مكان واحد يجب أن يغيّره في الصفحة والفوتر والمستندات معًا.
   */
  contactPage: {
    eyebrow: "اتصل بنا",
    title: "تواصل معنا مباشرة",
    subtitle:
      "كل طلب له عنوان مخصّص وزمن ردّ معلن. وإن لم تكن متأكدًا إلى أين ترسل، راسلنا على العنوان العام وسنحوّله إلى الفريق المختص.",
    addressLabel: "العنوان",
    emailLabel: "البريد الإلكتروني",
    emailNote: "العنوان العام لكل ما لا يندرج تحت فئة بعينها.",
    mapLabel: "مقر العمل",
    responseTitle: "متى نردّ",
    responseBody:
      "نلتزم بأزمنة ردّ معلنة لكل نوع من الطلبات، وهي مذكورة بجانب كل عنوان في القائمة أدناه. أيام العمل هي أيام العمل الرسمية في جمهورية مصر العربية.",
  },

  /** Cookie consent banner and preferences dialog. */
  consent: {
    bannerAria: "إشعار ملفات الارتباط",
    bannerTitle: "الإعلانات وملفات الارتباط",
    bannerBody:
      "المحتوى المجاني على فاونا تيفي مموّل بالإعلانات. لا نضع أي كوكي تتبّع خاص بنا، ولا تُوضع كوكيز الإعلانات إلا بموافقتك.",
    acceptAll: "أوافق",
    rejectAll: "بدون كوكيز إعلانية",
    managePreferences: "خيارات مفصّلة",
    dialogTitle: "تفضيلات ملفات الارتباط",
    dialogIntro:
      "اختر ما تسمح به. يمكنك تغيير قرارك في أي وقت من تذييل أي صفحة، ويسري التغيير فورًا.",
    dialogClose: "إغلاق",
    alwaysOn: "ضرورية دائمًا",
    essentialTitle: "ضرورية",
    essentialBody:
      "تسجيل الدخول، وتفضيل اللغة، وحفظ قرارك هذا. لا تعمل المنصة بدونها ولا يمكن إيقافها.",
    analyticsTitle: "قياس الأداء",
    analyticsBody:
      "معرّف جلسة يُمحى بإغلاق التبويب، يخبرنا أي أقسام الأرشيف تُقرأ فعلًا. بلا كوكيز وبلا تتبّع بين الزيارات.",
    advertisingTitle: "إعلانات",
    advertisingBody:
      "كوكيز من Google تتيح إعلانات أوثق صلة بك وقياس أدائها. رفضها لا يحجب أي محتوى — الإعلانات تبقى لكن غير مخصّصة.",
    savePreferences: "حفظ التفضيلات",
    readPolicy: "اقرأ سياسة الكوكيز",
    footerButton: "تفضيلات الكوكيز",
    statusGranted: "الإعلانات المخصّصة مفعّلة",
    statusDenied: "الإعلانات المخصّصة موقوفة",
  },
  heroStats: { legends: "أسطورة", documentaries: "فيلم وثائقي", worlds: "عالمًا" },

  /**
   * نص الموافقة المعروض قبل إنشاء الحساب وقبل إتمام الدفع.
   *
   * الجملة الختامية (suffix) ليست حشوًا: هي التوصيف الجوهري لما يُباع، ووجودها
   * داخل عبارة الموافقة نفسها — لا خلف رابط فقط — هو ما يجعل الإقرار بها
   * قائمًا. عناوين المستندات هنا مكرّرة عن lib/legal/documents لأن استيراد
   * السجلّ في مكوّن عميل يجرّ نصوص السياسات كلها إلى حزمة المتصفح.
   */
  /**
   * The category landing pages at /category/[slug]. Labels only — every
   * category *name* and description comes from `content_categories`, so
   * adding a section never touches this block.
   */
  categoryPage: {
    eyebrow: "قسم",
    premiumEyebrow: "قسم بريميوم",
    itemCount: (n: number) => (n === 1 ? "عنصر واحد" : `${n.toLocaleString("ar-EG")} عنصرًا`),
    emptyTitle: "لا يوجد محتوى في هذا القسم بعد",
    emptyBody: "نعمل على إضافة المحتوى. عُد قريبًا.",
    backToHome: "العودة للرئيسية",
    seeAll: "عرض الكل",
    lockedNote: "محتوى هذا القسم متاح لأعضاء بريميوم.",
  },

  legalConsent: {
    registerLead: "بإنشاء الحساب، أوافق على",
    docs: {
      terms: "شروط الاستخدام",
      privacy: "سياسة الخصوصية",
    },
    separator: "، و",
    suffix: ".",
    required: "يلزم إقرارك بالموافقة قبل المتابعة.",
  },

  categories: {
    predators: "الشخصيات الأسطورية",
    survival: "قصص النجاة",
    ocean: "أعماق المحيط",
    battles: "معارك الحياة البرية",
  } satisfies Record<LegendCategory, string>,

  /**
   * Display labels for `legend_videos.video_type`. The column stores the
   * Arabic term itself (see VIDEO_TYPES in lib/supabase.ts), so the Arabic
   * cut maps each value to itself and English is the side that does the real
   * work. Without it the raw column value reached the card badge directly,
   * and every documentary card on the English site read "وثائقي".
   */
  videoTypes: {
    "وثائقي": "وثائقي",
    "معركة": "معركة",
    "صيد": "صيد",
    "قصة": "قصة",
    "مقطع": "مقطع",
  } satisfies Record<VideoType, string>,
  auth: {
    login: {
      title: "تسجيل الدخول",
      subtitle: "ادخل إلى أرشيفك الشخصي وتابع رحلتك بين الأساطير.",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      submit: "تسجيل الدخول",
      submitting: "جارٍ تسجيل الدخول...",
      successTitle: "تم تسجيل الدخول بنجاح",
      successMessage: "جارٍ تحويلك إلى ملفك الشخصي...",
      goToProfile: "الذهاب إلى ملفي الشخصي",
      forgotPassword: "نسيت كلمة المرور؟",
      noAccount: "ليس لديك حساب؟",
      registerLink: "أنشئ حسابًا جديدًا",
    },
    register: {
      title: "إنشاء حساب جديد",
      subtitle: "انضم إلى مجتمع مستكشفي الأساطير البرية.",
      fullNameLabel: "الاسم الكامل",
      dateOfBirthLabel: "تاريخ الميلاد",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      submit: "إنشاء الحساب",
      submitting: "جارٍ الإنشاء...",
      hasAccount: "لديك حساب بالفعل؟",
      loginLink: "سجّل الدخول",
      checkEmailTitle: "تحقق من بريدك الإلكتروني",
      checkEmailMessage: "أرسلنا رابط تأكيد إلى بريدك الإلكتروني لإتمام إنشاء الحساب.",
      createdBanner: "تم إنشاء الحساب بنجاح — أهلًا بك!",
      createdConfirmBanner: "تم إنشاء الحساب — تحقّق من بريدك الإلكتروني لتفعيله.",
    },
    forgotPassword: {
      title: "استعادة كلمة المرور",
      subtitle: "أدخل بريدك الإلكتروني وسنرسل لك رابطًا لإعادة تعيين كلمة المرور.",
      emailLabel: "البريد الإلكتروني",
      submit: "إرسال رابط الاستعادة",
      submitting: "جارٍ الإرسال...",
      sentTitle: "تم الإرسال",
      sentMessage: "تحقق من بريدك الإلكتروني للحصول على رابط إعادة التعيين.",
      backToLogin: "العودة لتسجيل الدخول",
    },
    resetPassword: {
      title: "تعيين كلمة مرور جديدة",
      subtitle: "اختر كلمة مرور جديدة لحسابك.",
      newPasswordLabel: "كلمة المرور الجديدة",
      submit: "تحديث كلمة المرور",
      submitting: "جارٍ التحديث...",
      successTitle: "تم التحديث بنجاح",
      successMessage: "تم تحديث كلمة المرور، يمكنك الآن تسجيل الدخول.",
      goToLogin: "الذهاب لتسجيل الدخول",
    },
    errors: {
      generic: "حدث خطأ غير متوقع. حاول مرة أخرى.",
      invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    },
  },
  profile: {
    title: "الملف الشخصي",
    joinedOn: (date: string) => `عضو منذ ${date}`,
    signInPrompt: "سجّل الدخول لعرض ملفك الشخصي وإحصائياتك.",
    signInCta: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    stats: {
      legendsViewed: "أساطير تمت مشاهدتها",
      storiesRead: "فصول تمت قراءتها",
      videosWatched: "فيديوهات تمت مشاهدتها",
    },
    activity: {
      readingTitle: "نشاط القراءة",
      watchingTitle: "نشاط المشاهدة",
      empty: "لا يوجد نشاط بعد.",
    },
  },

  /**
   * The blog's own chrome — page title, pagination, empty states.
   *
   * Deliberately NOT the article's headings: "Key takeaways" and "FAQ" belong
   * to the post and arrive from the CMS in whatever language it was written
   * in (see app/[lang]/blog/lib/blog.ts). An Arabic reader may well be looking
   * at an English article; translating the article's own headings against the
   * UI language would mislabel it.
   */
  /**
   * The knowledge platform's own chrome — animal encyclopedia, comparisons,
   * events and legends. Kept beside "blog" rather than merged into it: these
   * are distinct sections with distinct index pages, and one flat object would
   * make it unclear which key belongs to which route.
   */
  knowledge: {
    animalsEyebrow: "الموسوعة",
    animalsTitle: "دليل الحيوانات",
    animalsLede: "ملفات حيوانات موثّقة علميًا: التصنيف والموئل والسلوك والقياسات الموثوقة، بلا أرقام مختلقة.",
    animalsEmpty: "لا توجد ملفات حيوانات منشورة بعد.",
    animalGroupAll: "كل الأنواع",
    scientificNameLabel: "الاسم العلمي",
    taxonomyHeading: "التصنيف",
    weightLabel: "الوزن",
    lengthLabel: "الطول",
    heightLabel: "الارتفاع",
    lifespanLabel: "العمر المتوقع",
    speedLabel: "أقصى سرعة موثقة",
    biteForceLabel: "قوة العضة",
    conservationStatusLabel: "حالة الحفظ",
    habitatHeading: "الموئل والانتشار",
    dietHeading: "الغذاء والصيد",
    threatsHeading: "المفترسات والتهديدات",
    defensesHeading: "وسائل الدفاع",
    sensesHeading: "الحواس والقدرات",
    reproductionHeading: "التكاثر والسلوك الاجتماعي",
    factsHeading: "حقائق لافتة",
    unknownValue: "غير موثّق",
    watchOnFaunaTv: "شاهد على فاونا تيفي",

    compareEyebrow: "مقارنات",
    compareTitle: "مقارنات الحيوانات",
    compareLede: "مقارنات واقعية بين أنواع متقاربة، مبنية على قياسات موثقة لا تصنيفات فوز مختلقة.",
    compareEmpty: "لا توجد مقارنات منشورة بعد.",
    compareVs: "مقابل",
    keyDifferencesHeading: "أبرز الفروق",
    similaritiesHeading: "أوجه التشابه",

    eventsEyebrow: "أحداث",
    eventsTitle: "أحداث برية مشهورة",
    eventsLede: "وقائع موثقة صارت جزءًا من تاريخ الحياة البرية العلمي والشعبي.",
    eventsEmpty: "لا توجد أحداث منشورة بعد.",
    eventLocationLabel: "الموقع",
    eventDateLabel: "التاريخ",
    eventTimelineHeading: "المسار الزمني",

    legendsEyebrow: "أساطير",
    legendsTitle: "أساطير الحياة البرية",
    legendsLede: "القصص التي تحكي عنها فاونا تيفي، موثّقة ومفصولة عمّا هو حقيقة عمّا هو أسطورة.",
    legendsEmpty: "لا توجد أساطير منشورة بعد.",

    extinctEyebrow: "منقرضة",
    extinctTitle: "الحيوانات المنقرضة",
    extinctLede: "أنواع اختفت نهائيًا من الأرض، ووثّق العلم قصة فقدانها وسبب زوالها.",
    extinctEmpty: "لا توجد أنواع منقرضة منشورة بعد.",
    extinctSpeciesLabel: "الانقراض",

    endangeredEyebrow: "مهددة",
    endangeredTitle: "الحيوانات المهددة بالانقراض",
    endangeredLede: "أنواع ما زالت حيّة لكن بقاءها على المحك، وعددها يتناقص أمام تهديدات حقيقية.",
    endangeredEmpty: "لا توجد أنواع مهددة منشورة بعد.",
    endangeredSpeciesLabel: "التهديد",

    relatedAnimalsHeading: "حيوانات ذات صلة",
    relatedArticlesHeading: "مقالات ذات صلة",
    relatedEventsHeading: "أحداث ذات صلة",
    relatedLegendsHeading: "أساطير ذات صلة",
    relatedComparisonsHeading: "مقارنات ذات صلة",
  },

  blog: {
    eyebrow: "المدوّنة",
    title: "مقالات وتحقيقات",
    lede: "قراءات مطوّلة عن الحياة البرية، وعن الأساطير التي يوثّقها الأرشيف والعالم الذي عاشت فيه.",
    empty: "لا توجد مقالات منشورة بعد.",
    emptyTag: "لا توجد مقالات تحت هذا الوسم.",
    unavailable: "تعذّر تحميل المدوّنة الآن. حاول مجددًا بعد قليل.",
    previous: "السابق",
    next: "التالي",
    pageStatus: "صفحة {page} من {total}",
    /**
     * يُلحَق بعنوان أي صفحة قائمة بعد الأولى. بدونه تتشارك كل صفحات التصفّح
     * العنوان نفسه، وهو ما ترصده Search Console بوصفه عناوين مكررة.
     */
    pageSuffix: (page: number) => `صفحة ${page}`,
    tagHeading: "الوسم",
    backToBlog: "كل المقالات",
    keyTakeawaysHeading: "أهم ما في المقال",
    faqHeading: "أسئلة شائعة",
    relatedHeading: "اقرأ أيضًا",
    sourcesHeading: "المصادر",
    imageCreditPrefix: "الصورة:",
    tagsHeading: "الوسوم",
    bylinePrefix: "إعداد وتحرير:",
    bylineName: "فريق تحرير فاونا تيفي",
    bylineNote: "كل مقال يُبنى على مصادر منشورة مذكورة في نهايته، ويخضع لمراجعة تحريرية قبل النشر. إن وجدت خطأ، راسلنا وسنصحّحه ونوثّق التصحيح.",
    editorialPolicyLink: "سياستنا التحريرية والتصحيحات",
  },

  /**
   * /ocean — the marine section.
   *
   * The page is told as a descent, so the copy is organised by depth zone
   * rather than by content type: each band names a real layer of the water
   * column and the material that band carries. The depths are the accepted
   * oceanographic boundaries, not decoration — they are read out on the page
   * and a reader who knows them would notice if they were invented.
   */
  ocean: {
    eyebrow: "عالم المحيط",
    title: "المحيط",
    tagline: "سبعون بالمئة من الكوكب، وأقل من ربعه مرسوم.",
    lede: "كل ما وثّقته فاونا تيفي تحت سطح الماء، مرتّبًا كما يُرى فعلًا: نزولًا. من الضوء الذي يخترق الأمتار الأولى، حتى العتمة الدائمة في القاع.",
    /** وصف صفحة قصير للميتا ولنتائج البحث. */
    description:
      "قسم المحيط في فاونا تيفي: أساطير بحرية موثّقة، ملفات أنواع، مواجهات، أحداث، أنواع منقرضة ومهددة، ومقالات مطوّلة — في رحلة واحدة من السطح إلى القاع.",
    scrollCue: "انزل",
    depthMeterAria: "مؤشر العمق",
    depthUnit: "م",
    surfaceDepth: "السطح",

    /** أرقام الرأس — كلها محسوبة من المحتوى المنشور فعلًا، لا أرقام تقديرية. */
    stats: {
      legends: "أسطورة بحرية",
      species: "ملف نوع",
      records: "سجلًا موثّقًا",
      worlds: "عالمًا بحريًا",
    },

    zones: {
      surface: "السطح",
      sunlight: "منطقة الضوء",
      twilight: "منطقة الشفق",
      midnight: "منطقة منتصف الليل",
      abyss: "الهاوية",
      ascent: "الصعود",
    },

    legends: {
      eyebrow: "منطقة الضوء · 0–200 م",
      title: "حيث ما زال الضوء يصل",
      lede: "الطبقة التي تجري فيها معظم الحياة التي نعرفها. هنا تبدأ أساطير المحيط التي وثّقها الأرشيف.",
      cta: "كل أساطير المحيط",
      empty: "لا توجد أساطير بحرية منشورة بعد.",
    },

    worlds: {
      eyebrow: "تيارات",
      title: "عوالم تحت الماء",
      lede: "مجموعات كاملة بُنيت حول البحر — كل واحدة لها بابها الخاص.",
      countSuffix: "أسطورة",
    },

    species: {
      eyebrow: "منطقة الشفق · 200–1000 م",
      title: "سكّان العمود المائي",
      lede: "ملفات أنواع مبنية على قياسات موثّقة: التصنيف والموئل والسلوك، بلا أرقام مختلقة.",
      cta: "الموسوعة كاملة",
      empty: "لا توجد ملفات أنواع بحرية منشورة بعد.",
      /** أسماء المجموعات — تُعرض كما يفكّر بها القارئ، لكن كل واحدة تقابل رتبة حقيقية. */
      clades: {
        cetaceans: "الحيتان والدلافين",
        sharks: "القروش والشفنين",
        mammals: "ثدييات البحر",
        invertebrates: "اللافقاريات",
        seabirds: "طيور البحر",
        reptiles: "زواحف البحر",
        fish: "الأسماك",
      },
      statusAria: "حالة الحفظ",
    },

    duels: {
      eyebrow: "منطقة منتصف الليل · 1000–4000 م",
      title: "مواجهات",
      lede: "مقارنات مبنية على قياسات حقيقية، لا على تصنيفات فوز مختلقة — وأكثرها إثارة هي التي يلتقي فيها البحر بما هو خارجه.",
      cta: "كل المقارنات",
      versus: "مقابل",
    },

    events: {
      eyebrow: "السجل",
      title: "ما حدث بالفعل",
      lede: "وقائع بحرية موثّقة — بتواريخها ومواقعها ومصادرها.",
      cta: "كل الأحداث",
    },

    abyss: {
      eyebrow: "الهاوية · 4000 م فما دون",
      title: "ما فُقد، وما يكاد",
      lede: "أعمق نقطة في الصفحة تحمل أثقل ما فيها: أنواع بحرية اختفت نهائيًا، وأخرى ما زالت هنا لكن بالكاد.",
      extinctHeading: "اختفت",
      extinctCta: "كل الأنواع المنقرضة",
      endangeredHeading: "ما زالت هنا",
      endangeredCta: "كل الأنواع المهددة",
    },

    dispatches: {
      eyebrow: "الصعود",
      title: "قراءات من البحر",
      lede: "تحقيقات ومقالات مطوّلة تأخذها معك وأنت تعود إلى السطح.",
      cta: "كل المقالات",
    },


    /**
     * /category/ocean — the archive surface.
     *
     * Separate copy from the bands above, because the two ocean surfaces are
     * doing different jobs and must not sound like each other: the descent
     * narrates a journey downward, while this page presents a collection. The
     * headings here name what is on a shelf, not where the reader is.
     */
    archive: {
      eyebrow: "أرشيف المحيط",
      lede: "كل ما يخص البحار داخل فاونا تيفي في مكان واحد — الأساطير، والأنواع، والمواجهات، والوقائع، والقراءات.",
      open: "افتح الملف",
      openStage: "شاهد الأسطورة",

      featuredEyebrow: "الواجهة",
      railEyebrow: "المختارات",
      featuredTitle: "أبرز ما في الأعماق",
      featuredLede: "الأعمال التي اختارها المحرّرون لتفتح بها القسم — معروضة بحجمها الكامل، لا مصغّرة في شبكة.",

      allEyebrow: "الأرشيف الكامل",
      allTitle: "كل أساطير المحيط",
      allLede: "بقية السجل البحري، مرتّبة بالأحدث.",

      speciesEyebrow: "سجل الأنواع",
      speciesTitle: "من يسكن هذه المياه",
      speciesLede: "ملفات أنواع بحرية مبنية على قياسات موثّقة — التصنيف والموئل والسلوك، بلا أرقام مختلقة.",

      duelsEyebrow: "وجهًا لوجه",
      duelsTitle: "حين يلتقي البحر بما هو خارجه",
      duelsLede: "مقارنات مبنية على قياسات حقيقية لا على تصنيفات فوز مختلقة.",

      eventsEyebrow: "الوقائع",
      eventsTitle: "ما حدث بالفعل في البحر",
      eventsLede: "أحداث بحرية موثّقة بتواريخها ومواقعها ومصادرها.",

      abyssEyebrow: "الهاوية",
      abyssTitle: "ما فُقد، وما يكاد",
      abyssLede: "أنواع بحرية اختفت نهائيًا، وأخرى ما زالت هنا لكن بالكاد.",

      readingEyebrow: "قراءات",
      readingTitle: "تحقيقات من عالم البحار",
      readingLede: "مقالات مطوّلة عن المحيط وما يعيش فيه.",

      worldsEyebrow: "عوالم",
      worldsTitle: "مجموعات بحرية كاملة",

      /** علامة على لوحة النوع المنقرض — لا تاريخ نشر ولا وقت قراءة، فهما أقل ما يعني القارئ هنا. */
      gone: "انقرض",
      read: "اقرأ",
      /** يُقرأ بجانب مؤشر الخطورة على بطاقة النوع المهدد. */
      riskLabel: "درجة الخطر",

      /**
       * تصنيفات الاتحاد الدولي لصون الطبيعة (IUCN)، مكتوبة بالكامل.
       * الرمز وحده لا يعني شيئًا لمن لا يعرفه، وهذا أهم حقل في ملف النوع.
       */
      iucn: {
        LC: "غير مهدد",
        NT: "قريب من الخطر",
        VU: "معرّض للخطر",
        EN: "مهدد بالانقراض",
        CR: "مهدد بشدة",
        EW: "منقرض في البرية",
        EX: "منقرض",
        DD: "بيانات غير كافية",
        NE: "لم يُقيَّم",
      },
    },

    /** يُعرض حين تفشل قراءة قسم بعينه — الصفحة تبقى، والقسم وحده يعتذر. */
    sectionUnavailable: "تعذّر تحميل هذا القسم الآن.",
    readingMinutes: (n: number) => `${n} دقيقة قراءة`,
  },
};

const en = {
  brand: "FaunaTV",
  common: {
    home: "Home",
    backHome: "Back to Home",
    retry: "Try Again",
    legendCountSuffix: "legends",
    documentedLegendCountSuffix: "documented legends",
  },
  nav: {
    legends: "Legends",
    discover: "Discover",
    worlds: "Worlds",
    documentaries: "Documentaries",
    knowledge: "Knowledge",
  },
  header: {
    homeAria: "FaunaTV — Home",
    mainNavAria: "Main navigation",
    searchAria: "Search the archive",
    openMenuAria: "Open menu",
    mobileNavAria: "Main menu",
    mobileNavLabelAria: "Mobile navigation",
    closeMenuAria: "Close menu",
    languageAria: "Change site language",
    loginAria: "Log in",
    profileAria: "Profile",
  },
  footer: {
    tagline: "A cinematic, interactive archive documenting the lives and histories of nature's greatest predators and survivors.",
    newsletterAria: "Newsletter",
    newsletterTitle: "Join the explorers' community",
    emailPlaceholder: "Your email...",
    emailAria: "Email address",
    subscribe: "Subscribe Now",
    comingSoon: "Coming soon",
    quickLinks: "Quick Links",
    homeLink: "Home",
    adminLink: "Admin Panel",
    /** Heading over the always-rendered link to the site's other language. */
    languageHeading: "Language",
    languageNote: "This site is published in full in both English and Arabic.",
    worldsHeading: "Worlds of the Wild",
    topLegendsHeading: "Featured Legends",
    communityTitle: "Explorers' Community",
    communityDescription: "A coming space to share stories and discuss nature's legends with other explorers.",
    communityCta: "Be the first to join",
    copyright: "All rights reserved. Made with passion to document the greatness of the wild.",
    backToTop: "Back to top",
    legalHeading: "Transparency",
    /** The three pages that must be one click from any page. See the Arabic note. */
    companyHeading: "About FaunaTV",
    companyNavAria: "Primary site links",
    companyLinks: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact Us" },
      { href: "/legal/privacy", label: "Privacy Policy" },
    ],
    legalNavAria: "Legal links",
    legalLinks: [
      { href: "/legal", label: "Trust Center" },
      { href: "/legal/terms", label: "Terms & Conditions" },
      { href: "/legal/privacy", label: "Privacy Policy" },
      { href: "/legal/cookies", label: "Cookie Policy" },
      { href: "/legal/copyright", label: "Copyright" },
      { href: "/legal/dmca", label: "DMCA Policy" },
    ],
  },
  search: {
    dialogAria: "Search the archive",
    inputAria: "Search the archive",
    placeholder: "Search for a legend, category or video...",
    close: "Close",
    closeAria: "Close search",
    resultsCount: "Results",
    suggestions: "Suggestions from the archive",
    noResults: (query: string) => `No results match "${query}". Try another word.`,
    footerNote: "Coming soon to the archive: long-form articles, and the Ocean Depths world.",
    groups: { legend: "Legends", category: "Categories", video: "Videos" },
    eyebrow: "Search the archive",
    popular: "Popular searches",
    clear: "Clear search",
    hints: { navigate: "to navigate", open: "to open", close: "to close" },
  },
  breadcrumbs: { nav: "Breadcrumb" },
  hero: {
    title: "Where Nature's Legends Live Forever",
    subtitle: "True epics of the greatest the wild has ever known — documented by name and date.",
    searchPlaceholder: "Search for a legend... lion, tiger, shark, documentary, world...",
    exploreCta: "Start Exploring",
    documentariesCta: "Watch Documentaries",
    eyebrow: "A cinematic archive of the wild's legends",
    scrollHint: "Scroll to discover",
    marquee: ["Lions", "Tigers", "Sharks", "Wolves", "Elephants", "Eagles", "Bears", "Whales"],
  },
  home: {
    emptyTitle: "The archive is being documented",
    emptyMessage: "No legends have been added yet — check back soon to explore the collection.",
    legendsShowcase: {
      eyebrow: "Heart of the Archive",
      title: "Legendary Characters",
      subtitle: "The greatest nature has ever documented — by name, by battle, by ending",
    },
    discover: {
      eyebrow: "Chapter One",
      title: "Discover the Worlds of the Wild",
      description:
        "A mix from every corner of the archive — big cats, birds of prey, reptiles and giants of the wild side by side. Every card is a door to a different story.",
    },
    newest: { eyebrow: "Latest Additions", title: "Recently Added to the Archive" },
    documentaryReel: {
      eyebrow: "Film Archive",
      title: "Documentary Collection",
      subtitle: "Documented films for every legend, in full cinematic quality",
    },
    categoryBanners: {
      eyebrow: "Worlds of the Wild",
      title: "Choose Your World",
      subtitle: "Every world is a gateway to a different lineage of nature's legends",
    },
    featured: { badge: "Featured", cta: "Explore the Legend" },
    cta: {
      eyebrow: "The Archive Keeps Growing",
      titleLine1: "Every legend here is a chapter",
      titleLine2: "of the wild's true history",
      description: (count: number) => `${count} documented legends await whoever discovers their full story.`,
      exploreCta: "Explore the Legends",
      documentariesCta: "Watch Documentaries",
    },
    knowledge: {
      eyebrow: "Knowledge Hub",
      title: "Wildlife Knowledge Library",
      subtitle:
        "A documented encyclopedia, species comparisons, and major events in wildlife history — built from verified science, never from sensational headlines.",
      animals: {
        label: "Animal Guide",
        lede: "Documented profiles for every species: taxonomy, habitat, behaviour and real measurements — sourced from scientific records.",
        cta: "Browse the Encyclopedia",
      },
      compare: {
        label: "Animal Comparisons",
        lede: "Head-to-head wildlife comparisons organised around documented measurements, revealing the real differences without manufactured drama.",
        cta: "See the Comparisons",
      },
      events: {
        label: "Famous Wildlife Events",
        lede: "Documented moments that shaped how science and the public understand wildlife — by date, place and impact.",
        cta: "Explore the Events",
      },
      /** See the note on the Arabic block. */
      ocean: {
        label: "The Ocean World",
        lede: "Everything documented below the waterline — legends, species, events and long reads — as one descent from the surface to the floor.",
        cta: "Begin the Descent",
      },
    },
  },
  shelfRow: { prev: "Previous", next: "Next" },
  videoCard: { liveNow: "Now Playing" },
  legendPage: {
    loadErrorTitle: "Couldn't load this legend",
    loadErrorMessage: (message: string) => `An error occurred while connecting to the archive: ${message}`,
    notFoundTitle: "Legend not found",
    notFoundMessage: "We couldn't find this legend in the archive. It may not be documented yet, or the link may be incorrect.",
    watchDocumentary: "Watch the Documentary",
    readFullStory: "Read the Full Story",
    story: { eyebrow: "The Full Story", chapterOf: (index: number, total: number) => `Chapter ${index} of ${total}` },
    gallery: { eyebrow: "Photo Gallery" },
    theatre: {
      eyebrow: "Documentary Archive",
      enterFullscreen: "Fullscreen",
      exitFullscreen: "Exit Fullscreen",
      unavailable: "This film is not available to play right now.",
      fileFailed: "This file could not be played in your browser.",
      openDirect: "Open the file directly",
      quality: "Quality",
      qualityAuto: "Auto",
      /** Appended to "Auto" once Auto has settled on a rendition. */
      qualityAutoAt: (label: string) => `Auto (${label})`,
      audioEnglishOnly: "English audio only",
      audioEnglishOnlyAria: "This film has English audio only",
    },
    timeline: { eyebrow: "Timeline", heading: "Unforgettable Milestones" },
    related: {
      eyebrow: "Keep Exploring",
      title: "Related Legends",
      subtitle: "From this legend's own world first, then the rest of the archive",
    },
  },
  worldPage: {
    notFoundTitle: "This world doesn't exist",
    notFoundMessage: "The link may have changed, or this world hasn't been documented in the archive yet.",
    eyebrow: "A World of the Wild",
    description: "A complete cinematic documentation of the greatest legends this wild has ever known — in image and true story.",
    introEyebrow: "The Full Collection",
    introTitle: "Every Legend in This World",
    introSubtitle: "A visual journey through every documented story in this world — one legend at a time.",
    stats: { legends: "documented story", documentaries: "documentary film", events: "historical event" },
    storiesEyebrow: "Guide to this world",
    storiesTitle: "The documented stories in this world",
    storiesSubtitle: "A summary of every story in this world — what sets each one apart, before you open its full file.",
    readStory: "Read the full story",
  },
  notFound: {
    eyebrow: "404 error",
    title: "Page not found",
    body: "This page doesn't exist, or it has been removed. The link may have changed, or the content may have moved elsewhere.",
    suggestionsHeading: "Or explore these instead",
    cta: "Back to home",
  },
  errorPage: {
    title: "Something went wrong",
    body: "We're sorry about that. Our team gets notified about issues like this — you can try again or head back home.",
    retry: "Try again",
    home: "Back to home",
  },
  contentUnavailable: {
    title: "This content is being updated",
    body: "We're refreshing this section and it will be back in a few minutes. In the meantime, the articles and the animal encyclopedia are a good place to explore.",
    home: "Back to home",
    browse: "Browse articles",
  },
  /** Browser-tab titles for the pages that carry no content of their own. */
  pageTitles: {
    login: "Log In",
    register: "Create Account",
    profile: "Profile",
    forgotPassword: "Reset Your Password",
    resetPassword: "Set a New Password",
  },
  legal: {
    hubEyebrow: "Trust Center",
    hubTitle: "Transparency & policies",
    hubSubtitle:
      "Everything governing your relationship with FaunaTV in one place: the agreement, what we do with your data, your rights, and the standards we make the content to.",
    breadcrumb: "Legal",
    tocLabel: "On this page",
    updatedLabel: "Last updated",
    lastReviewed: "Policies last reviewed",
    documentCount: (n: number) => `${n} document${n === 1 ? "" : "s"}`,
    relatedEyebrow: "Read next",
    relatedTitle: "Related documents",
    backToHub: "All policies",
    readDocument: "Read document",
    contactEyebrow: "Get in touch",
    contactTitle: "Not finding what you need?",
    contactSubtitle:
      "Write to the team that handles it. Every category of request has a published response time.",
    responseLabel: "Response time",
    summaryLabel: "In summary",
    filterPlaceholder: "Search policies… privacy, cancellation, copyright",
    filterAria: "Filter policies",
    filterNoResults: "No policy matches your search. Try another term, or write to us directly.",
    filterCount: { one: "1 document", other: "{n} documents" },
  },

  /** About Us — a standalone page, not a policy. See the Arabic note. */
  aboutPage: {
    eyebrow: "About us",
    title: "An archive that documents wild legends",
    lede: "FaunaTV is a bilingual digital archive documenting the lives of the wild's best-known animals by name, date and source — not general summaries of a species, but the stories of particular individuals who lived and left a recorded trace.",
    sections: [
      {
        title: "What we make",
        body: "Every legend in the archive gets a full page: a story written chapter by chapter, a timeline of events with their dates, a concise fact card, and whatever documentary film relates to it. The aim is that you leave the page knowing the whole story, not its opening.",
      },
      {
        title: "How the content is made",
        body: "We work from published documentation, field reporting and documentary film, then write it in both Arabic and English. Where AI assists with translation or editing we say so plainly in our AI policy, and the final editorial decision stays human.",
      },
      {
        title: "Entirely free",
        body: "The whole archive is free and funded by advertising alone. Every legend — its complete chapters, timeline and films — along with the encyclopedia, comparisons, events and articles, is available to every visitor with no subscription, no account and no payment. We sell no subscriptions and no content, and we ask for no card details.",
      },
      {
        title: "Where we operate",
        body: "We work from Alexandria, in the Arab Republic of Egypt. The site is published in Arabic and English, and we are reachable by email alone.",
      },
    ],
    editorialTitle: "Who edits this archive?",
    editorialBody: "Articles and species files are researched and edited by the FaunaTV editorial team in Alexandria, Egypt. We work from published documentation, field reporting and documentary film, list each article's sources at its end, and separate documented measurement from estimate. Where AI assists with translation or editing we disclose it in our AI policy, and the final editorial decision stays human. Corrections are welcome through the contact page and are recorded when made.",
    ctaTitle: "A question, or something to tell us?",
    ctaBody: "The contact page carries our address and the mailbox for each category of request — each with the response time we commit to.",
    ctaPrimary: "Contact us",
    ctaSecondary: "Explore the archive",
  },

  /** Contact Us. Address, phone and email all come from lib/legal/entity.ts. */
  contactPage: {
    eyebrow: "Contact us",
    title: "Reach us directly",
    subtitle:
      "Every kind of request has its own address and a published response time. If you are not sure where to write, use the general address and we will route it to the right team.",
    addressLabel: "Address",
    emailLabel: "Email",
    emailNote: "The general address, for anything that does not fall into a specific category.",
    mapLabel: "Place of business",
    responseTitle: "When we reply",
    responseBody:
      "We commit to a published response time for each kind of request; it is stated beside every address in the list below. Business days are the official working days of the Arab Republic of Egypt.",
  },

  consent: {
    bannerAria: "Cookie notice",
    bannerTitle: "Advertising and cookies",
    bannerBody:
      "Free content on FaunaTV is funded by advertising. We set no tracking cookie of our own, and advertising cookies are not set unless you accept.",
    acceptAll: "Accept",
    rejectAll: "No advertising cookies",
    managePreferences: "Detailed options",
    dialogTitle: "Cookie preferences",
    dialogIntro:
      "Choose what you allow. You can change your decision at any time from the footer of any page, and it takes effect immediately.",
    dialogClose: "Close",
    alwaysOn: "Always required",
    essentialTitle: "Essential",
    essentialBody:
      "Signing in, your language preference, and remembering this decision. The platform does not work without them and they cannot be switched off.",
    analyticsTitle: "Measurement",
    analyticsBody:
      "A session identifier erased when you close the tab, telling us which parts of the archive are actually read. No cookies and no tracking between visits.",
    advertisingTitle: "Advertising",
    advertisingBody:
      "Cookies from Google that allow more relevant advertising and measurement of its performance. Refusing blocks no content — ads remain, but non-personalised.",
    savePreferences: "Save preferences",
    readPolicy: "Read the Cookie Policy",
    footerButton: "Cookie preferences",
    statusGranted: "Personalised ads enabled",
    statusDenied: "Personalised ads off",
  },
  heroStats: { legends: "legends", documentaries: "documentary films", worlds: "worlds" },

  categoryPage: {
    eyebrow: "Section",
    premiumEyebrow: "Premium section",
    itemCount: (n: number) => (n === 1 ? "1 item" : `${n.toLocaleString("en-US")} items`),
    emptyTitle: "Nothing in this section yet",
    emptyBody: "We're adding content. Check back soon.",
    backToHome: "Back to home",
    seeAll: "See all",
    lockedNote: "This section's content is available to Premium members.",
  },

  legalConsent: {
    registerLead: "By creating an account, I agree to the",
    docs: {
      terms: "Terms of Use",
      privacy: "Privacy Policy",
    },
    separator: " and the ",
    suffix: ".",
    required: "You must accept the terms before continuing.",
  },

  categories: {
    predators: "Legendary Characters",
    survival: "Survival Stories",
    ocean: "Ocean Depths",
    battles: "Battles of the Wild",
  } satisfies Record<LegendCategory, string>,

  /**
   * Display labels for `legend_videos.video_type`. The column stores the
   * Arabic term itself (see VIDEO_TYPES in lib/supabase.ts), so the Arabic
   * cut maps each value to itself and English is the side that does the real
   * work. Without it the raw column value reached the card badge directly,
   * and every documentary card on the English site read "وثائقي".
   */
  videoTypes: {
    "وثائقي": "Documentary",
    "معركة": "Battle",
    "صيد": "Hunt",
    "قصة": "Story",
    "مقطع": "Clip",
  } satisfies Record<VideoType, string>,
  auth: {
    login: {
      title: "Log In",
      subtitle: "Enter your personal archive and continue your journey among the legends.",
      emailLabel: "Email",
      passwordLabel: "Password",
      submit: "Log In",
      submitting: "Logging in...",
      successTitle: "Signed in successfully",
      successMessage: "Taking you to your profile...",
      goToProfile: "Go to my profile",
      forgotPassword: "Forgot your password?",
      noAccount: "Don't have an account?",
      registerLink: "Create a new account",
    },
    register: {
      title: "Create an Account",
      subtitle: "Join the community of wild legends explorers.",
      fullNameLabel: "Full Name",
      dateOfBirthLabel: "Date of Birth",
      emailLabel: "Email",
      passwordLabel: "Password",
      submit: "Create Account",
      submitting: "Creating account...",
      hasAccount: "Already have an account?",
      loginLink: "Log in",
      checkEmailTitle: "Check your email",
      checkEmailMessage: "We sent a confirmation link to your email to finish creating your account.",
      createdBanner: "Account created successfully — welcome!",
      createdConfirmBanner: "Account created — check your email to activate it.",
    },
    forgotPassword: {
      title: "Reset Password",
      subtitle: "Enter your email and we'll send you a link to reset your password.",
      emailLabel: "Email",
      submit: "Send Reset Link",
      submitting: "Sending...",
      sentTitle: "Sent",
      sentMessage: "Check your email for the reset link.",
      backToLogin: "Back to login",
    },
    resetPassword: {
      title: "Set a New Password",
      subtitle: "Choose a new password for your account.",
      newPasswordLabel: "New Password",
      submit: "Update Password",
      submitting: "Updating...",
      successTitle: "Successfully updated",
      successMessage: "Your password has been updated — you can now log in.",
      goToLogin: "Go to login",
    },
    errors: {
      generic: "An unexpected error occurred. Please try again.",
      invalidCredentials: "Incorrect email or password.",
    },
  },
  profile: {
    title: "Profile",
    joinedOn: (date: string) => `Member since ${date}`,
    signInPrompt: "Log in to view your profile and stats.",
    signInCta: "Log In",
    logout: "Log Out",
    stats: {
      legendsViewed: "Legends Viewed",
      storiesRead: "Chapters Read",
      videosWatched: "Videos Watched",
    },
    activity: {
      readingTitle: "Reading Activity",
      watchingTitle: "Watch Activity",
      empty: "No activity yet.",
    },
  },

  /** The blog's own chrome. See the Arabic note on why article headings aren't here. */
  /** The knowledge platform's own chrome. See the Arabic note on why it's separate from "blog". */
  knowledge: {
    animalsEyebrow: "Encyclopedia",
    animalsTitle: "Animal Guide",
    animalsLede: "Scientifically documented species profiles: taxonomy, habitat, behaviour and verified measurements — no fabricated numbers.",
    animalsEmpty: "No animal profiles published yet.",
    animalGroupAll: "All groups",
    scientificNameLabel: "Scientific name",
    taxonomyHeading: "Taxonomy",
    weightLabel: "Weight",
    lengthLabel: "Length",
    heightLabel: "Height",
    lifespanLabel: "Lifespan",
    speedLabel: "Max. documented speed",
    biteForceLabel: "Bite force",
    conservationStatusLabel: "Conservation status",
    habitatHeading: "Habitat & distribution",
    dietHeading: "Diet & hunting",
    threatsHeading: "Predators & threats",
    defensesHeading: "Defense mechanisms",
    sensesHeading: "Senses & abilities",
    reproductionHeading: "Reproduction & social behaviour",
    factsHeading: "Interesting facts",
    unknownValue: "Not documented",
    watchOnFaunaTv: "Watch on Fauna TV",

    compareEyebrow: "Comparisons",
    compareTitle: "Animal Comparisons",
    compareLede: "Factual comparisons between related species, built from documented measurements rather than fabricated winners.",
    compareEmpty: "No comparisons published yet.",
    compareVs: "vs",
    keyDifferencesHeading: "Key differences",
    similaritiesHeading: "Similarities",

    eventsEyebrow: "Events",
    eventsTitle: "Famous Wildlife Events",
    eventsLede: "Documented events that became part of wildlife's scientific and popular history.",
    eventsEmpty: "No events published yet.",
    eventLocationLabel: "Location",
    eventDateLabel: "Date",
    eventTimelineHeading: "Timeline",

    legendsEyebrow: "Legends",
    legendsTitle: "Wildlife Legends",
    legendsLede: "The stories Fauna TV tells, documented in full — fact separated clearly from legend.",
    legendsEmpty: "No legends published yet.",

    extinctEyebrow: "Extinct",
    extinctTitle: "Extinct Animals",
    extinctLede: "Species that have vanished from the Earth for good, with the documented story of their loss.",
    extinctEmpty: "No extinct species published yet.",
    extinctSpeciesLabel: "Extinct",

    endangeredEyebrow: "Endangered",
    endangeredTitle: "Endangered Animals",
    endangeredLede: "Species that survive today but whose future hangs in the balance as their numbers fall.",
    endangeredEmpty: "No endangered species published yet.",
    endangeredSpeciesLabel: "Threatened",

    relatedAnimalsHeading: "Related Animals",
    relatedArticlesHeading: "Related Articles",
    relatedEventsHeading: "Related Events",
    relatedLegendsHeading: "Related Legends",
    relatedComparisonsHeading: "Related Comparisons",
  },

  blog: {
    eyebrow: "Blog",
    title: "Articles & investigations",
    lede: "Long reads about wildlife, about the legends this archive documents, and about the world they lived in.",
    empty: "No articles published yet.",
    emptyTag: "No articles under this tag.",
    unavailable: "The blog could not be loaded right now. Please try again shortly.",
    previous: "Previous",
    next: "Next",
    pageStatus: "Page {page} of {total}",
    /**
     * Appended to the title of any listing page after the first. Without it
     * every page of a paginated listing ships the same <title>, which Search
     * Console reports as duplicate titles.
     */
    pageSuffix: (page: number) => `Page ${page}`,
    tagHeading: "Tag",
    backToBlog: "All articles",
    keyTakeawaysHeading: "Key takeaways",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related reading",
    sourcesHeading: "Sources",
    imageCreditPrefix: "Image:",
    tagsHeading: "Tags",
    bylinePrefix: "Researched and edited by",
    bylineName: "the FaunaTV editorial team",
    bylineNote: "Every article is built from the published sources listed at its end and passes an editorial review before publication. If you spot an error, write to us and we will correct it and record the correction.",
    editorialPolicyLink: "Our editorial and corrections policy",
  },

  /** /ocean — see the note on the Arabic block for how this copy is organised. */
  ocean: {
    eyebrow: "The Ocean World",
    title: "The Ocean",
    tagline: "Seventy percent of the planet. Less than a quarter of it mapped.",
    lede: "Everything FaunaTV has documented below the waterline, arranged the way it is actually seen: descending. From the light that reaches the first few metres to the permanent dark on the floor.",
    /** Short page description for metadata and search results. */
    description:
      "The ocean section of FaunaTV: documented marine legends, species files, confrontations, events, extinct and endangered species, and long reads — as one descent from the surface to the floor.",
    scrollCue: "Descend",
    depthMeterAria: "Depth indicator",
    depthUnit: "m",
    surfaceDepth: "Surface",

    /** Header figures — every one counted from published content, none estimated. */
    stats: {
      legends: "marine legends",
      species: "species files",
      records: "documented records",
      worlds: "marine worlds",
    },

    zones: {
      surface: "Surface",
      sunlight: "Sunlight Zone",
      twilight: "Twilight Zone",
      midnight: "Midnight Zone",
      abyss: "The Abyss",
      ascent: "The Ascent",
    },

    legends: {
      eyebrow: "Sunlight Zone · 0–200 m",
      title: "Where the light still reaches",
      lede: "The layer that carries most of the life anyone has seen. This is where the archive's ocean legends begin.",
      cta: "All ocean legends",
      empty: "No marine legends published yet.",
    },

    worlds: {
      eyebrow: "Currents",
      title: "Worlds under the water",
      lede: "Whole collections built around the sea — each one with its own way in.",
      countSuffix: "legends",
    },

    species: {
      eyebrow: "Twilight Zone · 200–1,000 m",
      title: "Who lives in the water column",
      lede: "Species files built on documented measurements: taxonomy, habitat and behaviour, with no invented figures.",
      cta: "The full encyclopedia",
      empty: "No marine species files published yet.",
      /** Grouping names — worded the way a reader thinks, each mapped to a real rank. */
      clades: {
        cetaceans: "Whales & Dolphins",
        sharks: "Sharks & Rays",
        mammals: "Sea Mammals",
        invertebrates: "Invertebrates",
        seabirds: "Seabirds",
        reptiles: "Sea Reptiles",
        fish: "Fish",
      },
      statusAria: "Conservation status",
    },

    duels: {
      eyebrow: "Midnight Zone · 1,000–4,000 m",
      title: "Confrontations",
      lede: "Comparisons built on real measurements rather than invented win records — and the most interesting are the ones where the sea meets everything outside it.",
      cta: "All comparisons",
      versus: "vs",
    },

    events: {
      eyebrow: "The Record",
      title: "What actually happened",
      lede: "Documented marine events — with their dates, their locations and their sources.",
      cta: "All events",
    },

    abyss: {
      eyebrow: "The Abyss · 4,000 m and below",
      title: "What was lost, and what nearly is",
      lede: "The deepest point on the page carries its heaviest material: marine species that are gone for good, and others still here but barely.",
      extinctHeading: "Gone",
      extinctCta: "All extinct species",
      endangeredHeading: "Still here",
      endangeredCta: "All endangered species",
    },

    dispatches: {
      eyebrow: "The Ascent",
      title: "Reading from the sea",
      lede: "Investigations and long reads to take with you on the way back up.",
      cta: "All articles",
    },


    /** /category/ocean — see the note on the Arabic block. */
    archive: {
      eyebrow: "The Ocean Archive",
      lede: "Everything marine in FaunaTV in one place — the legends, the species, the confrontations, the record and the reading.",
      open: "Open the file",
      openStage: "Watch the legend",

      featuredEyebrow: "The Front",
      railEyebrow: "Selected",
      featuredTitle: "The best of the deep",
      featuredLede: "The work the editors chose to open this section with — shown at full size rather than shrunk into a grid.",

      allEyebrow: "The Full Archive",
      allTitle: "Every ocean legend",
      allLede: "The rest of the marine record, newest first.",

      speciesEyebrow: "Species Register",
      speciesTitle: "Who lives in these waters",
      speciesLede: "Marine species files built on documented measurements — taxonomy, habitat and behaviour, with no invented figures.",

      duelsEyebrow: "Face to Face",
      duelsTitle: "Where the sea meets everything else",
      duelsLede: "Comparisons built on real measurements rather than invented win records.",

      eventsEyebrow: "The Record",
      eventsTitle: "What actually happened at sea",
      eventsLede: "Documented marine events, with their dates, their locations and their sources.",

      abyssEyebrow: "The Abyss",
      abyssTitle: "What was lost, and what nearly is",
      abyssLede: "Marine species gone for good, and others still here but barely.",

      readingEyebrow: "Reading",
      readingTitle: "Investigations from the sea",
      readingLede: "Long reads about the ocean and what lives in it.",

      worldsEyebrow: "Worlds",
      worldsTitle: "Entire marine collections",

      /** Marked on an extinct species' plate — no publication date and no reading time, which are the least of what a reader wants there. */
      gone: "Extinct",
      read: "Read",
      /** Read beside the severity gauge on an endangered species' card. */
      riskLabel: "Risk level",

      /**
       * The IUCN grades, written out. The two-letter code means nothing to
       * someone who does not already know it, and this is the single most
       * important field on a species file.
       */
      iucn: {
        LC: "Least Concern",
        NT: "Near Threatened",
        VU: "Vulnerable",
        EN: "Endangered",
        CR: "Critically Endangered",
        EW: "Extinct in the Wild",
        EX: "Extinct",
        DD: "Data Deficient",
        NE: "Not Evaluated",
      },
    },

    /** Shown when one section's read fails — the page stays, only that band apologises. */
    sectionUnavailable: "This section could not be loaded right now.",
    readingMinutes: (n: number) => `${n} min read`,
  },
} satisfies typeof ar;

export type UiStrings = typeof ar;

const DICTIONARY: Record<Language, UiStrings> = { ar, en };

/** Pure lookup (no hook) — usable from non-component code such as lib/useHomeFeed.ts. */
export function getStrings(lang: Language): UiStrings {
  return DICTIONARY[lang];
}

/**
 * Label for one of the four categories that predate `content_categories`.
 *
 * Categories are database rows now, so this dictionary is no longer the
 * authority — lib/categories.ts is, and callers that can reach it should use
 * `categoryName` / `categoryNameBySlug` instead. This survives for the
 * synchronous call sites that hold only a slug and cannot await a fetch, and
 * for the offline fallback path.
 *
 * An unknown slug returns the slug rather than `undefined`: a card reading
 * "one-vs-one" is a legible bug; a blank label looks like broken layout and
 * hides its own cause.
 */
export function categoryLabel(lang: Language, category: LegendCategory): string {
  const known: Record<string, string> = DICTIONARY[lang].categories;
  return known[category] ?? category;
}

/**
 * Label for a film's `video_type`.
 *
 * The column is free text in the database, so an unrecognised value falls
 * through to itself for the same reason `categoryLabel` does: a badge reading
 * the raw term is a legible bug, a blank badge is broken-looking layout that
 * hides its own cause.
 */
export function videoTypeLabel(lang: Language, videoType: string): string {
  const known: Record<string, string> = DICTIONARY[lang].videoTypes;
  return known[videoType] ?? videoType;
}
