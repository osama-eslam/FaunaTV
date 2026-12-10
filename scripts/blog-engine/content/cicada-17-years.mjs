/**
 * Periodical cicadas (Magicicada) and the 13/17-year underground life cycle.
 *
 * SOURCING NOTE: the prime-number emergence hypothesis follows the modelling
 * tradition that began with Goles, Schulz & Markus (2001, Complexity) and was
 * refined by Tanaka et al. (2009, PNAS) and Koenig & Liebhold (2013); it is
 * presented here as a hypothesis, not settled fact. The syncronised
 * mass-emergence / predator-satiation payoff and the xylem-only root diet are
 * documented in the review literature (Williams & Simon 1995; Simon's work in
 * Annual Review of Entomology) and in contemporary field reporting on Brood X
 * (2021) and the dual-brood 2024 emergence of Broods XIII and XIX. The
 * "brood clock" — how a nymph counts the years — follows the tree-phenology /
 * xylem-flow "counting" account and the molecular-clock discussion attributed
 * in the press to Chris Simon (University of Connecticut) and Gene Kritsky
 * (Mount St. Joseph University); the exact mechanism remains unresolved and is
 * hedged accordingly. Brood numbers and next-emergence years come from
 * published brood maps. Figures are quoted as reported ranges. Distinct from
 * the jellyfish and cockroach pieces: this is a life-history / synchrony
 * story (long underground development, mass timed emergence), not a
 * pest/scary-insect piece — the insect-scare framing is explicitly avoided.
 */

