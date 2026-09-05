/**
 * Categories and tags.
 *
 * Categories mirror the topic clusters exactly, because the cluster is what
 * gives an article its neighbours — the internal-linking pass in link.mjs
 * treats same-cluster articles as first-choice link targets, so a category
 * that did not match a cluster would produce a section of the site with no
 * internal structure underneath it.
 *
 * Tags cut across clusters instead: a species, a region, a theme. An article
 * about Mumbai's leopards is in `big-cats` (one category) but tagged `leopard`,
 * `india` and `human-wildlife-conflict`, which is what lets a reader arrive
 * from the India tag and find elephants and tigers alongside it.
 */

export const CATEGORIES = [
  {
    slug: "famous-animals",
    name_en: "Famous Animals",
    name_ar: "حيوانات مشهورة",
    description_en: "The individual animals whose lives were documented closely enough to tell properly — collared, filmed, studied, or written into the record.",
    description_ar: "حيوانات بعينها وُثّقت حياتها بما يكفي لروايتها كاملة: أفراد طُوّقت وصُوّرت ودُرست ودخلت السجل العلمي.",
  },
  {
    slug: "big-cats",
    name_en: "Big Cats",
    name_ar: "القطط الكبرى",
    description_en: "Lions, tigers, leopards, jaguars, cheetahs and snow leopards — behaviour, biology and the research behind what we know.",
    description_ar: "الأسود والنمور والفهود والببور واليغور وفهود الثلج: سلوكها وبيولوجيتها والأبحاث التي كشفت ما نعرفه عنها.",
  },
  {
    slug: "predators",
    name_en: "Predators",
    name_ar: "المفترسات",
    description_en: "Hunting, competition and the pressures that shape the animals at the top of a food web.",
    description_ar: "الصيد والتنافس والضغوط التي تشكّل الحيوانات في قمة السلسلة الغذائية.",
  },
  {
    slug: "wolves",
    name_en: "Wolves",
    name_ar: "الذئاب",
    description_en: "Wolf biology and social structure, and the long-running field studies that overturned most of what people were taught.",
    description_ar: "بيولوجيا الذئاب وبنيتها الاجتماعية، والدراسات الميدانية الطويلة التي قلبت أغلب ما تعلّمه الناس عنها.",
  },
  {
    slug: "bears",
    name_en: "Bears",
    name_ar: "الدببة",
    description_en: "The world's bear species, their physiology, and how they live alongside people.",
    description_ar: "أنواع الدببة في العالم، وفسيولوجيتها، وكيف تعيش إلى جوار البشر.",
  },
  {
    slug: "marine",
    name_en: "Ocean Wildlife",
    name_ar: "حياة المحيطات",
    description_en: "Sharks, whales, orcas and the open-ocean animals we are only now able to follow.",
    description_ar: "أسماك القرش والحيتان والأوركا وحيوانات المحيط المفتوح التي بدأنا لتوّنا نقدر على تتبّعها.",
  },
  {
    slug: "reptiles",
    name_en: "Reptiles",
    name_ar: "الزواحف",
    description_en: "Crocodilians, snakes and lizards — the measurements, the venom, and the myths that outlive both.",
    description_ar: "التماسيح والأفاعي والسحالي: القياسات والسموم والأساطير التي تعمّر أطول منهما.",
  },
  {
    slug: "elephants",
    name_en: "Elephants",
    name_ar: "الفيلة",
    description_en: "Elephant society, communication and memory, drawn from some of the longest continuous studies in zoology.",
    description_ar: "مجتمع الفيلة وتواصلها وذاكرتها، استنادًا إلى بعض أطول الدراسات المتصلة في علم الحيوان.",
  },
  {
    slug: "behaviour",
    name_en: "Animal Behaviour",
    name_ar: "سلوك الحيوان",
    description_en: "Intelligence, navigation, communication and cooperation — what animals do, and how researchers established it.",
    description_ar: "الذكاء والملاحة والتواصل والتعاون: ما تفعله الحيوانات، وكيف أثبت الباحثون ذلك.",
  },
  {
    slug: "conservation",
    name_en: "Conservation",
    name_ar: "الحفاظ على الحياة البرية",
    description_en: "Extinctions, recoveries, and the work of keeping species in the world.",
    description_ar: "الانقراضات وقصص التعافي، والعمل الذي يُبقي الأنواع في هذا العالم.",
  },
  {
    slug: "documentary",
    name_en: "Behind the Documentary",
    name_ar: "خلف الكاميرا",
    description_en: "How wildlife film is actually made — the techniques, the ethics, and the moments the camera got wrong.",
    description_ar: "كيف تُصنع أفلام الحياة البرية فعلًا: التقنيات والأخلاقيات واللحظات التي أخطأت فيها الكاميرا.",
  },
];

