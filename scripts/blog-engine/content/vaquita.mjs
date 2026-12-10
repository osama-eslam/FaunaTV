/**
 * The vaquita — Phocoena sinus — the small porpoise endemic to the northern
 * (upper) Gulf of California.
 *
 * SOURCING NOTE: The defining feature of this story is that nobody wants to
 * kill the vaquita. It is not hunted for anything it carries. Its collapse is
 * bycatch — collateral death in gillnets set for another species entirely
 * (totoaba, whose swim bladder is trafficked). Population figures are survey
 * estimates and are hedged as such: acoustic monitoring (Jaramillo-Legorreta
 * et al. 2019) documented a ~45%/year decline through 2018 and <19 individuals;
 * later expert-elicitation visual counts are ranges (2023: 8-13; 2024: 6-8;
 * 2025: 7-10), too uncertain for trend claims. The 2017 captive-rescue attempt
 * failed, and is reported as such. Genomic work (Robinson et al. 2022) and its
 * recovery-modelling caveats are from the published literature.
 */

export default {
  key: "vaquita",
  publishedAt: "2026-05-05",
  category: "conservation",
  tags: ["extinction", "human-wildlife-conflict", "field-research", "north-america", "whale"],
  imageQueries: [
    "vaquita Phocoena sinus Gulf of California",
    "vaquita porpoise",
    "Phocoena sinus vaquita",
  ],

  sources: [
    { title: "Jaramillo-Legorreta et al. (2019) — 'Decline towards extinction of Mexico's vaquita porpoise', Royal Society Open Science", publisher: "The Royal Society", note: "Acoustic-monitoring analysis documenting the ~45%/year decline through 2018 and a population estimated at fewer than 19 individuals by summer 2018." },
    { title: "Rojas-Bracho et al. — annual vaquita survey reports (expert-elicitation visual counts) and the acoustics-based survey design", publisher: "CONANP / IUCN-Cetacean Specialist Group", note: "Source for visual survey totals (2023: 8-13; 2024: 6-8; 2025: 7-10), the calf observations, and the ZTA concrete-block enforcement effort. Figures are estimates with wide uncertainty and should be read as such." },
    { title: "Rojas-Bracho et al. (2019) — vaquita rescue attempt report; Pennisi (2017), 'Killed in the act' / news reports of the 2017 captive rescue", publisher: "Science / veterinary literature", note: "Documents the 2017 attempt to bring vaquitas into temporary captivity: a juvenile was captured and released under stress, and an adult female died shortly after capture." },
    { title: "Robinson et al. (2022) — vaquita population-genomics study", publisher: "published genomics literature (genome-wide data)", note: "Evidence that the vaquita has been rare and at small effective population size across deep evolutionary time, and the conclusion that recovery is plausible from very few individuals — but only if gillnet mortality is eliminated." },
    { title: "IUCN Red List — Phocoena sinus, Critically Endangered", publisher: "International Union for Conservation of Nature", note: "Consensus designation of the vaquita as the most endangered marine mammal; status and bycatch context." },
  ],

  en: {
    title: "The Vaquita: The Last Porpoise of the Gulf of California",
    slug: "vaquita",
    imageAlt: "A small vaquita porpoise surfacing in the Gulf of California",
    excerpt:
      "The vaquita is the most endangered marine mammal alive, and no one is trying to kill it. Its fins carry nothing valuable, its meat is not prized, and its blubber feeds no market. It is being removed anyway — drowned as collateral in nets set for a fish nobody eats, only its swim bladder buys.",
    seoTitle: "The Vaquita: The Last Porpoise of the Gulf of California",
    seoDescription:
      "The vaquita is the most endangered marine mammal, and nobody hunts it. It dies as bycatch in gillnets set for totoaba, fished for a swim bladder trafficked to Asia.",
    ogTitle: "The Vaquita: Drowned as Collateral",
    ogDescription:
      "The most endangered marine mammal is not hunted, poached or wanted for anything it carries. It dies in nets set for another species.",
    keywords: ["vaquita", "vaquita porpoise", "Phocoena sinus", "Gulf of California bycatch", "totoaba swim bladder", "most endangered marine mammal", "vaquita conservation"],
    keyTakeaways: [
      "The vaquita, Phocoena sinus, is generally described as the most endangered marine mammal — a small porpoise found only in the northern Gulf of California.",
      "Nobody hunts it. It carries nothing valuable: its collapse is bycatch, death in gillnets set for another species.",
      "Acoustic monitoring estimated a decline of roughly 45% per year through 2018, with fewer than 19 individuals believed to remain by summer of that year.",
      "The nets that kill it are set for totoaba, a fish poached for its swim bladder, which is trafficked illegally to Asian markets.",
      "A 2017 attempt to bring a few vaquitas into temporary captivity failed: one captured female died and a stressed juvenile was released.",
      "Later visual survey counts are ranges with wide uncertainty (roughly 7-10 in a 2025 estimate), and recovery from so few individuals is judged plausible only if gillnet deaths stop.",
    ],
    faq: [
      {
        question: "Why is the vaquita dying out if nobody hunts it?",
        answer:
          "Bycatch. The vaquita is inadvertently caught and drowned in gillnets — vertical walls of fine mesh set in its waters. The nets are deployed for other catch, principally totoaba, a large fish poached for its swim bladder. The vaquita has nothing anyone wants, which makes its extinction a purely incidental one.",
      },
      {
        question: "How many vaquitas are left?",
        answer:
          "No one knows to a precise figure, and survey estimates come with wide uncertainty. Acoustic monitoring in 2018 put the population at fewer than 19. Subsequent visual surveys using expert elicitation came back with ranges — about 8-13 in 2023, 6-8 in 2024, and 7-10 in 2025 — with the authors cautioning that the totals are too uncertain to call a trend with confidence.",
      },
      {
        question: "What is the totoaba connection?",
        answer:
          "The nets that kill vaquitas are set for totoaba, another fish of the same waters. Totoaba swim bladders are dried and trafficked illegally to Asian markets, where they are sold in the same trade lane as shark fin and other luxury seafood. The vaquita is not the target — it is killed en route, so to speak, in nets meant for a fish that is itself being poached toward its own decline.",
      },
      {
        question: "Can the vaquita be saved?",
        answer:
          "Possibly, under a narrowly defined condition. Modelling and genomics indicate recovery could be feasible even from a very small surviving population — provided gillnet mortality is eliminated. That requires, in practical terms, keeping illegal nets out of the small area the survivors use, which has been attempted with a Zero Tolerance Area and concrete blocks fitted with hooks to entangle nets. The numbers are so low that the margin for error is essentially zero.",
      },
    ],
    markdown: `The vaquita is the most endangered marine mammal on the planet, and the strangest thing about it is that no one is trying to kill it.

It is not hunted for its teeth, like sharks are for fin. It is not killed for its horn, or its ivory, or a body part that enters any traditional medicine. Its meat commands no market. The vaquita, *Phocoena sinus*, carries nothing that a single buyer anywhere on earth wants. And it is nonetheless vanishing, drowned as an accidental passenger in nets set for an entirely different fish — a fish that is itself dying out in the same waters.

The Gulf of California is one of the most productive marine systems on Earth, and it holds one of the least forgiving conservation stories. This is a story about what happens when an animal's only offence is swimming where another species is being overfished.

## A porpoise built for a small world {#the-animal}

The vaquita is one of the smallest cetaceans, and almost certainly the smallest porpoise. Adults reach little more than a metre and a half and weigh perhaps fifty kilograms — small, shy, and grey, with the dark rings around the eyes that gave the species its name: *vaquita*, Spanish for "little cow."

It is endemic, meaning it evolved in one place and lives nowhere else. Its home range is a modest patch of shallow water at the northern, uppermost end of the Gulf of California, an area estimated in the range of a few thousand square kilometres — vanishingly small for a marine mammal. Porpoises in general are coastal animals, and the vaquita is one of the most restricted of all.

That tiny range is the first structural weakness. Everything bad that can happen to a species happens faster when the whole species occupies a patch of sea a fisherman can cross in hours.

## The decline, measured {#the-numbers}

The vaquita's collapse is unusually well documented, precisely because it happened on a timescale scientists could watch.

The first full visual survey in 1997 produced an estimate in the hundreds of individuals. By 2008 that estimate had roughly halved. The numbers kept falling through the next decade, and the crucial evidence came from acoustics rather than sight — vaquitas are hard to see from a boat, but they make distinctive high-frequency clicking sounds that electronic detectors can record reliably.

Acoustic monitoring became the backbone of the population estimate. The analysis published in 2019 found the population had been declining at an estimated rate of the order of forty-five percent per year, and put the number believed to remain by the summer of 2018 at fewer than nineteen individuals.

At a rate like that, the arithmetic is brutal and unforgiving: a small number shrinking by nearly half every single year arrives at vanishing in a very few years. The acoustic record is why the vaquita is described, with a hedge that is scientific rather than rhetorical, as the most endangered marine mammal.

## A fish nobody eats {#totoaba}

The reason the vaquita is dying is not poaching of the vaquita. It is bycatch — the accidental capture and drowning of an animal caught up in fishing gear aimed at something else.

The something else is the totoaba, a large fish — the Gulf corvina, in plain terms — that lives in the same upper Gulf waters. Totoaba was historically abundant and is now itself severely depleted. What drives the illegal fishery is not its meat but its swim bladder, the buoyancy organ the fish uses to control depth. Dried totoaba swim bladders are trafficked, illicitly, in the same luxury-seafood trade lane that moves shark fin into East Asian markets, and command very high prices there.

The nets that target totoaba are gillnets — near-invisible vertical sheets of fine mesh. A porpoise sweeping through one gets its snout tangled, cannot surface to breathe, and drowns. No part of the animal is wanted. It is simply in the way.

That is the central, uncomfortable fact of the vaquita's extinction: it is being removed as collateral damage in the killing of another fish for a body part neither fish was meant to lose.

## The shrinking sanctuary {#the-refuge}

The response to the collapse has been, at every step, a decision about nets.

Mexico created a biosphere reserve in the upper Gulf and then a specific vaquita refuge, and later banned gillnets across the broad area. The problem is that a ban depends on enforcement, and enforcement in remote, low-supervision waters has been imperfect at best. As the illegal totoaba fishery persisted, the vaquita's range contracted toward the one area where enforcement was most concentrated.

That small patch became the Zero Tolerance Area. In recent years concrete blocks fitted with hooks have been sunk there to snag and destroy any gillnet that enters — a deliberately hostile designed landscape, an underwater fence meant to make fishing there physically difficult and ruinous to gear.

The awkward truth is that the remnant population appears to have stabilised, or at least stopped falling at the catastrophic rate, within that protected strip, at a count so low it is measured in single figures. Acoustic and later visual surveys in successive years returned estimates on the order of eight to thirteen in 2023, six to eight in 2024, and seven to ten in 2025 — ranges with wide uncertainty, which the researchers caution are too imprecise to prove any trend beyond the absence of the old catastrophic slide.

## The rescue that failed {#the-rescue}

At one point the conservation plan took a far more interventionist turn: catch some vaquitas and hold them temporarily in a protected pen, so the species could survive whatever the nets were doing in the wild.

In 2017, after years of preparation, the attempt was made. It broke down almost immediately. One animal — a juvenile — was captured, showed obvious and severe stress, and had to be released. An adult female was captured and died shortly afterwards. With the entire known population at the time numbering so few, losing a single adult was a catastrophe in itself, and the captive-rescue programme was abandoned.

It is worth being precise about why it failed. The stresses of capture are severe for any cetacean, and porpoises are notoriously more fragile than their larger, hardier relatives. Not every extinction-prevention tool works, and this one demonstrably did not. The species' survival was thrown back entirely on keeping nets out of the water.

## Accidental extinction {#accidental}

There is a particular, almost clinical quality to the vaquita's situation that sets it apart from the great poaching tragedies.

When you read about {{link:pangolin-trafficking|the pangolin}} or {{link:sudan-white-rhino|the northern white rhino}}, the killer is appetite — a genuine, lucrative demand for something the animal carries, met by organised killing. Those stories are grim, but at least they have an identifiable motive and a market that policy can in principle strangle.

The vaquita has no such motive. Nobody on earth desires a part of a vaquita. Its extinction is not the product of wanting it; it is the product of indifference — a porpoise that happens to share water with a fish that is being poached, drowning in equipment meant for a different quarry. In that sense it is closer in shape to the {{link:saiga-die-off|saiga die-off}}, where animals were killed not by deliberate pursuit but by a chain of circumstances arming an ordinary agent into lethality — though here the agent is steel mesh rather than bacteria.

## Whether the last dozen can come back {#recovery}

The final question is whether a species at roughly ten individuals can come back — and the published science offers a guarded maybe.

Genomics work has found that the vaquita has apparently been a small population for an extraordinarily long evolutionary time — on the order of thousands of years at an effective size around a few thousand — rather than a recently depleted one. That matters because it means the species did not carry the sort of severe inbreeding load that a long history of extreme rarity usually stacks up.

Population models built on that genetic data suggest a real chance of recovery even from a founding group as small as roughly ten individuals — but the models are emphatic that the chance collapses if gillnet mortality continues, or if the number left drops below that floor. The arithmetic tolerates no further loss, and it tolerates no net in the wrong patch of water.

That is the whole of the vaquita's future, reduced to a single condition: remove the nets from the last refuge, and hope the few that remain do what porpoises do. It is a narrow, precise, wryly unglamorous path to survival — which is exactly what a species that dies from being an inconvenience deserves as its second chance.
`,
  },

  ar: {
    title: "فاكيتا: آخر خنزير بحر في خليج كاليفورنيا",
    slug: "vaquita",
    imageAlt: "خنزير بحر صغير من نوع فاكيتا يطفو على سطح مياه خليج كاليفورنيا",
    excerpt:
      "فاكيتا هي أشد الثدييات البحرية المهددة بالانقراض على الإطلاق، ولا أحد يحاول قتلها. لا زعانفها تحمل شيئًا ثمينًا ولا لحمها مطلوب ولا دهنها يغذي سوقًا. ومع ذلك فهي تُزال من الوجود — غَرِقًا عرضيًا في شباك أُعدت لسمكة لا يأكلها أحد ولا يُباع منها سوى المثانة الهوائية.",
    seoTitle: "فاكيتا: آخر خنزير بحر في خليج كاليفورنيا",
    seoDescription:
      "فاكيتا أشد الثدييات البحرية المهددة بالانقراض، ولا أحد يصطادها. انحدارها صيدٌ عرضي — موت في شباك أُعدت للسمكة توتوابا التي تُهرَّب مثانتها الهوائية إلى آسيا.",
    ogTitle: "فاكيتا: غَرِقًا بوصفها ثمنًا جانبيًا",
    ogDescription: "أشد الثدييات البحرية تهديدًا لا تُصطاد ولا يُطلب منها شيء. إنها تموت في شباك أُعدت لنوع آخر.",
    keywords: ["فاكيتا", "خنزير البحر فاكيتا", "فوكوينا سينوس", "صيد عرضي خليج كاليفورنيا", "مثانة توتوابا الهوائية", "أشد الثدييات البحرية المهددة", "حفظ الفاكيتا"],
    keyTakeaways: [
      "فاكيتا، فوكوينا سينوس، توصف عمومًا بأنها أشد الثدييات البحرية المهددة بالانقراض — خنزير بحر صغير يوجد فقط في شمال خليج كاليفورنيا.",
      "لا أحد يصطادها. فهي لا تحمل شيئًا ثمينًا: انهيارها صيدٌ عرضي، موتٌ في شباك أُعدت لنوع آخر.",
      "قدر المراقبة الصوتية انحدارًا بنحو 45% سنويًا حتى 2018، مع بقاء عدد يُقدَّر بأقل من 19 فردًا بحلول صيف تلك السنة.",
      "الشباك التي تقتلها أُعدت لسمكة توتوابا، التي تُصاد جائرًا لأجل مثانتها الهوائية المهرَّبة إلى أسواق آسيوية.",
      "فشلت محاولة 2017 لنقل بضعة أفراد إلى أسر مؤقت: ماتت أنثى أُسرت وأُطلق صغيرٌ تحت ضغط شديد.",
      "حسابات المسح البصري اللاحقة نطاقات واسعة الهامش (نحو 7-10 في تقدير 2025)، ويُرَجَّح التعافي من هذا العدد الضئيل فقط إذا توقف الموت في الشباك.",
    ],
    faq: [
      {
        question: "لماذا تنقرض الفاكيتا مع أن أحدًا لا يصطادها؟",
        answer:
          "صيدٌ عرضي. تُعلق الفاكيتا وتغرق مصادفةً في شباك خيشومية — جدرانٌ رأسية من شبكة رفيعة تُنصب في مياهها. تُنشر تلك الشباك لعائد آخر، أساسًا سمكة توتوابا التي تُصاد جائرًا لأجل مثانتها الهوائية. والفاكيتا لا تملك شيئًا يريده أحد، وهو ما يجعل انقراضها عرضيًا خالصًا.",
      },
      {
        question: "كم بقي من الفاكيتا؟",
        answer:
          "لا يعرف أحد عددًا دقيقًا، وتأتي تقديرات المسح بهوامش واسعة. وقد وضع المراقبة الصوتية عددَ السكان في 2018 بأقل من 19 فردًا. وعادت المسوحات البصرية اللاحقة بتقنية الاستقراء الخبير بنطاقات — نحو 8-13 في 2023 و6-8 في 2024 و7-10 في 2025 — محذّرين من أن الأرقام أقل من أن تُثبت اتجاهًا بدقة.",
      },
      {
        question: "ما علاقة سمكة توتوابا بذلك؟",
        answer:
          "الشباك التي تقتل الفاكيتا أُعدت لسمكة توتوابا، سمكة أخرى تعيش في المياه نفسها. تُجفَّف مثانات توتوابا الهوائية وتُهرَّب جائرًا إلى أسواق آسيوية، حيث تُباع في المسار التجاري نفسه لزعنفة القرش وغيره من المأكولات الفاخرة. فالفاكيتا ليست الهدف — إنها تُقتل عرضًا، في شباك أُعدت لسمكة تُصاد هي الأخرى نحو انقراضها.",
      },
      {
        question: "هل يمكن إنقاذ الفاكيتا؟",
        answer:
          "ربما، بشرط ضيق التحديد. تشير النمذجة وعلم الجينوم إلى أن التعافي قد يكون ممكنًا حتى من عدد ناجٍ ضئيل جدًا — شرط إزالة الموت في الشباك الخيشومية تمامًا. ويتطلب ذلك عمليًا إبقاء الشباك غير القانونية خارج المنطقة الصغيرة التي يستخدمها الناجون، وقد حُورب ذلك بمنطقة صفر تسامح وبكتل خرسانية مزودة بخطاطيف لتشابك الشباك. والأعداد منخفضة جدًا حتى أن هامش الخطأ معدوم.",
      },
    ],
    markdown: `فاكيتا هي أشد الثدييات البحرية المهددة بالانقراض في الكوكب، وأغرب ما فيها أن أحدًا لا يحاول قتلها.

فهي لا تُصاد لأسنانها كما تُصاد أسماك القرش لزعنفتها. ولا تُقتل لأجل قرنٍ أو عاج أو عضوٍ يدخل أي دواء تقليدي. ولحمها لا يقبل عليه أي سوق. فاكيتا، *فوكوينا سينوس*، لا تحمل شيئًا يريده مشترٍ واحد في أي مكان على وجه الأرض. ورغم ذلك فهي تتلاشى — غَرِقًا بوصفها راكبًا عرضيًا في شباك أُعدت لسمكة مختلفة تمامًا، سمكة تكاد هي نفسها تموت في المياه ذاتها.

فخليج كاليفورنيا من أكثر المنظومات البحرية إنتاجية في العالم، وهو يضم من قصص الحفظ ما لا يرحم. وهذه قصة عن ما يحدث حين لا يكون ذنب الحيوان الوحيد أنه يسبح في مياه يُصطاد فيها نوعٌ آخر بجهدٍ مفرط.

## خنزير بحر مبني لعالم صغير {#the-animal}

الفاكيتا من أصغر الحيتانيات، وهو شبه مؤكد أصغر الخنازير البحرية. إذ يبلغ البالغ ما يزيد قليلًا على متر ونصف ويزن ربما خمسين كيلوغرامًا — صغيرٌ وخجول ورمادي، بالحلقات الداكنة حول العينين التي أعطت النوع اسمه: *فاكيتا*، وهي كلمة إسبانية تعني «البقرة الصغيرة».

وهو مستوطن، أي إنه تطوّر في موضعٍ واحد ولا يعيش في غيره. فموئله بقعة متواضعة من المياه الضحلة في الطرف الشمالي الأقصى من خليج كاليفورنيا، في منطقة تقدَّر بنحو بضعة آلاف كيلومتر مربع — صغيرة إلى حدٍّ مدهش لثديي بحري. فالخنازير البحرية عمومًا حيوانات ساحلية، والفاكيتا من أشدها تقيدًا بموئل واحد.

تلك البقعة الصغيرة أول نقطة ضعف بنيوية. فكل ما هو سيئ يمكن أن يصيب نوعًا يحدث أسرع حين يحتله كله في رقعة بحر يعبرها صياد في ساعات.

## الانحدار، بالقياس {#the-numbers}

انهيار الفاكيتا موثق على نحو غير معتاد، على وجه التحديد لأنه حدث على مقياس زمني تمكن العلماء من مشاهدته.

أعطى أول مسح بصري كامل عام 1997 تقديرًا في حدود مئات الأفراد. وبحلول 2008 كان ذلك التقدير قد انخفض إلى نحو النصف تقريبًا. وواصلت الأرقام الهبوط خلال العقد التالي، وجاء الدليل الأهم من الصوتيات لا من البصر — إذ يصعب رؤية الفاكيتا من قارب، لكنها تصدر نقرات عالية التردد مميزة تستطيع كاشفات إلكترونية تسجيلها بموثوقية.

فصارت المراقبة الصوتية العمود الفقري لتقدير السكان. ووجد التحليل المنشور عام 2019 أن السكان ينحدرون بمعدل تقديري في حدود خمسة وأربعين بالمئة سنويًا، وأن العدد المعتقد أنه بقي بحلول صيف 2018 أقل من تسعة عشر فردًا.

فعلى معدل كهذا يكون الحساب قاسيًا لا يرحم: عدد صغير يتقلص بنحو النصف كل عام يبلغ الفناء في سنوات قليلة جدًا. والسجل الصوتي هو سبب وصف الفاكيتا، بتحفظٍ علمي لا بلاغي، بأنها أشد الثدييات البحرية المهددة.

## سمكة لا يأكلها أحد {#totoaba}

سبب موت الفاكيتا ليس اصطياد الفاكيتا. بل صيدٌ عرضي — أسرٌ وغرقٌ مصادف لحيوان علِق بأداة صيد تستهدف شيئًا آخر.

والشيء الآخر هو التوتوابا، سمكة كبيرة — كورفينا الخليج بعبارة ميسّرة — تعيش في مياه الخليج الشمالية نفسها. كانت التوتوابا وفيرة تاريخيًا وهي اليوم منضبة هي نفسها بشدة. وما يحرك مصيدة غير القانونية ليس لحمها بل مثانتها الهوائية، العضو الذي تستخدمه للتحكم في العمق. فتُجفَّف مثانات التوتوابا وتُهرَّب، خلافًا للقانون، في المسار التجاري نفسه للأغذية الفاخرة الذي ينقل زعنفة القرش إلى أسواق شرق آسيا، وتبلغ هناك أسعارًا بالغة الارتفاع.

فالشباك التي تستهدف التوتوابا شباك خيشومية — صفائح رأسية شبه شفافة من شبكة رفيعة. وخنزير البحر الذي يعبر واحدة منها تتشابك خطمه فلا يستطيع الصعود إلى السطح ليتنفس فيغرق. ولا يُراد أي جزء من الحيوان. إنه في الطريق ببساطة.

تلك هي الحقيقة المحورية غير المريحة في انقراض الفاكيتا: أنها تُزال بوصفها ثمنًا جانبيًا في قتل سمكة أخرى لأجل عضوٍ لم يكن من المفترض أن يفقد أصلًا.

## الملاذ المتقلص {#the-refuge}

كان الاستجابة للانهيار في كل خطوة قرارًا بشأن الشباك.

أنشأت المكسيك محمية محيطًا حيويًا في أعالي الخليج ثم ملاذًا خاصًا للفاكيتا، وحظرت لاحقًا الشباك الخيشومية في المنطقة الواسعة. والمشكلة أن الحظر يعتمد على الإنفاذ، وكان الإنفاذ في مياه نائية قليلة الرقابة غير كامل أحسن الأحوال. وبقاء مصيدة التوتوابا غير القانونية تقلص نطاق الفاكيتا نحو المنطقة الواحدة حيث كان الإنفاذ أشد تركيزًا.

فصارت تلك البقعة الصغيرة منطقة الصفر تسامح. وفي السنوات الأخيرة أُغرقت فيها كتل خرسانية مزودة بخطاطيف لتشتبك بكل شبكة خيشومية تدخل وتدمرها — منظر طبيعي مصمم بمعاداة متعمدة، سياج تحت الماء صُنع ليصيّر الصيد هناك صعبًا ماديًا ومهلكًا للعتاد.

والحقيقة المحرجة أن السكان الباقين يبدو أنهم استقروا، أو على الأقل توقف هبوطهم بالمعدل الكارثي، داخل ذلك الشريط المحمي، بعدد منخفض جدًا يُقاس بالأرقام الآحاد. وعادت المسوحات الصوتية ثم البصرية في سنوات متتالية بتقديرات في حدود ثمانية إلى ثلاثة عشر عام 2023، وستة إلى ثمانية عام 2024، وسبعة إلى عشرة عام 2025 — نطاقات واسعة الهامش، حذّر الباحثون من أنها أصغر من أن تُثبت أي اتجاه سوى غياب الانزلاق الكارثي القديم.

## الإنقاذ الذي فشل {#the-rescue}

اتخذت خطة الحفظ عند نقطة ما منحى أكثر تدخلًا بكثير: اصطياد بعض الفاكيتا وإمساكها مؤقتًا في حظيرة محمية، لتعيش الأنواع مهما فعلت الشباك في البرية.

عام 2017، بعد سنوات من التحضير، جرت المحاولة. فانهارت شبه فورًا. أحد الحيوانات — صغير — أُسر وأظهر ضغطًا شديدًا واضحًا واضطر إطلاقه. وأُنثى بالغة أُسرت فماتت بعد فترة وجيزة. ومع تعداد السكان المعروف كله آنذاك بهذه الضآلة، كان فقدان بالغ واحد كارثة بحد ذاتها، فتُرك برنامج الإنقاذ بالأسر.

ويجدر الدقة في سبب الفشل. فإجهاد الأسر شديد لأي حيتاني، والخنازير البحرية معروفة بأنها أهش من قراباتها الأكبر والأصلب. فليست كل أداة لمنع الانقراض تنجح، وهذه لم تنجح بوضوح. فأُلقي بقاء النوع كله على إبقاء الشباك خارج الماء.

## الانقراض العرضي {#accidental}

للوضع الخاص بالفاكيتا جودة شبه سريرية تميزه عن مآسي الاصطياد الكبرى.

فحين تقرأ عن {{link:pangolin-trafficking|النمل الحرشفي}} أو {{link:sudan-white-rhino|وحيد القرن الأبيض الشمالي}}، فالقاتل شهية — طلب حقيقي مربح على شيء يحمله الحيوان، يقابله قتل منظم. تلك القصص قاتمة، لكن لها دافعًا يمكن تحديده وسوقًا يمكن للسياسة خنقه من حيث المبدأ.

أما الفاكيتا فلا دافع لها من هذا القبيل. إذ لا يوجد على وجه الأرض من يرغب بجزء من فاكيتا. فانقراضها ليس نتاج الرغبة بها، بل نتاج اللامبالاة — خنزير بحر يشارك ماءً سمكةً تُصاد جائرًا، فيغرق في عتاد أُعد لهدف آخر. وبهذا المعنى هو أقرب شكلًا إلى {{link:saiga-die-off|نفوق السايغا الجماعي}}، حيث قُتلت الحيوانات لا بمطاردة متعمدة بل بسلسلة ظروف سلّحت عاملًا عاديًا حتى صار قاتلًا — مع أن السلاح هنا شبكة فولاذية لا بكتيريا.

## هل يمكن أن تعود العشرات الأخيرة {#recovery}

السؤال الأخير هل يمكن لنوعٍ في حدود عشرة أفراد أن يعود — والعلم المنشور يقدم «ربما» محفوفة.

وجدت أبحاث الجينوم أن الفاكيتا يبدو أنه كان مجتمعًا صغيرًا لزمن تطوري طويل على نحو استثنائي — في حدود آلاف السنين بحجم فعلي حول بضعة آلاف — لا مجتمعًا استُنزف حديثًا. وهذا مهم لأنه يعني أن النوع لم يحمل العبء الوخيم لتدهور زواج الأقارب الذي تكدّسه عادةً ندرةٌ قصوى طويلة الأمد.

وتقترح نماذج السكان المبنية على تلك البيانات الجينية فرصة حقيقية للتعافي حتى من مجموعة تأسيسية صغيرة بقدر عشرة أفراد تقريبًا — لكن النماذج قاطعة بأن الفرصة تنهار إذا استمر الموت في الشباك الخيشومية، أو هبط العدد الباقي دون ذلك الحد الأدنى. فالحساب لا يحتمل أي خسارة إضافية، ولا يحتمل شبكةً في الرقعة الخاطئة من الماء.

ذلك هو مستقبل الفاكيتا كله، مختزلًا في شرط واحد: أزل الشباك من الملاذ الأخير، وارْجُ أن يفعل القلائل الباقون ما تفعله الخنازير البحرية. إنه طريق ضيق دقيقٍ باهرٌ إلى النجاة — وهو بالضبط ما تستحقه فرصة ثانيةٍ نوعٌ لا يموت إلا بوصفه إزعاجًا عابرًا.
`,
  },
};