export default {
  key: "cicada-17-years",
  publishedAt: "2026-07-20",
  category: "behaviour",
  tags: ["field-research", "wildlife-myths"],
  imageQueries: [
    "periodical cicada nymph emerging underground",
    "cicada on tree trunk shed exoskeleton",
    "periodical cicada red eyes branch",
  ],

  sources: [
    {
      title: "Williams, K.S. & Simon, C. (1995) - 'The ecology, behavior, and evolution of periodical cicadas', Annual Review of Entomology 40",
      publisher: "Annual Reviews",
      note: "The foundational review of Magicicada - the 13/17-year synchronised life cycles, brood structure, and early predator-satiation reasoning; used here for the life-history foundation and the xylem-root feeding habit.",
    },
    {
      title: "Koenig, W.D. & Liebhold, A.M. (2013) - 'Avian predation pressure as a potential driver of periodical cicada cycle length', The American Naturalist",
      publisher: "University of Chicago Press (journals)",
      note: "Tests the prime-number and predator-satiation hypotheses against the timing of prolific breeding in avian predators; underpins the 'avoiding resonance with predator cycles' argument made here as a hypothesis.",
    },
    {
      title: "Tanaka, Y., Yoshimura, J., Simon, C., Cooley, J.R. & Tainaka, K.-I. (2009) - 'Allee effect in the selection for prime-numbered cycles in periodical cicadas', PNAS 106",
      publisher: "Proceedings of the National Academy of Sciences",
      note: "A numerical model that independently converges on 13- and 17-year cycles from an Allee / predator-satiation logic without needing predators that share the cicada's schedule; a careful basis for the prime-number claim.",
    },
    {
      title: "Goles, E., Schulz, O. & Markus, M. (2001) - 'Prime number selection of cycles in a predator-prey model', Complexity 6",
      publisher: "Wiley",
      note: "The early modelling argument that long prime-numbered cycles are hard for shorter-lived predators to synchronise with; cited for the arithmetic idea that 13 and 17 share few divisors with typical predator generation times.",
    },
    {
      title: "Steward, V.B., Smith, K.G. & Stephen, F.M. (1988) - 'Red-winged blackbird predation on periodical cicadas: bird predation and cicada emergence density', Ecology 69",
      publisher: "Ecological Society of America",
      note: "Field measurements of bird predation during a periodical-cicada emergence, the empirical backbone of predator satiation - predators take a large share yet enough survives to reproduce.",
    },
    {
      title: "Science News (Milius, S.) - 'Cicada science heats up when Brood X emerges' (2021)",
      publisher: "Science News",
      note: "Contemporary field reporting on the Brood X emergence and its clock - the xylem-only diet and the underground growth; used together with the WTTW and Scientific American reporting for the 2021 and 2024 emergence years.",
    },
  ],

  en: {
    title: "The Cicada That Waits Seventeen Years Underground",
    slug: "cicada-17-years",
    imageAlt: "A red-eyed periodical cicada crawling up a tree trunk beside its shed exoskeleton",
    excerpt:
      "For seventeen years a nymph feeds in the dark on tree-root sap, then an entire brood climbs out in a single spring. Periodical cicadas, the prime-numbered clock behind them, and the strategy of saturating every predator at once.",
    seoTitle: "Periodical Cicadas: 17 Years Underground",
    seoDescription:
      "Periodical cicadas wait 13 or 17 years underground, then emerge by the millions at once. The predator-satiation strategy and the mystery of how they count the years.",
    ogTitle: "The Insect That Counts to Seventeen",
    ogDescription:
      "Thirteen or seventeen years in the dark, then one loud spring. How periodical cicadas time their mass emergence, and what the prime numbers have to do with survival.",
    keywords: [
      "periodical cicada 17 years",
      "Magicicada life cycle",
      "periodical cicada emergence broods",
      "predator satiation cicadas",
      "how cicadas count years",
    ],
    keyTakeaways: [
      "Periodical cicadas of the genus Magicicada spend 13 or 17 years as underground nymphs feeding on tree-root sap before all emerging together in a single spring.",
      "The emergence is a brood - a whole local population rising at once, at densities reported in the hundreds per square metre, so many that predators are overwhelmed and enough cicadas survive to mate.",
      "Both 13 and 17 are prime numbers; the modelling tradition (Goles et al. 2001; Tanaka et al. 2009) argues such cycles are hard for shorter-lived predators to synchronise with, a resonance-avoidance idea that remains a hypothesis.",
      "Seven recognised species of Magicicada are divided among 12 documented 17-year broods and 3 thirteen-year broods in the eastern United States.",
      "How a nymph counts the years is not fully settled; the most cited account is a tree-phenology clock - the spring leaf-out and the surge of xylem flow it creates is read as one more year gone by.",
      "In 2021 Brood X, the largest seventeen-year brood, emerged, and in 2024 the thirteen-year Brood XIX and seventeen-year Brood XIII rose together for the first time in a couple of centuries.",
    ],
    faq: [
      {
        question: "Do periodical cicadas really stay underground for 17 years?",
        answer:
          "Yes - the nymphs that hatch from eggs dropped in twig slits crawl down and spend roughly 17 years (some species 13) feeding on the sap of tree roots before emerging. During all that time they are growing slowly, moulting several times in the soil, and only climb out in the spring of their final year.",
      },
      {
        question: "Why do 17 and 13 matter so much?",
        answer:
          "They are prime numbers, divisible only by themselves and by one. The hypothesis, built up in predator-prey models, is that a magic period like 17 years shares few divisors with the generation times of its shorter-lived predators, so no predator can reliably build its own breeding to coincide with an emergence. It is an elegant idea, but still a hypothesis rather than settled fact.",
      },
      {
        question: "How do cicadas count to seventeen without a calendar?",
        answer:
          "Researchers believe the nymphs track the passing year through the trees they feed on. Every spring the trees leaf out and the flow of water through their roots surges, and the cicadas - drinking that sap - register it as one year elapsed. The exact molecular mechanism behind the count is not yet resolved, and an unusually warm spell that tricks a tree into leafing early can apparently confuse the insect's arithmetic.",
      },
      {
        question: "Isn't cicada emergence just a swarm of annoying bugs?",
        answer:
          "The scare framing misses the point. Beyond the weeks of noise, a mass emergence is a predator-satiation strategy: the whole brood rises at once, in numbers too large for birds and small mammals to eat their way through, so enough adults survive to lay the eggs for the next generation decades away. It is one of the most extreme timing strategies in the animal kingdom.",
      },
    ],
    markdown: `Every seventeen years in parts of the eastern United States, the ground opens. Across a region the size of a small country, enormous numbers of dark-bodied insects with red eyes climb out of the soil in the same few weeks, climb the nearest trees, and fill the air with a chorus so loud it registers on a different scale from normal bird song. They mate, lay eggs, and within about a month die, and then the ground closes again for another seventeen years. This is the periodical cicada, and it runs one of the most precise long-count timers in the natural world.

The animals in question are species of the genus *Magicicada*, and the wait is not a rumour. Nymphs hatch from eggs dropped into slits carved in twigs, tumble to the soil, and spend their entire childhood underground feeding on the sap of tree roots. Their diet is thinner than it sounds - the fluid they draw, the xylem, is reported to be almost entirely water with a trace of nutrients - so growth is slow and the years pile up. In their final spring, on a schedule that seems to be coded in their clock rather than judged by the weather, they surface together, moult one last time into winged adults, and consume the aboveground world's attention for a few loud weeks.

## A single spring, after seventeen years of patience {#clock}

The most striking thing about the periodical cicada is not that it waits a long time, but that so many individuals wait the same length of time and then rise at once. A single emergence is called a brood - a whole local population that has synchronised its underground development to a common year. When a brood comes out, it comes out everywhere in its range at once, at densities that have been reported in the range of hundreds of individuals per square metre and, across the largest emergences, in figures that run into trillions of insects across entire states.

The synchrony is not a happy accident of similar biology. It is the point. The payoff of mass emergence is a strategy called predator satiation. Birds, squirrels and small mammals gorge on the sudden feast, but there are so many cicadas that the predators fill up, the surplus is enormous, and enough adults survive to mate and lay the eggs for a generation that will not be seen for another decade and a half. Field studies of these emergences have measured birds taking a large share of the crop while still leaving a healthy remainder to reproduce. Rising every seventeen years all at once turns the predators' own numbers against the risk: however well-fed they are this spring, the next emergence is so distant that their populations cannot build up a specialised reliance on it in between.

## Seventeen, thirteen, and the power of a prime number {#prime}

The second riddle is why the cycle lengths are what they are - seventeen and thirteen years - and the standard answer begins with arithmetic. Both are prime numbers: each is divisible only by itself and by one. The hypothesis, developed across a line of mathematical and modelling work, is that a prime-numbered period is hard for predators to exploit. If cicadas emerged on a period that could be reached by multiplying some shorter predator life cycle by a whole number, a predator could in principle synchronise its own breeding to land on the emergences every time. Against a seventeen-year cycle, a predator with a three-year generation and another with a five-year generation would only line up with the cicadas on much rarer coincidences, spaced far apart - too rarely to build a population strategy around.

The idea is genuinely elegant, and it should be labeled clearly as a hypothesis rather than a proven fact. Numerical models have independently converged on thirteen- and seventeen-year cycles, some of them without ever assuming a predator that shares the cicada's schedule, which adds weight to the idea that the long period itself, not just the prime value, is the adaptive core. Competing accounts point instead to the deep cold of Pleistocene glacial cycles as the original driver that lengthened the underground period, with predator satiation then refining it. What is not in dispute is that the result sits in the natural world as one of the most mathematically distinctive life histories known, and that both surviving cycle lengths happen to be primes.

## How a nymph counts the years {#counting}

A cicada has no calendar, yet a whole brood emerges on the same spring years after its eggs were laid. The question of how the underground nymph keeps time is still not fully closed, and it is one of the active debates in the field. The most widely repeated answer is a tree-phenology clock. Because the nymphs spend their lives drinking from tree roots, they are finely attuned to the trees' own rhythm. Every spring the trees leaf out, the flow of water through the roots picks up as the canopy draws sap upward, and the drinking cicadas take that surge as one more year having passed. Seventeen springs read by the tree, and the count is complete.

The account is a good fit for the biology, because it gives the years a physical anchor inside the nymph's environment rather than demanding some free-running biological timer accurate to within weeks over nearly two decades. Yet the exact molecular machinery - how each spring's signal is stored and summed - remains unresolved, and there is a documented wrinkle. In unusually warm early springs, trees have been observed leafing early, surging and then stalling; in these circumstances some cicadas appear to miscount, emergences have accelerated by four years, and off-schedule chunks of a brood can break away and slowly form the seed of a new one. Climate change, by scrambling the trees' own timing, is now treated as a real risk to the clock that the insects depend on.

## Twelve broods of seventeen, three of thirteen {#broods}

The eastern United States does not have one periodical cicada that emerges nationwide. It has a patchwork of broods, each with its own territory and its own emergence year, with the result that somewhere in the region a major emergence tends to arrive on a rolling schedule. In the current scheme, twelve broods run on the seventeen-year cycle and three run on the thirteen-year cycle, and the different species of *Magicicada* distribute themselves across them. The best-known of the seventeen-year broods is Brood X, the so-called Great Eastern Brood, and its 2021 emergence - spread over roughly fifteen states - drew the most attention of any cicada event in a generation.

The decades occasionally line two broods up at once. In 2024, the thirteen-year Brood XIX and the seventeen-year Brood XIII rose together across the midwest and southeast in an overlap that had not happened in a couple of centuries, briefly giving researchers a rare chance to hold two different clocks side by side. For all the noise these events make, each is a quiet act of demographic gambling: a population that has bet its entire next generation on a single synchronised spring, and on the strategy of overwhelming every predator with numbers rather than with escape.

## The payoff of a life spent underground {#payoff}

Judged by the usual logic of survival, the periodical cicada's life history looks reckless. It spends almost its whole existence hidden, growing slowly on a diet of thin sap, and commits everything to a few exposed weeks in which it can barely be bothered to flee. Measured by the outcome, the strategy has succeeded spectacularly - the genus has persisted for millions of years, with the periodical lifestyle thought to have evolved on the order of four million years ago. The trade is straightforward. Underground development is not a period of hiding to avoid being eaten; it is the accumulation of a standing population that can afford a single enormous, synchronised bet. The numbers that emerge are so overwhelming that predators saturate, and the survivors carry the next generation underground again.

The mystery that keeps the cicadas in the scientific literature is not the noise they make but the timing they quietly achieve. A seventeen-year period, almost perfectly synchronised across an entire region, observed repeatedly across generations - the closest the animal world comes to holding a single appointment it has kept for thousands of years. The insects that pulled it off spend nearly all of that interval in the dark, feeding on roots, waiting on the trees to mark the years, and then keeping the appointment, all at once, in a single unrepeatable spring. That is how the cicada that waits seventeen years underground spends its payoff - not on individual escape, but on a coordinated claim to the entire sky for a month, once every seventeen.

For comparison, other organisms have found radically different ways to survive impossible odds - a jellyfish that can reverse its own life cycle entirely, forfeiting adulthood to become a polyp again, blurs the line between aging and staying young, while the cockroach's reputation for surviving a nuclear winter rests on resilience of a very different and more modest kind. Both are stories of extreme biology, but the cicada's version is a story of time itself - a clock carried in the dark and kept for seventeen years at a stretch.`,
  },

  ar: {
    title: "حشرة الزيز التي تنتظر سبع عشرة سنة تحت الأرض",
    slug: "cicada-17-years",
    imageAlt: "زيز دوري بعينين حمراوين يتسلق جذع شجرة بجانب الهيكل الخارجي الذي انسلخ عنه",
    excerpt:
      "سبع عشرة سنة يتغذى الفرع على نسغ جذور الأشجار في الظلام، ثم يصعد جيل كامل في ربيع واحد. الزيز الدوري، والساعة المبنية على الأعداد الأولية خلفه، واستراتيجية إشباع جميع المفترسات دفعة واحدة.",
    seoTitle: "الزيز الدوري: سبع عشرة سنة تحت الأرض",
    seoDescription:
      "الزيز الدوري ينتظر 13 أو 17 سنة تحت الأرض ثم يخرج بالملايين دفعة واحدة. استراتيجية إشباع المفترسات، ولغز كيفية عدّ السنين.",
    ogTitle: "الحشرة التي تَعُدّ حتى سبعة عشر",
    ogDescription:
      "ثلاث عشرة أو سبع عشرة سنة في الظلام، ثم ربيع واحد صاخب. كيف يوقّت الزيز الدوري خروجه الجماعي، وما علاقة الأعداد الأولية بالبقاء.",
    keywords: [
      "الزيز الدوري سبع عشرة سنة",
      "دورة حياة الزيز الدوري",
      "خروج أسراب الزيز الدوري",
      "استراتيجية إشباع المفترسات",
      "كيف يعدّ الزيز السنين",
    ],
    keyTakeaways: [
      "يقضي الزيز الدوري من جنس ماجيكيكادا 13 أو 17 سنة كفرع تحت الأرض يتغذى على نسغ جذور الأشجار قبل أن يخرج كله معًا في ربيع واحد.",
      "الخروج هو ما يُسمى سربًا — جيل محلي كامل يصعد دفعة واحدة بكثافات تُقدَّر بالمئات في المتر المربع، أعدادًا تغلب المفترسات ويكفي منها ما يعيش ليتكاثر.",
      "فالعشرات 13 و17 عددان أوليان؛ وترى تقليدٌ من النماذج الرياضية أن هذه الدورات يصعب على مفترسات أقصر عمرًا مزامنتها، وهي فكرة تقع ضمن الفرضيات لا الحقائق المثبتة.",
      "تنقسم سبعة أنواع معترَف بها من ماجيكيكادا بين 12 سربًا موثقًا بالدورة السبعينية و3 أسراب بالدورة الثالثة عشرة في شرق الولايات المتحدة.",
      "طريقة عدّ الفرع للسنين غير محسومة كليًا؛ والرواية الأشهر ساعةٌ مبنيةٌ على مواسم الأشجار — فيُقرأ تورّق الربيع واندفاع نسغه علامةً على انقضاء عام آخر.",
      "في 2021 خرج سرب X الأكبر بين الأسراب السبعينية، وفي 2024 صعد السربان XIX (ثلاثي عشري) وXIII (سبعيني) معًا لأول مرة منذ نحو قرنين.",
    ],
    faq: [
      {
        question: "هل يبقى الزيز الدوري تحت الأرض 17 سنة فعلًا؟",
        answer:
          "نعم — فالفرعات التي تفقس من البيض الذي وُضع في شقوق الأغصان تنزل إلى التربة وتقضي نحو 17 سنة (بعض الأنواع 13) متغذية على نسغ جذور الأشجار. طوال هذه المدة تنمو ببطء وتنسلخ مرات داخل التربة، ولا تصعد إلا في ربيع السنة الأخيرة.",
      },
      {
        question: "لماذا يهمّ الرقمان 17 و13 إلى هذا الحد؟",
        answer:
          "لأنهما عددان أوليان، لا يقبلان القسمة إلا على نفسيهما وعلى الواحد. الفرضية، التي بُنيت عبر نماذج فريسة-مفترس، أن فترة سحرية مثل السبع عشرة تشترك في قواسم قليلة مع أزمنة تكاثر مفترساتها الأقصر عمرًا، فلا تستطيع أي منها أن توقّت تكاثرها ليصادف الخروج. فكرة أنيقة، لكنها تبقى فرضية لا حقيقة مثبتة.",
      },
      {
        question: "كيف يعدّ الزيز حتى سبعة عشر من دون تقويم؟",
        answer:
          "يعتقد الباحثون أن الفرعات تتعقّب مرور السنة عبر الأشجار التي تتغذى عليها. ففي كل ربيع تورّق الأشجار ويشتدّ تدفّق الماء عبر جذورها، والزيز الذي يشرب ذلك النسغ يسجّل ذلك مرورَ عام واحد. الآلية الجزيئية الدقيقة للعدّ غير محسومة بعد، وهناك حرارة مبكرة غير عادية تخدع الشجرة فتتورّق باكرًا وتربك حساب الحشرة.",
      },
      {
        question: "أليس خروج الزيز مجرد سرب حشرات مزعجة؟",
        answer:
          "هذا الإطار المرعب يفوّت النقطة. فبعيدًا عن أسابيع الضجيج، خروج الكتلة هو استراتيجية إشباع المفترسات: يصعد السرب كله دفعة واحدة بأعدادٍ أكبر مما تستطيع الطيور والثدييات الصغيرة التهامها، فيبقى ما يكفي من البالغين لوضع بيض الجيل القادم بعد عقود. إنه من أكثر استراتيجيات التوقيت تطرفًا في مملكة الحيوان.",
      },
    ],
    markdown: `كل سبع عشرة سنة في أجزاء من شرق الولايات المتحدة تنفتح الأرض. عبر منطقة بحجم بلدٍ صغير تقريبًا، تتسلق أعداد هائلة من الحشرات داكنة اللون ذات العيون الحمراء خارج التربة في الأسابيع نفسها، وتصعد أقربَ الأشجار، وتملأ الهواء بجوقةٍ عالية جدًا تتجاوز في مقياسها صوتَ الطيور العادي. تتزاوج وتضع بيضها ثم تموت خلال نحو شهر، ثم تنطبق الأرض من جديد سبع عشرة سنة أخرى. هذا هو الزيز الدوري، وهو يدير أحد أدق أجهزة قياس الزمن الطويل في العالم الطبيعي.

الحيوانات المعنية أنواعٌ من جنس *ماجيكيكادا*، والانتظار ليس شائعة. فتفقس الفرعات من بيض تُترك في شقوقٍ في الأغصان، وتهوي إلى التربة، وتقضي طفولتها كلها تحت الأرض متغذية على نسغ جذور الأشجار. وطعامها أمْكَنُ مما يبدو — فالسائل الذي تمتصه، وهو النسغ الخام، يوصَف بأنه ماءٌ تقريبًا مع أثرٍ من المغذيات — لذلك يكون النمو بطيئًا وتتراكم السنين. وفي ربيعها الأخير، على موعدٍ يبدو مبرمجًا في ساعتِها لا محكومًا بالطقس، تصعد معًا وتنسلخ آخرَ مرةٍ إلى بالغات مجنحة، وتستهلك انتباهَ العالم فوق الأرض بضعة أسابيع صاخبة.

## ربيع واحد بعد سبع عشرة سنة من الصبر {#clock}

الشيء الأكثر إدهاشًا في الزيز الدوري ليس أنه ينتظر طويلًا، بل أن عددًا كبيرًا جدًا من الأفراد ينتظر المدة نفسها ثم يصعد دفعة واحدة. يسمى الخروج الواحد سربًا — جيلٌ محلي كامل واءم نموَّه السطحي على سنة مشتركة. حين يخرج السرب، يخرج في كل نطاقه في الوقت ذاته، بكثافات وُصفت بالمئات في المتر المربع، وفي أكبر الخروجات بأرقام تبلغ التريليونات من الحشرات عبر ولايات بأكملها.

والتزامن ليس صدفةً سعيدة من تشابه بيولوجي. إنه هو الجوهر. فثمرة الخروج الجماعي استراتيجية اسمها إشباع المفترسات. تلتهمُ الطيورُ والسناجبُ والثديياتُ الصغيرةُ هذا العيدَ المفاجئ، لكن الأزيزَ كثيرٌ جدًا لدرجة أن المفترسات تكتفي، والفائض هائل، ويبقى ما يكفي من البالغين ليتزاوجوا ويضعوا بيضَ جيلٍ لن يُرى قبل عقدٍ ونصف. قاسَت دراسات ميدانية لهذه الخروجات الطيورَ وهي تأخذ حصةً كبيرة من المحصول مع بقاء بقيةٍ سليمة تتكاثر. فالخروج كل سبع عشرة سنة دفعةً واحدة يحوّل أعدادَ المفترسات نفسها ضدَّ الخطر: فمهما شبعوا هذا الربيع، فخروجُهم التالي بعيدٌ جدًا بحيث لا تستطيع مجتمعاتهم بناءَ اعتمادٍ متخصص عليه بين الخروجين.

## سبعة عشر وثلاثة عشر، وقوة العدد الأولي {#prime}

اللغز الثاني لماذا يكون طول الدورتين ما هو عليه — سبعَ عشرة وثلاثَ عشرة سنة — وتبدأ الإجابة المعتادة من الحساب. كلاهما عددٌ أولي: لا يقبل القسمة إلا على نفسه وعلى الواحد. الفرضية، التي بُنيت عبر سلسلة من الأعمال الرياضية والنمذجة، أن فترةً أوليةَ الرقم يصعب على المفترسات استغلالُها. فلو خرج الأزيز على فترةٍ يمكن بلوغها بضربِ دورةِ حياةِ مفترسٍ أقصر في عددٍ صحيح، أمكن لمفترسٍ نظريًا أن يزامنَ تكاثرَه ليقع على الخروج في كل مرة. أما أمام دورةٍ من سبع عشرة سنة، فلن يصطفّ مفترسٌ بجيلٍ من ثلاث سنواتٍ وآخرُ بجيلٍ من خمسٍ مع الأزيز إلا عند تزامناتٍ أندرَ كثيرًا ومتباعدة — نادرًا جدًا ليبني عليها أيُّ مجتمعٍ استراتيجيةَ بقاء.

الفكرة أنيقة فعلًا، ويجب أن تحمل وسمًا صريحًا بأنها فرضية لا حقيقةَ مثبتة. فقد تقاربت نماذجُ رقميةٌ مستقلةٌ على دوراتِ ثلاثِ عشرةَ وسبعِ عشرةَ سنة، بعضها من دون أن يفترض أصلًا مفترسًا يشارك الأزيزَ في موعده، وهذا يعزّز فكرة أن الفترةَ الطويلة نفسها، لا القيمةَ الأوليةَ فقط، هي الجوهرُ التكيفي. وتشير رواياتٌ منافسةٌ بدلًا من ذلك إلى برودةِ الدورات الجليدية في البليستوسين بوصفها المحركَ الأصليَّ الذي أطال الفترةَ تحت الأرض، ثم صقلتْها استراتيجيةُ إشباع المفترسات. وما لا خلاف فيه أن النتيجةَ تتربع في الطبيعة بوصفها واحدةً من أكثر تاريخيات الحياة تميزًا رياضيًا، وأن دورتيِ البقاء الصامدتين تقعان، كلتاهما، على عددين أوليين.

## كيف يعدّ الفرعُ السنين {#counting}

لا يملك الأزيزُ تقويمًا، ومع ذلك يخرج سربٌ كاملٌ في ربيعِ السنةِ نفسها بعدَ سنواتٍ من وضع بيضه. وسؤال كيف يضبط الفرعُ الوقتَ تحت الأرض ليس محسومًا كليًا بعد، وهو من النقاشات الحية في الميدان. الروايةُ الأشهرُ تكرارًا ساعةٌ مبنيةٌ على مواسم الأشجار. فلأن الفرعاتِ تقضي حياتَها تشرب من جذور الأشجار، فهي مرهفةُ الارتباط بإيقاع الأشجار. في كل ربيع تورّقُ الأشجارُ ويشتدُّ تدفقُ الماء عبر جذورها مع سحبِ القمةِ للنسغ إلى الأعلى، فتأخذُ الأزيزُ الشاربةُ ذلك الاندفاعَ علامةً على انقضاء عامٍ آخر. سبعةَ عشرةَ ربيعًا تقرؤها الشجرة، فيكتمل العدّ.

هذه الروايةُ وئامُها مع البيولوجيا جيد، لأنها تعطي السنوات مرتكزًا ماديًا داخل بيئة الفرع بدلًا من أن تطالب بساعةٍ بيولوجيةٍ حرةِ الدقةِ على مدارِ عقدين. غير أن الآلية الجزيئية الدقيقة — كيف يُخزَّن ويُجمَع كلُّ إشارةِ ربيع — ما تزال غيرَ مجلِيَّة، وهناك التواءٌ موثق. ففي ربيعٍ حارٍ مبكرٍ بشكلٍ غير عادي، لُوحظت أشجارٌ تورّقُ باكرًا ثم تندفع ثم تتوقف؛ وفي هذه الظروف يبدو أن بعض الأزيز يخطئُ العدَّ، فتتعجل الخروجَ بأربع سنوات، وتنفصل قطعٌ من السرب خارجَ موعدها لتُشكِّل ببطءٍ بذرةَ سربٍ جديد. تغيُّرُ المناخ، بتخليطه توقيتَ الأشجار نفسِها، يُعامل اليومَ بوصفه خطرًا حقيقيًا على الساعة التي تعتمد عليها الحشرات.

## اثنا عشر سربًا من السبع عشرة، وثلاثة من الثلاث عشرة {#broods}

ليس في شرق الولايات المتحدة زيزٌ دوريٌّ واحدٌ يخرج على مستوى البلاد. بل فسيفساءُ أسرابٍ، لكلّ سربٍ منطقته وسنةُ خروجه، بحيث يصل خروجٌ كبيرٌ في مكانٍ ما من المنطقة على جدولٍ متدحرج. في التقسيم الحالي، اثنا عشر سربًا تسير على دورةِ السبعِ عشرةَ سنةً وثلاثةُ أسرابٍ على دورةِ الثلاثِ عشرة، وتتوزع الأنواعُ المختلفةُ من *ماجيكيكادا* عبرها. أشهرُ الأسرابِ السبعينيةِ السربُ X المسمى السربَ الشرقيَّ الأعظم، وخروجه في 2021 — الممتدُّ على نحوِ خمسِ عشرةَ ولاية — جلب أكبرَ قدرٍ من الانتباه لأي حدثِ أزيزٍ في جيل.

ويصطف العقدان أحيانًا معًا بين سربين. ففي 2024 صعد السربُ XIX (ثلاثي عشري) والسربُ XIII (سبعيني) معًا عبر الغرب الأوسط والجنوب الشرقي في تقاطعٍ لم يحدث منذ نحو قرنين، ممنحًا الباحثين فرصةً نادرةً لإمساك ساعتين مختلفتين جنبًا إلى جنب. وكلُّ هذه الأحداث، رغم ضجيجها، عملٌ هادئ من المقامرة الديموغرافية: جيلٌ راهن بجيله القادم كله على ربيعٍ متزامنٍ واحد، وعلى استراتيجيةِ إغراقِ كلِّ مفترسٍ بالأعدادِ لا بالهرب.

## ثمرة حياةٍ قضيت تحت الأرض {#payoff}

إذا قيس بمنطق البقاء المعتاد، تبدو حياةُ الزيز الدوري متهوِّرة. فهو يقضي كادحةُ وجوده مختبئًا، نائمًا ببطءٍ على طعامٍ رقيقٍ من النسغ، ويرهن كلَّ شيءٍ على أسابيع مكشوفةٍ لا يكاد يزعج نفسه بالفرار فيها. وحين تقاس بالنتيجة، نجحت الاستراتيجية نجاحًا مذهلًا — فقد استمر الجنس ملايينَ السنين، ويُظن أن نمطَ الحياة الدوريَّ تطور قبل نحو أربعةِ ملايينِ سنة. المقايضةُ مباشرة. فالتطورُ تحت الأرض ليس فترةَ اختباءٍ لتجنب الالتهام؛ بل تراكمُ جماعةٍ قائمةٍ تستطيع أن تراهن رهانًا واحدًا هائلًا متزامنًا. والأعدادُ الخارجةُ ساحقةٌ لدرجة أن المفترسات تشبع، وينقل الناجون الجيلَ القادمَ تحت الأرض من جديد.

اللغز الذي يُبقي الأزيزَ في الأدبيات العلمية ليس الضجيجَ الذي تصدره بل التوقيتَ الذي تحققه بهدوء. فترةُ سبعِ عشرةَ سنة، متزامنٌ تقريبًا عبر المنطقةِ كلِّها، مرصودٌ مرارًا عبر الأجيال — أقربُ ما يكون في عالم الحيوان إلى إمساكِ موعدٍ واحدٍ حافظت عليه منذ آلافِ السنين. والحشراتُ التي نجحت في ذلك تقضي كادحةُ تلكَ الفترةِ في الظلام، متغذيةً على الجذور، منتظرةً الأشجارَ لتمضي السنين، ثم تفي بالموعد، دفعةً واحدة، في ربيعٍ واحدٍ لا يتكرر. هكذا تنفقُ الزيزةُ التي انتظرت سبعَ عشرةَ سنة ثمرتَها — لا على الهربِ الفردي، بل على مطالبةٍ منسقةٍ بالسماءِ كلِّها لشهرٍ واحد، مرةً كلَّ سبعَ عشرةَ سنة.

وعلى سبيل المقارنة، وجدت كائناتٌ أخرى طرقًا مختلفةَ جذريًا للنجاةِ من الصعابِ المستحيلة — فقنديلُ البحرِ لا الفاني يستطيع أن يعكس دورةَ حياته كليًا، متخليًا عن البلوغِ ليصبح بوليبًا من جديد، فيمزج الحدَّ الفاصل بين الشيخوخةِ والبقاءِ شبابًا، بينما سمعةُ الصرصورِ في النجاةِ من شتاءٍ نوويٍ تعتمد على صمودٍ من نوعٍ آخرَ وأكثرَ تواضعًا. كلتاهما قصتا بيولوجيا متطرفة، لكن قصةَ الأزيزِ قصةٌ عن الزمنِ نفسه — ساعةٌ محمولةٌ في الظلامِ محفوظةٌ سبعَ عشرةَ سنةً بلا انقطاع.`,
  },
};
