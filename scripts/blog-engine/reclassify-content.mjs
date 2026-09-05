/**
 * Reclassify existing articles into the Events / Legends content types.
 *
 *   node scripts/blog-engine/reclassify-content.mjs
 *
 * Twelve of the 52 already-published articles are, in substance, individual
 * "wildlife legend" biographies (Cecil, Scarface, Mapogo, Machli, Grizzly
 * 399, OR-7, 832F, Echo, Satao, Sudan, Lolong, Alex), and three are bounded
 * historical incidents (the Tsavo man-eaters, the Champawat tigress, the
 * Gombe Chimpanzee War) — i.e. genuinely Events and Legends already, just
 * filed under the generic `content_kind = 'article'` before that
 * discriminator existed.
 *
 * Rather than write duplicate content for /events and /legends, this script
 * reclassifies these rows in place (updates content_kind and, for events,
 * the event_location/event_timeline fields) so they move into their proper
 * section without a single word of new prose or a second copy of anything —
 * directly the "reuse existing content rather than recreate it" instruction.
 *
 * No faunatv_legend_slug is set here for any of these: this script only has
 * access to the DEDICATED BLOG Supabase project, never the application's, so
 * it cannot look up which of these individuals has an actual Fauna TV legend
 * video slug. Setting a guessed slug would risk a dead link on
 * WatchOnFaunaTv, which is worse than showing no CTA at all — leaving it
 * null is the honest choice; it can be filled in later once a slug is
 * confirmed against the app's own catalog.
 *
 * Idempotent: re-running only reaffirms the same content_kind/event fields,
 * matched by `generation_metadata->>topic_key` (set once by run.mjs and never
 * touched again), never by re-deriving an id.
 */

import { blogAdmin, log } from "./lib/knowledge-core.mjs";

const LEGEND_TOPIC_KEYS = [
  "cecil-the-lion",
  "mapogo-lions",
  "scarface-lion",
  "machli-tigress",
  "grizzly-399",
  "or7-journey",
  "wolf-832f",
  "echo-elephant",
  "satao-elephant",
  "sudan-white-rhino",
  "lolong-crocodile",
  "alex-parrot",
];

/**
 * Events: location and timeline are written per language, and every date
 * given here is only as precise as the site's own already-published article
 * commits to (e.g. the Tsavo article states "December 1898", never a day —
 * so the timeline says the same, not a fabricated exact date). event_start_date
 * / event_end_date (the typed date columns) are deliberately left null for
 * all three: none of the underlying sourced content commits to a single
 * calendar day, and a typed date column implies a precision the site's own
 * research does not have.
 */
