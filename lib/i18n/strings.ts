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
     * الأربع صفحات التي يشترط مزوّد الدفع بلوغها من فوتر أي صفحة بنقرة واحدة:
     * من نحن، واتصل بنا، وسياسة الخصوصية، وسياسة الاسترداد والإلغاء.
     *
     * مفصولة عن روابط «الشفافية» أدناه عمدًا لا تكرارًا لها: صفّ واحد قصير
     * يضم الأربعة معًا هو ما يبحث عنه المراجع، وإذابتها داخل قائمة من اثني
     * عشر رابطًا قانونيًا تجعل العثور عليها مسألة حظ.
     */
    companyHeading: "عن الموقع",
    companyNavAria: "روابط الموقع الأساسية",
    companyLinks: [
      { href: "/about", label: "من نحن" },
      { href: "/contact", label: "اتصل بنا" },
      { href: "/legal/privacy", label: "سياسة الخصوصية" },
      { href: "/legal/refunds", label: "سياسة الاسترداد والإلغاء" },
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
  },
  breadcrumbs: { nav: "مسار التصفح" },
  hero: {
    title: "حيث تخلد أساطير الطبيعة",
    subtitle: "ملاحم حقيقية لأعظم من عرفته البرية — موثّقة بالاسم والتاريخ.",
    searchPlaceholder: "ابحث عن أسطورة... أسد، نمر، قرش، وثائقي، عالم...",
    exploreCta: "ابدأ الاستكشاف",
    documentariesCta: "شاهد الوثائقيات",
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
  },
  notFound: {
    title: "الصفحة غير موجودة",
    body: "هذه الصفحة غير موجودة أو تم حذفها.",
    cta: "العودة إلى الرئيسية",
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
    lede: "فاونا تيفي أرشيف رقمي عربي يوثّق سير أشهر حيوانات البرية بالاسم والتاريخ والمصدر — لا ملخّصات عامة عن الأنواع، بل قصص أفراد بعينهم عاشوا وتركوا أثرًا مسجّلًا.",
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
        title: "المجاني والمميز",
        body: "معظم الأرشيف مجاني ومموّل بالإعلانات. وبعض الأساطير محتوى مميز: فصولها الكاملة وخطها الزمني وأفلامها تُفتح باشتراك بريميوم. والخدمات المتاحة خياران لا ثالث لهما: الخطة المجانية، أو اشتراك زمني محدد أسبوعي أو شهري — دفعة واحدة لمدة معلومة، بلا تجديد تلقائي وبلا حفظ لبيانات بطاقتك، ودون أي خيار لشراء أسطورة أو محتوى فردي.",
      },
      {
        title: "أين نعمل",
        body: "نعمل من الإسكندرية في جمهورية مصر العربية، ونتعامل بالجنيه المصري عبر Paymob. الموقع متاح بالعربية والإنجليزية، والأسعار تُعرض بالعملة التي سيتم الخصم بها فعليًا.",
      },
    ],
    ctaTitle: "لديك سؤال أو ملاحظة؟",
    ctaBody: "صفحة التواصل فيها عنواننا ورقم هاتفنا وعناوين البريد المخصّصة لكل نوع من الطلبات، مع زمن الرد المُعلن لكل منها.",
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
    phoneLabel: "رقم الهاتف",
    phoneNote: "مسبوقًا بكود الدولة (+20).",
    emailLabel: "البريد الإلكتروني",
    emailNote: "العنوان العام لكل ما لا يندرج تحت فئة بعينها.",
    callAria: "اتصل بنا هاتفيًا",
    mapLabel: "مقر العمل",
    responseTitle: "متى نردّ",
    responseBody:
      "نلتزم بأزمنة ردّ معلنة لكل نوع من الطلبات، وهي مذكورة بجانب كل عنوان في القائمة أدناه. أيام العمل هي أيام العمل الرسمية في جمهورية مصر العربية.",
    billingTitle: "استفسارات الدفع والاسترداد",
    billingBody:
      "لأي سؤال عن عملية دفع أو اشتراك أو طلب استرداد، راسلنا على عنوان الفوترة وأرفق معرّف العملية إن وُجد. شروط الاسترداد كاملةً في سياسة الاسترداد والإلغاء.",
    billingCta: "سياسة الاسترداد والإلغاء",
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
  /** Premium content, subscriptions and checkout. */
  premium: {
    badge: "مميز",
    badgeAria: "محتوى مميز — يتطلب اشتراكًا",
    badgeAriaUnlocked: "محتوى مميز — مفتوح في حسابك",
    unlockedOnAccount: "هذا المحتوى المميز مفتوح في حسابك",
    // Stated in Arabic, about an English soundtrack. The alternative — leaving
    // it unsaid — lets an Arabic reader assume a dubbed track exists.
    audioEnglishOnly: "الصوت متاح باللغة الإنجليزية فقط",
    audioEnglishOnlyAria: "هذا الفيلم صوته بالإنجليزية فقط",
    lockedTitle: "هذا المحتوى مميز",
    lockedBody:
      "الفصول الكاملة والأفلام الوثائقية لهذه الأسطورة متاحة لمشتركي بريميوم.",
    subscribeCta: "اشترك في بريميوم",
    signInFirst: "سجّل الدخول للمتابعة",
    profileFree: "حساب مجاني",
    profilePremium: "عضو بريميوم",
    planLabel: "الخطة",
    // The plans are one-off charges: activate_payment adds a period to
    // expires_at and nothing ever re-bills. "يتجدد" would promise an automatic
    // renewal the system does not perform, so the label states the fact —
    // the date access runs until.
    renewsOn: "الوصول حتى",
    expiresOn: "ينتهي في",
    processing: "جارٍ تحويلك إلى صفحة الدفع...",
    chargedNotice: (amount: string) => `سيتم خصم ${amount}`,
    fallbackNotice: (amount: string) =>
      `عملتك المحلية غير مدعومة لدى مزوّد الدفع، وسيتم الخصم بمبلغ ${amount}.`,
    errorGeneric: "تعذّر بدء عملية الدفع. حاول مرة أخرى.",
    retry: "إعادة المحاولة",
    pageEyebrow: "عضوية بريميوم",
    pageTitle: "الأرشيف كاملًا، بلا حواجز",
    pageSubtitle:
      "افتح كل الفصول الكاملة والأفلام الوثائقية والخطوط الزمنية الموثّقة في أرشيف فاونا تيفي — بدفعة واحدة، بلا تجديد تلقائي، وبلا إعلانات.",
    benefitsTitle: "ما الذي تحصل عليه",
    perWeek: "أسبوعيًا",
    perMonth: "شهريًا",
    perYear: "سنويًا",
    selectPlan: "اختر هذه الخطة",
    selectedPlan: "الخطة المختارة",
    checkoutCta: "المتابعة إلى الدفع",
    checkoutLoading: "جارٍ التحضير...",
    plansUnavailable: "تعذّر تحميل الخطط حاليًا. حاول تحديث الصفحة.",
    usdNote: (usd: string) => `السعر الأساسي ${usd}`,
    resultTitle: {
      paid: "تم الدفع بنجاح",
      pending: "جارٍ تأكيد الدفع",
      failed: "لم تكتمل عملية الدفع",
      cancelled: "أُلغيت عملية الدفع",
    },
    resultBody: {
      paid: "تم تفعيل وصولك. يمكنك الآن قراءة كل المحتوى المميز.",
      pending:
        "استلمنا عمليتك وننتظر تأكيد مزوّد الدفع. لا حاجة لدفع مرة أخرى — ستُفعّل خلال دقائق.",
      failed: "لم يتم خصم أي مبلغ. يمكنك المحاولة مرة أخرى أو استخدام وسيلة دفع أخرى.",
      cancelled: "لم يتم خصم أي مبلغ. يمكنك العودة واختيار خطة متى شئت.",
    },
    backToArchive: "العودة إلى الأرشيف",
    viewProfile: "عرض ملفي الشخصي",
    refreshStatus: "تحديث الحالة",
    resultNotFound: "لم نعثر على هذه العملية.",

    // ---- الحاجز المميز ----
    lockedBodyFor: (name: string) =>
      `الفصول الكاملة والخط الزمني والأفلام الوثائقية الخاصة بـ«${name}» محفوظة لأعضاء بريميوم.`,
    lockedBenefits: [
      "كل الفصول الروائية كاملة",
      "الأفلام الوثائقية بجودتها الكاملة",
      "الخط الزمني الموثّق بالتفصيل",
      "تصفّح بلا إعلانات",
    ],
    unlockCta: "افتح بريميوم",

    // ---- أكواد الوصول الترويجية ----
    codeHaveOne: "لديّ كود وصول",
    codeLabel: "أدخل كود الوصول",
    codeSubmit: "تفعيل",
    codeChecking: "جارٍ التحقق...",
    codeAccepted: "تم تفعيل الكود. الأسطورة مفتوحة لك الآن.",
    codeInvalid: "هذا الكود غير صالح.",
    codeAlreadyUsed: "سبق أن استخدمت هذا الكود بحسابك.",
    codeExhausted: "استُنفد هذا الكود بالكامل.",
    codeTooManyTries: "محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.",
    codeSignInFirst: "سجّل الدخول أولًا لاستخدام الكود.",

    // ---- لوحة توليد الأكواد (المالك فقط) ----
    ownerCodesTitle: "أكواد الوصول لهذه الأسطورة",
    ownerCodesNote:
      "الكود يفتح هذه الأسطورة وحدها، لمدة محددة، ومرة واحدة لكل حساب. إيقاف الكود يمنع الاستخدامات الجديدة ولا يسحب وصولًا مُنح بالفعل.",
    ownerDuration: "مدة الوصول",
    ownerDurationOption: (hours: number) => `${hours / 24} يوم`,
    ownerUses: "عدد الاستخدامات",
    ownerGenerate: "توليد كود",
    ownerGenerating: "جارٍ التوليد...",
    ownerLoading: "جارٍ التحميل...",
    ownerNoCodes: "لا توجد أكواد بعد.",
    ownerCopy: "انسخ الكود",
    ownerCopied: "نُسخ",
    ownerOn: "فعّال",
    ownerOff: "موقوف",
    ownerSpent: "مُستنفد",
    ownerDeactivate: "إيقاف",
    ownerReactivate: "تفعيل",
    ownerCodeMeta: (hours: number, used: number, max: number) =>
      `${hours} ساعة · استُخدم ${used} من ${max}`,
    /**
     * تُعرض أسفل زر الحاجز، في الموضع الذي كان يحمل سعر شراء الأسطورة وحدها.
     * تنص صراحةً على أن المعروض اشتراك زمني لا شراء لمحتوى منفرد — وهي الجملة
     * التي تجعل الصفحة متسقة مع سياسة الاسترداد والإلغاء.
     */
    subscriptionOnlyNote:
      "الوصول متاح باشتراك أسبوعي أو شهري فقط. لا يوجد خيار لشراء أسطورة أو محتوى فردي.",

    // ---- خدمة بريميوم (قسم المجموعة) ----
    navLabel: "بريميوم",
    collectionEyebrow: "خدمة بريميوم",
    collectionTitle: "المجموعة المميزة",
    collectionSubtitle:
      "مجموعة مختارة من أعمق ما في الأرشيف: فصول كاملة، وخطوط زمنية موثّقة، وأفلام وثائقية بجودتها الكاملة.",
    collectionCount: (n: number) =>
      n === 1
        ? "أسطورة مميزة واحدة"
        : n === 2
          ? "أسطورتان مميزتان"
          : `${n.toLocaleString("ar-EG")} أسطورة مميزة`,
    collectionEmpty: "لم تُضَف أساطير مميزة بعد. تابعنا قريبًا.",
    viewCollection: "استعرض المجموعة المميزة",
    alsoInSections: "تجد هذه الأساطير أيضًا في أقسامها الأصلية داخل الأرشيف.",
    collectionLeadEyebrow: "واجهة المجموعة",
    collectionAllLabel: "المجموعة كاملة",
    collectionIncludes: {
      chapters: "فصول كاملة",
      timelines: "خطوط زمنية موثّقة",
      films: "أفلام وثائقية",
    },

    // ---- الخطط والعروض ----
    wasPrice: (amount: string) => `بدلًا من ${amount}`,
    // Arabic-Indic digits, matching the prices these badges sit beside —
    // Intl formats the money that way under ar-EG, and a Western-digit
    // percentage next to an Arabic-Indic figure reads as a rendering bug.
    savePercent: (percent: number) => `وفّر ${percent.toLocaleString("ar-EG")}٪`,
    bestValue: "الأفضل قيمة",

    /**
     * ما تشمله كل خطة، مكتوبًا داخل بطاقتها.
     *
     * مفهرَسة بمدة الفوترة لا بمعرّف الخطة: المعرّفات صفوف في قاعدة البيانات
     * يمكن تغييرها من لوحة التحكم، أما المدة فهي عمود مقيّد بثلاث قيم فقط،
     * ومصفوفة كاملة عليها لا يمكن أن تترك خطة بلا مميزات معروضة.
     *
     * الوعود هنا مقصورة على ما ينفّذه الكود فعلًا: دفعة واحدة، بلا تجديد
     * تلقائي، وبلا خصم متكرر — لأن activate_payment يضيف مدة إلى تاريخ
     * الانتهاء ولا يعيد الخصم أبدًا.
     */
    planFeatures: {
      week: [
        "كل ما في الخطة المجانية، بلا استثناء",
        "الفصول الروائية الكاملة لكل أسطورة مميزة",
        "الأفلام الوثائقية بجودتها الكاملة وبلا فواصل",
        "الخطوط الزمنية الموثّقة حدثًا بحدث",
        "تصفّح بلا إعلانات على الموقع كله",
        "دفعة واحدة لسبعة أيام — بلا تجديد تلقائي",
      ],
      month: [
        "كل ما في الخطة الأسبوعية، بلا استثناء",
        "ثلاثون يومًا من الوصول الكامل بتكلفة يومية أقل",
        "كل ما يُضاف إلى الأرشيف خلال مدة اشتراكك",
        "تصفّح بلا إعلانات على الموقع كله",
        "دفعة واحدة لثلاثين يومًا — بلا تجديد تلقائي",
      ],
      // مدة غير معروضة حاليًا (أُلغيت الخطة السنوية)، وتبقى هنا لأن العمود في
      // قاعدة البيانات ما زال يقبلها — خطة تُفعَّل غدًا يجب ألا تظهر ببطاقة
      // خالية من المميزات.
      year: [
        "كل ما في الخطة الشهرية، بلا استثناء",
        "سنة كاملة من الوصول بأقل تكلفة يومية",
        "كل ما يُضاف إلى الأرشيف خلال مدة اشتراكك",
        "تصفّح بلا إعلانات على الموقع كله",
        "دفعة واحدة لسنة كاملة — بلا تجديد تلقائي",
      ],
    },

    /**
     * الخطة المجانية.
     *
     * بطاقة معروضة لا خطة تُشترى: لا يقابلها صفّ في subscription_plans ولا
     * يمكن الدفع مقابلها، فهي ليست زرًّا في مجموعة الاختيار وإنما وصف لما
     * يحصل عليه الزائر الآن دون أن يدفع شيئًا.
     */
    freePlanName: "الخطة المجانية",
    freePlanPrice: "مجانًا",
    freePlanInterval: "دائمًا",
    freePlanBilled: "بلا بطاقة وبلا أي خصم",
    freePlanNote: "لا تحتاج إلى بيانات دفع، ولا تنتهي.",
    freePlanCta: "ابدأ التصفّح",
    freePlanCurrent: "خطتك الحالية",
    freePlanFeatures: [
      "تصفّح المكتبة الأساسية كاملة",
      "أدوات الاكتشاف: البحث، والفئات، وعوالم البرية",
      "بطاقات الأساطير ومقدّمات قصصها",
      "الفيديوهات والخطوط الزمنية غير المميزة",
      "حساب مجاني وحفظ لغتك المفضّلة",
      "المحتوى المجاني مموّل بالإعلانات",
    ],
    planFeaturesHeading: "تشمل هذه الخطة",

    secureNote:
      "الدفع يتم عبر صفحة Paymob الآمنة. بيانات بطاقتك لا تمر عبر خوادمنا في أي مرحلة.",
    leavingNote: "ستنتقل إلى صفحة الدفع الآمنة، ثم تعود إلى هنا تلقائيًا.",

    // ---- طرق الدفع ----
    // المحفظة الإلكترونية تظهر داخل مصر فقط، ومصدر هذا القرار هو الخادم
    // (/api/pay/pricing) وليس المتصفح.
    paymentMethodHeading: "طريقة الدفع",
    methodCard: "بطاقة بنكية",
    methodCardHint: "فيزا، ماستركارد، ميزة",
    methodWallet: "محفظة إلكترونية",
    methodWalletHint: "فودافون كاش، اتصالات كاش، أورنج موني، وي باي",
    walletNumberLabel: "رقم المحفظة",
    walletNumberHint: "رقم الموبايل المرتبط بمحفظتك",
    walletNumberInvalid: "أدخل رقم موبايل مصري صحيح، مثل 01012345678",
    walletRedirectNote:
      "ستنتقل إلى صفحة تأكيد الدفع، وتُدخل الرقم السري لمحفظتك لإتمام العملية.",
    pricesLoading: "جارٍ تحميل الأسعار...",

    // ---- نافذة الدفع بالبطاقة ----
    payTitle: "إتمام الدفع",
    payClose: "إغلاق نافذة الدفع",
    payLoading: "جارٍ فتح صفحة الدفع الآمنة...",
    payClosedNote:
      "أُغلقت نافذة الدفع. إن كنت قد أتممت العملية بالفعل، سيُفعَّل اشتراكك خلال لحظات.",
    paySuccessNote: "تم الدفع بنجاح، وجارٍ تفعيل اشتراكك...",

    // ---- بوابات الدفع ----
    gatewayHeading: "ادفع عن طريق",
    gatewayPaymob: "بطاقة أو محفظة محلية",
    gatewayPaymobHint: "فيزا، ماستركارد، ميزة، وفودافون كاش",
    gatewayPaypal: "PayPal",
    gatewayPaypalHint: "حساب PayPal أو بطاقة دولية",
    paypalPending:
      "استلمنا موافقتك، وجارٍ تأكيد الدفعة مع PayPal. سيُفعَّل اشتراكك خلال دقائق.",
    paypalRenewNote: "دفعة واحدة، بلا تجديد تلقائي ولا خصم لاحق.",

    // ---- تجربة نجاح الدفع ----
    successEyebrow: "أهلًا بك في بريميوم",
    successHeadline: "أصبحت عضوًا في بريميوم",
    successBody: "لديك الآن وصول كامل إلى مجموعتنا المميزة، وتجربة قراءة بلا إعلانات.",
    statusActive: "اشتراك نشط",
    exploreCollection: "استكشف المجموعة المميزة",
    subscriptionLabel: "الاشتراك",

    // ---- حالة الحساب ----
    profilePremiumBody: "وصول كامل لكل المحتوى المميز، وتجربة بلا إعلانات.",
    profileFreeBody:
      "اشترك في بريميوم للوصول إلى الفصول الكاملة والأفلام الوثائقية، وتصفّح بلا إعلانات.",
    /**
     * «مفتوحة» لا «مشتراة».
     *
     * لم يعد شراء أسطورة منفردة معروضًا، لكن هذا العدّاد لا يزال يظهر لمن
     * اشترى قبل سحب الخيار ولمن منحه مسؤول وصولًا. الصياغة الجديدة صحيحة في
     * الحالتين ولا توحي بوجود خيار شراء قائم.
     */
    profileUnlockedLegends: (n: number) =>
      n === 1
        ? "أسطورة واحدة مفتوحة في حسابك"
        : n === 2
          ? "أسطورتان مفتوحتان في حسابك"
          : `${n.toLocaleString("ar-EG")} أساطير مفتوحة في حسابك`,
    adFreeLabel: "بلا إعلانات",

    // ---- صفحة العضوية: البطل السينمائي ----
    heroKicker: "خدمة بريميوم",
    heroTitleLead: "القصة كاملة.",
    heroTitleAccent: "كما وقعت تمامًا.",
    heroLede:
      "خلف كل أسطورة في هذا الأرشيف عمل طويل: فصول مكتوبة بالكامل، وخط زمني موثّق حدثًا بحدث، وأفلام وثائقية بجودتها الأصلية. بريميوم يفتح ذلك كله.",
    heroPrimaryCta: "اختر خطتك",

    // ---- ما الذي يميّز بريميوم ----
    valueEyebrow: "لماذا بريميوم",
    valueTitle: "أربعة أشياء تتغيّر فور اشتراكك",
    values: [
      {
        title: "الفصول الكاملة",
        body: "النص الروائي الكامل لكل أسطورة مميزة، لا المقدّمة وحدها — مكتوب ومحرّر فصلًا بفصل.",
      },
      {
        title: "الخط الزمني الموثّق",
        body: "تسلسل الأحداث الحقيقية بتواريخها ومصادرها، وهو الجزء الذي يحوّل الحكاية إلى سجل.",
      },
      {
        title: "الأفلام بجودتها الكاملة",
        body: "كل فيلم وثائقي مرتبط بالأسطورة، بلا اقتطاع وبلا فواصل إعلانية.",
      },
      {
        title: "قراءة بلا إعلانات",
        body: "تختفي كل الإعلانات من الموقع طوال مدة عضويتك — على كل صفحة، لا على الصفحات المميزة وحدها.",
      },
    ],

    // ---- قسم الأسعار ----
    pricingEyebrow: "الخطط",
    pricingTitle: "ادفع مرة واحدة. اقرأ كل شيء.",
    pricingSubtitle:
      "كل خطة تفتح الأرشيف المميز بالكامل — الفرق هو المدة وحدها. الأسعار معروضة بعملة الخصم الفعلية.",
    perMonthEquivalent: (amount: string) => `ما يعادل ${amount} شهريًا`,
    saveVsPlan: (percent: number, planName: string) =>
      `أوفر بنسبة ${percent.toLocaleString("ar-EG")}٪ من خطة ${planName}`,
    billedOnce: {
      week: "دفعة واحدة لأسبوع كامل",
      month: "دفعة واحدة لشهر كامل",
      year: "دفعة واحدة لسنة كاملة",
    },
    planCta: "اختر هذه الخطة",
    planActive: "خطتك النشطة",
    currentPlanIs: (planName: string) => `أنت مشترك حاليًا في خطة ${planName}`,
    // Paying again extends the current expiry rather than replacing it, which
    // is what activate_payment actually does — the label must not imply the
    // reader is about to buy something they already have.
    extendCta: "تمديد اشتراكك",

    // ---- شريط الطمأنة ----
    trust: [
      {
        title: "دفع آمن عبر Paymob",
        body: "الدفع يتم على صفحة Paymob المعتمدة. بيانات بطاقتك لا تمر عبر خوادمنا ولا تُخزّن لدينا.",
      },
      {
        title: "بلا تجديد تلقائي",
        body: "دفعة واحدة لمدة محددة. لا نحفظ بطاقتك ولا يُخصم منك شيء بعدها دون طلبك.",
      },
      {
        title: "تفعيل فوري",
        body: "بمجرد تأكيد الدفع يُفتح المحتوى المميز على حسابك مباشرة.",
      },
    ],

    // ---- الأسئلة الشائعة ----
    faqTitle: "أسئلة قبل الاشتراك",
    faq: [
      {
        q: "هل يتجدد الاشتراك تلقائيًا؟",
        a: "لا. كل خطة دفعة واحدة تفتح المحتوى للمدة المذكورة ثم تنتهي. لا نحتفظ ببيانات بطاقتك ولا يُخصم منك أي مبلغ بعد ذلك إلا إذا اشتريت خطة جديدة بنفسك.",
      },
      {
        q: "ماذا يحدث عند انتهاء المدة؟",
        a: "يعود حسابك إلى الوضع المجاني: يبقى الأرشيف المجاني كما هو، ويعود المحتوى المميز مغلقًا حتى تشترك مرة أخرى. لا يُحذف حسابك ولا سجل قراءتك.",
      },
      {
        q: "هل أستطيع شراء أسطورة أو محتوى منفرد؟",
        a: "لا. الخدمات المتاحة هي اشتراكات زمنية محددة (أسبوعية وشهرية) تفتح المحتوى المميز بالكامل، ولا يوجد خيار لشراء أسطورة أو محتوى فردي. وإلى جانبهما تظل الخطة المجانية متاحة دائمًا بلا أي بيانات دفع.",
      },
      {
        q: "بأي عملة سيتم الخصم؟",
        a: "المبلغ المعروض على البطاقة هو المبلغ الذي سيُخصم فعليًا وبالعملة نفسها. نحسبه على الخادم من السعر الأساسي بالدولار وسعر الصرف الحالي، ونعرضه لك قبل الانتقال إلى صفحة الدفع.",
      },
      {
        q: "هل تختفي الإعلانات فعلًا؟",
        a: "نعم، على مستوى الموقع كله طوال مدة عضويتك — وليس على الصفحات المميزة فقط.",
      },
    ],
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
    checkoutLead: "قبل إتمام الدفع، أوافق على",
    docs: {
      terms: "شروط الاستخدام",
      privacy: "سياسة الخصوصية",
      premiumScope: "نطاق اشتراك بريميوم",
    },
    separator: "، ",
    lastSeparator: "، و",
    suffix:
      "، وأقرّ بأن اشتراك بريميوم هو اشتراك في خدمة فاونا تيفي ولا يُعدّ شراءً لأي مقطع فيديو أو فيلم وثائقي تابع لطرف ثالث، ولا ينقل إليّ أي ملكية أو حق نشر فيه.",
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
    tagHeading: "الوسم",
    backToBlog: "كل المقالات",
    keyTakeawaysHeading: "أهم ما في المقال",
    faqHeading: "أسئلة شائعة",
    relatedHeading: "اقرأ أيضًا",
    sourcesHeading: "المصادر",
    imageCreditPrefix: "الصورة:",
    tagsHeading: "الوسوم",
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
    worldsHeading: "Worlds of the Wild",
    topLegendsHeading: "Featured Legends",
    communityTitle: "Explorers' Community",
    communityDescription: "A coming space to share stories and discuss nature's legends with other explorers.",
    communityCta: "Be the first to join",
    copyright: "All rights reserved. Made with passion to document the greatness of the wild.",
    backToTop: "Back to top",
    legalHeading: "Transparency",
    /** The four pages a payment provider requires in the footer. See the Arabic note. */
    companyHeading: "About FaunaTV",
    companyNavAria: "Primary site links",
    companyLinks: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact Us" },
      { href: "/legal/privacy", label: "Privacy Policy" },
      { href: "/legal/refunds", label: "Refund & Cancellation Policy" },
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
  },
  breadcrumbs: { nav: "Breadcrumb" },
  hero: {
    title: "Where Nature's Legends Live Forever",
    subtitle: "True epics of the greatest the wild has ever known — documented by name and date.",
    searchPlaceholder: "Search for a legend... lion, tiger, shark, documentary, world...",
    exploreCta: "Start Exploring",
    documentariesCta: "Watch Documentaries",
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
  },
  notFound: {
    title: "Page not found",
    body: "This page doesn't exist, or it has been removed.",
    cta: "Back to home",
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
        title: "Free and Premium",
        body: "Most of the archive is free and funded by advertising. Some legends are premium: their complete chapters, timeline and films unlock with a Premium subscription. There are two options and no third — the Free plan, or a fixed-period weekly or monthly subscription: a single payment for a stated period, with no automatic renewal, no card details stored with us, and no option to buy an individual legend or item.",
      },
      {
        title: "Where we operate",
        body: "We work from Alexandria, in the Arab Republic of Egypt, and settle in Egyptian pounds through Paymob. The site is published in Arabic and English, and prices are shown in the currency you will actually be charged in.",
      },
    ],
    ctaTitle: "A question, or something to tell us?",
    ctaBody: "The contact page carries our address, our phone number, and the mailbox for each category of request — each with the response time we commit to.",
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
    phoneLabel: "Phone",
    phoneNote: "Dial with the country code (+20).",
    emailLabel: "Email",
    emailNote: "The general address, for anything that does not fall into a specific category.",
    callAria: "Call us",
    mapLabel: "Place of business",
    responseTitle: "When we reply",
    responseBody:
      "We commit to a published response time for each kind of request; it is stated beside every address in the list below. Business days are the official working days of the Arab Republic of Egypt.",
    billingTitle: "Payment and refund enquiries",
    billingBody:
      "For anything about a payment, a subscription or a refund request, write to the billing address and include the transaction reference if you have one. The full terms are in the Refund & Cancellation Policy.",
    billingCta: "Refund & Cancellation Policy",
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
  premium: {
    badge: "PREMIUM",
    badgeAria: "Premium content — requires a subscription",
    badgeAriaUnlocked: "Premium content — unlocked on your account",
    unlockedOnAccount: "This premium content is unlocked on your account",
    audioEnglishOnly: "English audio only",
    audioEnglishOnlyAria: "This film has English audio only",
    lockedTitle: "This content is Premium",
    lockedBody:
      "The full chapters and documentary films for this legend are available to Premium subscribers.",
    subscribeCta: "Subscribe to Premium",
    signInFirst: "Sign in to continue",
    profileFree: "Free account",
    profilePremium: "Premium member",
    planLabel: "Plan",
    // Not "renews on": these are one-off charges, and nothing re-bills. See
    // the note on the Arabic string.
    renewsOn: "Access until",
    expiresOn: "Expires on",
    processing: "Taking you to the payment page…",
    chargedNotice: (amount: string) => `You will be charged ${amount}`,
    fallbackNotice: (amount: string) =>
      `Your local currency is not supported by the payment provider, so you will be charged ${amount}.`,
    errorGeneric: "We could not start the payment. Please try again.",
    retry: "Try again",
    pageEyebrow: "Premium membership",
    pageTitle: "The whole archive, unlocked",
    pageSubtitle:
      "Unlock every full chapter, documentary film and sourced timeline in the FaunaTV archive — one payment, no automatic renewal, and no advertising.",
    benefitsTitle: "What you get",
    perWeek: "per week",
    perMonth: "per month",
    perYear: "per year",
    selectPlan: "Choose this plan",
    selectedPlan: "Selected",
    checkoutCta: "Continue to payment",
    checkoutLoading: "Preparing…",
    plansUnavailable: "Plans could not be loaded right now. Please refresh the page.",
    usdNote: (usd: string) => `Base price ${usd}`,
    resultTitle: {
      paid: "Payment successful",
      pending: "Confirming your payment",
      failed: "Payment did not complete",
      cancelled: "Payment cancelled",
    },
    resultBody: {
      paid: "Your access is active. You can now read all premium content.",
      pending:
        "We have your payment and are waiting for the provider to confirm it. There is no need to pay again — it will activate within a few minutes.",
      failed: "You have not been charged. You can try again, or use a different payment method.",
      cancelled: "You have not been charged. You can come back and choose a plan whenever you like.",
    },
    backToArchive: "Back to the archive",
    viewProfile: "View my profile",
    refreshStatus: "Refresh status",
    resultNotFound: "We could not find that transaction.",

    // ---- Paywall ----
    lockedBodyFor: (name: string) =>
      `The complete chapters, the sourced timeline and the documentary films for ${name} are kept for Premium members.`,
    lockedBenefits: [
      "Every narrative chapter in full",
      "Documentary films at full quality",
      "The detailed, sourced timeline",
      "Reading with no advertising",
    ],
    unlockCta: "Unlock Premium",

    // ---- Promotional access codes ----
    codeHaveOne: "I have an access code",
    codeLabel: "Enter your access code",
    codeSubmit: "Redeem",
    codeChecking: "Checking…",
    codeAccepted: "Code accepted. This legend is now open to you.",
    codeInvalid: "That code is not valid.",
    codeAlreadyUsed: "You have already used this code on your account.",
    codeExhausted: "This code has been fully used.",
    codeTooManyTries: "Too many attempts. Please wait a little and try again.",
    codeSignInFirst: "Please sign in first to use a code.",

    // ---- Code generator (owner only) ----
    ownerCodesTitle: "Access codes for this legend",
    ownerCodesNote:
      "A code opens this legend only, for a fixed period, once per account. Switching a code off stops new redemptions and never withdraws access already granted.",
    ownerDuration: "Access duration",
    ownerDurationOption: (hours: number) => `${hours / 24} day${hours / 24 > 1 ? "s" : ""}`,
    ownerUses: "Number of uses",
    ownerGenerate: "Generate code",
    ownerGenerating: "Generating…",
    ownerLoading: "Loading…",
    ownerNoCodes: "No codes yet.",
    ownerCopy: "Copy code",
    ownerCopied: "Copied",
    ownerOn: "Active",
    ownerOff: "Off",
    ownerSpent: "Used up",
    ownerDeactivate: "Switch off",
    ownerReactivate: "Switch on",
    ownerCodeMeta: (hours: number, used: number, max: number) =>
      `${hours}h · ${used} of ${max} used`,
    /** Sits where the single-legend price used to. See the Arabic note. */
    subscriptionOnlyNote:
      "Access is available on a weekly or monthly subscription only. There is no option to buy an individual legend or item.",

    // ---- Premium Service (the collection surface) ----
    navLabel: "Premium",
    collectionEyebrow: "Premium Service",
    collectionTitle: "The Premium Collection",
    collectionSubtitle:
      "A curated selection of the archive's deepest work: complete chapters, sourced timelines, and documentary films at full quality.",
    collectionCount: (n: number) => (n === 1 ? "1 premium legend" : `${n} premium legends`),
    collectionEmpty: "No premium legends have been published yet. Check back soon.",
    viewCollection: "Browse the Premium Collection",
    alsoInSections: "These legends also remain in their own sections throughout the archive.",
    collectionLeadEyebrow: "The Centrepiece",
    collectionAllLabel: "The Full Collection",
    collectionIncludes: {
      chapters: "Complete chapters",
      timelines: "Sourced timelines",
      films: "Documentary films",
    },

    // ---- Plans and offers ----
    wasPrice: (amount: string) => `Was ${amount}`,
    savePercent: (percent: number) => `Save ${percent}%`,
    bestValue: "Best value",

    /** What each plan contains, printed inside its own card. See the Arabic note. */
    planFeatures: {
      week: [
        "Everything in the Free plan, in full",
        "Every complete narrative chapter, for every premium legend",
        "All documentary films at full quality, uninterrupted",
        "The sourced timelines, event by event",
        "No advertising anywhere on the site",
        "One payment for seven days — no automatic renewal",
      ],
      month: [
        "Everything in the Weekly plan, in full",
        "Thirty days of full access at a lower cost per day",
        "Everything added to the archive while your access runs",
        "No advertising anywhere on the site",
        "One payment for thirty days — no automatic renewal",
      ],
      // Not currently offered (the yearly plan was withdrawn); kept because the
      // database column still accepts the interval. See the Arabic note.
      year: [
        "Everything in the Monthly plan, in full",
        "A full year of access at the lowest cost per day",
        "Everything added to the archive while your access runs",
        "No advertising anywhere on the site",
        "One payment for a full year — no automatic renewal",
      ],
    },

    /** The Free plan card. Displayed, never sold — see the Arabic note. */
    freePlanName: "Free plan",
    freePlanPrice: "Free",
    freePlanInterval: "always",
    freePlanBilled: "No card, no charge",
    freePlanNote: "No payment details needed, and it does not expire.",
    freePlanCta: "Start browsing",
    freePlanCurrent: "Your current plan",
    freePlanFeatures: [
      "Browse the whole core library",
      "The discovery tools: search, categories and the wild worlds",
      "Legend cards and the opening of every story",
      "All non-premium videos and timelines",
      "A free account, and your language preference remembered",
      "Free content is funded by advertising",
    ],
    planFeaturesHeading: "This plan includes",

    secureNote:
      "Payment is taken on Paymob's secure page. Your card details never pass through our servers.",
    leavingNote: "You'll continue to the secure payment page, then return here automatically.",

    // ---- Payment methods ----
    // The wallet option appears inside Egypt only, and that decision is made by
    // the server (/api/pay/pricing), never by the browser.
    paymentMethodHeading: "Payment method",
    methodCard: "Card",
    methodCardHint: "Visa, MasterCard, Meeza",
    methodWallet: "Mobile wallet",
    methodWalletHint: "Vodafone Cash, Etisalat Cash, Orange Money, WE Pay",
    walletNumberLabel: "Wallet number",
    walletNumberHint: "The mobile number linked to your wallet",
    walletNumberInvalid: "Enter a valid Egyptian mobile number, for example 01012345678",
    walletRedirectNote:
      "You'll continue to a confirmation page and approve the payment with your wallet PIN.",
    pricesLoading: "Loading prices…",

    // ---- Card payment dialog ----
    payTitle: "Complete payment",
    payClose: "Close the payment window",
    payLoading: "Opening the secure payment form…",
    payClosedNote:
      "The payment window was closed. If you already completed the payment, your subscription will activate shortly.",
    paySuccessNote: "Payment received — activating your subscription…",

    // ---- Payment gateways ----
    gatewayHeading: "Pay with",
    gatewayPaymob: "Card or local wallet",
    gatewayPaymobHint: "Visa, MasterCard, Meeza and Vodafone Cash",
    gatewayPaypal: "PayPal",
    gatewayPaypalHint: "PayPal account or international card",
    paypalPending:
      "We have your approval and are confirming the payment with PayPal. Your access will activate within a few minutes.",
    paypalRenewNote: "A single payment. Nothing renews, and nothing is charged again.",

    // ---- Payment success experience ----
    successEyebrow: "Welcome to Premium",
    successHeadline: "You're a Premium member",
    successBody:
      "You now have full access to our exclusive Premium collection, and reading with no advertising.",
    statusActive: "Active subscription",
    exploreCollection: "Explore the Premium Collection",
    subscriptionLabel: "Subscription",

    // ---- Account status ----
    profilePremiumBody: "Full access to all premium content, and an ad-free experience.",
    profileFreeBody:
      "Subscribe to Premium for the complete chapters and documentary films, and reading with no advertising.",
    /** "Unlocked", not "purchased". See the Arabic note. */
    profileUnlockedLegends: (n: number) =>
      n === 1
        ? "1 legend unlocked on your account"
        : `${n} legends unlocked on your account`,
    adFreeLabel: "Ad-free",

    // ---- Membership page: cinematic hero ----
    heroKicker: "Premium Service",
    heroTitleLead: "The whole story.",
    heroTitleAccent: "Exactly as it happened.",
    heroLede:
      "Behind every legend in this archive is the long work: chapters written out in full, a timeline sourced event by event, and the documentary films at their original quality. Premium opens all of it.",
    heroPrimaryCta: "Choose your plan",

    // ---- What Premium changes ----
    valueEyebrow: "Why Premium",
    valueTitle: "Four things change the moment you join",
    values: [
      {
        title: "The complete chapters",
        body: "The full narrative text for every premium legend, not just the opening — written and edited chapter by chapter.",
      },
      {
        title: "The sourced timeline",
        body: "Real events in sequence, with dates and sources. It is the part that turns a story into a record.",
      },
      {
        title: "Films at full quality",
        body: "Every documentary film tied to the legend, uncut and with no advertising breaks.",
      },
      {
        title: "Reading without ads",
        body: "Advertising disappears across the entire site for the length of your membership — every page, not only the premium ones.",
      },
    ],

    // ---- Pricing section ----
    pricingEyebrow: "Plans",
    pricingTitle: "Pay once. Read everything.",
    pricingSubtitle:
      "Every plan unlocks the whole premium archive — the only difference is how long for. Prices are shown in the currency you will actually be charged in.",
    perMonthEquivalent: (amount: string) => `Works out at ${amount} a month`,
    saveVsPlan: (percent: number, planName: string) => `${percent}% cheaper than ${planName}`,
    billedOnce: {
      week: "One payment, a full week",
      month: "One payment, a full month",
      year: "One payment, a full year",
    },
    planCta: "Choose this plan",
    planActive: "Your active plan",
    currentPlanIs: (planName: string) => `You are currently on the ${planName} plan`,
    // See the note on the Arabic string: this adds time, it does not restart.
    extendCta: "Extend your membership",

    // ---- Reassurance ----
    trust: [
      {
        title: "Secure payment via Paymob",
        body: "Payment is taken on Paymob's own certified page. Your card details never pass through our servers and are never stored by us.",
      },
      {
        title: "No automatic renewal",
        body: "One payment for a fixed period. We do not keep your card, and nothing is charged afterwards unless you ask for it.",
      },
      {
        title: "Activated immediately",
        body: "As soon as the payment is confirmed, premium content opens on your account.",
      },
    ],

    // ---- FAQ ----
    faqTitle: "Before you subscribe",
    faq: [
      {
        q: "Does the subscription renew automatically?",
        a: "No. Each plan is a single payment that opens the content for the period stated, then ends. We do not store your card details, and nothing further is charged unless you choose to buy another plan yourself.",
      },
      {
        q: "What happens when the period ends?",
        a: "Your account returns to the free tier: the free archive stays exactly as it is, and premium content closes again until you subscribe once more. Nothing about your account or your reading history is deleted.",
      },
      {
        q: "Can I buy a single legend or item?",
        a: "No. What we offer is fixed-period subscriptions — weekly and monthly — which unlock the whole premium archive, and there is no option to buy an individual legend or item. Alongside them, the Free plan remains available at all times with no payment details at all.",
      },
      {
        q: "Which currency am I charged in?",
        a: "The amount shown on the card is the amount actually taken, in that same currency. We calculate it on the server from the USD base price and the current exchange rate, and show it to you before you continue to payment.",
      },
      {
        q: "Do the ads really go away?",
        a: "Yes — across the whole site for the length of your membership, not only on premium pages.",
      },
    ],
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
    checkoutLead: "Before completing payment, I agree to the",
    docs: {
      terms: "Terms of Use",
      privacy: "Privacy Policy",
      premiumScope: "Scope of the Premium Subscription",
    },
    separator: ", ",
    lastSeparator: " and the ",
    suffix:
      ", and I acknowledge that Premium is a subscription to the FaunaTV service and is not a purchase of any third-party video or documentary, and transfers to me no ownership or copyright in it.",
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
    tagHeading: "Tag",
    backToBlog: "All articles",
    keyTakeawaysHeading: "Key takeaways",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related reading",
    sourcesHeading: "Sources",
    imageCreditPrefix: "Image:",
    tagsHeading: "Tags",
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