export const TAGS = [
  { slug: "lion", name_en: "Lion", name_ar: "أسد" },
  { slug: "tiger", name_en: "Tiger", name_ar: "نمر" },
  { slug: "leopard", name_en: "Leopard", name_ar: "فهد" },
  { slug: "cheetah", name_en: "Cheetah", name_ar: "فهد صياد" },
  { slug: "jaguar", name_en: "Jaguar", name_ar: "يغور" },
  { slug: "wolf", name_en: "Wolf", name_ar: "ذئب" },
  { slug: "bear", name_en: "Bear", name_ar: "دب" },
  { slug: "elephant", name_en: "Elephant", name_ar: "فيل" },
  { slug: "shark", name_en: "Shark", name_ar: "قرش" },
  { slug: "orca", name_en: "Orca", name_ar: "الحوت القاتل" },
  { slug: "whale", name_en: "Whale", name_ar: "حوت" },
  { slug: "crocodile", name_en: "Crocodile", name_ar: "تمساح" },
  { slug: "hyena", name_en: "Hyena", name_ar: "ضبع" },
  { slug: "primates", name_en: "Primates", name_ar: "الرئيسيات" },
  { slug: "birds", name_en: "Birds", name_ar: "طيور" },
  { slug: "man-eaters", name_en: "Man-Eaters", name_ar: "آكلات البشر" },
  { slug: "predation", name_en: "Predation", name_ar: "الافتراس" },
  { slug: "animal-intelligence", name_en: "Animal Intelligence", name_ar: "ذكاء الحيوان" },
  { slug: "migration", name_en: "Migration", name_ar: "الهجرة" },
  { slug: "communication", name_en: "Communication", name_ar: "التواصل" },
  { slug: "social-structure", name_en: "Social Structure", name_ar: "البنية الاجتماعية" },
  { slug: "human-wildlife-conflict", name_en: "Human–Wildlife Conflict", name_ar: "الصراع بين الإنسان والحياة البرية" },
  { slug: "extinction", name_en: "Extinction", name_ar: "الانقراض" },
  { slug: "rewilding", name_en: "Rewilding", name_ar: "إعادة التوطين" },
  { slug: "poaching", name_en: "Poaching", name_ar: "الصيد الجائر" },
  { slug: "wildlife-myths", name_en: "Wildlife Myths", name_ar: "خرافات شائعة" },
  { slug: "field-research", name_en: "Field Research", name_ar: "البحث الميداني" },
  { slug: "filmmaking", name_en: "Wildlife Filmmaking", name_ar: "تصوير الحياة البرية" },
  { slug: "africa", name_en: "Africa", name_ar: "أفريقيا" },
  { slug: "kenya", name_en: "Kenya", name_ar: "كينيا" },
  { slug: "tanzania", name_en: "Tanzania", name_ar: "تنزانيا" },
  { slug: "south-africa", name_en: "South Africa", name_ar: "جنوب أفريقيا" },
  { slug: "india", name_en: "India", name_ar: "الهند" },
  { slug: "north-america", name_en: "North America", name_ar: "أمريكا الشمالية" },
  { slug: "yellowstone", name_en: "Yellowstone", name_ar: "يلوستون" },
  { slug: "arctic", name_en: "The Arctic", name_ar: "القطب الشمالي" },
  { slug: "arabia", name_en: "Arabian Peninsula", name_ar: "شبه الجزيرة العربية" },
  { slug: "history", name_en: "Wildlife History", name_ar: "تاريخ الحياة البرية" },
  { slug: "australia", name_en: "Australia", name_ar: "أستراليا" },
  { slug: "ukraine", name_en: "Ukraine", name_ar: "أوكرانيا" },
  { slug: "invasive-species", name_en: "Invasive Species", name_ar: "الأنواع الغازية" },
  { slug: "japan", name_en: "Japan", name_ar: "اليابان" },
  { slug: "denmark", name_en: "Denmark", name_ar: "الدنمارك" },
  { slug: "britain", name_en: "Britain", name_ar: "بريطانيا" },
  { slug: "europe", name_en: "Europe", name_ar: "أوروبا" },
  { slug: "china", name_en: "China", name_ar: "الصين" },
  { slug: "indonesia", name_en: "Indonesia", name_ar: "إندونيسيا" },
  { slug: "antarctica", name_en: "Antarctica", name_ar: "القطب الجنوبي" },
  { slug: "thailand", name_en: "Thailand", name_ar: "تايلاند" },
];
