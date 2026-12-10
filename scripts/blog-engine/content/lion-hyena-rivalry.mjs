/**
 * Lions and spotted hyenas.
 *
 * SOURCING NOTE: strong. Kruuk's Serengeti/Ngorongoro work and Holekamp's
 * decades at the Mara established the central correction — that hyenas are
 * primarily hunters and lions frequently the thieves — and it has held up
 * across sites. The popular framing is almost exactly backwards.
 */

export default {
  key: "lion-hyena-rivalry",
  publishedAt: "2026-05-16",
  category: "predators",
  tags: ["lion", "hyena", "kenya", "tanzania", "africa", "predation", "wildlife-myths"],
  imageQueries: [
    "spotted hyena Crocuta crocuta Africa",
    "spotted hyena clan Masai Mara",
    "hyena and lion savannah",
  ],

  sources: [
    { title: "Kruuk, H. (1972) — The Spotted Hyena: A Study of Predation and Social Behavior", publisher: "University of Chicago Press", note: "Foundational work establishing that spotted hyenas hunt most of their own food, and that lions frequently scavenge from them." },
    { title: "Holekamp, K.E. et al. — Masai Mara Hyena Project, long-term research on spotted hyena social behaviour and cognition", publisher: "Michigan State University", note: "Decades of individual-based data on clan structure, rank inheritance and competition with lions." },
    { title: "Höner, O.P. et al. — studies of hyena clan dynamics and prey availability in the Ngorongoro Crater", publisher: "Leibniz Institute for Zoo and Wildlife Research", note: "Long-term demographic and foraging data." },
    { title: "Packer, C. & Pusey, A. — Serengeti lion research on interspecific competition and kleptoparasitism", publisher: "University of Minnesota Lion Research Center", note: "Lion side of the competitive relationship." },
  ],

  en: {
    title: "Lions and Hyenas: The Longest Rivalry on the Savannah",
    slug: "lions-vs-hyenas",
    imageAlt: "A spotted hyena standing alert on open grassland in East Africa",
    excerpt:
      "Everyone knows the story: lions hunt, hyenas scavenge, hyenas steal. Decades of field research found the relationship is close to the reverse — and the real dynamic is governed by a ratio.",
    seoTitle: "Lions vs Hyenas: What Field Research Actually Found",
    seoDescription:
      "Spotted hyenas hunt most of their own food and lions frequently steal it. How the real lion–hyena relationship works, and the numbers that decide who wins.",
    ogTitle: "Lions and Hyenas: The Longest Rivalry on the Savannah",
    ogDescription:
      "The scavenger reputation is backwards, and the outcome of every confrontation comes down to arithmetic.",
    keywords: ["lions vs hyenas", "do hyenas scavenge", "spotted hyena hunting", "hyena lion competition", "hyena social structure"],
    keyTakeaways: [
      "Spotted hyenas are primarily hunters, killing the majority of what they eat — in some studies the great majority.",
      "Lions scavenge from hyenas frequently, and at some sites lions obtain a substantial share of their food this way.",
      "The outcome of a confrontation is decided mainly by numbers: hyenas generally need roughly a four-to-one advantage to displace lions from a carcass.",
      "The presence of a single adult male lion changes the arithmetic completely, because a male can kill hyenas outright.",
      "Lions kill hyenas without eating them — interference competition aimed at removing a competitor rather than gaining a meal.",
      "Spotted hyena society is matriarchal: females are dominant and larger, and rank is inherited from the mother.",
    ],
    faq: [
      {
        question: "Do hyenas really scavenge more than they hunt?",
        answer:
          "No — that is the central misconception. Spotted hyenas hunt most of their own food. The proportion varies by site and season, but across long-term studies hyenas kill the majority of what they consume, and in some populations the figure is very high. They are efficient cursorial hunters that run prey down over distance.",
      },
      {
        question: "Do lions steal from hyenas?",
        answer:
          "Frequently. Lions are powerful kleptoparasites and will readily take over a hyena kill. In some ecosystems — the Ngorongoro Crater being the classic documented case — lions obtain a large share of their food by displacing hyenas from carcasses the hyenas caught themselves.",
      },
      {
        question: "Who wins in a fight between lions and hyenas?",
        answer:
          "It depends almost entirely on numbers and on whether a male lion is present. Hyenas typically need something in the region of a four-to-one numerical advantage to drive lionesses off a kill. A single adult male lion can hold a carcass against a large clan, because he is capable of killing hyenas rather than merely fending them off.",
      },
      {
        question: "Why do lions kill hyenas without eating them?",
        answer:
          "This is interference competition. The two species compete for the same prey and steal from each other constantly, so removing a competitor has value independent of any meal. Lions also kill hyena cubs at dens, and hyenas kill lion cubs when they find them unguarded.",
      },
    ],
    markdown: `The popular version of this relationship is compact and almost entirely wrong.

In it, lions are noble hunters and hyenas are cowardly scavengers who wait at the edges and steal what they did not earn. It is the version most people absorbed young, and it has proved remarkably durable against fifty years of contrary evidence.

The field research says something close to the opposite. Spotted hyenas hunt most of their own food. And lions steal from hyenas at least as often as the reverse — in some places, considerably more often.

## What the early research found {#kruuk}

The correction dates back to work published in the early 1970s, based on extended observation in the Serengeti and the Ngorongoro Crater.

Watching hyenas continuously, including at night when most hunting happens, produced a picture that contradicted the assumption almost completely. Hyenas were not waiting for scraps. They were coursing prey — running animals down over long distances, working in groups, and killing.

The Ngorongoro Crater provided the sharpest illustration. In that closed system, lions obtained a substantial share of their food by taking carcasses from hyenas that had made the kill. The scavenger in that ecosystem, by the numbers, was the lion.

The reason the misconception persisted has a mundane explanation: daylight. Tourists, film crews and early researchers observed during the day, when hyenas are often resting near kills made hours earlier and lions are visible and photogenic. A hyena standing near a carcass at ten in the morning looks like a thief. Frequently it is the animal that killed it.

## Hunters built differently {#hunters}

Hyenas hunt in a way that is unlike the big cats, which is part of why it was misread.

Lions are ambush predators. They rely on cover, get close, and generate an enormous burst of power over a short distance. A lion hunt is a stalk followed by a sprint, and it usually fails if the sprint runs long.

Spotted hyenas are endurance hunters. They select a target and run it down over distance, using stamina rather than concealment. A hyena chase can continue for kilometres. This is closer to how {{link:african-wild-dog|African wild dogs}} hunt than to how any cat does, and it produces a very different kind of kill: prey exhausted rather than ambushed.

They are also physically formidable in a specific way. Hyena jaws and teeth are adapted to process bone, which means they extract nutrition from carcasses that other predators abandon — and it means a hyena bite is genuinely dangerous to a lion.

## The ratio {#the-ratio}

The most useful single fact about lion–hyena confrontations is that they are governed by arithmetic.

Across sites, researchers have found that hyenas need a substantial numerical advantage — roughly four to one is the figure most often cited — to displace lionesses from a carcass. Below that, the hyenas mob, harass, and generally lose. Above it, they can drive lions off.

This is why these encounters look chaotic but are actually being continuously assessed by both sides. Hyenas counting, in effect, and deciding whether to commit.

And then there is the variable that overrides everything: an adult male lion.

A male is substantially heavier than a lioness and heavier still than any hyena, and he can kill a hyena outright rather than merely driving it away. A single male can hold a carcass against a clan that would have displaced a group of lionesses without difficulty. The presence or absence of one male changes the outcome more than a dozen hyenas do — which is one of the more concrete illustrations of why {{link:lion-coalitions-explained|male lion coalitions matter so much}} to a pride's food security.

## Killing without eating {#interference}

The relationship includes behaviour that is not about food at all.

Lions kill hyenas and leave them. They kill hyena cubs at dens. Hyenas, given the opportunity, kill lion cubs.

Biologists call this interference competition: the removal of a competitor as an end in itself. Because the two species overlap almost completely in prey and steal from each other continuously, a dead rival has value even when it is not a meal. Over a lion's lifetime, fewer hyenas in the territory means more retained kills.

It is worth noting that this is not the mutual hatred the storytelling suggests. It is competition between two large predators with nearly identical requirements, which is the condition under which interspecific killing is most common everywhere.

## The society nobody expects {#society}

Spotted hyena social structure is one of the more unusual arrangements among mammals, and it deserves its own treatment.

Clans are matriarchal. Females are dominant over all males, and are larger — an inversion of the usual mammalian pattern. Rank is inherited maternally: a cub acquires a position in the hierarchy just below its mother, and that position substantially determines its lifetime access to food and its reproductive success.

Males disperse from their natal clan and enter new ones at the bottom of the hierarchy, below every female and below the resident males who arrived before them. A male's rank is largely a function of how long he has been present.

The cognitive demands of this are considerable, and it is one reason hyenas have become a subject of interest in animal-cognition research. Living in a clan that may number dozens, with a rank structure that has to be tracked across individuals and inherited relationships, requires keeping a great deal of social information in order. That case is developed further in {{link:hyena-matriarchy|the matriarchy that outsmarts lions}}.

## Why the myth is worth correcting {#why-correct}

This is not pedantry about an animal's reputation.

Hyenas are persecuted across much of their range, and the "cowardly scavenger" framing contributes directly to that. An animal understood as a thief attracts less protection than one understood as a highly successful endurance hunter with a complex society — even though the second description is the accurate one.

It also distorts how the ecosystem is understood. If you believe hyenas eat lion leftovers, you will underestimate their effect on prey populations and misattribute kills. Managers working from that assumption are working from a wrong model.

The pattern is a familiar one in this field: a vivid story, absorbed early, that survives despite the evidence. It is the same problem as {{link:alpha-wolf-myth|the alpha wolf}}, {{link:black-panther-explained|the black panther that is not a species}}, and {{link:komodo-dragon-venom|the Komodo dragon's imaginary septic bite}} — cases where the correction is decades old and the original claim is still in circulation.

The savannah's most successful predator, measured by kills per unit effort, is frequently not the one on the poster.
`,
  },

  ar: {
    title: "الأسود والضباع: أطول تنافس في السافانا",
    slug: "lions-vs-hyenas",
    imageAlt: "ضبع مرقط يقف متيقظًا في أرض عشبية مفتوحة في شرق أفريقيا",
    excerpt:
      "الجميع يعرف الحكاية: الأسود تصطاد، والضباع تنبش وتسرق. لكن عقودًا من البحث الميداني وجدت أن العلاقة أقرب إلى العكس — وأن الديناميكية الحقيقية تحكمها نسبة عددية.",
    seoTitle: "الأسود ضد الضباع: ما وجده البحث الميداني فعلًا",
    seoDescription:
      "تصطاد الضباع المرقطة معظم غذائها والأسود كثيرًا ما تسرقه. كيف تعمل العلاقة الحقيقية بين الأسود والضباع، والأرقام التي تحسم من ينتصر.",
    ogTitle: "الأسود والضباع: أطول تنافس في السافانا",
    ogDescription: "سمعة النبش مقلوبة، ونتيجة كل مواجهة تتوقف على الحساب.",
    keywords: ["الأسود ضد الضباع", "هل تنبش الضباع", "صيد الضبع المرقط", "تنافس الضباع والأسود", "البنية الاجتماعية للضباع"],
    keyTakeaways: [
      "الضباع المرقطة صيّادة في المقام الأول، تقتل معظم ما تأكله — والأغلبية الساحقة منه في بعض الدراسات.",
      "تسرق الأسود من الضباع كثيرًا، وفي بعض المواقع تحصل الأسود على حصة كبيرة من غذائها بهذه الطريقة.",
      "تحسم نتيجة المواجهة أساسًا الأعدادُ: إذ تحتاج الضباع عمومًا إلى تفوق بنحو أربعة إلى واحد لإزاحة الأسود عن جثة.",
      "وجود ذكر أسد بالغ واحد يقلب الحساب تمامًا، لأن الذكر قادر على قتل الضباع لا مجرد ردّها.",
      "تقتل الأسود الضباع دون أن تأكلها — تنافس تعطيلي يهدف إلى إزالة منافس لا إلى كسب وجبة.",
      "مجتمع الضبع المرقط أمومي: الإناث مهيمنة وأكبر حجمًا، والرتبة تُورَّث عن الأم.",
    ],
    faq: [
      {
        question: "هل تنبش الضباع أكثر مما تصطاد فعلًا؟",
        answer:
          "لا — وهذا هو سوء الفهم المركزي. فالضباع المرقطة تصطاد معظم غذائها. وتتباين النسبة بحسب الموقع والموسم، لكن الضباع عبر الدراسات طويلة الأمد تقتل أغلب ما تستهلكه، والرقم مرتفع جدًا في بعض المجتمعات. وهي صيّادة عدّاءة كفؤة تُنهك فرائسها على مسافات طويلة.",
      },
      {
        question: "هل تسرق الأسود من الضباع؟",
        answer:
          "كثيرًا. فالأسود طفيليات سرقة قوية وتستولي بسهولة على فريسة ضبع. وفي بعض المنظومات — وفوهة نغورونغورو الحالة الكلاسيكية الموثقة — تحصل الأسود على حصة كبيرة من غذائها بإزاحة الضباع عن جثث اصطادتها الضباع بنفسها.",
      },
      {
        question: "من ينتصر في قتال بين الأسود والضباع؟",
        answer:
          "يتوقف الأمر كليًا تقريبًا على الأعداد وعلى وجود ذكر أسد من عدمه. فالضباع تحتاج عادةً إلى تفوق عددي بنحو أربعة إلى واحد لدفع اللبؤات عن فريسة. أما ذكر أسد بالغ واحد فيستطيع الاحتفاظ بجثة في وجه عشيرة كبيرة، لأنه قادر على قتل الضباع لا مجرد صدّها.",
      },
      {
        question: "لماذا تقتل الأسود الضباع دون أن تأكلها؟",
        answer:
          "هذا تنافس تعطيلي. فالنوعان يتنافسان على الفرائس نفسها ويسرق أحدهما من الآخر باستمرار، فتكون لإزالة منافس قيمة مستقلة عن أي وجبة. كما تقتل الأسود أشبال الضباع عند الأوجرة، وتقتل الضباع أشبال الأسود متى وجدتها بلا حراسة.",
      },
    ],
    markdown: `النسخة الشائعة من هذه العلاقة موجزة وخاطئة كليًا تقريبًا.

ففيها تكون الأسود صيّادة نبيلة والضباع نابشة جبانة تنتظر عند الأطراف وتسرق ما لم تكسبه. وهي النسخة التي استوعبها أغلب الناس صغارًا، وقد أثبتت متانة لافتة في وجه خمسين عامًا من الأدلة المضادة.

ويقول البحث الميداني شيئًا قريبًا من العكس. فالضباع المرقطة تصطاد معظم غذائها. والأسود تسرق من الضباع بقدر ما يحدث العكس على الأقل — وفي بعض المواضع أكثر بكثير.

## ما وجدته الأبحاث المبكرة {#kruuk}

يعود التصحيح إلى عمل نُشر مطلع سبعينيات القرن الماضي، استنادًا إلى رصد ممتد في سيرينغيتي وفوهة نغورونغورو.

فمراقبة الضباع باستمرار، بما في ذلك ليلًا حيث يقع أغلب الصيد، أنتجت صورة ناقضت الافتراض نقضًا شبه تام. فلم تكن الضباع تنتظر الفتات، بل كانت تعدو خلف الفرائس — تُنهك الحيوانات على مسافات طويلة، وتعمل في مجموعات، وتقتل.

وقدّمت فوهة نغورونغورو أوضح توضيح. ففي ذلك النظام المغلق، حصلت الأسود على حصة كبيرة من غذائها بأخذ جثث من ضباع كانت هي من قتلها. فالنابش في تلك المنظومة، بالأرقام، كان الأسد.

ولسبب استمرار سوء الفهم تفسير عادي: ضوء النهار. فالسياح وأطقم التصوير والباحثون الأوائل كانوا يرصدون نهارًا، حين تكون الضباع مستريحة غالبًا قرب فرائس قتلتها قبل ساعات وتكون الأسود ظاهرة وفوتوغرافية. والضبع الواقف قرب جثة في العاشرة صباحًا يبدو لصًا. وهو كثيرًا الحيوان الذي قتلها.

## صيّادون بتصميم مختلف {#hunters}

تصطاد الضباع بطريقة تختلف عن القطط الكبرى، وهذا جزء من سبب إساءة قراءتها.

فالأسود مفترسات كمين. تعتمد على الغطاء، وتقترب، وتولّد اندفاعة قوة هائلة عبر مسافة قصيرة. فصيد الأسد تسلل يتلوه عدو، وهو يفشل عادةً إن طال العدو.

أما الضباع المرقطة فصيّادة تحمّل. تختار هدفًا وتُنهكه عبر المسافة، مستخدمةً القدرة على الاحتمال لا التخفي. وقد تمتد مطاردة الضبع كيلومترات. وهذا أقرب إلى طريقة صيد {{link:african-wild-dog|الكلاب البرية الأفريقية}} منه إلى أي قط، وينتج نوعًا مختلفًا جدًا من القتل: فريسة منهكة لا فريسة مكمونة.

وهي كذلك هائلة بدنيًا على نحو محدد. فأفكاك الضباع وأسنانها مكيّفة لمعالجة العظم، ما يعني أنها تستخرج غذاءً من جثث تهجرها مفترسات أخرى — ويعني أن عضة الضبع خطر حقيقي على أسد.

## النسبة {#the-ratio}

أنفع حقيقة منفردة عن مواجهات الأسود والضباع أنها محكومة بالحساب.

فقد وجد الباحثون عبر المواقع أن الضباع تحتاج تفوقًا عدديًا كبيرًا — والرقم الأكثر استشهادًا نحو أربعة إلى واحد — لإزاحة اللبؤات عن جثة. ودون ذلك تتجمهر الضباع وتضايق وتخسر عمومًا. وفوق ذلك تستطيع دفع الأسود.

ولهذا تبدو هذه المواجهات فوضوية بينما يقيّمها الطرفان في الحقيقة تقييمًا مستمرًا. فالضباع تعدّ، عمليًا، وتقرر هل تُقدم.

ثم يأتي المتغير الذي يتجاوز كل شيء: ذكر أسد بالغ.

فالذكر أثقل بكثير من اللبؤة وأثقل من أي ضبع، وهو يستطيع قتل ضبع لا مجرد طرده. وذكر واحد يستطيع الاحتفاظ بجثة في وجه عشيرة كانت لتزيح مجموعة لبؤات دون عناء. فوجود ذكر واحد أو غيابه يغيّر النتيجة أكثر مما يغيّرها اثنا عشر ضبعًا — وهو من أوضح التوضيحات العملية لسبب أهمية {{link:lion-coalitions-explained|تحالفات ذكور الأسود}} لأمن القطيع الغذائي.

## القتل دون أكل {#interference}

تتضمن العلاقة سلوكًا لا يتعلق بالغذاء إطلاقًا.

فالأسود تقتل الضباع وتتركها. وتقتل أشبال الضباع عند الأوجرة. والضباع، متى سنحت الفرصة، تقتل أشبال الأسود.

ويسمي علماء الأحياء هذا تنافسًا تعطيليًا: إزالة منافس غايةً في ذاتها. ولأن النوعين يتداخلان تداخلًا شبه تام في الفرائس ويسرق أحدهما من الآخر باستمرار، تكون للمنافس الميت قيمة حتى حين لا يكون وجبة. وعلى مدى عمر أسد، يعني عدد ضباع أقل في الأرض عددًا أكبر من الفرائس المحتفظ بها.

ويجدر التنبيه إلى أن هذه ليست الكراهية المتبادلة التي يوحي بها السرد، بل تنافس بين مفترسين كبيرين بمتطلبات متطابقة تقريبًا، وهو الشرط الذي يكون فيه القتل بين الأنواع أكثر شيوعًا في كل مكان.

## المجتمع الذي لا يتوقعه أحد {#society}

بنية الضبع المرقط الاجتماعية من أغرب الترتيبات بين الثدييات، وتستحق معالجة خاصة.

فالعشائر أمومية. والإناث مهيمنة على كل الذكور، وأكبر حجمًا — وهو انقلاب للنمط الثديي المعتاد. والرتبة تُورَّث أموميًا: إذ يكتسب الشبل موقعًا في التراتب أسفل أمه مباشرة، ويحدد ذلك الموقع إلى حد بعيد وصوله إلى الغذاء ونجاحه التكاثري طوال حياته.

ويتفرق الذكور من عشيرتهم الأصلية ويدخلون عشائر جديدة في أسفل التراتب، دون كل أنثى ودون الذكور المقيمين الذين وصلوا قبلهم. ورتبة الذكر دالة في معظمها على مدة حضوره.

والمتطلبات الإدراكية لهذا كبيرة، وهي سبب من أسباب صيرورة الضباع موضوعًا مهمًا في أبحاث إدراك الحيوان. فالعيش في عشيرة قد تبلغ العشرات، ببنية رتب يجب تتبعها عبر الأفراد والعلاقات الموروثة، يتطلب حفظ قدر كبير من المعلومات الاجتماعية منظمًا. وتُبسط تلك الحالة أكثر في {{link:hyena-matriarchy|الأمومية التي تتفوق على الأسود}}.

## لماذا تستحق الخرافة التصحيح {#why-correct}

ليست هذه مماحكة حول سمعة حيوان.

فالضباع تُضطهد في كثير من مداها، وتأطير «النابش الجبان» يسهم في ذلك مباشرة. فالحيوان المفهوم لصًا ينال حماية أقل من الحيوان المفهوم صيّادَ تحمّل بالغ النجاح بمجتمع معقد — مع أن الوصف الثاني هو الدقيق.

وهو يشوّه كذلك فهم المنظومة. فإن اعتقدت أن الضباع تأكل فضلات الأسود، فستقلل من تقدير أثرها في مجتمعات الفرائس وتنسب الفرائس إلى غير أصحابها. والمديرون الذين يعملون بذلك الافتراض يعملون بنموذج خاطئ.

والنمط مألوف في هذا الحقل: قصة حية، استُوعبت مبكرًا، تنجو رغم الأدلة. وهي المشكلة نفسها في {{link:alpha-wolf-myth|ذئب الألفا}}، و{{link:black-panther-explained|النمر الأسود الذي ليس نوعًا}}، و{{link:komodo-dragon-venom|العضة الإنتانية المتخيَّلة لتنين كومودو}} — حالات صار التصحيح فيها عمره عقود ولا يزال الادعاء الأصلي متداولًا.

فأنجح مفترسات السافانا، بمقياس الفرائس لكل وحدة جهد، ليس في الغالب من على الملصق.
`,
  },
};
