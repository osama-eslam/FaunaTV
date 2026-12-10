/**
 * OR-7, the wolf that walked into California.
 *
 * SOURCING NOTE: exceptionally strong for a famous-animal story. His entire
 * journey exists as GPS collar data published by Oregon Department of Fish and
 * Wildlife, so distances and dates are recorded rather than reconstructed —
 * the opposite of the sourcing problem in most charismatic-animal narratives.
 */

export default {
  key: "or7-journey",
  publishedAt: "2026-08-17",
  category: "famous-animals",
  tags: ["wolf", "north-america", "rewilding", "field-research", "migration"],
  // Broadened after the first pass found nothing: the earlier queries were too
  // location-specific for Commons, which has plenty of gray wolf photographs but
  // few tagged to Oregon.
  imageQueries: [
    "gray wolf Canis lupus",
    "grey wolf portrait",
    "wolf standing forest",
    "Canis lupus wild",
  ],

  sources: [
    { title: "Oregon Department of Fish and Wildlife — OR-7 GPS collar tracking records and public updates, 2011–2015", publisher: "State of Oregon", url: "https://www.dfw.state.or.us/wolves/", note: "Primary source: the collar data documenting his route, distances and eventual pack formation." },
    { title: "California Department of Fish and Wildlife — records of OR-7's entry into California, December 2011", publisher: "State of California", note: "Confirmation of the first documented wild wolf in California since 1924." },
    { title: "Mech, L.D. & Boitani, L. (eds., 2003) — Wolves: Behavior, Ecology, and Conservation", publisher: "University of Chicago Press", note: "Reference for dispersal behaviour, distances and pack founding." },
    { title: "US Fish and Wildlife Service — Northern Rocky Mountain and West Coast gray wolf recovery records", publisher: "USFWS", note: "Legal and population context for wolf recolonisation of the western United States." },
  ],

  en: {
    title: "OR-7: The Wolf That Walked Into California",
    slug: "or7-wolf-journey",
    imageAlt: "A grey wolf standing alone at the edge of coniferous forest",
    excerpt:
      "In 2011 a young male wolf left his pack in northeastern Oregon and started walking. Fourteen months and more than a thousand miles later he crossed into California, where no wild wolf had been recorded since 1924.",
    seoTitle: "OR-7: The Wolf Who Walked 1,200 Miles Into California",
    seoDescription:
      "OR-7 dispersed from Oregon and became the first confirmed wild wolf in California since 1924. What his GPS collar recorded, and what dispersal actually is.",
    ogTitle: "OR-7: The Wolf That Walked Into California",
    ogDescription:
      "A GPS collar, a thousand-mile walk, and the first wild wolf in California in 87 years.",
    keywords: ["or7 wolf", "journey the wolf", "wolf dispersal", "california wolves", "oregon wolves"],
    keyTakeaways: [
      "OR-7 was collared in Oregon in February 2011 as a member of the Imnaha pack, and left it that September.",
      "He crossed into California in December 2011 — the first wolf confirmed in the state since 1924.",
      "His recorded route covered well over a thousand miles as he searched for a mate and unoccupied territory.",
      "Dispersal is normal wolf behaviour: young wolves leave to found their own packs rather than competing within their natal one.",
      "He eventually found a mate in southern Oregon and established the Rogue pack, breeding from 2014.",
      "The entire journey is documented by collar data rather than sightings, making it one of the best-evidenced animal journeys on record.",
    ],
    faq: [
      {
        question: "Who was OR-7?",
        answer:
          "A male gray wolf born into the Imnaha pack in northeastern Oregon and fitted with a GPS collar in February 2011. His designation means he was the seventh wolf collared in Oregon. The public nicknamed him Journey. He dispersed from his pack in September 2011 and travelled across the state and into California.",
      },
      {
        question: "How far did OR-7 travel?",
        answer:
          "Well over a thousand miles of recorded movement. That figure is the distance actually walked as tracked by his collar, not the straight-line distance from origin to destination — dispersing wolves cover ground repeatedly as they search, backtrack and reroute around obstacles and occupied territory.",
      },
      {
        question: "Why did OR-7 leave his pack?",
        answer:
          "Because that is what young wolves do. A wolf pack is a family, and a maturing wolf cannot breed within it. To reproduce, it must leave, find an unrelated mate and unoccupied territory, and found a new pack. Dispersal is the normal route to breeding, not a sign of conflict or expulsion.",
      },
      {
        question: "What happened to OR-7 in the end?",
        answer:
          "He eventually stopped in southwestern Oregon, found a mate — a female of unknown origin who had also dispersed — and established what became known as the Rogue pack, producing pups from 2014 onward. He lived into old age for a wild wolf and stopped being detected in 2019/2020.",
      },
    ],
    markdown: `In February 2011, biologists in northeastern Oregon fitted a GPS collar to a young male wolf from the Imnaha pack. He was the seventh wolf collared in the state, so he became OR-7.

In September of that year he left the pack and started walking.

What followed is, in terms of evidence, one of the best-documented journeys any wild animal has ever made — not because anyone was watching, but because the collar reported his position at intervals for years.

## What dispersal is {#dispersal}

The journey needs the right frame, or it reads as a wolf wandering aimlessly.

A wolf pack is a family — a breeding pair and their offspring, as set out in {{link:alpha-wolf-myth|the alpha wolf myth}}. A young wolf reaching maturity within that pack faces a straightforward constraint: everyone in it is a close relative. There is no route to breeding at home.

So it leaves. It travels through country it does not know, avoiding occupied territories, looking for two things simultaneously: an unrelated mate, and ground no other pack holds.

This is the normal path to reproduction for a wolf. It is also extremely dangerous — dispersing wolves have no pack to hunt with, no territory to fall back on, and must cross roads, ranchland and hunting country alone. Many do not survive it.

What made OR-7 exceptional was not that he dispersed. It was how far he went, and that the whole thing was recorded.

## The route {#route}

The collar data shows a search, not a march.

He moved south and west across Oregon, covering large distances, doubling back, changing direction, and re-crossing ground he had already covered. This is what searching looks like when you are looking for something whose location you cannot know in advance.

In December 2011 he crossed the state line into California.

That was the significant moment. No wild wolf had been confirmed in California since 1924. Wolves had been eradicated from the state through the same deliberate predator-control campaigns that emptied {{link:yellowstone-wolves-reintroduction|Yellowstone}} — poisoning, trapping and shooting, carried out as policy.

Eighty-seven years later, a single animal walked back in, and the state's wildlife agency confirmed it from the collar record.

He then spent more than a year moving between California and Oregon, crossing back and forth, still searching. The total recorded distance exceeded a thousand miles.

## Why the data matters more than the story {#the-data}

There is a version of this that is purely sentimental — the lone wolf, the epic journey, the return to lost land. The public nicknamed him Journey, and that framing carried a lot of the coverage.

The reason the case is scientifically valuable is different.

Almost everything known about wolf dispersal before satellite collaring came from occasional recoveries: a wolf shot or found dead a long way from where it was marked, giving one origin point, one endpoint, and nothing in between. Distances were minimum straight-line estimates.

OR-7's collar produced the middle. Where he went, in what order, how fast, where he lingered, where he turned back. It made visible the actual structure of dispersal — that it is iterative and exploratory rather than directional, and that a wolf may cover several times the straight-line distance in the process of finding somewhere to stop.

That is the same shift that satellite tags produced for {{link:great-white-migration|white sharks}} and camera traps for rare terrestrial species in {{link:camera-trap-science|the camera trap and what it let us see}}: an instrument that keeps recording when nobody is watching turns a category of behaviour from inference into data.

## What he found {#the-pack}

The story does not end with the crossing, though most coverage did.

In 2014, in southwestern Oregon, OR-7 found a mate — a female of unknown origin who had evidently dispersed as well. They settled, bred, and became known as the Rogue pack.

That is the actual conclusion of a dispersal event: not the distance, but the founding. Two unrelated animals that each left home, met somewhere neither started, and produced a pack that did not exist before.

He continued to breed in subsequent years and lived to an age that is old for a wild wolf. He stopped being detected around 2019–2020, having long since outlived his collar's battery.

## What it demonstrated {#significance}

Two things, both practical.

First, that wolf recolonisation of the western United States was not going to be limited by the animals' willingness to move. Given unoccupied habitat and prey, wolves will find it on their own, over distances that make deliberate reintroduction unnecessary in some places. OR-7 was the proof of concept, and other wolves have since followed similar routes.

Second, that the constraint is not distance but what lies along the way. A dispersing wolf crosses highways, ranchland, hunting units and state lines with different legal protections on either side. The journey is survivable or not depending almost entirely on human decisions along the route — the same boundary problem that governs {{link:wolf-832f|832F's death outside Yellowstone}} and {{link:cecil-the-lion|Cecil's outside Hwange}}.

He walked more than a thousand miles and the only thing that could have stopped him was a person.
`,
  },

  ar: {
    title: "الذئب OR-7: الذئب الذي مشى إلى كاليفورنيا",
    slug: "or7-wolf-journey",
    imageAlt: "ذئب رمادي يقف منفردًا عند طرف غابة صنوبرية",
    excerpt:
      "في عام 2011 غادر ذئب ذكر يافع قطيعه في شمال شرق أوريغون وبدأ يمشي. وبعد أربعة عشر شهرًا وأكثر من ألف ميل، عبر إلى كاليفورنيا، حيث لم يُسجَّل ذئب بري منذ 1924.",
    seoTitle: "الذئب OR-7: الذي مشى 1200 ميل إلى كاليفورنيا",
    seoDescription:
      "تفرّق OR-7 من أوريغون فصار أول ذئب بري مؤكد في كاليفورنيا منذ 1924. ما سجّله طوق التتبع، وما هو التفرّق فعلًا.",
    ogTitle: "OR-7: الذئب الذي مشى إلى كاليفورنيا",
    ogDescription: "طوق تتبع، ومسيرة ألف ميل، وأول ذئب بري في كاليفورنيا منذ 87 عامًا.",
    keywords: ["الذئب or7", "الذئب جورني", "تفرّق الذئاب", "ذئاب كاليفورنيا", "ذئاب أوريغون"],
    keyTakeaways: [
      "طُوّق OR-7 في أوريغون في فبراير 2011 عضوًا في قطيع إمناها، وغادره في سبتمبر من العام نفسه.",
      "عبر إلى كاليفورنيا في ديسمبر 2011 — أول ذئب مؤكد في الولاية منذ 1924.",
      "غطى مساره المسجل أكثر من ألف ميل بكثير بحثًا عن شريكة وأرض غير مشغولة.",
      "التفرّق سلوك ذئاب معتاد: فالذئاب اليافعة ترحل لتؤسس قطعانها لا لتتنافس داخل قطيعها الأصلي.",
      "وجد شريكة في جنوب أوريغون في النهاية وأسس قطيع روغ، وتكاثر منذ 2014.",
      "الرحلة كلها موثّقة ببيانات الطوق لا بمشاهدات، ما يجعلها من أفضل رحلات الحيوانات المسندة بالأدلة.",
    ],
    faq: [
      {
        question: "من هو OR-7؟",
        answer:
          "ذئب رمادي ذكر وُلد في قطيع إمناها بشمال شرق أوريغون ورُكّب له طوق تتبع في فبراير 2011. ويعني رمزه أنه الذئب السابع المطوّق في أوريغون. ولقّبه الجمهور «جورني» أي الرحلة. وتفرّق عن قطيعه في سبتمبر 2011 وسافر عبر الولاية إلى كاليفورنيا.",
      },
      {
        question: "كم سافر OR-7؟",
        answer:
          "أكثر من ألف ميل بكثير من الحركة المسجلة. وذلك الرقم هو المسافة المقطوعة فعلًا كما تتبعها طوقه، لا المسافة المستقيمة من المنشأ إلى الوجهة — فالذئاب المتفرقة تقطع الأرض مرارًا وهي تبحث وترتد وتعيد توجيه مسارها حول العوائق والأراضي المشغولة.",
      },
      {
        question: "لماذا غادر OR-7 قطيعه؟",
        answer:
          "لأن هذا ما تفعله الذئاب اليافعة. فقطيع الذئاب عائلة، والذئب البالغ لا يستطيع التكاثر داخلها. وللتكاثر عليه أن يرحل، فيجد شريكة غير قريبة وأرضًا غير مشغولة، ويؤسس قطيعًا جديدًا. فالتفرّق هو الطريق المعتاد إلى التكاثر لا علامة نزاع أو طرد.",
      },
      {
        question: "ماذا حدث لـOR-7 في النهاية؟",
        answer:
          "توقف في النهاية في جنوب غرب أوريغون، ووجد شريكة — أنثى مجهولة الأصل كانت قد تفرقت هي أيضًا — وأسس ما عُرف بقطيع روغ، وأنجب جراءً منذ 2014 فصاعدًا. وعاش حتى سن متقدمة بمقاييس الذئاب البرية، وتوقف رصده في 2019/2020.",
      },
    ],
    markdown: `في فبراير 2011 ركّب علماء أحياء في شمال شرق أوريغون طوق تتبع لذئب ذكر يافع من قطيع إمناها. وكان الذئب السابع المطوّق في الولاية، فصار OR-7.

وفي سبتمبر من ذلك العام غادر القطيع وبدأ يمشي.

وما تلا ذلك، من حيث الأدلة، واحدة من أفضل الرحلات توثيقًا التي قام بها حيوان بري على الإطلاق — لا لأن أحدًا كان يراقب، بل لأن الطوق كان يبلّغ عن موقعه على فترات لسنوات.

## ما هو التفرّق {#dispersal}

تحتاج الرحلة إلى الإطار الصحيح، وإلا قُرئت ذئبًا يتجول بلا هدف.

فقطيع الذئاب عائلة — زوجان متكاثران ونسلهما، كما يبسط {{link:alpha-wolf-myth|خرافة ذئب الألفا}}. والذئب اليافع الذي يبلغ النضج داخل ذلك القطيع يواجه قيدًا مباشرًا: كل من فيه قريب له. فلا طريق إلى التكاثر في البيت.

فيرحل. ويسافر عبر بلاد لا يعرفها، متجنبًا الأراضي المشغولة، باحثًا عن أمرين في آن: شريكة غير قريبة، وأرض لا يحوزها قطيع آخر.

وهذا هو الطريق المعتاد إلى التكاثر عند الذئب. وهو كذلك بالغ الخطورة — فالذئاب المتفرقة بلا قطيع تصطاد معه، وبلا أرض تعود إليها، وعليها عبور طرق ومزارع وبلاد صيد منفردة. وكثيرون لا ينجون منه.

وما جعل OR-7 استثنائيًا لم يكن أنه تفرّق، بل كم بعُد، وأن الأمر كله سُجّل.

## المسار {#route}

تُظهر بيانات الطوق بحثًا لا مسيرة.

فقد تحرك جنوبًا وغربًا عبر أوريغون، قاطعًا مسافات كبيرة، مرتدًا، مغيّرًا الاتجاه، معاودًا عبور أرض سبق أن قطعها. وهذا ما يبدو عليه البحث حين تفتش عن شيء لا يمكنك معرفة موضعه مسبقًا.

وفي ديسمبر 2011 عبر خط الولاية إلى كاليفورنيا.

وتلك كانت اللحظة المهمة. فلم يُؤكَّد وجود ذئب بري في كاليفورنيا منذ 1924. وكانت الذئاب قد أُبيدت من الولاية عبر حملات مكافحة المفترسات المتعمدة نفسها التي أفرغت {{link:yellowstone-wolves-reintroduction|يلوستون}} — تسميمًا ومحاصرةً ورميًا، نُفّذت بوصفها سياسة.

وبعد سبعة وثمانين عامًا، عاد حيوان واحد ماشيًا، وأكدت وكالة الحياة البرية في الولاية ذلك من سجل الطوق.

ثم أمضى أكثر من عام يتنقل بين كاليفورنيا وأوريغون، عابرًا ذهابًا وإيابًا، وهو لا يزال يبحث. وتجاوزت المسافة المسجلة الإجمالية ألف ميل.

## لماذا البيانات أهم من القصة {#the-data}

ثمة نسخة من هذا عاطفية بحتة — الذئب الوحيد، والرحلة الملحمية، والعودة إلى أرض مفقودة. وقد لقّبه الجمهور «جورني»، وحمل ذلك التأطير كثيرًا من التغطية.

وسبب القيمة العلمية للحالة مختلف.

فكل ما كان يُعرف تقريبًا عن تفرّق الذئاب قبل التطويق بالأقمار الصناعية جاء من استعادات عارضة: ذئب يُرمى أو يُوجد ميتًا بعيدًا عن موضع تعليمه، فيعطي نقطة منشأ ونقطة نهاية ولا شيء بينهما. وكانت المسافات تقديرات دنيا بخط مستقيم.

أما طوق OR-7 فأنتج المنتصف. أين ذهب، وبأي ترتيب، وبأي سرعة، وأين مكث، وأين ارتد. فأظهر البنية الفعلية للتفرّق — أنه تكراري استكشافي لا اتجاهي، وأن الذئب قد يقطع أضعاف المسافة المستقيمة وهو يبحث عن موضع يتوقف فيه.

وهي القفزة نفسها التي أنتجتها أجهزة الأقمار الصناعية لـ{{link:great-white-migration|القروش البيضاء}} والمصائد الكاميرية للأنواع البرية النادرة في {{link:camera-trap-science|المصيدة الكاميرية وما أرتنا إياه}}: فالأداة التي تواصل التسجيل حين لا يراقب أحد تحوّل فئة من السلوك من استنتاج إلى بيانات.

## ما الذي وجده {#the-pack}

لا تنتهي القصة بالعبور، وإن انتهت عنده أغلب التغطيات.

ففي 2014، في جنوب غرب أوريغون، وجد OR-7 شريكة — أنثى مجهولة الأصل يبدو أنها تفرقت هي الأخرى. فاستقرا وتكاثرا وعُرفا بقطيع روغ.

وتلك هي الخاتمة الفعلية لواقعة تفرّق: لا المسافة، بل التأسيس. حيوانان غير قريبين غادر كل منهما بيته، والتقيا في مكان لم يبدأ منه أي منهما، وأنتجا قطيعًا لم يكن موجودًا من قبل.

وواصل التكاثر في السنوات التالية وعاش إلى عمر يُعد كبيرًا لذئب بري. وتوقف رصده قرابة 2019–2020، وقد عمّر طويلًا بعد نفاد بطارية طوقه.

## الأرقام التي لم تكن متاحة من قبل {#numbers}

يجدر التوقف عند ما صار قابلًا للقياس فجأة.

فقبل التطويق، كانت أسئلة أساسية عن التفرّق بلا إجابات: كم يومًا يستغرق؟ وكم كيلومترًا يُقطع في اليوم الواحد؟ وهل يتحرك المتفرق ليلًا أم نهارًا؟ وهل يتوقف مددًا طويلة أم يواصل؟ وكيف يتعامل مع الطرق السريعة والأنهار والمستوطنات؟

وقد أجاب سجل OR-7 عن هذه كلها لفرد واحد على الأقل. وأظهر متفرقًا يتحرك على دفعات، ويمكث أحيانًا أسابيع في منطقة قبل أن يستأنف، ويتجنب الأراضي المشغولة تجنبًا نشطًا، ويعبر العوائق البشرية في مواضع بعينها لا عشوائيًا.

وفرد واحد ليس عينة. لكن فردًا واحدًا موثّقًا توثيقًا كاملًا يمنح الباحثين نموذجًا يختبرون عليه الأفراد التاليين — وقد تبعته ذئاب مطوّقة أخرى، فصار بالإمكان المقارنة.

## ماذا برهن {#significance}

أمران، كلاهما عملي.

الأول أن إعادة استيطان الذئاب لغرب الولايات المتحدة لم تكن لتُحدَّ باستعداد الحيوانات للتنقل. فبتوافر موئل غير مشغول وفرائس، ستجده الذئاب بنفسها، عبر مسافات تجعل إعادة التوطين المتعمدة غير ضرورية في بعض المواضع. وكان OR-7 برهان المبدأ، وقد تبعت ذئاب أخرى منذئذ مسارات مشابهة.

والثاني أن القيد ليس المسافة بل ما يقع على الطريق. فالذئب المتفرق يعبر طرقًا سريعة ومزارع ووحدات صيد وخطوط ولايات بحمايات قانونية مختلفة على كل جانب. والرحلة قابلة للنجاة أو لا بحسب القرارات البشرية على المسار كليًا تقريبًا — وهي مشكلة الحدود نفسها التي تحكم {{link:wolf-832f|موت 832F خارج يلوستون}} و{{link:cecil-the-lion|موت سيسيل خارج هوانغي}}.

مشى أكثر من ألف ميل، والشيء الوحيد الذي كان يمكن أن يوقفه هو إنسان.
`,
  },
};
