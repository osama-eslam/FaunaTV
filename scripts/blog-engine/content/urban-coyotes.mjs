/**
 * Coyotes in North American cities.
 *
 * SOURCING NOTE: strong. The Chicago Urban Coyote Research Project (Stanley
 * Gehrt's group at Ohio State) has radio-collared hundreds of coyotes across
 * Chicago for over two decades. Diet studies show a heavy reliance on small
 * mammals and fruit rather than pets; survival and life-stage data come from
 * that same telemetry work, reinforced by studies in other cities.
 */

export default {
  key: "urban-coyotes",
  publishedAt: "2026-09-09",
  category: "behaviour",
  tags: ["north-america", "social-structure", "human-wildlife-conflict", "field-research", "predation"],
  imageQueries: [
    "coyote urban Chicago park telemetry",
    "Canis latrans coyote suburban neighborhood",
    "coyote in city park North America",
  ],

  sources: [
    { title: "Chicago Urban Coyote Research Project (Stanley D. Gehrt, Ohio State University)", publisher: "The Max McGraw Wildlife Foundation", note: "Two decades of radio-collaring, diet and life-history study of coyotes across the Chicago metropolitan area." },
    { title: "Gehrt, S.D., et al. — 'Population ecology of free-roaming urban coyotes' and related publications", publisher: "Journal of Wildlife Management / PLOS ONE", note: "Survival, causes of death, life stages and dispersal documented directly from collared animals." },
    { title: "USDA APHIS Wildlife Services & state wildlife agencies — coyote urban coexistence guidance", publisher: "State departments of natural resources", note: "Background on the shift toward hazing and coexistence rather than routine relocation." },
    { title: "Gehrt, S.D., et al. (2013) — 'Population ecology of free-roaming urban coyotes; implications for human–coyote conflict resolution'", publisher: "Journal of Applied Ecology", note: "Evidence that lethal control in cities attracts new animals and rarely reduces conflicts." },
  ],

  en: {
    title: "Coyotes Have Quietly Colonised Every Major North American City",
    slug: "urban-coyotes",
    imageAlt: "A coyote trotting through a city park at dusk",
    excerpt:
      "The most successful large carnivore in North America is the one you see at the end of your street. Two decades of radio-collar data from Chicago explain how coyotes took the cities — and what they are actually eating.",
    seoTitle: "How Coyotes Colonised Every Major North American City",
    seoDescription:
      "Telemetry from Chicago's Urban Coyote Project shows coyotes thrive in cities, eating small mammals and fruit far more than pets, and living well amid millions.",
    ogTitle: "Coyotes Have Quietly Colonised Every Major North American City",
    ogDescription:
      "The apex-adjacent mesopredator that moved to the metropolis — and the two decades of telemetry proving it never bothered with your cat.",
    keywords: ["urban coyotes", "Chicago urban coyote research", "coyote diet study", "coyotes in cities", "coyote coexistence human wildlife"],
    keyTakeaways: [
      "Coyotes now occupy virtually every major North American metropolitan area, and the Chicago Urban Coyote Research Project has tracked their lives there for over two decades.",
      "Collared coyotes eat mostly small mammals, fruit and other natural food — studies consistently find pets make up only a tiny fraction of their diet.",
      "Urban coyotes survive and live roughly as long as rural ones; the city is not a sink but a habitat they have genuinely adapted to.",
      "A coyote pack in the city is, like elsewhere, a family: typically a breeding pair and their offspring, whose social structure mirrors the kin-group pattern.",
      "Coexistence advice has shifted decisively away from relocation toward hazing and removing food sources that actually attract trouble.",
      "As an apex-adjacent mesopredator, coyotes reshape city ecosystems in measurable ways, from controlling rodents to suppressing feral cats.",
    ],
    faq: [
      {
        question: "Are coyotes dangerous in cities?",
        answer:
          "Rarely. Coyotes avoid people almost all of the time, and attacks on humans are extremely uncommon. The far greater risk is to small off-leash pets, and most of that risk is created by leaving food or small animals accessible — which is why modern advice focuses on removing attractants rather than fearing the coyote itself.",
      },
      {
        question: "Do coyotes eat cats and dogs?",
        answer:
          "Occasionally, but far less often than the popular idea suggests. Repeated diet studies, including from collared animals in Chicago, find that small mammals like rodents and rabbits, plus fruit, dominate the stomach contents and scat. Pets show up only in a very small share of samples, usually where people feed stray animals or leave pets unsupervised at night.",
      },
      {
        question: "How do coyotes end up in cities in the first place?",
        answer:
          "By expanding their range through the 20th century as wolves were pushed out and landscapes changed, then moving into the edges of towns and gradually further in. Cities turned out to hold plenty of food, cover in parks and green space, and few natural predators of coyotes — so the animals did what adaptable generalists do and stayed.",
      },
      {
        question: "Should coyotes be relocated or culled when they appear?",
        answer:
          "The research argues no. Relocated coyotes rarely survive, and lethal control in cities often attracts new animals into vacated territory, so the number of conflicts may not fall at all. The effective response is coexistence: remove food sources, secure garbage and small pets, and haze bold animals until they learn to keep their distance.",
      },
    ],
    markdown: `The most successful large predator in North America is not a wolf and it is not a bear. It is a mid-sized member of the dog family that you have almost certainly seen — not on a screen, but at the edge of a highway on-ramp, in a city park, or at the far end of a suburban cul-de-sac after dark.

Coyotes have quietly colonised every major metropolitan area on the continent. Where other big carnivores survive only behind fences and in shrinking wilderness, the coyote lives in the literal centre of some of the densest human populations on Earth. This is not a stray or an accident. It is the product of a century of expansion, a predator built to be underestimated, and the subject of one of the longest continuous wildlife studies ever run inside a city.

## A range that never stopped growing {#expansion}

Through most of the 19th century, coyotes were mostly a western animal, held in check where wolves dominated. As settlers pushed wolves out and transformed the landscape, the coyote's range expanded eastward and northward with remarkable speed — a spread that still has no finished edge.

The 20th century turned this natural opportunist into a continent-spanning presence. By the late decades, coyotes were being documented not in farmland but in the suburbs, and then in the cities themselves. Chicago, Los Angeles, Denver, New York — the pattern repeated: coyotes appeared on the outskirts, then in parks, then in the residential fabric of the metropolis. The urban coyote is no longer a novelty exhibit; it is simply the coyote's latest habitat.

## The study that followed them home {#the-study}

The definitive account of this animal comes from the Chicago Urban Coyote Research Project, led by Stanley Gehrt's group. For more than two decades researchers there have captured, radio-collared and followed hundreds of coyotes across one of the largest metropolitan regions in North America.

The telemetry changed everything about how the urban coyote is understood. Rather than a handful of transient animals sneaking through, the collars revealed established residents, breeding pairs, territories mapped over years, and individuals living full lives at densities that would have seemed implausible a generation earlier. What they found was not a species barely coping with the city, but one thriving inside it, in ways detailed in the ground-level work of {{link:camera-trap-science|camera traps and field survey science}}.

## What the collars say they eat {#diet}

The popular image of the urban coyote is a pet-eater — a shadow slipping into yards to take cats and small dogs. The diet data disagree, and the disagreement is emphatic.

Across repeated studies, including stomach contents and scat from collared animals, the urban coyote's diet is dominated by small mammals such as rodents and rabbits, complemented by a strikingly large share of fruit and plant material. Pets appear, sure, but only in a very small fraction of samples — typically where people leave food out for strays or let small animals roam unguarded at night. The coyote is not a specialist hunter of dogs and cats; it is a generalist eating what the city quietly provides, which turns out to be mostly the same small prey animals that rural coyotes eat.

## Living as long as their country cousins {#survival}

Perhaps the most surprising finding is demographic. Urban survival and life expectancy turn out to be comparable to — in some analyses roughly on par with — coyotes in rural habitat. The city is not a death trap into which animals drift and die; it is a workable home.

This matters because it overturns the assumption that urban coyotes are doomed wanderers. Collared animals show distinct life stages, from dispersing young to established territorial residents, with a substantial proportion surviving into older age classes. Road vehicles claim some, and there is real mortality, but the population persists and grows through reproduction rather than through constant immigration. The city sustains coyotes, and does so for generations.

## A pack is a family, even in the city {#family}

Coyote social biology tends to be misread through the wolf prism, which is where the enduring confusion about 'alpha' rankings comes from — the myth dismantled in {{link:alpha-wolf-myth|the debunking of alpha-wolf language}} applies just as much to a pack's cousins.

In the city the pattern holds true: a coyote pack is a family. Typically a breeding pair with their offspring, sometimes with a year or two of young adults lingering to help before dispersing. There is no arbitrary hierarchy of unrelated competitors seizing dominance; there is a kinship group raising young and defending a territory. This social structure is what lets the city's coyotes hold space, rear pups, and pass mature knowledge from parents to offspring down a scale of a handful of animals rather than a football team of strangers.

## From 'problem animal' to neighbour {#coexistence}

For most of the 20th century the default response to a coyote in town was to remove it — trap it, relocate it, or shoot it. The research argues this is not just ineffective but self-defeating.

Relocated coyotes rarely survive unfamiliar territory, and studies, including work published from the Chicago project, found that lethal control in a city often simply vacates space that new animals move into, so the conflict rate may not drop at all. Bolder still is the finding that removing the resident animals breaks down the stability that keeps the population predictable.

The advice given to the public has consequently shifted in emphasis: rather than fearing the coyote or demanding its removal, coexistence now centres on removing the things that actually attract trouble — food left accessible, unsecured garbage, and small pets left out at night — and on hazing bold animals to push them back. This is a reversal of the posture recommended for truly dangerous predators, in marked contrast to the guidance around big cats, as covered in {{link:leopards-of-mumbai|how Mumbai learned to live alongside leopards}}. The coyote is the large predator you manage with a noise-maker and a secure bin, not a barrier fence.

## What an apex-adjacent mesopredator does to a city {#ecosystem}

Coyotes sit below the true apex predators in the ecosystem, but they are apex-adjacent in most cities because nearly everything that would prey on them — wolves, bears — has been removed from the equation. A mesopredator with this much influence, at this density, reshapes the ecology around it.

Studies point to real cascading effects: coyotes suppress rodent populations, exert pressure on feral cat numbers, and alter the behaviour of small and medium wildlife within city green space. These are measurable fingerprints of a top predator working inside a dense human matrix. The coyote in the park is not a stray dog wandering through; it is a functioning part of the urban food web, doing the quiet regulatory work that a city otherwise loses when it cancels its largest carnivores.

The coyote is frequently dismissed as a scavenger or a menace, and it is neither. It is an adaptable mesopredator that turned the most human-dominated landscapes on the continent into range, found a diet, raised families, and — from a surprising distance — kept the city ecosystem operating. The wolves may have made the deeper impression on conservation history, as {{link:yellowstone-wolves-reintroduction|Yellowstone's reintroduction story}} shows, but the coyote made the more ambitious settlement. It moved into the city and never asked permission.
`,
  },

  ar: {
    title: "ذئاب القيوط احتلت كل مدينة أمريكية كبرى بهدوء",
    slug: "urban-coyotes",
    imageAlt: "ذئب قيوط يجري عبر حديقة مدينة عند الغسق",
    excerpt:
      "أنجح الحيوانات المفترسة الكبيرة في أمريكا الشمالية هو ذلك الذي تراه في آخر شارعك. عقدان من بيانات أطواق التتبع الراديوي من شيكاغو تفسران كيف استوطن القيوط المدن — وماذا يأكل فعلًا.",
    seoTitle: "كيف احتلت ذئاب القيوط كل المدن الأمريكية الكبرى",
    seoDescription:
      "أبحاث المتابعة بأطواق الراديو من مشروع القيوط الحضري في شيكاغو تُظهر أن القيوط يزدهر في المدن، آكلًا الثدييات الصغيرة والفواكه لا الحيوانات الأليفة.",
    ogTitle: "ذئاب القيوط احتلت كل مدينة أمريكية كبرى بهدوء",
    ogDescription: "المفترس الوسيط شبه القمي الذي انتقل إلى المدينة — وعقدان من التتبع يثبتان أنه لم يهتم بقطتك أصلًا.",
    keywords: ["ذئاب القيوط الحضرية", "مشروع القيوط الحضري شيكاغو", "دراسة غذاء القيوط", "القيوط في المدن", "التعايش مع القيوط"],
    keyTakeaways: [
      "استقر القيوط الآن في كل منطقة حضرية كبرى في أمريكا الشمالية تقريبًا، وتتبّع مشروع القيوط الحضري في شيكاغو حياتهم هناك لأكثر من عقدين.",
      "تتغذى القيوط المتبوعة بالأطواق أساسًا على الثدييات الصغيرة والفواكه والغذاء الطبيعي — والدراسات تجد باستمرار أن الحيوانات الأليفة لا تشكل سوى نسبة ضئيلة من غذائها.",
      "تعيش القيوط الحضرية وتبقى على قيد الحياة تقريبًا كما تعيش نظيراتها الريفية؛ فالمدينة ليست فخًا موتًا بل موئل تكيّفت معه فعلًا.",
      "قطيع القيوط في المدينة، كما في أي مكان آخر، عائلة: زوج متكاثر وذريته، في بنية اجتماعية تطابق نمط العشيرة.",
      "تحوّل نصيحة التعايش تحولًا حاسمًا بعيدًا عن النقل ونحو الردع وإزالة مصادر الغذاء التي تجلب المشكلات فعلًا.",
      "بوصفه مفترسًا وسيطًا شبه قمي، يعيد القيوط تشكيل منظومات المدينة بطرق قابلة للقياس، من ضبط القوارض إلى كبح أعداد القطط الضالة.",
    ],
    faq: [
      {
        question: "هل تشكل ذئاب القيوط خطرًا في المدن؟",
        answer:
          "نادرًا جدًا. فالقيوط يتجنب البشر في كل الأوقات تقريبًا، وهجماته على الإنسان نادرة للغاية. أما الخطر الأكبر فيقع على الحيوانات الأليفة الصغيرة غير المقيدة، ومعظمه سببه ترك طعام أو حيوانات صغيرة في متناولها — ولهذا يركز التوجيه الحديث على إزالة عوامل الجذب لا على الخوف من القيوط نفسه.",
      },
      {
        question: "هل تأكل ذئاب القيوط القطط والكلاب؟",
        answer:
          "أحيانًا، لكن أقل بكثير مما تشيعه الفكرة الشائعة. فالدراسات المتكررة للغذاء، بما فيها دراسات أجريت على حيوانات متبوعة بالأطواق في شيكاغو، تجد أن الثدييات الصغيرة كالقوارض والأرانب إضافة إلى الفواكه تهيمن على محتوى المعدة والفضلات. أما الحيوانات الأليفة فلا تظهر إلا في نسبة ضئيلة جدًا من العينات، وغالبًا حيث يطعم الناس حيوانات ضالة أو يتركون حيواناتهم الأليفة من غير رقابة ليلًا.",
      },
      {
        question: "كيف تصل ذئاب القيوط إلى المدن أصلًا؟",
        answer:
          "عبر توسّع نطاقها خلال القرن العشرين مع إخراج الذئاب وتغيّر المشهد، ثم الاقتراب من أطراف البلدة فالدخول تدريجيًا إلى داخلها. فتبيّن أن المدن تحوي غذاء وفيرًا وغطاءً في الحدائق والمساحات الخضراء وقليلًا من مفترسات القيوط الطبيعية — ففعل هذا الكائن العام المرن ما يفعله دائمًا وبقي.",
      },
      {
        question: "هل يجب نقل ذئاب القيوط أو قتلها حين تظهر؟",
        answer:
          "يجادل البحث بأن لا. فالقيوط المنقول نادرًا ما ينجو، والسيطرة القاتلة في المدن كثيرًا ما تجذب حيوانات جديدة إلى المنطقة الفارغة، فلا ينخفض عدد النزاعات إطلاقًا. أما الاستجابة الفعالة فهي التعايش: إزالة مصادر الغذاء، وتأمين النفايات والحيوانات الأليفة الصغيرة، وردع الحيوانات الجريئة حتى تتعلم أن تبقى على مسافة.",
      },
    ],
    markdown: `أنجح المفترسات الكبيرة في أمريكا الشمالية ليس ذئبًا وليس دبًا. إنه عضو متوسط الحجم من فصيلة الكلاب شاهدته أنت على الأرجح بنفسك — لا على شاشة، بل على حافة ممر سريع أو في حديقة مدينة أو في آخر طريق مسدود في ضاحية بعد حلول الظلام.

استقرت ذئاب القيوط بهدوء في كل منطقة حضرية كبرى في القارة. وحيث تنجو الكوابيس الكبيرة الأخرى خلف الأسوار وفي برية تتقلص، يعيش القيوط في مركز أحد أشد التجمعات البشرية كثافة على وجه الأرض. وهذا ليس ضالًا ولا صدفة. إنه نتاج قرن من التوسع، ومفترس بُني ليُستهان به، وموضوع واحدة من أطول الدراسات الميدانية المتواصلة التي أُجريت على الإطلاق داخل مدينة.

## نطاق لم يتوقف عن النمو {#expansion}

طوال معظم القرن التاسع عشر كان القيوط حيوانًا غربيًا في الغالب، مكبوحًا حيث هيمنت الذئاب. ومع طرد المستوطنين للذئاب وتغييرهم للمشهد، توسع نطاق القيوط شرقًا وشمالًا بسرعة لافتة — انتشار لا تزال حافته غير منتهية.

حوّل القرن العشرون هذا الكائن الانتهازي الطبيعي إلى حضور يعبر القارة كلها. وبحلول العقود الأخيرة، كان القيوط يُوثَّق لا في الأراضي الزراعية بل في الضواحي، ثم في المدن نفسها. شيكاغو ولوس أنجلوس ودنفر ونيويورك — تكرر النمط: ظهر القيوط على الأطراف، ثم في الحدائق، ثم في نسيج المدينة السكني. فقيوط المدينة لم يعد عرضًا جديدًا؛ بل هو ببساطة أحدث موائل القيوط.

## الدراسة التي تبعته إلى البيت {#the-study}

الحساب القاطع لهذا الكائن يأتي من مشروع القيوط الحضري في شيكاغو، الذي تقوده مجموعة ستانلي غيرت. لأكثر من عقدين التقط الباحثون هناك مئات القيوط عبر واحدة من أكبر المناطق الحضرية في أمريكا الشمالية، وثبتوا عليها أطواق راديو وتابعوها.

غيّر التتبع الراديوي كل شيء في فهم قيوط المدينة. فبدلًا من حفنة حيوانات عابرة تتسلل، كشفت الأطواق عن سكان مستقرين وأزواجًا متكاثرة وأقاليم مرسومة عبر سنوات وأفرادًا يعيشون حيوات كاملة بكثافات كانت لتبدو مستحيلة قبل جيل. وما وجده المشروع ليس نوعًا يكابد المدينة بالكاد، بل نوعًا يزدهر في داخلها، بطرق تفصّلها الأعمال الميدانية الأرضية لـ{{link:camera-trap-science|علوم المصائد الكاميرا والمسوحات الميدانية}}.

## ماذا تقول الأطواق إنه يأكل {#diet}

الصورة الشائعة لقيوط المدينة هي آكل حيوانات أليفة — ظلّ يتلصص في الساحات ليلتقط القطط والكلاب الصغيرة. لكن بيانات الغذاء تعترض، والاعتراض قاطع.

عبر دراسات متكررة، شملت محتوى معدتين وفضلاتٍ من حيوانات متبوعة بالأطواق، يهيمن على غذاء قيوط المدينة ثدييات صغيرة كالقوارض والأرانب، يكمّلها نصيب لافت من الفواكه والمواد النباتية. وتظهر الحيوانات الأليفة، نعم، لكن في نسبة ضئيلة جدًا من العينات فقط — غالبًا حيث يترك الناس طعامًا للحيوانات الضالة أو يتركون حيواناتهم الصغيرة تجول من غير رقابة ليلًا. فالقيوط ليس صائدًا متخصصًا للكلاب والقطط؛ بل كائن عام يأكل ما توفره المدينة بهدوء، وهو في الغالب نفس فريسة الثدييات الصغيرة التي يأكلها قيوط الريف.

## يعيش أطول من أبناء عمومته الريفيين {#survival}

لعل أكثر النتائج إثارة للدهشة ديموغرافية. فالنجاة ومتوسط العمر في المدينة يتبين أنهما مماثلان — في بعض التحليلات بمستوى يقارب — لمستوى قيوط الموئل الريفي. فالمدينة ليست فخّ موت تنجرف إليه الحيوانات لتموت؛ إنها بيت قابل للعمل.

ويهمّ هذا لأنه يهدم الافتراض بأن قيوط المدينة حيوانات ضالة هالكة. وتُظهر الحيوانات المتبوعة مراحل حياة مميزة، من الصغار المتناثرة إلى سكان إقليميين مستقرين، مع نسبة معتبرة تعيش إلى فئات عمرية متقدمة. تسلب المركبات بعضًا، وهناك موت حقيقي، لكن المجتمع يبقى وينمو عبر التكاثر لا عبر الهجرة المستمرة. فالمدينة تعيل القيوط، ولسلسلة أجيال.

## القطيع عائلة، حتى في المدينة {#family}

البيولوجيا الاجتماعية لقيوط تميل إلى أن تُقرأ عبر عدسة الذئب، ولهذا تستمر الخلطة الشائعة حول تصنيفات «الألفا» — الخرافة التي يفككها {{link:alpha-wolf-myth|تفنيد لغة ألفا لدى الذئاب}} تنطبق تمامًا على أبناء عمومة القطيع.

وفي المدينة يصمد النمط: قطيع القيوط هو عائلة. عادة زوج متكاثر مع ذريته، وأحيانًا مع سنة أو سنتين من الصغار الراشدين الباقين للمساعدة قبل أن يتفرقوا. لا توجد هرمية اعتباطية لمتنافسين غير أقارب يستولون على السيطرة؛ بل مجموعة قرابة تربي الصغار وتدافع عن إقليم. وهذه البنية الاجتماعية هي ما يمكّن قيوط المدينة من الاحتفاظ بالفضاء وتربية الجراء ونقل المعرفة الناضجة من الآباء إلى الأبناء، على مقياس حفنة من الحيوانات لا فريقًا من الغرباء.

## من «كائن مشكلة» إلى جار {#coexistence}

طوال معظم القرن العشرين كان الرد الافتراضي على قيوط في البلدة هو إزالته — فخًّا أو نقلًا أو قتلًا. ويرى البحث أن هذا ليس غير فعال فحسب، بل ناقضٌ لغرضه.

فالقيوط المنقولة نادرًا ما تنجو في أراض غير مألوفة، والدراسات، بما فيها منشورات مأخوذة من مشروع شيكاغو، وجدت أن السيطرة القاتلة في المدينة كثيرًا ما تفرغ ببساطة مساحة تنتقل إليها حيوانات جديدة، فلا ينخفض معدل النزاعات إطلاقًا بل قد لا يهبط أصلًا. وما هو أجرأ من ذلك، أن إزالة الحيوانات المقيمة تكسر الاستقرار الذي يبقي المجتمع قابلاً للتنبؤ.

وتحول النصح المقدَّم للعامة تحولًا محوريًا بموجب هذا: فبدل الخوف من القيوط أو طلب إزالته، يرتكز التعايش الآن على إزالة ما يجلب المتاعب فعلًا — طعام في المتناول، ونفايات غير مؤمَّنة، وحيوانات أليفة صغيرة تُترك ليلًا — وعلى ردع الحيوانات الجريئة لدفعها بعيدًا. وهذا انعكاس للموقف الموصى به تجاه المفترسات الخطر فعلًا، في تباين واضح مع التوجيه حول القطط الكبيرة كما يغطيه {{link:leopards-of-mumbai|كيف تعلمت مومباي العيش مع الفهود}}. فالقيوط هو المفترس الكبير الذي تدبره بأداة إحداث ضجيج وحاوية نفايات مؤمَّنة، لا بسياج حاجز.

## ماذا يفعل مفترس وسيط شبه قمي بالمدينة {#ecosystem}

يجلس القيوط تحت مفترسات القمة الحقيقية في المنظومة، لكنه شبه قمي في معظم المدن لأن كل ما يفترسه قرابةً — الذئاب والدببة — أُخرج من المعادلة. ومفترس وسيط بهذا الأثر، وبهذه الكثافة، يعيد تشكيل الإيكولوجيا من حوله.

وتشير الدراسات إلى تأثيرات متتالية حقيقية: يكبح القيوط مجتمعات القوارض، ويمارس ضغطًا على أعداد القطط الضالة، ويغيّر سلوك الحيوانات البرية الصغيرة والمتوسطة في المساحات الخضراء الحضرية. وهذه بصمات قابلة للقياس لمفترس قمة يعمل داخل مصفوفة بشرية كثيفة. فالقيوط في الحديقة ليس كلبًا ضالًا يمر؛ بل جزء فاعل من الشبكة الغذائية الحضرية، يؤدّي العمل التنظيمي الصامت الذي تفقده المدينة حين تلغي أكبر لوامسها من المفترسات.

غالبًا ما يُصرف النظر عن القيوط بوصفه نبّاشًا أو منقوصًا، وهو ليس أيًّا منهما. إنه مفترس وسطي مرن حوّل أكثر المشاهد هيمنةً بشريةً في القارة إلى موئل، ووجد غذاءً، وربّى عائلات، وأبقى — من مسافة مفاجئة — منظومة المدينة تعمل. قد تكون الذئاب أعمق أثرًا في تاريخ الحفاظ، كما تروي {{link:yellowstone-wolves-reintroduction|قصة إعادة إدخال الذئاب إلى يلوستون}}، لكن القيوط هو الأكثر طموحًا في الاستيطان. انتقل إلى المدينة ولم يستأذن أحدًا.
`,
  },
};
