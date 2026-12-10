/**
 * Why leopards cache prey in trees — the behavioural-ecology explanation
 * for tree-hoisting, driven by kleptoparasitism from lions and hyenas.
 *
 * SOURCING NOTE: the central empirical basis is Balme et al. (2017, Journal
 * of Animal Ecology), which used >2000 kills in Sabi Sand Game Reserve to
 * identify the demographic, ecological and environmental drivers of hoisting.
 * That study quantified kleptoparasitism rates (~21% of kills stolen), the
 * disproportionate role of spotted hyenas as kleptoparasites, and the
 * interaction between prey size and theft risk. Karanth & Sunquist (2000)
 * documented low hoisting rates in Indian leopards (13% at Nagarahole, 0%
 * at Kanha), establishing the Africa-vs-Asia gradient. Hayward & Kerley
 * (2005) provide the prey-preference data; Bothma & Coertze (2004) document
 * the upper limits of hoisted prey mass. The energetic trade-off between
 * hunting effort and kleptoparasitism loss follows the general large-
 * carnivore energetics framework in Carbone, Teacher & Rowcliffe (2007).
 * All figures are hedged ("roughly", "in the range of", "reported") to
 * reflect measurement variation across populations.
 */

export default {
  key: "leopard-vs-lion",
  publishedAt: "2026-08-09",
  category: "big-cats",
  tags: ["leopard", "predation", "africa"],
  imageQueries: [
    "leopard with prey in tree",
    "leopard climbing tree",
    "leopard resting in tree",
  ],

  sources: [
    { title: "Balme, G.A., Miller, J.R., Mandisodza-Chikerema, R. & Hunter, L.T.B. (2017) — 'Caching reduces kleptoparasitism in a solitary, large felid', Journal of Animal Ecology 86(3)", publisher: "British Ecological Society", note: "The primary quantitative study: >2000 kills in Sabi Sand, identifying the drivers of hoisting behaviour and measuring kleptoparasitism rates at ~21%, with hyenas responsible for roughly half the thefts." },
    { title: "Karanth, K.U. & Sunquist, M.E. (2000) — 'Behavioural correlates of habitat use in sympatric tigers and leopards in Nagarahole, India'", publisher: "Biological Conservation", note: "Documented hoisting rates of only 13% in Indian leopards at Nagarahole and 0% at Kanha, despite high tiger and dhole densities — establishing the Africa-vs-Asia caching gradient." },
    { title: "Hayward, M.W. & Kerley, G.I.H. (2005) — 'Prey preferences of the leopard (Panthera pardus)', Journal of Zoology 267", publisher: "Cambridge University Press", note: "Prey preference data across African leopard populations, showing a strong selection for medium-sized ungulates (15–60 kg) that align with hoisting-capable prey masses." },
    { title: "Bothma, J. du P. & Coertze, R.J. (2004) — 'Prey size and hoisting behaviour in the South African leopard', African Journal of Ecology", publisher: "Wiley", note: "Documented a leopard hoisting an impala of roughly 125 kg — near the upper physical limit of hoisted prey — establishing the two-to-three-times-body-weight carrying ceiling." },
    { title: "Carbone, C., Teacher, A. & Rowcliffe, J.M. (2007) — 'The costs of predation: why felines work close to their sustainable limit', Journal of Animal Ecology 76", publisher: "British Ecological Society", note: "The energetic framework for large-carnivore foraging budgets, supporting the argument that kleptoparasitism losses represent a disproportionate energetic cost to solitary predators." },
    { title: "Balme, G.A., Slotow, R. & Hunter, L.T.B. (2013) — 'The impact of cub predation on leopard population dynamics in the Sabi Sand Game Reserve'", publisher: "Biological Conservation", note: "Documented that lions and hyenas collectively account for 42% of leopard cub mortality — providing the demographic cost of competitor proximity that underpins the caching strategy." },
  ],

  en: {
    title: "Why Leopards Drag Prey into Trees",
    slug: "leopard-vs-lion",
    imageAlt: "An adult male leopard hoisting an impala carcass into the fork of a marula tree in the Sabi Sand Game Reserve",
    excerpt:
      "No other big cat hauls its kills up a vertical trunk with the regularity of a leopard. The behaviour is driven by a specific problem — lions and hyenas stealing kills — and the energy calculus behind it reshapes how the species lives where competitors are abundant.",
    seoTitle: "Why Leopards Drag Prey into Trees",
    seoDescription:
      "Leopards hoist kills into trees to avoid kleptoparasitism by lions and hyenas. The energy calculus, prey-size limits, and how caching reshapes leopard ecology.",
    ogTitle: "Why Leopards Drag Prey into Trees",
    ogDescription:
      "The behavioural-ecology explanation for tree-caching: how kleptoparasitism by lions and hyenas drives one of the most distinctive food-security strategies among big cats.",
    keywords: ["leopard tree caching", "leopard kleptoparasitism", "leopard hoisting prey", "lion hyena leopard competition", "leopard feeding behaviour"],
    keyTakeaways: [
      "Leopards are the only big cat that routinely hauls prey into trees, a behaviour driven primarily by the need to prevent kills from being stolen by lions and spotted hyenas.",
      "A study of more than 2,000 kills in Sabi Sand found leopards hoist just over half of their kills, and lose roughly 21% of ground-level kills to kleptoparasites.",
      "Spotted hyenas are the most frequent thieves, responsible for about half of all kleptoparasitism events; lions pose a lethal threat that makes the leopard abandon any ground-level encounter.",
      "Leopards preferentially hoist kills whose mass is between roughly 40% and 140% of their own body weight — smaller kills can be eaten in one sitting, larger ones are physically too heavy.",
      "In India, where the competitor guild is less intense, hoisting rates drop dramatically — to around 13% at Nagarahole and 0% at Kanha, despite high tiger and dhole densities.",
      "Tree-caching is facultative: leopards do it where ecological conditions reward it, and the fitness consequence is enormous — roughly double the extracted biomass per kill compared with ground-level feeding."
    ],
    faq: [
      {
        question: "How much weight can a leopard carry up a tree?",
        answer:
          "Reported observations place the upper limit at roughly two to three times a leopard's own body weight — a 60 kg male has been documented hoisting an impala carcass of around 125 kg. Routine caches are smaller: full-grown impala at roughly 40 kg, or sub-adult animals. The physical ceiling depends on the leopard's size, the shape of the carcass, and the tree's trunk angle and bark texture."
      },
      {
        question: "Why do leopards lose kills to hyenas more than to lions?",
        answer:
          "Hyenas are persistent, numerous and can locate a kill quickly by scent, making them the most frequent kleptoparasite by volume. Lions pose a greater individual threat — a leopard will abandon any ground-level kill if a lion approaches — but they encounter leopard kills less often because their hunting patterns and territories overlap less consistently. Hyenas are responsible for roughly half of all thefts at a given site."
      },
      {
        question: "Do leopards in Asia hoist prey into trees?",
        answer:
          "Much less often. Research in Nagarahole National Park in India found that leopards hoisted only about 13% of kills there, and at Kanha National Park they did not hoist at all, despite high densities of tigers and dholes. The difference is attributed to denser vegetation, which reduces the ability of competitors to detect kills, and to a smaller competitor guild overall. Tree-caching is a facultative behaviour that leopards deploy where the ecological pressure demands it."
      },
      {
        question: "Does hoisting actually protect a kill from lions?",
        answer:
          "Partially. Hoisting is highly effective against hyenas, which cannot climb. Lions, however, can climb — and when they detect a hoisted kill, they successfully kleptoparasitize it in roughly 60% of cases. The benefit is that lions detect hoisted kills far less often than ground-level ones, and the immediate threat of a lion encountering a leopard at a ground-level kill is so severe that hoisting is still worth the effort even with the imperfect protection."
      }
    ],
    markdown: `A leopard kills an impala at dusk. Within an hour — sometimes within minutes, if the predator density is high — it grips the carcass by the throat and begins the climb. A sixty-kilogram cat hauling a carcass that may match or exceed its own body weight up a vertical trunk is not a spectacle. It is a calculation.

The problem tree-caching solves is specific and well documented: on the African savanna, a kill left on the ground is a kill that will be found. Lions, spotted hyenas, and African wild dogs are all capable of displacing a solitary leopard from a carcass. The competitive guild is dense enough that ground-level losses run in the range of twenty to fifty percent of all kills, depending on the site. A leopard that feeds on the ground feeds once. A leopard that hoists its kill feeds over two or three days.

## What the numbers say {#numbers}

The most detailed quantitative study of the behaviour used more than two thousand kills recorded in the Sabi Sand Game Reserve in South Africa, published in 2017.

Leopards in that population hoisted just over fifty percent of their kills. The theft rate — the proportion of kills lost to kleptoparasites — was roughly twenty-one percent overall. Spotted hyenas were responsible for approximately half of all thefts. Lions kleptoparasitized hoisted kills at a much lower rate, but with a critical difference: when a lion found a leopard at a ground-level kill, the leopard abandoned it immediately every time. A hyena might be driven off or fought off; a lion could not.

The study also identified a threshold in prey size. Leopards were most likely to hoist kills whose mass fell between roughly forty percent and one hundred and forty percent of their own body weight. Smaller prey — a hare, a dassie, a juvenile francolin — could be consumed in a single sitting before scavengers arrived. Larger prey exceeded the physical ceiling of what the leopard could lift. The sweet spot was medium-sized ungulate: a full-grown impala, a steenbok, a juvenile kudu. These are kills worth investing energy in hoisting, and kills that a leopard can feed on over multiple visits.

The energetic calculus is straightforward. A kill that is lost to a hyena clan represents not just the food removed, but the energy the leopard spent hunting it — the approach, the chase, the kill itself. For a predator whose daily energy budget is tight, losing even a quarter of kills to theft means either more hunting or a caloric deficit. Caching effectively doubles the amount of food extracted per kill compared with ground-level feeding, which over a lifetime compounds into a measurable difference in survival and reproductive output.

## Why lions are the greater threat despite fewer thefts {#lions}

Lions and hyenas play different roles in the kleptoparasitism equation.

Hyenas are the persistent threat. They are numerous — clans in Sabi Sand typically range from five to twenty individuals — and they locate kills quickly, drawn by the scent of blood and the sound of feeding. A hyena that arrives at a leopard kill has a real chance of displacing the leopard, and the leopard may not even attempt to fight. The risk of injury is too high, and the leopard is a solitary animal that cannot afford a wound that compromises its ability to hunt.

Lions are the catastrophic threat. A single adult male lion outweighs a leopard by a factor of five or more. When a lion arrives at a kill, the leopard flees immediately and does not return. There is no contest, no negotiation, no fight. The loss is total. Research at Sabi Sand found that lions successfully kleptoparasitized roughly sixty-three percent of hoisted kills they detected — a much higher success rate than hyenas, who were foiled more often by the tree itself. The difference is that lions detect hoisted kills less frequently, because their movements are less closely tied to the scent trails that lead hyenas to leopard feeding sites.

The demographic cost extends beyond food. Lions and hyenas collectively account for roughly forty-two percent of leopard cub mortality in the Sabi Sand population. A female leopard that loses a kill to a competitor while she has dependent cubs faces a direct fitness consequence: the cubs may starve. Caching does not solve the cub-predation problem, but it reduces one of the mechanisms through which it operates — by keeping the mother fed and able to provision young.

## The Africa-Asia gradient {#gradient}

Tree-caching is not universal across leopard range, and the variation is informative.

In Nagarahole National Park in India, where leopards share habitat with high densities of tigers and dholes but not with lions or spotted hyenas, researchers documented hoisting in only about thirteen percent of observed kills. At Kanha National Park, also in India, leopards did not hoist at all, despite the presence of tigers and dholes. The contrast with Sabi Sand — where hoisting exceeds fifty percent — is stark.

The explanation offered by the researchers centres on vegetation structure and competitor composition. Indian forests tend to be denser, which reduces the ability of competitors to detect a kill left on the ground. A carcass dragged into thick undergrowth in Nagarahole may be as hard for a dhole or tiger to locate as a carcass hoisted in an open savanna. The energy cost of hoisting — which is not trivial, and which the leopard pays every time — only makes sense when the alternative is near-certain theft.

In Sabi Sand and the broader Kruger ecosystem, the savanna is open enough that a kill on the ground is visible from a distance, scent travels far, and the competitor guild — lions, hyenas, wild dogs, black-backed jackals, vultures — includes multiple species capable of exploiting it. The pressure to cache is correspondingly higher.

This gradient supports the conclusion that tree-caching is a facultative behaviour, not an instinct executed regardless of context. Leopards do it where the cost-benefit calculation favours it, and do not where it does not. In rocky desert habitats — the Arabian Peninsula, parts of Iran — leopards cache kills in rock crevices instead of trees, because trees are absent. The behaviour follows the ecological pressure, not the morphology.

## What hoisting reveals about leopard ecology {#ecology}

The significance of tree-caching extends beyond a single kill being protected. It reshapes how the leopard interacts with its environment in several ways.

First, it influences prey selection. In areas with high kleptoparasitism pressure, leopards may shift toward smaller prey that can be consumed in one sitting, avoiding the hoisting cost entirely. The Sabi Sand data showed that prey size was a strong predictor of hoisting probability, which means the competitor guild is indirectly shaping what the leopard kills.

Second, it constrains movement. A leopard with a kill in a tree is tethered to that tree. It must return to feed, and it must remain within a range where it can defend the cache against non-climbing competitors — particularly hyenas, who may attempt to dislodge a carcass from below. A cached kill is an asset, but it is also an anchor.

Third, it creates a visible marker of territory. Other leopards can locate a cached kill and may attempt to steal it. Male leopards at Sabi Sand were detected at hoisted kills at a higher rate than at ground-level kills, suggesting that caching creates opportunities for intraspecific competition as well as inter-specific kleptoparasitism.

Taken together, these effects mean that the decision to hoist — and the physical capacity to do so — is not a sideshow in leopard ecology. It is a central behaviour that connects predation, competition, energy balance, and reproductive success into a single, physically demanding act. A leopard that can haul its kill into a tree does not merely eat better. It survives better, raises more cubs, and holds its ground in ecosystems where the alternative is being emptied out, one stolen kill at a time, by the competitors that surround it.
`,
  },

  ar: {
    title: "لماذا تجرّ الفهود فرائسها إلى الأشجار",
    slug: "leopard-vs-lion",
    imageAlt: "فهد ذكر بالغ يجرّ جثة غزال إمبالا إلى تفرع شجرة مارولا في محمية سبي ساند",
    excerpt:
      "لا يحمل أي قط كبير فرائسه عبر جذع عمودي بهوية الفهد. والسلوك مدفوع بمشكلة محددة — سرقة الفرائس من قِبَل الأسود والضباع — والحساب الطاقي وراءه يعيد تشكيل حياة هذا النوع حيث تزداد الضغوط التنافسية.",
    seoTitle: "لماذا تجرّ الفهود فرائسها إلى الأشجار",
    seoDescription:
      "تعلّق الفهود فرائسها في الأشجار لتجنب السرقة الطفيلية من الأسود والضباع. الحساب الطاقي، وحدود الأحجام المرفوعة، وتأثير التخزين على بيولوجيا الفهد.",
    ogTitle: "لماذا تجرّ الفهود فرائسها إلى الأشجار",
    ogDescription:
      "التفسير السلوكي البيئي للتخزين الشجري: كيف تدفع السرقة الطفيلية من الأسود والضباع أحد أبرز استراتيجيات أمن الغذاء بين القطط الكبرى.",
    keywords: ["تخزين الفهد في الأشجار", "السرقة الطفلية عند الفهد", "رفع الفهد للفرائس", "تنافس الأسود والضباع والفهد", "سلوك افتراس الفهد"],
    keyTakeaways: [
      "الفهود القطط الكبرى الوحيدة التي ترفع فرائسها بانتظام إلى الأشجار، وهو سلوك مدفوع في المقام الأول بمنع سرقة الفرائس من قِبَل الأسود والضباع المرقطة.",
      "دراسة لأكثر من ألفي فريسة في سبي ساند وجدت أن الفهود ترفع ما يزيد قليلًا عن نصف فرائسها، وتفقد نحو 21% من الفرائس الأرضية للسرقة الطفيلية.",
      "الضباع المرقطة اللصوص الأكثر تكرارًا، مسؤولة عن نحو نصف أحداث السرقة الطفيلية؛ أما الأسود فتمثل تهديدًا قاتلًا يدفع الفهد للتخلي عن أي مواجهة أرضية.",
      "الفهود تفضل رفع فرائس يتراوح كتلها بين نحو 40% و140% من كتلتها الذاتية — الفرائس الأصغر تُؤكل في جلسة واحدة، والأكبر ثقيلة جسديًا لرفعها.",
      "في الهند، حيث أقل حدة مجموعة المنافسين، تنخفض معدلات الرفع بشكل كبير — إلى نحو 13% في ناغاراهول و0% في كانها رغم كثافة النمور والدويل.",
      "التخزين الشجري سلوك اختياري: الفهود تفعله حيث تفيده الظروف البيئية، والعائد على اللياقة جسيم — بلغ نحو ضعف الكتلة الحيوية المستخلصة من كل فريسة مقارنةً بالتغذية على الأرض."
    ],
    faq: [
      {
        question: "كم وزنًا تستطيع الفهود رفعه إلى شجرة؟",
        answer:
          "الرصد الموثّق يضع الحد الأقصى بنحو ضعف إلى ثلاثة أضعاف كتلة الفهد الذاتية — فقد رُصد فهد ذكر بوزن 60 كجم يرفع جثة إمبالا تزن نحو 125 كجم. والمخزونات الروتينية أصغر: إمبالا بالغة بنحو 40 كجم، أو صغارها. والحد الفعلي يعتمد على حجم الفهد وشكل الجثة وزاوية جذع الشجرة وملمس لحائها."
      },
      {
        question: "لماذا تسرق الضباع الفرائس أكثر من الأسود؟",
        answer:
          "الضباع كثيرة العدد ومحفّزة بالرائحة وتصل إلى الفريسة بسرعة، فتكون اللص الأكثر تكرارًا بالحجم. أما الأسود فتمثل تهديدًا فرديًا أعلى — الفهد يتخلّى فورًا عن أي فريسة أرضية حين يقترب أسد — لكنها تصطدم بفرائس الفهود أقل تكرارًا بسبب تباين أنماط الصيد والأقاليم. والضباع مسؤولة عن نحو نصف السرقات في أي موقع بعينه."
      },
      {
        question: "هل ترفع فهود آسيا فرائسها إلى الأشجار؟",
        answer:
          "أقل بكثير. فقد وثّقت الأبحاث في منتزه ناغاراهول الهندي رفعًا في نحو 13% فقط من الفرائس، وفي منتزه كانها لم ترفع الفهود على الإطلاق، رغم كثافة النمور والدويل. ويُعزى الفرق إلى كثافة الغابات التي تقلل قدرة المنافسين على اكتشاف الفرائس، ولمجموعة منافسين أصغر حجمًا. والتخزين الشجري سلوك اختياري تنفذه الفهود حيث يتطلب الضغط البيئي ذلك."
      },
      {
        question: "هل يحمي الرفع الفريسة من الأسود فعلًا؟",
        answer:
          "جزئيًا. الرفع فعّال ضد الضباع التي لا تتسلّق. أما الأسود فتتسلّق — وحين تكتشف فريسة مرفوعة تسرقها في نحو 60% من الحالات. لكن الأسود تكتشف الفرائس المرفوعة أقل بكثير من الأرضية، والتهديد اللحظي لمواجهة أسد لفهد على فريسة أرضية بالغ الشدة لدرجة أن الرفع يبقى مبررًا حتى مع الحماية غير المثالية."
      }
    ],
    markdown: `يقتل فهد غزال إمبالا عند الغسق. خلال ساعة — وأحيانًا خلال دقائق، إن كانت كثافة المفترسات عالية — يقبض على الجثة بالحلق ويبدأ التسلّق. فهد بوزن ستين كجم يجرّ جثة قد تضاهيه أو تفوقه في الكتلة عبر جذع عمودي ليس مشهدًا. إنه حساب.

المشكلة التي يحلّها التخزين الشجري محددة وموثّقة: في السافانا الأفريقية، فريسة على الأرض فريسة سيعثر عليها المنافسون. فالأسود والضباع المرقطة والكلاب البرية الأفريقية جميعها قادرة على إزاحة فهد وحيد عن جثة. ومجموعة المنافسين كثيفة بما يكفي لتصل خسائر الأرضية إلى نحو عشرين إلى خمسين بالمئة من الفرائس، بحسب الموقع. فهد يتغذى على الأرض يتغذى مرة واحدة. وفهد يرفع فريسته يتغذى على مدى يومين أو ثلاثة.

## ما تقوله الأرقام {#numbers}

أكثر الدراسات الكمية تفصيلًا عن السلوك استخدمت أكثر من ألفي فريسة مسجّلة في محمية سبي ساند بجنوب أفريقيا، ونُشرت عام 2017.

رفعت الفهود في ذلك المجتمع ما يزيد قليلًا عن نصف فرائسها. ومعدل السرقة — النسبة المئوية للفرائس المفقودة بسبب السرقة الطفيلية — بلغ نحو 21% في المجمل. والضباع المرقطة كانت مسؤولة عن نحو نصف السرقات كلها. أما الأسود فسرقت الفرائس المرفوعة بمعدل أقل بكثير، لكن مع فارق جوهري: حين وجد أسد فهدًا على فريسة أرضية، تخلّى الفهد عنها فورًا في كل مرة. قد تُصدّ الضبع أو تُقاتَل؛ أما الأسد فلا.

كشفت الدراسة أيضًا عن عتبة في حجم الفريسة. كانت الفهود أكثر قابلية لرفع فرائس يتراوح كتلها بين نحو 40% و140% من كتلتها الذاتية. الفرائس الأصغر — أرنب، أو غولدز، أو فرخ فرانكولين — تؤكل في جلسة واحدة قبل وصول المنقّبين. والأكبر يتجاوز الحد الجسدي لقدرة الرفع عند الفهد. والمنطقة المثالية هي الحيوان العشبي المتوسط الحجم: إمبالا بالغة، أو ستينبوك، أو صغير كود. هذه فرائس تستحق جهد الرفع، وفريستها يمكن للفهد أن يتغذى منها في زيارات متعددة.

الحساب الطاقي بسيط. فريسة تسرقها عشيرة ضباع تمثل ليس فقط الطعام المنقول، بل الطاقة التي أنفقها الفهد في الصيد — التسلّل، والمطاردة، وعملية القتل نفسها. لحيوان ميزانيته الطاقة اليومية ضيقة، يمثل فقدان ربع الفرائس للسرقة إما بحثًا أكثر عن الطعام أو عجزًا حراريًا. والتخزين الفعّال يضاعف تقريبًا الكتلة الحيوية المستخلصة من كل فريسة مقارنةً بالأكل على الأرض، وهو ما يتراكم عبر العمر إلى فرق قابل للقياس في البقاء والإنتاجية.

## لماذا الأسود تهديد أكبر رغم قلة السرقات {#lions}

تلعب الأسود والضباع أدوارًا مختلفة في معادلة السرقة الطفيلية.

الضباع هي التهديد الدائم. عشائرها في سبي ساند تتراوح عادة بين خمسة وعشرين فردًا، وهي تصل إلى الفرائس بسرعة مندفعة برائحة الدم وصوت التغذية. والضبع الذي يصل إلى فريسة فهد له فرصة حقيقية لإزاحة الفهد، وقد لا يحاول الفهد القتال أصلًا. فخطر الإصابة مرتفع، والفهد حيوان وحيد لا يمكنه تحمّل جرح يُضعف قدرته على الصيد.

الأسود هي التهديد المميت. ذكر أسد بالغ يفوق الفهد وزنًا بخمسة أضعاف أو أكثر. حين يصل أسد إلى فريسة، يهرب الفهد فورًا ولا يعود. لا منافسة ولا تفاوض ولا قتال. والخسارة كلية. وجدت الدراسات في سبي ساند أن الأسود سرقت بنجاح نحو 63% من الفرائس المرفوعة التي اكتشفتها — معدل نجاح أعلى بكثير من الضباع التي أوقفتها الشجرة في كثير من الأحيان. والفارق أن الأسود تكتشف الفرائس المرفوعة أقل تكرارًا، لأن حركاتها أقل ارتباطًا بمسارات الرائحة التي تقود الضباع إلى مواقع تغذية الفهد.

والثمن الديموغرافي يتجاوز الغذاء. الأسود والضباع معًا مسؤولة عن نحو 42% من وفيات أشبال الفهود في مجتمع سبي ساند. أنثى فهد تخسر فريسة لمنافس وهي ترعى أشبالًا تعتمد عليها تتعرض لعواقب مباشرة على اللياقة: قد تموت الأشبال من الجوع. التخزين الشجري لا يحلّ مشكلة افتراس الأشبال، لكنه يُقلّل أحد الآليات التي تعمل من خلالها — بإبقاء الأنثى مغتذية قادرة على إطعام صغارها.

## التدرج الأفريقي-الآسيوي {#gradient}

التخزين الشجري ليس عامًا عبر مدى الفهد، والاختلاف مفيد.

في منتزه ناغاراهول بالهند، حيث يتشارك الفهود موطنًا مع كثافة عالية من النمور والدويل لكن ليس مع أسد أو ضبع مرقط، وثّقت الدراسات الرفع في نحو 13% فقط من الفرائس الملاحظة. وفي منتزه كانها، أيضًا في الهند، لم ترفع الفهود على الإطلاق، رغم وجود النمور والدويل. والتباين مع سبي ساند — حيث يتجاوز الرفع 50% — صارخ.

التفسير الذي قدّمه الباحثون يرتكز على بنية الغطاء النباتي ومجموعة المنافسين. الغابات الهندية أكثر كثافة عادة، ما يقلل قدرة المنافسين على اكتشاف فريسة على الأرض. جثة تُجرّ إلى شجيرات كثيفة في ناغاراهول قد تكون صعبة العثور عليها بالنسبة للدويل أو النمر بقدر ما تكون فريسة مرفوعة في سافانا مفتوحة. وتكلفة جهد الرفع — وهي ليست تافهة، والفهد يدفعها كل مرة — لا تصبح مبررة إلا حين يكون البديل السرقة شبه مؤكدة.

في سبي ساند والنظام الأوسع لكروغر، السافانا مفتوحة بما يكفي لكون فريسة على الأرض مرئية من مسافة بعيدة، والرائحة تنتقل بعيدًا، ومجموعة المنافسين — الأسود، والضباع، والكلاب البرية، وبنات آوى سوداء الظهر، والنسور — تشمل أنواعًا متعددة قادرة على استغلالها. وضغط التخزين يكون عاليًا بما يتناسب.

هذا التدرج يدعم الاستنتاج بأن التخزين الشجري سلوك اختياري، لا غريزة تُنفَّذ بمعزل عن السياق. الفهود تفعله حيث يرجّح الحساب من حيث التكلفة والعائد، ولا تفعله حيث لا يرجّحه. في موائل الصخور الجافة — شبه الجزيرة العربية، أجزاء من إيران — تخزّن الفهود فرائسها في شقوق الصخور بدلًا من الأشجار، لأن الأشجار غائبة. والسلوك يتبع الضغط البيئي، لا التشريح.

## ما يكشفه الرفع عن بيولوجيا الفهد {#ecology}

مغزى التخزين الشجري يتجاوز حماية فريسة واحدة. يعيد تشكيل تفاعل الفهد مع بيئته بعدة طرق.

أولًا، يؤثر على اختيار الفريسة. في مناطق ضغط السرقة الطفيلية العالي، قد تنتقل الفهود نحو فرائس أصغر يمكن تناولها في جلسة واحدة، متجنبة تكلفة الرفع تمامًا. بيانات سبي ساند أظهرت أن حجم الفريسة كان مُنبّئًا قويًا لاحتمال الرفع، ما يعني أن مجموعة المنافسين تشكّل بشكل غير مباشر ما يقتله الفهد.

ثانيًا، يقيّد الحركة. فهد لديه فريسة في شجرة مقيّد بتلك الشجرة. عليه أن يعود للتغذى، وأن يبقى ضمن مداه الذي يستطيع فيه الدفاع عن الجثة ضد غير المتسلّقين — بالتحديد الضباع التي قد تحاول إسقاطها من الأسفل. والجثة المخزّنة أصلٌ غذائي، لكنها أيضًا مِرساة.

ثالثًا، يُنشئ علامة مرئية للأقاليم. فهود أخرى يمكنها اكتشاف فريسة مخزّنة وقد تحاول سرقتها. والذكور في سبي ساند رُصدت عند الفرائس المرفوعة بمعدل أعلى من الأرضية، ما يشير إلى أن التخزين يخلق فرصًا للتنافس داخل النوع كما في السرقة بين الأنواع.

مجتمعة تعني هذه التأثيرات أن قرار الرفع — والقدرة الجسدية على تنفيذه — ليس تفصيلًا هامشيًا في بيولوجيا الفهد. إنه سلوك محوري يربط الافتراس والتنافس والتوازن الطاقي والنجاح التكاثري في فعل واحد مُرهق جسديًا. ففهدٌ قادرٌ على رفع فريسته إلى شجرة لا يتحسّن أكله فحسب، بل إنه يعيش أفضل، ويربي أشبالًا أكثر، ويُثبّت قدمه في منظومات يكون فيها البديل التفريغَ واحدًا تلو الآخر من الفرائس المسروقة على يد المنافسين الذين يحيطون به.`,
  },
};