const EVENTS = [
  {
    topicKey: "tsavo-man-eaters",
    en: {
      location: "Tsavo, Kenya",
      timeline: [
        { period: "March 1898", label: "Killings begin, halting construction of the Tsavo railway bridge" },
        { period: "December 1898", label: "Both lions shot by Lt. Col. J. H. Patterson" },
      ],
    },
    ar: {
      location: "تسافو، كينيا",
      timeline: [
        { period: "مارس 1898", label: "بدء عمليات القتل، ما أوقف بناء جسر سكة حديد تسافو" },
        { period: "ديسمبر 1898", label: "إرداء الأسدين على يد المقدم ج. ﻫ. باترسون" },
      ],
    },
  },
  {
    topicKey: "champawat-tiger",
    en: {
      location: "Western Nepal and the Kumaon region, India",
      timeline: [
        { period: "c. 1900", label: "Killings begin in western Nepal" },
        { period: "1907", label: "Shot by Jim Corbett in the Champawat district" },
      ],
    },
    ar: {
      location: "غرب نيبال وإقليم كوماون، الهند",
      timeline: [
        { period: "نحو 1900", label: "بدء عمليات القتل في غرب نيبال" },
        { period: "1907", label: "أردتها بندقية جيم كوربيت في مقاطعة تشامباوات" },
      ],
    },
  },
  {
    topicKey: "chimp-war",
    en: {
      location: "Gombe Stream National Park, Tanzania",
      timeline: [
        { period: "1974", label: "Kasakela community males begin killing Kahama community males" },
        { period: "1978", label: "The Kahama community ceases to exist" },
      ],
    },
    ar: {
      location: "منتزه مجرى غومبي الوطني، تنزانيا",
      timeline: [
        { period: "1974", label: "بدء ذكور مجتمع كاساكيلا قتل ذكور مجتمع كاهاما" },
        { period: "1978", label: "توقف مجتمع كاهاما عن الوجود" },
      ],
    },
  },
  {
    topicKey: "exxon-valdez-spill",
    en: {
      location: "Prince William Sound, Alaska, USA",
      timeline: [
        { period: "24 March 1989", label: "The Exxon Valdez runs aground on Bligh Reef, spilling roughly 11 million gallons of crude oil" },
        { period: "Through 1989", label: "Beaches oiled; seabird and sea-otter mortality assessed across the Sound" },
      ],
    },
    ar: {
      location: "مضيق برنس وليام، ألاسكا، الولايات المتحدة",
      timeline: [
        { period: "24 مارس 1989", label: "جنوح ناقلة إكسون فالديز على شعاب بلاي وتسريب نحو 11 مليون غالون من النفط الخام" },
        { period: "عبر عام 1989", label: "تلوث الشواطئ وتقييم نفوق الطيور البحرية وثعالب البحر في أنحاء المضيق" },
      ],
    },
  },
  {
    topicKey: "great-emu-war",
    en: {
      location: "Campion district, Western Australia",
      timeline: [
        { period: "November 1932", label: "Military operations against emus begin in Western Australia" },
        { period: "December 1932", label: "The campaign is withdrawn with few emus culled" },
      ],
    },
    ar: {
      location: "منطقة كامبيون، غرب أستراليا",
      timeline: [
        { period: "نوفمبر 1932", label: "بدء عمليات عسكرية ضد طيور الإيمو في غرب أستراليا" },
        { period: "ديسمبر 1932", label: "سحب الحملة بعد قتل أعداد قليلة من الإيمو" },
      ],
    },
  },
  {
    topicKey: "saiga-die-off",
    en: {
      location: "Betpak-Dala steppe, central Kazakhstan",
      timeline: [
        { period: "May 2015", label: "Roughly 200,000 saiga antelopes die within weeks in central Kazakhstan" },
        { period: "2015\u20132016", label: "Cause traced to a bacterial haemorrhagic septicaemia outbreak triggered by environmental stress" },
      ],
    },
    ar: {
      location: "سهوب بيت باك دالا، وسط كازاخستان",
      timeline: [
        { period: "مايو 2015", label: "نفوق نحو 200 ألف ظبي سايغا خلال أسابيع في وسط كازاخستان" },
        { period: "2015–2016", label: "إرجاع السبب إلى تفشٍّ بكتيري للتسمم النزفي أطلقته ضغوط بيئية" },
      ],
    },
  },
  {
    topicKey: "cane-toad-invasion",
    en: {
      location: "Queensland, Australia",
      timeline: [
        { period: "1935", label: "Cane toads released in Queensland to control cane beetles" },
        { period: "Ongoing", label: "The toads spread across northern Australia, escalating in range for decades" },
      ],
    },
    ar: {
      location: "كوينزلاند، أستراليا",
      timeline: [
        { period: "1935", label: "إطلاق علجوم القصب في كوينزلاند لمكافحة خنافس القصب" },
        { period: "مستمر", label: "انتشار العلجوم عبر شمال أستراليا وتوسع نطاقه لعقود" },
      ],
    },
  },
  {
    topicKey: "rabbit-plague-australia",
    en: {
      location: "Victoria, Australia",
      timeline: [
        { period: "1859", label: "Two dozen rabbits released on a Victorian property" },
        { period: "Long 19th\u201320th century", label: "The population explodes across the continent, becoming a major ecological and agricultural disaster" },
      ],
    },
    ar: {
      location: "فيكتوريا، أستراليا",
      timeline: [
        { period: "1859", label: "إطلاق نحو عشرين أرنبًا في مزرعة في فيكتوريا" },
        { period: "عبر القرنين 19 و20", label: "انفجار العدد عبر القارة وتحوّل الأرانب إلى كارثة بيئية وزراعية كبرى" },
      ],
    },
  },
  {
    topicKey: "black-summer-fires-wildlife",
    en: {
      location: "South-eastern Australia",
      timeline: [
        { period: "2019\u20132020", label: "The Black Summer bushfires burn vast areas across south-eastern Australia" },
        { period: "2020", label: "Estimates place the wildlife toll in the hundreds of millions of animals" },
      ],
    },
    ar: {
      location: "جنوب شرق أستراليا",
      timeline: [
        { period: "2019–2020", label: "حرائق الصيف الأسود تلتهم مساحات شاسعة عبر جنوب شرق أستراليا" },
        { period: "2020", label: "تقديرات تشير إلى خسائر بريّة في حدود مئات الملايين من الحيوانات" },
      ],
    },
  },
  {
    topicKey: "chernobyl-wildlife",
    en: {
      location: "Chernobyl Exclusion Zone, Ukraine",
      timeline: [
        { period: "26 April 1986", label: "The Chernobyl nuclear disaster forces the evacuation of the surrounding zone" },
        { period: "Since 1986", label: "After four decades without people, wildlife recolonises the exclusion zone" },
      ],
    },
    ar: {
      location: "منطقة تشيرنوبيل المحظورة، أوكرانيا",
      timeline: [
        { period: "26 أبريل 1986", label: "كارثة تشيرنوبيل النووية تجبر على إخلاء المنطقة المحيطة" },
        { period: "منذ 1986", label: "بعد نحو أربعة عقود دون بشر، تعيد الحياة البرية استعمار المنطقة المحظورة" },
      ],
    },
  },
  {
    topicKey: "passenger-pigeon",
    en: {
      location: "North America",
      timeline: [
        { period: "19th century", label: "Flocks of billions are reduced by unregulated hunting and habitat loss" },
        { period: "1 September 1914", label: "The last known passenger pigeon, Martha, dies in Cincinnati Zoo" },
      ],
    },
    ar: {
      location: "أمريكا الشمالية",
      timeline: [
        { period: "القرن 19", label: "انحدار أسراب كانت تبلغ مليارات الأفراد بسبب الصيد غير المنظم وفقدان الموائل" },
        { period: "1 سبتمبر 1914", label: "نفوق آخر حمامة مسافرة معروفة، مارثا، في حديقة سينسيناتي" },
      ],
    },
  },
  {
    topicKey: "dodo-extinction",
    en: {
      location: "Mauritius, Indian Ocean",
      timeline: [
        { period: "Late 16th century", label: "Sailors and introduced animals begin to prey on the dodo" },
        { period: "c. 1662", label: "The dodo is generally considered extinct within about a century of European contact" },
      ],
    },
    ar: {
      location: "موريشيوس، المحيط الهندي",
      timeline: [
        { period: "أواخر القرن 16", label: "بدء البحّارة والحيوانات المُدخلة الافتراس على الدودو" },
        { period: "نحو 1662", label: "تُعد الدودو منقرضة عمومًا خلال قرن تقريبًا من أول اتصال أوروبي" },
      ],
    },
  },
  {
    topicKey: "thylacine",
    en: {
      location: "Tasmania, Australia",
      timeline: [
        { period: "Early 20th century", label: "The thylacine is pushed to extinction on the island after a bounty and persecution" },
        { period: "7 September 1936", label: "The last known thylacine dies at Hobart Zoo" },
      ],
    },
    ar: {
      location: "تسمانيا، أستراليا",
      timeline: [
        { period: "مطلع القرن 20", label: "انحدار النمر التسماني إلى الانقراض في الجزيرة بعد جائزة مالية ومطاردة" },
        { period: "7 سبتمبر 1936", label: "نفوق آخر نمر تسماني معروف في حديقة هوبارت" },
      ],
    },
  },
  {
    topicKey: "japanese-wolf-extinction",
    en: {
      location: "Japan",
      timeline: [
        { period: "Late 19th century", label: "The Japanese wolf is hunted and its habitat reduced across the islands" },
        { period: "1905", label: "The last reliably documented Japanese wolf is killed in Nara Prefecture" },
      ],
    },
    ar: {
      location: "اليابان",
      timeline: [
        { period: "أواخر القرن 19", label: "مطاردة الذئب الياباني وتقلص موائله عبر الجزر" },
        { period: "1905", label: "قتل آخر ذئب ياباني موثّق بشكل موثوق في محافظة نارا" },
      ],
    },
  },
  {
    topicKey: "barbary-lion",
    en: {
      location: "North Africa",
      timeline: [
        { period: "Late 19th\u2013early 20th century", label: "The Barbary lion is driven from its range by hunting and habitat loss" },
        { period: "Mid-20th century", label: "The subspecies vanishes from the wild, surviving mainly in captivity" },
      ],
    },
    ar: {
      location: "شمال أفريقيا",
      timeline: [
        { period: "أواخر القرن 19 ومطلع القرن 20", label: "طرد الأسد البربري من نطاقه بالصيد وفقدان الموائل" },
        { period: "منتصف القرن 20", label: "اختفاء النويع من البرية وبقاؤه غالبًا في الأسر" },
      ],
    },
  },
  {
    topicKey: "california-condor-rescue",
    en: {
      location: "California, USA",
      timeline: [
        { period: "1982", label: "Only 22 California condors remain in the wild" },
        { period: "1987", label: "The last wild condors are brought into captivity to start a breeding program" },
        { period: "1992", label: "Captive-bred condors begin to be released back into the wild" },
      ],
    },
    ar: {
      location: "كاليفورنيا، الولايات المتحدة",
      timeline: [
        { period: "1982", label: "لا يتبقى سوى 22 كندورًا كاليفورنيًا في البرية" },
        { period: "1987", label: "إدخال آخر الكندورات البرية إلى الأسر لبدء برنامج إكثار" },
        { period: "1992", label: "بدء إعادة إطلاق كندورات وُلدت في الأسر إلى البرية" },
      ],
    },
  },
  {
    topicKey: "yellowstone-wolf-reintroduction",
    en: {
      location: "Yellowstone National Park, USA",
      timeline: [
        { period: "1995", label: "Wolves are reintroduced to Yellowstone after an absence of seven decades" },
        { period: "Ongoing", label: "The wolves recolonise the ecosystem and reshape park ecology" },
      ],
    },
    ar: {
      location: "منتزه يلوستون الوطني، الولايات المتحدة",
      timeline: [
        { period: "1995", label: "إعادة إطلاق الذئاب في يلوستون بعد غياب سبعة عقود" },
        { period: "مستمر", label: "استعادة الذئاب للموطن وإعادة تشكيل بيئة المنتزه" },
      ],
    },
  },
  {
    topicKey: "gorongosa-restoration",
    en: {
      location: "Gorongosa National Park, Mozambique",
      timeline: [
        { period: "1977\u20131992", label: "The Mozambican civil war devastates the park's large-mammal populations" },
        { period: "Since 2004", label: "The Gorongosa Restoration Project works to rebuild wildlife and communities" },
      ],
    },
    ar: {
      location: "منتزه جورونغوسا الوطني، موزمبيق",
      timeline: [
        { period: "1977–1992", label: "الحرب الأهلية الموزمبيقية تدمّر تجمعات الثدييات الكبيرة في المنتزه" },
        { period: "منذ 2004", label: "مشروع إعادة تأهيل جورونغوسا يعمل على إعادة بناء الحياة البرية والمجتمعات" },
      ],
    },
  },
  {
    topicKey: "arabian-oryx-return",
    en: {
      location: "Arabian Peninsula",
      timeline: [
        { period: "1972", label: "The Arabian oryx is declared extinct in the wild" },
        { period: "1982", label: "The first captive-reared oryx are released into the wild in Oman" },
      ],
    },
    ar: {
      location: "شبه الجزيرة العربية",
      timeline: [
        { period: "1972", label: "إعلان انقراض المها العربي في البرية" },
        { period: "1982", label: "إطلاق أول مها وُلد في الأسر إلى البرية في عُمان" },
      ],
    },
  },
  {
    topicKey: "red-wolf-comeback",
    en: {
      location: "Eastern North Carolina, USA",
      timeline: [
        { period: "1980", label: "The red wolf is declared extinct in the wild" },
        { period: "1987", label: "Captive-bred red wolves are released into eastern North Carolina" },
      ],
    },
    ar: {
      location: "شرق ولاية كارولاينا الشمالية، الولايات المتحدة",
      timeline: [
        { period: "1980", label: "إعلان انقراض الذئب الأحمر في البرية" },
        { period: "1987", label: "إطلاق ذئاب حمراء وُلدت في الأسر إلى شرق كارولاينا الشمالية" },
      ],
    },
  },
  {
    topicKey: "przewalski-horse",
    en: {
      location: "Mongolia",
      timeline: [
        { period: "Late 1960s", label: "The Przewalski's horse becomes extinct in the wild" },
        { period: "1990s", label: "Captive-bred horses are reintroduced to Mongolia's protected steppes" },
      ],
    },
    ar: {
      location: "منغوليا",
      timeline: [
        { period: "أواخر الستينيات", label: "انقراض حصان برزوالسكي في البرية" },
        { period: "التسعينيات", label: "إعادة إطلاق خيول وُلدت في الأسر إلى سهوب منغوليا المحمية" },
      ],
    },
  },
  {
    topicKey: "bison-recovery",
    en: {
      location: "North America",
      timeline: [
        { period: "c. 1900", label: "Fewer than a thousand bison survive after the 19th-century slaughter" },
        { period: "20th century", label: "Protected herds rebuild, recovering to hundreds of thousands" },
      ],
    },
    ar: {
      location: "أمريكا الشمالية",
      timeline: [
        { period: "نحو 1900", label: "لم يتبقَّ من البيسون سوى أقل من ألف بعد مذبحة القرن 19" },
        { period: "القرن 20", label: "إعادة بناء القطعان المحمية لتتعافى إلى مئات الآلاف" },
      ],
    },
  },
  {
    topicKey: "tilikum-orca",
    en: {
      location: "SeaWorld Orlando, Florida, USA",
      timeline: [
        { period: "1983", label: "Tilikum is captured and enters captivity, later moved to SeaWorld Orlando" },
        { period: "24 February 2010", label: "Tilikum is involved in the death of trainer Dawn Brancheau at SeaWorld Orlando" },
      ],
    },
    ar: {
      location: "سي وورلد أورلاندو، فلوريدا، الولايات المتحدة",
      timeline: [
        { period: "1983", label: "أسْر تيليكوم ودخوله الأسر لاحقًا إلى سي وورلد أورلاندو" },
        { period: "24 فبراير 2010", label: "تورط تيليكوم في وفاة المدربة دون برانشو في سي وورلد أورلاندو" },
      ],
    },
  },
  {
    topicKey: "dian-fossey-gorillas",
    en: {
      location: "Volcanoes National Park, Rwanda",
      timeline: [
        { period: "1967", label: "Dian Fossey founds the Karisoke Research Centre in the Virunga mountains" },
        { period: "1985", label: "Fossey is killed at Karisoke; her mountain-gorilla research record endures" },
      ],
    },
    ar: {
      location: "منتزه البراكين الوطني، رواندا",
      timeline: [
        { period: "1967", label: "إنشاء ديان فوسي لمركز كاريسوكي للبحث في جبال فيرونغا" },
        { period: "1985", label: "مقتل فوسي في كاريسوكي، ويبقى سجلها البحثي عن غوريلا الجبال" },
      ],
    },
  },
  {
    topicKey: "wojtek-bear",
    en: {
      location: "Poland and the Middle East (WWII)",
      timeline: [
        { period: "1942", label: "A young brown bear is adopted by Polish soldiers in Iran and named Wojtek" },
        { period: "1947", label: "After wartime service, Wojtek is retired to Edinburgh Zoo" },
      ],
    },
    ar: {
      location: "بولندا والشرق الأوسط (الحرب العالمية الثانية)",
      timeline: [
        { period: "1942", label: "تبنّي جنود بولنديون دبًا بنيًا صغيرًا في إيران وأسموه فويتيك" },
        { period: "1947", label: "بعد خدمة الحرب، تقاعد فويتيك إلى حديقة إدنبره" },
      ],
    },
  },
  {
    topicKey: "ivorybill-search",
    en: {
      location: "Southeastern United States",
      timeline: [
        { period: "1944", label: "The last uncontested ivory-billed woodpecker sighting is recorded" },
        { period: "Ongoing", label: "A century of contested sightings and searches never produces a confirmed population" },
      ],
    },
    ar: {
      location: "جنوب شرق الولايات المتحدة",
      timeline: [
        { period: "1944", label: "تسجيل آخر مشاهدة غير متنازَع عليها لنقار الخشب العاجي المنقار" },
        { period: "مستمر", label: "قرن من المشاهدات والبحث المتنازَع عليه دون تأكيد وجود مجتمع" },
      ],
    },
  },
  {
    topicKey: "old-tom-orca",
    en: {
      location: "Twofold Bay, New South Wales, Australia",
      timeline: [
        { period: "1860s\u20131930", label: "A pod of killer whales, led by Old Tom, hunts whales alongside Eden whalers" },
        { period: "1930", label: "Old Tom dies; the cooperative hunting tradition fades with the whaling era" },
      ],
    },
    ar: {
      location: "خليج توفولد، نيو ساوث ويلز، أستراليا",
      timeline: [
        { period: "1860–1930", label: "مجموعة من الحيتان القاتلة بقيادة توم القديم تصطاد الحيتان مع صيّادي إيدن" },
        { period: "1930", label: "نفوق توم القديم وتراجع تقليد الصيد التعاوني مع نهاية عصر صيد الحيتان" },
      ],
    },
  },
  {
    topicKey: "moa-extinction",
    en: {
      location: "New Zealand",
      timeline: [
        { period: "13th\u201314th century", label: "Polynesian settlers arrive in New Zealand and begin hunting moa" },
        { period: "c. 15th\u201316th century", label: "The moa are extinct within roughly two centuries of human arrival" },
      ],
    },
    ar: {
      location: "نيوزيلندا",
      timeline: [
        { period: "القرنان 13 و14", label: "وصول المستوطنين البولينيزيين إلى نيوزيلندا وبدء صيد الموا" },
        { period: "نحو القرنين 15 و16", label: "انقراض الموا خلال نحو مئتي عام من وصول الإنسان" },
      ],
    },
  },
  {
    topicKey: "kauai-oo-extinction",
    en: {
      location: "Kaua'i, Hawaii, USA",
      timeline: [
        { period: "1987", label: "The song of the last confirmed Kaua'i ʻōʻō is recorded in the mountain forest" },
        { period: "Since 1987", label: "Repeated surveys find no more birds; the species is considered extinct" },
      ],
    },
    ar: {
      location: "كَاواي، هاواي، الولايات المتحدة",
      timeline: [
        { period: "1987", label: "تسجيل غناء آخر كَاواي ʻōʻō مؤكد في الغابة الجبلية" },
        { period: "منذ 1987", label: "لا تجد المسوحات المتكررة أي طائر آخر ويُعد النوع منقرضًا" },
      ],
    },
  },
  {
    topicKey: "lion-rewilding-rwanda",
    en: {
      location: "Akagera National Park, Rwanda",
      timeline: [
        { period: "Early 2000s", label: "Lions disappear from Akagera through poaching and human-wildlife conflict" },
        { period: "2015", label: "Seven lions are translocated from South Africa and released into Akagera" },
        { period: "2017", label: "A reintroduced male is killed by poachers, prompting tighter security" },
      ],
    },
    ar: {
      location: "منتزه أكاجيرا الوطني، رواندا",
      timeline: [
        { period: "مطلع العقد الأول من القرن 21", label: "اختفاء الأسود من أكاجيرا بسبب الصيد الجائر والصراع مع البشر" },
        { period: "2015", label: "نقل سبعة أسود من جنوب أفريقيا وإطلاقها في أكاجيرا" },
        { period: "2017", label: "مقتل ذكر معاد توطينه بالصيد الجائر، مما دفع لتشديد الأمن" },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  /* WAVE 9 - controversial wildlife events (2026-09)                    */
  /* ------------------------------------------------------------------ */
  {
    topicKey: "harambe-gorilla",
    en: {
      location: "Cincinnati Zoo & Botanical Garden, Ohio, USA",
      timeline: [
        { period: "28 May 2016", label: "A four-year-old boy enters the western lowland gorilla enclosure; staff shoot the silverback gorilla Harambe dead" },
        { period: "2016", label: "The killing ignites a worldwide debate over zoo design and captive wildlife" },
      ],
    },
    ar: {
      location: "حديقة سينسيناتي للحيوانات والنباتات، أوهايو، الولايات المتحدة",
      timeline: [
        { period: "28 مايو 2016", label: "دخول صبي في الرابعة من عمره إلى حظيرة غوريلا الأراضي المنخفضة الغربية، وإرداء الموظفين لغوريلا الظهر الفضي حرامبي" },
        { period: "2016", label: "إشعال الواقعة جدلًا عالميًا حول تصميم الحدائق والحيوانات في الأسر" },
      ],
    },
  },
  {
    topicKey: "happy-elephant-personhood",
    en: {
      location: "Bronx Zoo, New York, USA",
      timeline: [
        { period: "2018", label: "The Nonhuman Rights Project files a habeas corpus petition seeking personhood for the elephant Happy" },
        { period: "14 June 2022", label: "New York's Court of Appeals votes 5-2 not to extend habeas corpus to animals" },
      ],
    },
    ar: {
      location: "حديقة برونكس للحيوانات، نيويورك، الولايات المتحدة",
      timeline: [
        { period: "2018", label: "رفع مشروع الحقوق غير البشرية التماس «هابياس كوربوس» يطلب اعترافًا قانونيًا بالفيل سعيدة" },
        { period: "14 يونيو 2022", label: "تصويت محكمة استئناف نيويورك 5-2 على عدم توسيع «هابياس كوربوس» ليشمل الحيوانات" },
      ],
    },
  },
  {
    topicKey: "taiji-dolphin-hunt",
    en: {
      location: "Taiji, Wakayama Prefecture, Japan",
      timeline: [
        { period: "Annual, September-March", label: "Drive hunts run every season under a prefecture-set catch quota" },
        { period: "2009", label: "The documentary The Cove brings the hunt to worldwide attention" },
      ],
    },
    ar: {
      location: "تايجي، محافظة واكاياما، اليابان",
      timeline: [
        { period: "سنويًا، سبتمبر-مارس", label: "عمليات المطاردة تجري كل موسم ضمن حصة صيد تحددها المحافظة" },
        { period: "2009", label: "وثائقي «الخليج» يلفت أنظار العالم إلى هذا الصيد" },
      ],
    },
  },
  {
    topicKey: "denmark-mink-cull",
    en: {
      location: "Denmark",
      timeline: [
        { period: "November 2020", label: "The government orders all farmed mink culled over the Cluster 5 SARS-CoV-2 mutation" },
        { period: "2022", label: "A commission report finds the decision was 'extremely serious' but not criminal" },
      ],
    },
    ar: {
      location: "الدنمارك",
      timeline: [
        { period: "نوفمبر 2020", label: "أمر الحكومة بإعدام كل المنك المُستزرع بسبب طفرة «كلاستر 5» من فيروس كورونا" },
        { period: "2022", label: "تقرير لجنة يحكم أن القرار كان «خطيرًا للغاية» لكنه ليس جريمة" },
      ],
    },
  },
  {
    topicKey: "uk-badger-cull",
    en: {
      location: "England, UK",
      timeline: [
        { period: "2013", label: "First licensed badger culls begin in England to control bovine TB" },
        { period: "2019-2020", label: "A peer-reviewed study claims roughly a 20% reduction in herd breakdowns; the policy debate continues" },
      ],
    },
    ar: {
      location: "إنجلترا، المملكة المتحدة",
      timeline: [
        { period: "2013", label: "بدء أول عمليات إعدام مصرَّح بها للغرير في إنجلترا لمكافحة السل البقري" },
        { period: "2019-2020", label: "دراسة محكّمة تدّعي انخفاضًا بنحو 20% في إصابات القطعان، ويستمر جدل السياسة" },
      ],
    },
  },
  {
    topicKey: "monkey-selfie-copyright",
    en: {
      location: "Tangkoko Nature Reserve, Sulawesi, Indonesia; courts in San Francisco, USA",
      timeline: [
        { period: "2011", label: "A crested black macaque takes a 'selfie' on David Slater's camera in Sulawesi" },
        { period: "2018", label: "Naruto v. Slater settles; Slater agrees to donate a share of licensing revenue to habitat conservation" },
      ],
    },
    ar: {
      location: "محمية تانجوكو، سولاوسي، إندونيسيا؛ محاكم سان فرانسيسكو، الولايات المتحدة",
      timeline: [
        { period: "2011", label: "قرد مكاك أسود متوج يلتقط «سيلفي» على كاميرا ديفيد سلاتر في سولاوسي" },
        { period: "2018", label: "تسوية قضية ناروتو ضد سلاتر، ويتعهد سلاتر بالتبرع بحصة من عائدات الترخيص للحفاظ على الموائل" },
      ],
    },
  },
  {
    topicKey: "outdoor-cats-birds",
    en: {
      location: "United States",
      timeline: [
        { period: "2013", label: "Loss, Will & Marra estimate free-ranging cats kill 1.3-4.0 billion birds a year in the US" },
        { period: "Ongoing", label: "The 'cats vs wildlife' policy fight over indoor requirements and trap-neuter-return continues" },
      ],
    },
    ar: {
      location: "الولايات المتحدة",
      timeline: [
        { period: "2013", label: "تقدير لوس وويل ومارا أن القطط الطليقة تقتل 1.3-4.0 مليار طائر سنويًا في أمريكا" },
        { period: "مستمر", label: "استمرار الصراع السياسي بين «القطط مقابل الحياة البرية» حول إلزام القطط بالمنازل وإرجاع المصيد بخصيه" },
      ],
    },
  },
  {
    topicKey: "colorado-wolves-reintroduced",
    en: {
      location: "Colorado, USA",
      timeline: [
        { period: "3 November 2020", label: "Colorado voters approve Proposition 114 mandating wolf reintroduction" },
        { period: "18 December 2023", label: "Colorado releases its first ten wolves on the Western Slope" },
      ],
    },
    ar: {
      location: "كولورادو، الولايات المتحدة",
      timeline: [
        { period: "3 نوفمبر 2020", label: "ناخبو كولورادو يقرّون الاقتراح 114 الذي يلزم بإعادة إدخال الذئاب" },
        { period: "18 ديسمبر 2023", label: "إطلاق كولورادو لعشرة ذئاب على المنحدرات الغربية" },
      ],
    },
  },
  {
    topicKey: "trophy-hunting-conservation",
    en: {
      location: "Southern Africa (Namibia, Zimbabwe, South Africa, Tanzania)",
      timeline: [
        { period: "July 2015", label: "Cecil the lion is killed in Zimbabwe, igniting a global debate over trophy hunting" },
        { period: "2016-2024", label: "The US, EU and UK debate and tighten rules on importing lion and other trophies" },
      ],
    },
    ar: {
      location: "جنوب أفريقيا (ناميبيا وزيمبابوي وجنوب أفريقيا وتنزانيا)",
      timeline: [
        { period: "يوليو 2015", label: "مقتل الأسد سيسيل في زيمبابوي، فيشعل جدلًا عالميًا حول صيد الجوائز" },
        { period: "2016-2024", label: "نقاش وتشديد في أمريكا والاتحاد الأوروبي وبريطانيا على إدخال تذكارات الأسود وغيرها" },
      ],
    },
  },
  {
    topicKey: "shark-finning-crisis",
    en: {
      location: "Global high seas; trade hubs in Hong Kong and mainland China",
      timeline: [
        { period: "2006", label: "Clarke et al. estimate 26-73 million sharks killed worldwide each year for the fin trade" },
        { period: "2022", label: "CITES lists most requiem sharks and the two mako species, tightening trade rules" },
      ],
    },
    ar: {
      location: "المحيطات المفتوحة عالميًا؛ مراكز تجارة في هونغ كونغ والصين القارية",
      timeline: [
        { period: "2006", label: "تقدير كلارك وآخرين أن 26-73 مليون قرش تُقتل سنويًا حول العالم لتجارة الزعانف" },
        { period: "2022", label: "إدراج معظم أسماك قرش المطلوب وأنواع الماكو في اتفاقية CITES، ما يشدد قواعد التجارة" },
      ],
    },
  },
  {
    topicKey: "iberian-orca-boat-attacks",
    en: {
      location: "Strait of Gibraltar and the Iberian Atlantic coast",
      timeline: [
        { period: "July 2020", label: "First recorded interactions between yachts and the Iberian killer whale subpopulation" },
        { period: "2022", label: "Interactions peak in the hundreds of events; several yachts are sunk" },
        { period: "2024-2025", label: "Reported interactions fall sharply while the cause remains debated" },
      ],
    },
    ar: {
      location: "مضيق جبل طارق والساحل الأطلسي لإيبيريا",
      timeline: [
        { period: "يوليو 2020", label: "أول تفاعلات موثقة بين اليخوت ومجموعة الحيتان القاتلة الإيبيرية" },
        { period: "2022", label: "ذروة تفاعلات تبلغ مئات الحوادث مع غرق عدة يخوت" },
        { period: "2024-2025", label: "انخفاض حاد في التفاعلات المبلغ عنها بينما يظل السبب محل خلاف" },
      ],
    },
  },
  {
    topicKey: "assam-elephant-kill-order",
    en: {
      location: "Assam, India",
      timeline: [
        { period: "2022", label: "Assam's forest department issues an order allowing 'rogue' elephants to be shot" },
        { period: "2022", label: "Following strong criticism, the state underscores case-by-case approval and non-lethal first responses" },
      ],
    },
    ar: {
      location: "أسام، الهند",
      timeline: [
        { period: "2022", label: "إدارة الغابات في أسام تصدر أمرًا يسمح بإطلاق النار على الفيلة «الشاذة»" },
        { period: "2022", label: "بعد انتقادات واسعة، تؤكد الولاية الموافقة لكل حالة على حدة وأن الردود غير القاتلة أولًا" },
      ],
    },
  },
  {
    topicKey: "ivory-trade-ban-debate",
    en: {
      location: "Africa and global markets",
      timeline: [
        { period: "1989", label: "CITES moves the African elephant to Appendix I, banning international ivory trade" },
        { period: "2014-2016", label: "The Great Elephant Census reports a roughly 30% continental decline over about a decade" },
        { period: "2017", label: "China closes its domestic ivory market" },
      ],
    },
    ar: {
      location: "أفريقيا وأسواق العالم",
      timeline: [
        { period: "1989", label: "نقل اتفاقية CITES الفيل الأفريقي إلى الملحق الأول، ما يحظر التجارة الدولية بالعاج" },
        { period: "2014-2016", label: "التعداد العظيم للفيلة يسجل انحدارًا قاريًا بنحو 30% خلال نحو عقد" },
        { period: "2017", label: "الصين تغلق سوق العاج المحلي" },
      ],
    },
  },
  {
    topicKey: "wind-farms-birds-debate",
    en: {
      location: "Global, especially the USA and Europe",
      timeline: [
        { period: "2013", label: "Loss et al. publish US wind-farm bird mortality estimates and the comparison debate ignites" },
        { period: "Ongoing", label: "Siting, eagle-permit and turbine-curtailment measures are debated and refined" },
      ],
    },
    ar: {
      location: "العالم، خصوصًا الولايات المتحدة وأوروبا",
      timeline: [
        { period: "2013", label: "نشر لوس وآخرين لتقديرات نفوق الطيور عند عنفات الرياح الأمريكية، وينشب جدل المقارنات" },
        { period: "مستمر", label: "نقاش وتحسين تدابير اختيار المواقع وتراخيص النسر ووقف العنفات عند الهجرة" },
      ],
    },
  },
  {
    topicKey: "koala-functional-extinction",
    en: {
      location: "Eastern Australia",
      timeline: [
        { period: "May 2019", label: "The Australian Koala Foundation declares koalas 'functionally extinct', a claim scientists contest" },
        { period: "February 2022", label: "Koalas in Queensland, NSW and the ACT are up-listed from Vulnerable to Endangered" },
      ],
    },
    ar: {
      location: "شرق أستراليا",
      timeline: [
        { period: "مايو 2019", label: "مؤسسة الكوالا الأسترالية تعلن الكوالا «منقرضة وظيفيًا»، وهو ادعاء ينازعها العلماء" },
        { period: "فبراير 2022", label: "رفع التصنيف في كوينزلاند ونيو ساوث ويلز والعاصمة من «معرضة للخطر» إلى «مهددة بالانقراض»" },
      ],
    },
  },
  {
    topicKey: "devils-hole-pupfish",
    en: {
      location: "Devils Hole, Ash Meadows National Wildlife Refuge, Nevada, USA",
      timeline: [
        { period: "1976", label: "The US Supreme Court rules in Cappaert v. United States that the pupfish's water is federally reserved" },
        { period: "2013", label: "The wild population bottoms out at around 35 fish before later partial recovery" },
      ],
    },
    ar: {
      location: "دي فيلز هول، محمية أش ميدوز الوطنية، نيڤادا، الولايات المتحدة",
      timeline: [
        { period: "1976", label: "المحكمة العليا الأمريكية تحكم في قضية كابيرت أن مياه سمكة البوبفيش محجوزة فيدراليًا" },
        { period: "2013", label: "انخفاض الجمعية البرية إلى نحو 35 سمكة قبل تعافٍ جزئي لاحق" },
      ],
    },
  },
  {
    topicKey: "de-extinction-ethics",
    en: {
      location: "Global (science in Spain and the USA)",
      timeline: [
        { period: "2003", label: "A cloned Pyrenean ibex (bucardo) is born in Spain and dies minutes later, the only true 'de-extinction' attempt" },
        { period: "2021", label: "Colossal Biosciences launches a public programme to engineer a mammoth-like elephant" },
      ],
    },
    ar: {
      location: "العالم (أبحاث في إسبانيا والولايات المتحدة)",
      timeline: [
        { period: "2003", label: "ولادة وعل جبلي في إيبيريا (البوكاردو) مستنسخًا في إسبانيا، وموته بعد دقائق؛ المحاولة الوحيدة الحقيقية لإحياء نوع" },
        { period: "2021", label: "إطلاق شركة كولوسال بايوساينسز علنًا برنامجًا لصناعة فيل شبيه بالماموث" },
      ],
    },
  },
  {
    topicKey: "wildhorse-roundups",
    en: {
      location: "Western United States (BLM-administered rangelands)",
      timeline: [
        { period: "1971", label: "The Wild Free-Roaming Horses and Burros Act protects American mustangs and burros" },
        { period: "2013", label: "A National Academies review criticises BLM data and modelling behind gather decisions" },
        { period: "Ongoing", label: "Helicopter gathers, PZP fertility control and holding facilities continue" },
      ],
    },
    ar: {
      location: "غرب الولايات المتحدة (المراعي المدارة من مكتب إدارة الأراضي)",
      timeline: [
        { period: "1971", label: "قانون الخيول والحمير الوحشية الطليقة يحمي خيول موستانج الأمريكية" },
        { period: "2013", label: "مراجعة للأكاديميات الوطنية تنتقد بيانات ونمذجة مكتب إدارة الأراضي وراء قرارات الجولات" },
        { period: "مستمر", label: "استمرار الجولات بالمروحيات والتحديد الإنجابي بـ«بي زي بي» ومرافق الاحتجاز" },
      ],
    },
  },
  {
    topicKey: "octopus-sentience-law",
    en: {
      location: "United Kingdom (legislation); the evidence is global",
      timeline: [
        { period: "2021", label: "An LSE review commissioned by the UK government finds strong evidence of pain in octopuses and crabs" },
        { period: "2022", label: "The UK Animal Welfare (Sentience) Act recognises the sentience of octopuses, lobsters and crabs" },
      ],
    },
    ar: {
      location: "المملكة المتحدة (تشريع)؛ الأدلة عالمية",
      timeline: [
        { period: "2021", label: "مراجعة من كلية لندن للاقتصاد بتكليف من الحكومة البريطانية تجد أدلة قوية على الألم لدى الأخطبوط والسرطان" },
        { period: "2022", label: "قانون المملكة المتحدة لرفاهية الحيوان (الإحساس) يعترف بوعي الأخطبوط والكركند والسرطان" },
      ],
    },
  },
  {
    topicKey: "shark-nets-australia",
    en: {
      location: "Queensland and New South Wales beaches, Australia",
      timeline: [
        { period: "1937", label: "New South Wales installs its first shark meshing programme" },
        { period: "1962", label: "Queensland begins its shark control programme" },
        { period: "2022", label: "NSW announces a wind-down of nets in favour of drones and smart drumlines" },
      ],
    },
    ar: {
      location: "شواطئ كوينزلاند ونيو ساوث ويلز، أستراليا",
      timeline: [
        { period: "1937", label: "نيو ساوث ويلز تبدأ أول برنامج لتشبيك الشواطئ ضد القروش" },
        { period: "1962", label: "كوينزلاند تبدأ برنامج السيطرة على القروش" },
        { period: "2022", label: "الإعلان عن تقليص الشباك في نيو ساوث ويلز لصالح الدرونات وخطافات ذكية" },
      ],
    },
  },
  {
    topicKey: "elephant-tourism-abuse",
    en: {
      location: "Thailand, Cambodia, India and other Asian tourism hubs",
      timeline: [
        { period: "2020", label: "Cambodia ends elephant rides at Angkor Wat" },
        { period: "Ongoing", label: "Welfare audits and disputes over 'sanctuary' marketing continue" },
      ],
    },
    ar: {
      location: "تايلاند وكمبوديا والهند ومراكز سياحية آسيوية أخرى",
      timeline: [
        { period: "2020", label: "كمبوديا تنهي ركوب الفيلة في معابد أنغكور" },
        { period: "مستمر", label: "استمرار عمليات تدقيق الرفاهية والخلافات حول تسويق «المحميات»" },
      ],
    },
  },
  {
    topicKey: "tiger-farm-controversy",
    en: {
      location: "China (farms), with trade links across Asia",
      timeline: [
        { period: "2007", label: "International pressure pushes China to curtail formal commercial tiger farming" },
        { period: "2007-2022", label: "CITES repeatedly declines to legalise international trade in farmed tiger products" },
      ],
    },
    ar: {
      location: "الصين (المزارع) مع روابط تجارة عبر آسيا",
      timeline: [
        { period: "2007", label: "ضغوط دولية تدفع الصين لتقليص زراعة النمور التجارية الرسمية" },
        { period: "2007-2022", label: "اتفاقية CITES ترفض مرارًا تقنين التجارة الدولية بمنتجات النمور المستزرعة" },
      ],
    },
  },
  {
    topicKey: "rhino-dehorning-debate",
    en: {
      location: "Namibia, Zimbabwe and KwaZulu-Natal, South Africa",
      timeline: [
        { period: "1990s", label: "Namibia begins prophylactic dehorning of rhinos to deter poachers" },
        { period: "2019", label: "Penny et al. find dehorning is not statistically associated with lower poaching in KZN rhinos" },
      ],
    },
    ar: {
      location: "ناميبيا وزيمبابوي وكوازولو ناتال، جنوب أفريقيا",
      timeline: [
        { period: "التسعينيات", label: "ناميبيا تبدأ نزع قرون وحيد القرن وقائيًا لردع الصيادين" },
        { period: "2019", label: "دراسة بيني وآخرين تجد أن نزع القرون لا يرتبط إحصائيًا بانخفاض الصيد الجائر في كوازولو ناتال" },
      ],
    },
  },
  {
    topicKey: "ivory-bonfire-kenya",
    en: {
      location: "Nairobi National Park, Kenya",
      timeline: [
        { period: "18 July 1989", label: "Kenya burns roughly 12 tonnes of confiscated ivory" },
        { period: "30 April 2016", label: "Kenya burns some 105 tonnes of ivory and about 1.35 tonnes of rhino horn" },
      ],
    },
    ar: {
      location: "منتزه نيروبي الوطني، كينيا",
      timeline: [
        { period: "18 يوليو 1989", label: "كينيا تحرق نحو 12 طنًا من العاج المصادَر" },
        { period: "30 أبريل 2016", label: "كينيا تحرق نحو 105 أطنان من العاج ونحو 1.35 طن من قرون وحيد القرن" },
      ],
    },
  },
  {
    topicKey: "panda-diplomacy",
    en: {
      location: "China (origin); zoos in Washington, Edinburgh, Tokyo and elsewhere",
      timeline: [
        { period: "1972", label: "Pandas Ling-Ling and Hsing-Hsing arrive in the United States as gifts" },
        { period: "1984", label: "China switches from gifting pandas to charging loan fees" },
        { period: "2023", label: "Edinburgh Zoo's pair departs as loan arrangements are not renewed" },
      ],
    },
    ar: {
      location: "الصين (الأصل)؛ حدائق في واشنطن وإدنبره وطوكيو وغيرها",
      timeline: [
        { period: "1972", label: "وصول الباندا لينغ لينغ وهسينغ هسينغ إلى الولايات المتحدة هدية" },
        { period: "1984", label: "الصين تتحول من إهداء الباندا إلى فرض رسوم إعارة" },
        { period: "2023", label: "مغادرة زوج الباندا في حديقة إدنبره مع عدم تجديد الإعارة" },
      ],
    },
  },
  {
    topicKey: "great-barrier-reef-obituary",
    en: {
      location: "Great Barrier Reef, Queensland, Australia",
      timeline: [
        { period: "March-April 2016", label: "The reef's worst-ever mass coral bleaching is recorded" },
        { period: "October 2016", label: "The viral 'obituary' of the reef is published, sparking a scientific backlash" },
        { period: "2017/2020/2022", label: "Further mass bleaching events recur" },
      ],
    },
    ar: {
      location: "الحاجز المرجاني العظيم، كوينزلاند، أستراليا",
      timeline: [
        { period: "مارس-أبريل 2016", label: "تسجيل أسوأ ابيضاض جماعي للمرجان في تاريخ الحاجز" },
        { period: "أكتوبر 2016", label: "نشر «النعي» الفيروسي للحاجز المرجاني، ما أثار رد فعل علميًا" },
        { period: "2017/2020/2022", label: "تكرار موجات الابيضاض الجماعي" },
      ],
    },
  },
  {
    topicKey: "palm-oil-orangutans",
    en: {
      location: "Indonesia and Malaysia (Borneo and Sumatra)",
      timeline: [
        { period: "2009", label: "Nantha & Tisdell publish the foundational analysis of the orangutan-oil palm interface" },
        { period: "2023", label: "The EU Deforestation Regulation begins requiring origin traceability" },
      ],
    },
    ar: {
      location: "إندونيسيا وماليزيا (بورنيو وسومطرة)",
      timeline: [
        { period: "2009", label: "نانثا وتيسدل ينشران التحليل الأساسي للعلاقة بين أورانجوتان وزيت النخيل" },
        { period: "2023", label: "لائحة الاتحاد الأوروبي لإزالة الغابات تبدأ اشتراط تتبع أصل المنتجات" },
      ],
    },
  },
  {
    topicKey: "crocodile-culling-australia",
    en: {
      location: "Northern Territory (and north Queensland), Australia",
      timeline: [
        { period: "1971/1974", label: "Saltwater crocodiles receive full protection after near-extirpation" },
        { period: "2025", label: "The NT government announces a renewed cull of problem crocodiles after a fatal attack" },
      ],
    },
    ar: {
      location: "الإقليم الشمالي (وشمال كوينزلاند)، أستراليا",
      timeline: [
        { period: "1971/1974", label: "تماسيح المياه المالحة تنال حماية كاملة بعد شبه إبادتها" },
        { period: "2025", label: "إعلان حكومة الإقليم الشمالي استئناف إعدام التماسيح «المشكلة» بعد هجوم مميت" },
      ],
    },
  },
  {
    topicKey: "antarctic-krill-whales",
    en: {
      location: "Southern Ocean, chiefly the Antarctic Peninsula",
      timeline: [
        { period: "1990s-2000s", label: "The Antarctic krill fishery grows to hundreds of thousands of tonnes a year" },
        { period: "2021", label: "Two dozen scientists warn that harvesting is concentrating in predator foraging grounds" },
      ],
    },
    ar: {
      location: "المحيط الجنوبي، خصوصًا حول شبه جزيرة أنتاركتيكا",
      timeline: [
        { period: "التسعينيات والعقد الأول من القرن 21", label: "نمو مصايد الكريل في أنتاركتيكا إلى مئات آلاف الأطنان سنويًا" },
        { period: "2021", label: "نحو عقدين من العلماء يحذرون من تركّز الصيد في مناطق غذاء المفترسات" },
      ],
    },
  },
  {
    topicKey: "houbara-bustard-hunting",
    en: {
      location: "Persian Gulf states (hunters); Pakistan, Iran and Central Asia (grounds); breeding in Morocco and Abu Dhabi",
      timeline: [
        { period: "2006", label: "The International Fund for Houbara Conservation begins large-scale breeding and releases" },
        { period: "Ongoing", label: "Permitted hunts and releases continue in the same seasons, fuelling the argument" },
      ],
    },
    ar: {
      location: "دول الخليج العربي (الصيادون)؛ باكستان وإيران وآسيا الوسطى (أراض الصيد)؛ الإكثار في المغرب وأبو ظبي",
      timeline: [
        { period: "2006", label: "الصندوق الدولي للحفاظ على الحبارى يبدأ الإكثار الجماعي والإطلاق" },
        { period: "مستمر", label: "استمرار الصيد المأذون والإطلاقات في المواسم نفسها، ما يغذّي الجدل" },
      ],
    },
  },
];

/**
 * Extinct and endangered animal sections.
 *
 * Extinct: species accounts of animals that have gone extinct. Includes the
 * five extinct animals previously filed as events (dodo, moa, thylacine,
 * passenger pigeon, Kaua'i ʻōʻō) — their natural home is /extinct, not
 * /events — plus the two prehistoric extinctions (megalodon, dire wolf) that
 * were generic articles, plus the newly published extinct-species modules. The
 * event_location/event_timeline columns are cleared because a species account
 * is not a dated incident.
 *
 * Endangered: species accounts of animals currently threatened with
 * extinction, moving the handful of endangered-species articles (vaquita,
 * kākāpō, axolotl, pangolins, African wild dog, Ethiopian wolf, snow leopard,
 * Siberian tiger) into the /endangered section alongside the new modules.
 */
const EXTINCT_TOPIC_KEYS = [
  // moved out of /events
  "dodo-extinction",
  "moa-extinction",
  "thylacine",
  "passenger-pigeon",
  "kauai-oo-extinction",
  // moved out of /articles
  "megalodon-extinct",
  "dire-wolf",
  // newly authored
  "quagga", "great-auk", "stellers-sea-cow", "bluebuck", "sea-mink",
  "woolly-mammoth", "smilodon", "woolly-rhinoceros", "cave-bear", "baiji",
  "elephant-bird", "haasts-eagle", "carolina-parakeet", "huia",
  "falkland-islands-wolf", "javan-tiger", "golden-toad", "heath-hen",
  "labrador-duck", "pyrenean-ibex", "rodrigues-solitaire", "caspian-tiger",
  "xerces-blue-butterfly", "megalania", "atlantic-gray-whale",
];

const ENDANGERED_TOPIC_KEYS = [
  // moved out of /articles
  "vaquita",
  "kakapo",
  "axolotl-regeneration",
  "pangolin-trafficking",
  "african-wild-dog",
  "ethiopian-wolf",
  "snow-leopard-ghost",
  "siberian-tiger",
  // newly authored
  "saola", "javan-rhino", "sumatran-rhino", "amur-leopard", "mountain-gorilla",
  "sumatran-orangutan", "tapanuli-orangutan", "bornean-orangutan",
  "cross-river-gorilla", "sumatran-tiger", "south-china-tiger", "gharial",
  "yangtze-finless-porpoise", "hainan-gibbon", "philippine-eagle", "dugong",
  "whale-shark", "blue-whale", "north-atlantic-right-whale", "hawksbill-turtle",
  "african-forest-elephant", "asian-elephant", "red-panda", "black-rhino",
  "ganges-river-dolphin",
];

async function main() {
  const db = blogAdmin();
  log.info("reclassification pass: articles → events / legends / extinct / endangered");

  let legendRows = 0;
  for (const topicKey of LEGEND_TOPIC_KEYS) {
    const { data, error } = await db
      .from("blog_articles")
      .update({ content_kind: "legend" })
      .eq("generation_metadata->>topic_key", topicKey)
      .select("id, language");
    if (error) {
      log.fail(`${topicKey}: ${error.message}`);
      continue;
    }
    if (!data?.length) {
      log.warn(`${topicKey}: no rows matched — check the topic key`);
      continue;
    }
    legendRows += data.length;
    log.ok(`${topicKey} → legend (${data.length} row(s))`);
  }

  let eventRows = 0;
  for (const event of EVENTS) {
    for (const language of ["en", "ar"]) {
      const tr = event[language];
      const { data, error } = await db
        .from("blog_articles")
        .update({
          content_kind: "event",
          event_location: tr.location,
          event_timeline: tr.timeline,
        })
        .eq("generation_metadata->>topic_key", event.topicKey)
        .eq("language", language)
        .select("id");
      if (error) {
        log.fail(`${event.topicKey} [${language}]: ${error.message}`);
        continue;
      }
      if (!data?.length) {
        log.warn(`${event.topicKey} [${language}]: no row matched`);
        continue;
      }
      eventRows += data.length;
    }
    log.ok(`${event.topicKey} → event`);
  }

  let extinctRows = 0;
  for (const topicKey of EXTINCT_TOPIC_KEYS) {
    const { data, error } = await db
      .from("blog_articles")
      .update({ content_kind: "extinct", event_location: null, event_timeline: [] })
      .eq("generation_metadata->>topic_key", topicKey)
      .select("id, language");
    if (error) {
      log.fail(`${topicKey} → extinct: ${error.message}`);
      continue;
    }
    if (!data?.length) {
      log.warn(`${topicKey} → extinct: no rows matched — check the topic key`);
      continue;
    }
    extinctRows += data.length;
    log.ok(`${topicKey} → extinct (${data.length} row(s))`);
  }

  let endangeredRows = 0;
  for (const topicKey of ENDANGERED_TOPIC_KEYS) {
    const { data, error } = await db
      .from("blog_articles")
      .update({ content_kind: "endangered" })
      .eq("generation_metadata->>topic_key", topicKey)
      .select("id, language");
    if (error) {
      log.fail(`${topicKey} → endangered: ${error.message}`);
      continue;
    }
    if (!data?.length) {
      log.warn(`${topicKey} → endangered: no rows matched — check the topic key`);
      continue;
    }
    endangeredRows += data.length;
    log.ok(`${topicKey} → endangered (${data.length} row(s))`);
  }

  log.info(
    `done: ${legendRows} legend row(s), ${eventRows} event row(s), ` +
      `${extinctRows} extinct row(s), ${endangeredRows} endangered row(s) reclassified`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
