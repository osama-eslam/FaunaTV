/**
 * The Tsavo man-eaters.
 *
 * SOURCING NOTE: the highest-sourceability topic in the entire selection. Both
 * lions are physical specimens in the Field Museum, and two independent lines
 * of laboratory evidence — stable isotope analysis of bone collagen and hair
 * (Yeakel et al. 2009, PNAS) and dental microwear analysis (DeSantis &
 * Patterson 2017, Scientific Reports) — have been applied to them. This is one
 * of very few famous wildlife stories where the popular figure can be checked
 * against measurement rather than argued about.
 */

export default {
  key: "tsavo-man-eaters",
  publishedAt: "2026-12-03",
  category: "famous-animals",
  tags: ["lion", "kenya", "africa", "man-eaters", "history", "field-research"],
  imageQueries: [
    "Tsavo lions Field Museum",
    "Tsavo maneless lion Kenya",
    "Panthera leo Tsavo East National Park",
  ],

  sources: [
    { title: "Yeakel, J.D. et al. (2009) — 'Cooperation and individuality among man-eating lions', PNAS 106(45)", publisher: "Proceedings of the National Academy of Sciences", url: "https://www.pnas.org/doi/10.1073/pnas.0905309106", note: "Stable isotope analysis of bone collagen and hair; estimated roughly 35 humans consumed between the two lions." },
    { title: "DeSantis, L.R.G. & Patterson, B.D. (2017) — 'Dietary behaviour of man-eating lions as revealed by dental microwear textures', Scientific Reports 7", publisher: "Nature Portfolio", url: "https://www.nature.com/articles/s41598-017-00948-5", note: "Microwear evidence that the lions were not desperate bone-crushers; consistent with dental disease driving prey choice." },
    { title: "Patterson, J.H. (1907) — The Man-Eaters of Tsavo", publisher: "Macmillan", note: "The hunter's own account and the origin of the widely repeated 135 figure." },
    { title: "Field Museum of Natural History — Tsavo lion specimens and associated research", publisher: "Field Museum, Chicago", url: "https://www.fieldmuseum.org/", note: "Holds both skins and skulls, acquired from Patterson in 1924." },
  ],

  en: {
    title: "The Tsavo Man-Eaters: What Science Found in the Teeth of Two Lions",
    slug: "tsavo-man-eaters-truth",
    imageAlt: "A maneless male lion standing in dry scrubland in Tsavo, Kenya",
    excerpt:
      "In 1898 two lions stopped the construction of a railway in Kenya. A century later, chemists and dental specialists examined their remains and produced something almost no famous wildlife story has: a number that can actually be checked.",
    seoTitle: "The Tsavo Man-Eaters: The Real Number, From Isotope Analysis",
    seoDescription:
      "Two lions halted the Uganda Railway in 1898. Isotope and dental studies of their remains show they ate roughly 35 people — not the 135 their killer claimed.",
    ogTitle: "The Tsavo Man-Eaters: What the Science Actually Found",
    ogDescription:
      "Bone chemistry, dental microwear, and two lions still held in a Chicago museum.",
    keywords: ["tsavo man eaters", "tsavo lions", "man eating lions kenya", "ghost and the darkness", "maneless lions"],
    keyTakeaways: [
      "Two male lions killed railway workers at Tsavo, Kenya, over roughly nine months in 1898, halting bridge construction.",
      "Lt. Col. John Patterson, who shot them, later claimed 135 victims; the railway company's own contemporary figure was 28.",
      "Isotope analysis published in 2009 estimated the two lions together consumed about 35 people — closer to the company's figure than the hunter's.",
      "One lion had severe dental disease, including a damaged lower canine with root infection, which plausibly pushed it toward softer prey.",
      "Dental microwear analysis in 2017 found the lions were not starving bone-crushers, contradicting the assumption that desperation alone explains man-eating.",
      "Both lions are preserved at the Field Museum in Chicago, which is why any of this could be tested at all.",
    ],
    faq: [
      {
        question: "How many people did the Tsavo lions actually kill?",
        answer:
          "The best available estimate is that they consumed roughly 35 people between them, based on 2009 stable isotope analysis of their bone collagen and hair. Patterson's book claimed 135; the Uganda Railway's contemporary records said 28. Note the important distinction: isotopes measure what the lions ate, not what they killed, so the number of deaths could be somewhat higher than the number consumed.",
      },
      {
        question: "Why did the Tsavo lions become man-eaters?",
        answer:
          "The most strongly supported factor is dental disease. One of the two had a badly damaged lower canine with an infected root, an injury that makes subduing large struggling prey like buffalo extremely painful. Contributing conditions included a rinderpest epidemic that had reduced wild prey across East Africa, and the presence of a large, poorly protected labour camp.",
      },
      {
        question: "Why did the Tsavo lions have no manes?",
        answer:
          "Male lions in the Tsavo region typically have very sparse manes or none at all. This is a regional characteristic rather than anything unusual about these two animals, and is generally linked to the hot, dry, thorn-scrub environment.",
      },
      {
        question: "Where are the Tsavo lions now?",
        answer:
          "At the Field Museum of Natural History in Chicago. Patterson sold the skins and skulls to the museum in 1924, and they had been used as floor rugs in the intervening years. Their survival as physical specimens is the only reason modern laboratory analysis was possible.",
      },
    ],
    markdown: `In March 1898, work began on a railway bridge over the Tsavo River in what was then British East Africa. Within months the project had stopped — not for want of money or materials, but because two lions were taking workers out of their tents at night, and the workforce refused to stay.

It is among the most retold animal stories in the world. It is also, unusually, one that can be checked. Both lions still exist, in a museum in Chicago, and over the past two decades scientists have run their remains through analyses that Patterson could not have imagined.

The results do not match the story he told.

## Three numbers {#three-numbers}

The Tsavo case is really an argument between three figures.

**135.** This is the number Lieutenant Colonel John Henry Patterson, the engineer who eventually shot both lions, gave in his 1907 book *The Man-Eaters of Tsavo*. It is the number that entered popular culture and the number most people still repeat.

**28.** This is the figure recorded at the time by the Uganda Railway, the company employing the workers. It counts its own dead — people it was accountable for, whose absence had administrative consequences.

**About 35.** This is the estimate published in 2009 in the *Proceedings of the National Academy of Sciences*, derived not from testimony but from chemistry.

The gap between the first and the other two is the interesting part, and it has an ordinary explanation: Patterson wrote a bestseller nine years after the events, and the number of victims was the book's central claim.

## How you weigh a lion's diet a century later {#isotopes}

The 2009 study worked on a principle that sounds improbable until you see it stated plainly: an animal's tissues are built from its food, and different foods carry measurably different chemical signatures.

Carbon isotope ratios distinguish between animals that fed on grasses and animals that fed on trees and shrubs, because those two plant groups fix carbon differently. Nitrogen isotope ratios rise with each step up a food chain. Humans in this region, eating a grain-based diet, sat at a distinguishable position from Tsavo's wild herbivores.

Crucially, different tissues record different windows of time. Bone collagen turns over slowly and averages years of diet. Hair grows continuously and preserves a record of the final months of life. So the researchers could compare the lions' long-term diet with what they were eating at the end.

Running those signatures against the amount of tissue a lion needs to sustain itself, the study estimated that the two lions together consumed on the order of 35 people. The distribution was strikingly uneven: one lion accounted for the large majority, roughly two-thirds, while the other ate substantially fewer humans and continued taking wild prey throughout.

That asymmetry is the finding that gets lost in retellings. These were not two identical monsters. They were two individuals with different behaviour, hunting together but not eating the same way — which is why the paper's title refers to *individuality*.

## The tooth {#the-tooth}

The obvious next question is why either of them started.

The strongest physical evidence is in the skulls. One of the two lions had severe dental disease: a lower canine broken and abscessed at the root, with associated damage to the jaw. This is not a cosmetic problem for a lion. Killing large prey means clamping onto a struggling buffalo or zebra and holding on through violent resistance, with the entire load transmitted through exactly those teeth.

A lion with an infected canine root is a lion for whom that has become agonising. Softer, smaller, less resistant prey becomes not a preference but a necessity — and a sleeping human is, in purely mechanical terms, among the least demanding prey available anywhere in that landscape.

This same pattern appears again and again in the documented man-eater cases. {{link:champawat-tiger|The Champawat tigress}}, credited with more human deaths than any other big cat on record, was found after death to have broken canines on one side of her jaw. The connection between injury and man-eating is one of the few genuinely robust generalisations in this area, and it is explored across cases in {{link:man-eater-biology|why big cats become man-eaters}}.

## What the 2017 study ruled out {#microwear}

A reasonable objection to the injury explanation is that desperation might explain everything: perhaps these lions were simply starving, and a starving lion eats whatever it can.

That was tested directly in 2017, using dental microwear texture analysis — a technique that reads the microscopic scratch and pit patterns left on tooth enamel by the last meals of an animal's life.

Starving predators eat carcasses down to the bone. Bone leaves a distinctive, heavy, pitted wear signature. If the Tsavo lions had been at the edge of survival, scavenging everything available, their teeth should show it.

They did not. The microwear was consistent with animals eating soft tissue, not with animals grinding through skeletons. In fact the wear patterns resembled those of zoo lions on soft diets more than those of wild lions competing over carcasses.

The implication is specific and somewhat unsettling: the Tsavo lions were not starving wretches driven to a last resort. They had found a food source that was abundant, easy to subdue, and required none of the jaw strength their damaged mouths could no longer supply. Man-eating was, for them, the low-effort option.

## The conditions that made it possible {#conditions}

None of this happened in a vacuum.

The 1890s rinderpest panzootic had swept through East Africa, devastating both cattle and wild ungulates and thinning the prey base across enormous areas. At Tsavo specifically, the railway had assembled a large workforce living in temporary camps — thousands of people sleeping in tents and improvised shelters, in an environment where dense thorn scrub allowed a predator to approach within metres unseen.

Patterson's own account describes the difficulty of the terrain honestly. He spent months failing to kill the lions, building traps that did not work, and sitting up night after night. The eventual shootings, in December 1898, took considerable persistence.

The wider pattern — a predator, a disrupted prey base, and a concentration of poorly protected humans at the boundary — is not a historical curiosity. It is the same structure that produces {{link:human-elephant-conflict|crop-raiding elephants}} and livestock predation at reserve edges today, and it is the reason conflict-mitigation work like {{link:maasai-lion-guardians|the Lion Guardians programme}} focuses on the boundary rather than on the animals.

## Why the specimens mattered more than the story {#specimens}

There is an accident at the heart of this case that deserves acknowledgement.

Patterson kept the skins. For twenty-five years they were floor rugs in his home, taking the damage floor rugs take. In 1924 he sold them, along with the skulls, to the Field Museum in Chicago, where taxidermists reconstructed the animals for display.

Had he not done that — had the skins been discarded, or the skulls lost — there would be nothing to analyse, and the Tsavo story would be exactly what the Mapogo story still is: a vivid account with an unverifiable number attached, discussed forever without resolution. Compare {{link:mapogo-lions|the Mapogo coalition}}, where no physical specimen and no dataset exist, and the famous figure therefore cannot be tested at all.

The difference between those two cases is not that one is better documented in the popular sense. It is that one left evidence in a drawer.

## What the honest version is {#the-honest-version}

Two male lions, both maneless as Tsavo lions typically are, one of them carrying a painful and disabling dental injury, operated for roughly nine months in 1898 against a large and vulnerable human workforce in a landscape where wild prey had been reduced by disease. Between them they ate something on the order of 35 people, unevenly, with one animal responsible for most of it. They were shot in December 1898. Their remains are in Chicago, and have been examined twice by methods that did not exist when they died.

That is a smaller story than 135 victims. It is also a far more interesting one, because every element of it is a finding rather than a claim — and because it says something true about why predators occasionally turn to us, which the inflated version does not.
`,
  },

  ar: {
    title: "آكلا البشر في تسافو: ما وجده العلم في أنياب أسدين",
    slug: "tsavo-man-eaters-truth",
    imageAlt: "أسد ذكر بلا لبدة يقف في أرض شجيرية جافة في تسافو بكينيا",
    excerpt:
      "في عام 1898 أوقف أسدان بناء سكة حديد في كينيا. وبعد قرن، فحص كيميائيون ومختصون في الأسنان رفاتهما فأنتجوا ما لا تكاد تملكه أي قصة حياة برية مشهورة: رقمًا يمكن التحقق منه فعلًا.",
    seoTitle: "آكلا البشر في تسافو: الرقم الحقيقي من تحليل النظائر",
    seoDescription:
      "أوقف أسدان سكة حديد أوغندا عام 1898. وتُظهر دراسات النظائر والأسنان لرفاتهما أنهما التهما نحو 35 شخصًا لا 135 كما زعم قاتلهما.",
    ogTitle: "آكلا البشر في تسافو: ما وجده العلم فعلًا",
    ogDescription: "كيمياء العظام، وتآكل مجهري في المينا، وأسدان لا يزالان محفوظين في متحف بشيكاغو.",
    keywords: ["آكلا البشر تسافو", "أسود تسافو", "أسود آكلة للبشر كينيا", "الأسود بلا لبدة", "تاريخ الحياة البرية"],
    keyTakeaways: [
      "قتل أسدان ذكران عمالًا في سكة حديد تسافو بكينيا على مدى نحو تسعة أشهر عام 1898، فأوقفا بناء الجسر.",
      "زعم المقدم جون باترسون، الذي أرداهما، أن الضحايا 135؛ بينما كان الرقم المعاصر لشركة السكة الحديدية 28.",
      "قدّر تحليل النظائر المنشور عام 2009 أن الأسدين معًا التهما نحو 35 شخصًا، وهو أقرب إلى رقم الشركة منه إلى رقم الصياد.",
      "كان أحد الأسدين مصابًا بمرض حاد في الأسنان، شمل نابًا سفليًا متضررًا مع التهاب في جذره، وهو ما دفعه على الأرجح نحو فرائس أطرى.",
      "وجد تحليل التآكل المجهري للأسنان عام 2017 أن الأسدين لم يكونا جائعين يسحقان العظام، بما يناقض افتراض أن اليأس وحده يفسر أكل البشر.",
      "الأسدان محفوظان في متحف فيلد بشيكاغو، ولهذا وحده أمكن اختبار أي من ذلك أصلًا.",
    ],
    faq: [
      {
        question: "كم شخصًا قتل أسدا تسافو فعلًا؟",
        answer:
          "أفضل تقدير متاح أنهما التهما معًا نحو 35 شخصًا، استنادًا إلى تحليل النظائر المستقرة عام 2009 لكولاجين عظامهما وشعرهما. وزعم كتاب باترسون 135، بينما سجلت وثائق سكة حديد أوغندا المعاصرة 28. ولننتبه إلى تمييز مهم: النظائر تقيس ما أكله الأسدان لا ما قتلاه، فقد يكون عدد الوفيات أعلى قليلًا من عدد من التُهموا.",
      },
      {
        question: "لماذا صار أسدا تسافو آكلين للبشر؟",
        answer:
          "أقوى العوامل سندًا هو مرض الأسنان. فقد كان لأحدهما ناب سفلي متضرر بشدة مع جذر ملتهب، وهي إصابة تجعل إخضاع فريسة كبيرة مقاومة كالجاموس مؤلمًا للغاية. ومن الظروف المساعدة وباء الطاعون البقري الذي كان قد قلّص الفرائس البرية عبر شرق أفريقيا، ووجود معسكر عمال كبير ضعيف الحماية.",
      },
      {
        question: "لماذا لم يكن لأسدي تسافو لبدة؟",
        answer:
          "ذكور الأسود في إقليم تسافو لها عادةً لبدة شديدة الخفة أو لا لبدة لها إطلاقًا. وهذه سمة إقليمية لا شيء غير عادي في هذين الحيوانين تحديدًا، وتُربط عمومًا ببيئة الشجيرات الشوكية الحارة الجافة.",
      },
      {
        question: "أين أسدا تسافو الآن؟",
        answer:
          "في متحف فيلد للتاريخ الطبيعي بشيكاغو. باع باترسون الجلدين والجمجمتين للمتحف عام 1924، وكانا قبل ذلك يُستخدمان سجادًا أرضيًا. وبقاؤهما عينتين ماديتين هو السبب الوحيد الذي أتاح التحليل المخبري الحديث.",
      },
    ],
    markdown: `في مارس 1898 بدأ العمل في جسر سكة حديد فوق نهر تسافو، في ما كان يُعرف حينها بشرق أفريقيا البريطانية. وخلال أشهر توقف المشروع — لا لنقص مال أو مواد، بل لأن أسدين كانا يخطفان العمال من خيامهم ليلًا، ولأن القوى العاملة رفضت البقاء.

إنها من أكثر قصص الحيوان تكرارًا في العالم. وهي أيضًا، على غير المعتاد، قصة يمكن التحقق منها. فالأسدان لا يزالان موجودين، في متحف بشيكاغو، وعلى مدى العقدين الماضيين أخضع العلماء رفاتهما لتحاليل ما كان باترسون ليتخيلها.

والنتائج لا تطابق الرواية التي حكاها.

## ثلاثة أرقام {#three-numbers}

قضية تسافو في جوهرها خلاف بين ثلاثة أرقام.

**135.** هذا هو الرقم الذي أورده المقدم جون هنري باترسون، المهندس الذي أردى الأسدين في النهاية، في كتابه الصادر عام 1907 *آكلا البشر في تسافو*. وهو الرقم الذي دخل الثقافة الشعبية ولا يزال أغلب الناس يكررونه.

**28.** هذا هو الرقم الذي سجلته وقتها سكة حديد أوغندا، الشركة التي كانت تشغّل العمال. وهو يحصي موتاها هي، أشخاصًا كانت مسؤولة عنهم وكان لغيابهم أثر إداري.

**نحو 35.** هذا هو التقدير المنشور عام 2009 في *وقائع الأكاديمية الوطنية للعلوم*، مستخلصًا لا من شهادات بل من الكيمياء.

والفجوة بين الأول والآخرَين هي موضع الاهتمام، ولها تفسير عادي: فقد كتب باترسون كتابًا رائجًا بعد الأحداث بتسع سنوات، وكان عدد الضحايا هو دعوى الكتاب المركزية.

## كيف تزن نظام أسدٍ الغذائي بعد قرن {#isotopes}

قامت دراسة 2009 على مبدأ يبدو مستبعدًا حتى تسمعه صريحًا: أنسجة الكائن تُبنى من غذائه، والأغذية المختلفة تحمل بصمات كيميائية قابلة للقياس.

فنسب نظائر الكربون تميّز بين حيوانات تغذت على الأعشاب وأخرى تغذت على الأشجار والشجيرات، لأن هاتين المجموعتين النباتيتين تثبّتان الكربون بطريقتين مختلفتين. ونسب نظائر النيتروجين ترتفع مع كل درجة صعود في السلسلة الغذائية. وكان البشر في هذا الإقليم، بنظام غذائي قائم على الحبوب، يحتلون موقعًا متميزًا عن العواشب البرية في تسافو.

والأهم أن أنسجة مختلفة تسجل نوافذ زمنية مختلفة. فكولاجين العظم يتجدد ببطء ويعطي متوسط سنوات من الغذاء. والشعر ينمو باستمرار ويحفظ سجل الأشهر الأخيرة من الحياة. فأمكن للباحثين مقارنة الغذاء طويل الأمد للأسدين بما كانا يأكلانه في النهاية.

وبمقابلة تلك البصمات بكمية الأنسجة التي يحتاجها أسد ليعيش، قدّرت الدراسة أن الأسدين معًا التهما ما يقارب 35 شخصًا. وكان التوزيع متفاوتًا بشكل لافت: إذ استأثر أحدهما بالأغلبية الكبرى، نحو الثلثين، بينما أكل الآخر عددًا أقل بكثير من البشر وظل يصطاد فرائس برية طوال المدة.

وهذا التفاوت هو النتيجة التي تضيع في إعادة السرد. فلم يكونا وحشين متطابقين، بل فردين بسلوكين مختلفين، يصطادان معًا ولا يأكلان بالطريقة نفسها — ولهذا يشير عنوان الورقة إلى «الفردية».

## النَّاب {#the-tooth}

السؤال التالي البديهي هو لماذا بدأ أي منهما.

أقوى الأدلة المادية في الجماجم. فقد كان لأحد الأسدين مرض حاد في الأسنان: ناب سفلي مكسور وملتهب عند الجذر، مع تلف مصاحب في الفك. وهذه ليست مشكلة تجميلية لأسد. فقتل الفرائس الكبيرة يعني الإطباق على جاموس أو حمار وحشي يقاوم بعنف والتشبث به خلال مقاومته، وكل ذلك الحمل ينتقل عبر تلك الأنياب بعينها.

والأسد الذي التهب جذر نابه هو أسد صار ذلك عنده عذابًا. فتصبح الفرائس الأطرى والأصغر والأقل مقاومة لا تفضيلًا بل ضرورة — والإنسان النائم، بلغة ميكانيكية بحتة، من أقل الفرائس تطلبًا في ذلك المشهد كله.

ويتكرر هذا النمط نفسه مرارًا في حالات آكلي البشر الموثقة. فـ{{link:champawat-tiger|لبؤة النمور في تشامباوات}}، المنسوب إليها وفيات بشرية تفوق أي قط كبير آخر في السجل، وُجد بعد موتها أن أنيابها مكسورة في جانب من فكها. والصلة بين الإصابة وأكل البشر من التعميمات القليلة المتينة فعلًا في هذا المجال، ويستعرضها عبر الحالات {{link:man-eater-biology|لماذا تصير القطط الكبرى آكلة للبشر}}.

## ما استبعدته دراسة 2017 {#microwear}

ثمة اعتراض وجيه على تفسير الإصابة، وهو أن اليأس قد يفسر كل شيء: فلعل الأسدين كانا يتضوران جوعًا ببساطة، والأسد الجائع يأكل ما تيسر.

وقد اختُبر ذلك مباشرة عام 2017 بتحليل نسيج التآكل المجهري للأسنان، وهي تقنية تقرأ أنماط الخدوش والحفر المجهرية التي تتركها الوجبات الأخيرة على مينا السن.

فالمفترسات الجائعة تأكل الجيف حتى العظم. والعظم يترك بصمة تآكل مميزة ثقيلة مليئة بالحفر. فلو كان أسدا تسافو على حافة البقاء ينبشان كل متاح، لوجب أن تُظهر أسنانهما ذلك.

لكنها لم تُظهره. فقد كان التآكل المجهري متسقًا مع حيوانات تأكل أنسجة طرية، لا مع حيوانات تطحن هياكل عظمية. بل إن أنماط التآكل أشبهت أسود الحدائق ذات الأنظمة الطرية أكثر من أسود برية تتنازع على الجيف.

والدلالة محددة ومقلقة بعض الشيء: لم يكن أسدا تسافو بائسَين جائعَين دُفعا إلى ملاذ أخير، بل وجدا مصدر غذاء وفيرًا سهل الإخضاع لا يتطلب شيئًا من قوة الفك التي لم يعد فمهما المتضرر قادرًا على توفيرها. كان أكل البشر بالنسبة لهما الخيار الأقل جهدًا.

## الظروف التي جعلته ممكنًا {#conditions}

لم يقع شيء من هذا في فراغ.

فقد اجتاح وباء الطاعون البقري في تسعينيات القرن التاسع عشر شرق أفريقيا، فدمّر الماشية والعواشب البرية معًا وأنحل قاعدة الفرائس عبر مساحات هائلة. وفي تسافو تحديدًا، كانت السكة الحديدية قد حشدت قوة عاملة كبيرة تعيش في معسكرات مؤقتة — آلاف الأشخاص ينامون في خيام ومآوٍ مرتجلة، في بيئة تتيح فيها الشجيرات الشوكية الكثيفة لمفترس أن يقترب إلى أمتار دون أن يُرى.

ويصف كتاب باترسون نفسه صعوبة التضاريس بأمانة. فقد أمضى شهورًا يفشل في قتل الأسدين، ويبني مصائد لا تعمل، ويسهر ليلة بعد ليلة. وتطلّب إرداؤهما في ديسمبر 1898 مثابرة كبيرة.

والنمط الأوسع — مفترس، وقاعدة فرائس مضطربة، وتجمّع بشري ضعيف الحماية عند الحدود — ليس طرفة تاريخية. بل هو البنية نفسها التي تنتج اليوم {{link:human-elephant-conflict|الفيلة التي تغير على المحاصيل}} وافتراس الماشية عند أطراف المحميات، وهو سبب تركيز أعمال تخفيف الصراع مثل {{link:maasai-lion-guardians|برنامج حرّاس الأسود}} على الحدود لا على الحيوانات.

## لماذا كانت العينتان أهم من القصة {#specimens}

ثمة مصادفة في قلب هذه القضية تستحق الإقرار.

فقد احتفظ باترسون بالجلدين. وظلا خمسة وعشرين عامًا سجادًا أرضيًا في بيته، ينالهما ما ينال السجاد الأرضي من تلف. وفي 1924 باعهما مع الجمجمتين لمتحف فيلد بشيكاغو، حيث أعاد المحنّطون بناء الحيوانين للعرض.

ولو لم يفعل ذلك — لو أُلقي الجلدان أو ضاعت الجمجمتان — لما بقي شيء يُحلَّل، ولكانت قصة تسافو تمامًا ما لا تزال عليه قصة الماپوغو: رواية حية برقم لا يمكن التحقق منه، تُناقش إلى الأبد بلا حسم. قارن {{link:mapogo-lions|تحالف الماپوغو}}، حيث لا عينة مادية ولا مجموعة بيانات، ولذلك يستحيل اختبار الرقم الشهير أصلًا.

والفرق بين الحالتين ليس أن إحداهما أفضل توثيقًا بالمعنى الشائع، بل أن إحداهما تركت دليلًا في درج.

## ما هي الرواية الأمينة {#the-honest-version}

أسدان ذكران، كلاهما بلا لبدة كعادة أسود تسافو، أحدهما يحمل إصابة سنية مؤلمة معطِّلة، عملا نحو تسعة أشهر عام 1898 ضد قوة عاملة بشرية كبيرة وهشة، في مشهد طبيعي كانت الأمراض قد قلّصت فيه الفرائس البرية. والتهما بينهما ما يقارب 35 شخصًا، على نحو متفاوت، مع مسؤولية أحدهما عن معظم ذلك. وأُرديا في ديسمبر 1898. ورفاتهما في شيكاغو، وقد فُحصت مرتين بمناهج لم تكن موجودة يوم ماتا.

هذه قصة أصغر من 135 ضحية. وهي أيضًا أكثر إثارة للاهتمام بكثير، لأن كل عنصر فيها نتيجة بحث لا دعوى — ولأنها تقول شيئًا صحيحًا عن سبب تحوّل المفترسات إلينا أحيانًا، وهو ما لا تقوله النسخة المضخّمة.
`,
  },
};
