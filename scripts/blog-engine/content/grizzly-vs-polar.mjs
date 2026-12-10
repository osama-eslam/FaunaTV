/**
 * Grizzly, polar, black: how three North American bears really differ.
 *
 * SOURCING NOTE: strong on the shoulders it needs to be. The Mammalian Species
 * accounts (DeMaster & Stirling on Ursus maritimus; Pasitschniak-Arts on Ursus
 * arctos) anchor the size, diet and denning claims. The attack-compilation
 * numbers come from Herrero et al.'s 1900–2009 black bear record, and the
 * bear-spray figures from Smith, Herrero & DeBruyn's Alaska compilation. The
 * phylogenetic placement of the American black bear (closer to Asia's black
 * bears than to the brown–polar lineage) is stated as a finding of comparative
 * genetics and hedged accordingly. Figures are given as working ranges, not a
 * scorecard.
 */

export default {
  key: "grizzly-vs-polar",
  publishedAt: "2026-07-14",
  category: "bears",
  tags: ["bear", "north-america", "arctic", "wildlife-myths", "human-wildlife-conflict"],
  imageQueries: [
    "grizzly bear Ursus arctos horribilis digging",
    "polar bear Ursus maritimus on sea ice",
    "American black bear climbing a tree",
  ],

  sources: [
    { title: "DeMaster, D.P. & Stirling, I. (1981) — 'Ursus maritimus', Mammalian Species No. 145", publisher: "American Society of Mammalogists", note: "Species account establishing polar bear size, seal-based diet and the maternal-denning pattern in which non-breeding bears do not den." },
    { title: "Pasitschniak-Arts, M. (1993) — 'Ursus arctos', Mammalian Species No. 439", publisher: "American Society of Mammalogists", note: "Species account covering the brown bear's size range, omnivorous foraging and denning, including the interior grizzly versus the coastal form." },
    { title: "Herrero, S., Higgins, A., Cardoza, J.E., Hajduk, L.I. & Smith, T.S. (2011) — 'Fatal attacks by American black bear on people: 1900-2009', Journal of Wildlife Management 75(3)", publisher: "The Wildlife Society", note: "The historical compilation of documented fatal black-bear attacks and the behaviour pattern (a lone male acting as predator) behind most of them." },
    { title: "Smith, T.S., Herrero, S. & DeBruyn, T.D. (2008) — 'Efficacy of Bear Deterrent Spray in Alaska', Journal of Wildlife Management 72(3)", publisher: "The Wildlife Society", note: "The widely cited Alaska compilation of 72 close encounters involving bear spray and its recorded outcomes." },
  ],

  en: {
    title: "Grizzly, Polar and Black: How North America's Three Bears Really Differ",
    slug: "grizzly-vs-polar",
    imageAlt: "A grizzly bear digging in a mountain meadow",
    excerpt:
      "The polar bear is the largest, the grizzly the finest digger, and the black bear — the one everybody dismisses — the evolutionary success story. A comparison of three species that the ranking reflex usually flattens into a single 'which one wins'.",
    seoTitle: "Grizzly, Polar & Black Bear: How America's Three Bears Differ",
    seoDescription:
      "The polar bear is the biggest land carnivore, the grizzly its best-known digger, the black bear the quiet success story. How size, diet and encounters differ.",
    ogTitle: "Grizzly, Polar, Black: Three Bears, Three Different Economies",
    ogDescription:
      "The polar bear is the specialist, the grizzly the flexible carnivore, the black bear the quiet success story. No winner — just three very different ways of being a bear.",
    keywords: ["grizzly vs polar bear", "black bear vs grizzly", "polar bear size", "polar bear hibernation", "bear spray effectiveness", "north american bear species", "do black bears climb trees"],
    keyTakeaways: [
      "Polar, grizzly and black bear are not three versions of one animal: the polar bear is a recent offshoot of brown-bear ancestry, while the American black bear is closer to the black bears of Asia.",
      "Documented sizes overlap far more than reputation suggests — coastal brown bears rival polar bears in weight, while interior grizzlies run at about half a polar bear's.",
      "The three are three feeding strategies: a grizzly omnivore, a polar hypercarnivore on seals, and a black-bear generalist weighted toward plants.",
      "Only pregnant female polar bears den over winter, and even that is a shallower dormancy than true hibernation; every other polar bear stays active on the ice.",
      "The danger ranking is popular, not factual: black-bear attacks are rarer and mostly predatory-male in pattern, grizzly attacks mostly defensive, and polar-bear attacks the only ones routinely predatory on people.",
      "A widely cited bear-spray study compiled 72 close encounters and found spray checked the bear's behaviour in all but one — the strongest documented case for spray over higher-calibre answers.",
    ],
    faq: [
      {
        question: "Which is bigger, a grizzly or a polar bear?",
        answer:
          "In most populations the polar bear is the largest bear alive — adult males commonly running 350–700 kg — but on the Alaska coast and Kodiak, large brown bears reach a comparable weight class. There is no single 'biggest bear' answer, because the species overlap in size wherever the food does.",
      },
      {
        question: "Do black bears really climb trees?",
        answer:
          "Yes, routinely, and throughout their lives — the short curved claws and the absence of a shoulder hump suit climbing. An adult grizzly, by contrast, is a poor climber: its long digging claws were built for the ground.",
      },
      {
        question: "Do polar bears hibernate?",
        answer:
          "Only pregnant females, and even they enter a shallower dormancy than grizzly or black-bear hibernation — the drop in body temperature and metabolism is more modest. Pregnant females den in autumn, give birth in midwinter and emerge in spring; everyone else stays out on the ice hunting seals.",
      },
      {
        question: "Is bear spray actually effective?",
        answer:
          "The evidence is small but consistent: a widely cited compilation of 72 close encounters found spray stopped the bear's behaviour in all but one, with injuries recorded in only a handful. It is standard gear from Alaska to Churchill, and researchers who have weighed deterrents against one another tend to rank it above firearms for stopping an attack without killing the bear.",
      },
    ],
    markdown: `Ask which of the three bears — grizzly, polar, black — is "the biggest" or "the most dangerous" and you have asked the two questions this article will mostly decline to answer. All three are North American and all three are bears, and that is close to where the similarities end. They sit on different evolutionary branches, run on different fuels, and keep entirely different winters. Ranking them is a marketing reflex. Comparing them is a science.

## The names, and the family tree {#family-tree}

The casual grouping "the three North American bears" is a geographic accident, not a biological one.

The polar bear (*Ursus maritimus*) is a very recent offshoot of brown-bear ancestry, having diverged on the order of a few hundred thousand years ago — estimates vary, and the two lineages have continued to exchange genes since, which complicates any tidy date. The grizzly is simply the North American form of the brown bear (*Ursus arctos*). Those two are close kin.

The American black bear (*Ursus americanus*) is the surprise. Comparative genetics groups it not with the brown–polar lineage but with the black bears of Asia; the split with that lineage lies millions of years back. Put plainly: the polar bear is an Arctic-tuned brown bear, while the black bear is a separate evolutionary project that happens to share a continent with it. Common names say bear, bear, bear. The genomes disagree.

## Size: a working range, not a scorecard {#size}

The most-asked question produces the least-stable number, because every one of these species varies hugely by population, food supply and sex.

The polar bear is the largest living land carnivore. Adult males commonly weigh in the range of 350–700 kg, with the biggest documented animals pushing toward 800 kg or more in robust populations; adult females run mostly 150–300 kg. On the Alaska coast, however, brown bears reach sizes that rival the polar bear's — on Kodiak and the Peninsula, large males have been documented in a comparable weight class. That is the first reason a clean "biggest bear" ranking fails.

Interior grizzlies are far lighter than their coastal cousins. In the greater Yellowstone region, adult males typically run roughly 150–250 kg and females roughly 100–150 kg — half a polar bear's weight or less. It is the same species as the coastal giants; the difference is food, and it is enormous.

The black bear is the smallest of the three: adult males commonly 60–140 kg, females roughly 40–90 kg, with eastern populations averaging heavier and exceptional individuals far heavier still. Treat every figure here as a working range rather than a fixed score — documented averages move with year, habitat and the fortunes of the local food supply.

## Built for different work {#body-plans}

Each of the three is a whole-body solution to a specific way of living, and you can read the diet off the skeleton.

The grizzly carries a slab of muscle over the shoulders — the hump — that powers the forelimbs in digging. Its front claws are long, on adult animals eking toward ten centimetres or so, and the face has a dished profile. It is a machine for excavating roots, rodent burrows and insect patches, and for wrestling salmon out of streams.

The polar bear is the opposite in nearly every dimension. An elongated body, a long neck that lifts the head clear of the water when swimming, small ears, dense fur over black skin, and shorter, stouter, non-retractable claws adapted to gripping ice rather than soil. Its footpads are covered with small soft projections that give purchase on glare ice. Blubber is the packing material.

The black bear is the climber. The shoulder hump is absent, the muzzle profile is comparatively straight, and the claws are short and curved for gripping bark rather than breaking soil. Adult black bears climb trees routinely; an adult grizzly, with its long digging claws, is a poor climber by comparison. Set a black bear and a grizzly side by side and you are looking at a tree-going generalist and a ground-working specialist.

## What each one eats {#diet}

The three diets are three different economic strategies.

The grizzly is the classic omnivore: roots, tubers and bulbs in spring, insects through the warm months, berries and the nuts of the whitebark pine in late summer and autumn, and, where salmon run, a concentrated coastal calorie season. It also takes newborn ungulates and carrion when it can. In a good mast year a grizzly can lay on weight on largely foraged plants; in a salmon system it fattens on fish.

The polar bear is a hypercarnivore in a way neither of the other two is. Over the sea ice its diet is overwhelmingly seals — ringed and bearded seals chiefly — and it feeds on the fat-rich skin and blubber preferentially, leaving much of the carcass to arctic foxes and gulls. A polar bear's whole winter strategy depends on seal fat, laid on during the ice-covered season and drawn down through the open-water months. When the ice fails a summer, bears come ashore and find almost nothing to replace seals: up there, the land simply does not offer an omnivore's menu.

The black bear is the generalist, and of the three it is the most plant-heavy. Berries, nuts and mast — acorns, beechnuts and the rest — roots, catkins, buds, plus insects, eggs, carrion and the occasional small mammal, in whatever combination the local forest offers. It is also the one species that has adapted, with no hesitation at all, to the food people leave around. The management problem that dominates black-bear country is not predation; it is bird feeders.

## Winter: hibernation, and the polar bear exception {#winter}

This is where the claim "bears hibernate" needs surgery.

Grizzlies and black bears are among the true hibernators. They enter dens in autumn — excavated earth, rock cavities and, for black bears, hollow trees — and spend months in deep dormancy: metabolism falls sharply, heart rate drops from a resting rate in the tens of beats per minute toward ten or lower, and the animal does not eat, drink or eliminate, recycling urea instead of wasting it. Cubs are born inside the den in the middle of winter, and they are absurdly small: black-bear cubs arrive at roughly the size of a smartphone, around 0.3–0.5 kg, in the coldest weeks of January to February, latching on to nurse while the mother remains in the den's deep sleep.

The polar bear breaks the rule in a specific and often mis-stated way. Only pregnant females den, entering a maternal den on land or pack ice in autumn and giving birth to one, two, or occasionally three cubs — cubs weighing on the order of six hundred grams, born blind in the middle of an Arctic winter. Non-pregnant polar bears, including most adult males, simply stay out on the ice all winter, because the seals do not hibernate and there is work to do.

And even the denning female is not hibernating the way a grizzly does. The metabolic drop is shallower and body temperature stays higher than in brown- and black-bear dormancy, which is why researchers commonly describe polar-bear denning as a winter dormancy rather than full hibernation. "Hibernation" applied to the polar bear is a shorthand, not a tissue-level truth.

## Encounters with people {#encounters}

The public ranking of bear danger runs roughly grizzly, polar, black. The documented record refuses to co-operate.

Polar-bear attacks are the rarest and, when they happen, often the most forcefully predatory: the polar bear is the only one of the three that routinely treats people as food. Most documented polar-bear deaths of humans are not a mother defending cubs but a hungry bear hunting — and hungry bears on shore in the late-summer months in places like the Churchill, Manitoba area are precisely the situation the town's polar-bear alert program exists to manage.

Grizzly attacks are almost always defensive: a sow with cubs, a bear surprised at close range, a bear guarding a kill. Fatalities are documented but rare. This is the pattern behind the standard park-country advice — travel in groups, make noise, give the animal room.

Black bears invert the intuition. Fatal black-bear attacks are rarer still, and they follow a curve with a striking shape: in the most widely cited compilation of the historical record, covering fatal attacks between 1900 and 2009, a large share of the cases involved a lone male acting as a predator — seeking a person out and consuming them — rather than defending cubs or food. A sow with cubs is a risk, but the systematic danger from black bears has been the predatory male, and even then the numbers stay small.

Per encounter, which is the only honest denominator, the black bear is by a wide margin the least dangerous of the three. The one people systematically underestimate is the polar bear, for a simple reason: it is the only one that is hunting.

Bear spray is the one intervention the record consistently supports. In a widely cited study, researchers compiled 72 close encounters involving spray and found it stopped the bear's behaviour in all but one, with injuries recorded in only a handful of the incidents. Capsaicin spray works by overwhelming the bear's nose and eyelids, and it has been adopted from Alaska to Churchill, where guides carry it alongside flares and firearms. The evidence base is small enough to deserve hedged language — the encounters were self-reported and the samples were small — but the conclusion has held up under the criticism.

## Where the three meet {#ranges}

The black bear owns the widest country: forested North America from Alaska and the northern territories across the eastern United States and down into the Sierra Madre of Mexico. It is the only one of the three whose range is not in retreat.

The grizzly lives to the open-west template: meadows, alpine basins, tundra and, increasingly, the edges of towns. Its historical range ran across the Great Plains; today the southern populations are scattered through the northern Rockies — the greater Yellowstone ecosystem, Glacier, the Northern Continental Divide — while Alaska and western Canada carry the bulk of the species.

The polar bear is a sea-ice animal with a circumpolar range, at home on the pack ice in winter and on land through the long open-water season of the southern Hudson Bay in summer. That seasonal crowding of bears around Churchill is why the town became the world's polar-bear capital.

The overlaps tell you which conflicts are real. Grizzlies and black bears share huge stretches of interior country, and where they meet the black bear gives way: grizzlies dominate at food sources, and studies of the overlap suggest black bears shift their activity to avoid grizzly hours — in the extreme, digging out a black bear's winter den is documented behaviour. Polar and grizzly ranges now meet in the western Canadian Arctic islands, where grizzlies have been pushing north; on rare occasions the two species interbreed, a subject better covered on its own than in passing — see {{link:polar-grizzly-hybrids|the polar–grizzly hybrid question}}. And around Churchill, wildlife officials reported in 2021 that an adult polar bear killed two brown bears that had wandered out onto the tundra — a useful reminder of which of the two is bigger in the country where they now overlap. Black and polar ranges brush only at scattered northern coasts, where the two barely register on each other.

## The point of not ranking them {#no-winner}

There is no champion here, and that is not a weakness of the comparison but its finding.

Ask which of the three is biggest, strongest or most dangerous, and the honest answer is always "it depends on the country and the season." That is less satisfying than a number, and it is the number ecology actually issued. Species are not ranked on merit; they are matched to habitat. The polar bear is seal fat and sea ice — without peer inside its own arena, stranded if the arena melts. The grizzly is the flexible carnivore, able to shift from digging to salmon to berries, and its fortunes have ridden on politics as much as on biology: the very animal whose roadside life {{link:grizzly-399|Grizzly 399}} personified is the one that has recolonised the mountain West. And the black bear, smallest and least cinematic, wins the only contest that settles the question — the census — because a biology that is adaptable rather than dramatic is built to outlast the others.
`,
  },

  ar: {
    title: "الدب الرمادي والقطبي والأسود: كيف تختلف دببة أمريكا الشمالية الثلاثة فعلًا",
    slug: "grizzly-vs-polar",
    imageAlt: "دب رمادي يحفر في مرج جبلي",
    excerpt:
      "الدب القطبي الأكبر، والدب الرمادي أدقّ الحفّارين، والدب الأسود — الذي يستبعده الجميع — قصة النجاح. مقارنة بين ثلاثة أنواع عادةً ما تذيبها غريزة الترتيب في سؤال واحد: من الغالب؟",
    seoTitle: "الدب الرمادي والقطبي والأسود: الفروق الحقيقية بينها",
    seoDescription:
      "الدب القطبي أكبر حيوان آكل للحوم على اليابسة، والرمادي أدقّ الحفّارين، والأسود قصة النجاح الهادئة. كيف تختلف الأحجام والغذاء والسبات ولقاءات البشر؟",
    ogTitle: "الدب الرمادي والقطبي والأسود: ثلاثة اقتصادات مختلفة",
    ogDescription: "القطبي متخصص البحار، والرمادي المفترس المرن، والأسود التي تكسب بالتعداد. لا فائز — فقط ثلاثة طرق مختلفة لأن تكون دبًّا.",
    keywords: ["الدب الرمادي والدب القطبي", "الفرق بين الدببة", "حجم الدب القطبي", "سبات الدببة", "فعالية رذاذ الدب", "الدب الأسود الأمريكي", "هل تتسلق الدببة الأشجار"],
    keyTakeaways: [
      "الدب القطبي والرمادي والأسود ليسوا نسخًا من حيوان واحد: القطبي فرع حديث من سلالة الدب البني، بينما الأسود الأمريكي أقرب إلى الدببة السوداء الآسيوية.",
      "الأحجام الموثقة تتداخل أكثر مما يوحي الرّواج — دببة الساحل البنية تضاهي القطبي وزنًا، بينما الرمادية الداخلية نحو نصف وزن القطبي.",
      "الثلاثة ثلاث استراتيجيات غذائية: الرمادي قارت، والقطبي لاحم صرف على الفقمة، والأسود عامٌّ ميّال إلى النبات.",
      "لا تدخل الوجر شتاءً إلا الأنثى الحامل من الدب القطبي، وحتى هي فخمودها أخفّ من سبات الرمادي والأسود؛ أما سائر القطبية فتبقى نشطة على الجليد.",
      "ترتيب الخطورة شائعٌ لا علمي: هجمات الدب الأسود نادرة، وذوّابتها عادةً ذكور مفترسة، وهجمات الرمادي دفاعية في الغالب، وهجمات القطبي الوحيدة التي تطارد الإنسان لحمًا.",
      "دراسة جمعت 72 مواجهة قريبة فوجدت أن رذاذ الفلفل أوقف سلوك الدب في كل الحالات إلا واحدة — أقوى دليل موثق على تفضيل الرذاذ على الحلول الأعلى عيارًا.",
    ],
    faq: [
      {
        question: "أيهما أكبر: الدب الرمادي أم الدب القطبي؟",
        answer:
          "في أغلب المجتمعات الدب القطبي أكبر دبّ على قيد الحياة — ذكوره البالغة نحو 350–700 كيلوغرام — لكن على ساحل ألاسكا وفي كودياك تبلغ دببة بنية وزنًا يضاهيه. لا جواب واحد عن «أكبر دب»، لأن النوعين يتداخلان حجمًا حيث يتوافر الغذاء.",
      },
      {
        question: "هل تتسلق الدببة السوداء الأشجار فعلًا؟",
        answer:
          "نعم، وبانتظام، وطوال حياتها؛ فمخالبها القصيرة المنحنية وغياب حدبة الكتف مصنوعان للصعود. أما الدب الرمادي البالغ فتسلقه ضعيف: مخالبه الطويلة الحافرة بُنيت للأرض.",
      },
      {
        question: "هل يسبت الدب القطبي؟",
        answer:
          "الأنثى الحامل وحدها، وحتى هي فسباتها أخفّ من سبات الرمادي والأسود — فانخفاض درجة حرارة الجسم والأيض أهون. تدخل الوجر خريفًا، وتلد في قلب الشتاء، وتخرج ربيعًا؛ أما البقية فتبقى على الجليد تصطاد الفقمة.",
      },
      {
        question: "هل رذاذ الدب فعّال فعلًا؟",
        answer:
          "الدليل صغير لكنه متسق: تجميعٌ واسع الاستشهاد لـ72 مواجهة قريبة وجد أن الرذاذ أوقف سلوك الدب في كل الحالات إلا واحدة، مع إصابات في حفنة محدودة منها فقط. وهو تجهيز أساسي من ألاسكا إلى شيرشل، ويميل الذين قارنوا بين الموانع إلى وضعه فوق الأسلحة النارية لإيقاف الهجوم دون قتل الدب.",
      },
    ],
    markdown: `اسأل عن الدببة الثلاثة — الرمادي والقطبي والأسود — أيّها «الأكبر» أو «الأخطر»، فقد سألت السؤالين اللذين تمتنع هذه المقالة عن الإجابة عنهما. الثلاثة دببة، والثلاثة في أمريكا الشمالية، وهنا تتقارب حدود التشابه. فهي على فروع تطورية مختلفة، تعمل بوقود مختلف، وتحفظ شتاءً مختلفًا تمامًا. ترتيبها غريزة تسويقية؛ ومقارنتها علم.

## الأسماء، وشجرة العائلة {#family-tree}

تقسيمة «دببة أمريكا الشمالية الثلاثة» تجميعٌ جغرافي، لا بيولوجي.

الدب القطبي (*Ursus maritimus*) فرع حديث من سلالة الدب البني، تباعد عنها في حدود بضع مئات آلاف من السنين — والتقديرات تتباين، وما زال الخطّان يتبادلان الجينات فيعقّد ذلك أي تاريخ دقيق. والدب الرمادي هو الصورة الأمريكية للدب البني (*Ursus arctos*). هذان قريبان.

أما الدب الأسود الأمريكي (*Ursus americanus*) فالمفاجأة. فالتصنيف الجيني المقارن يسكنه لا إلى فرع البني والقطبي، بل إلى دببة آسيا السوداء، والانشقاق عن ذلك الفرع بعيد بملايين السنين. بعبارة مباشرة: الدب القطبي دبّ بني مضبوط على القطب، والدب الأسود مشروع تطوري مستقل يصادف أن يشاركه القارة. الأسماء الشائعة تقول دب ودب ودب. أما الجينومات فترى غير ذلك.

## الحجم: مدى عمل، لا جدول نقاط {#size}

السؤال الأشهر يأتي بالرقم الأكثر تقلبًا، لأن كل نوع من هذه الأنواع يتباين جوهريًا بحسب المجتمع والغذاء والجنس.

الدب القطبي أكبر آكلات اللحوم على اليابسة. ذكوره البالغة في المعتاد 350–700 كيلوغرام، وأكبرها موثقًا يقترب من 800 أو أكثر في مجتمعات قوية؛ أما إناثه ففي الغالب 150–300 كيلوغرام. غير أن الدببة البنية على ساحل ألاسكا تبلغ أحجامًا تضاهي القطبي — ففي كودياك والشبه الجزيرة وُثّقت ذكور كبيرة في الفئة الوزنية نفسها. وهذا أول سبب يسقط فيه ترتيب «الأكبر».

والرمادية الداخلية أخفّ بكثير من قريباتها الساحلية. ففي منطقة يلوستون الكبرى يجري الذكر البالغ نحو 150–250 كيلوغرامًا والأنثى نحو 100–150 — أي نصف وزن القطبي أو أقل. إنها النوع نفسه الذي يضخم عند الساحل؛ الفارق غذاء، وهو فارق هائل.

والأسود أصغر الثلاثة: ذكوره البالغة في المعتاد 60–140 كيلوغرامًا، وإناثه نحو 40–90، مع مجتمعات شرقية أوسط وزنًا وأفراد استثنائيين أثقل بكثير. فاعتبر كل رقم هنا مدى عمل لا جدول نقاط ثابت، فالمتوسطات الموثقة تتحرك مع السنة والموئل وحظوظ الغذاء المحلي.

## مبني لعمل مختلف {#body-plans}

كل من الثلاثة حلّ كامل في الجسد لمشكلة عيش بعينها، ويمكن قراءة الغذاء من الهيكل.

يحمل الرمادي كتلة عضلية فوق الكتفين — الحدبة — تمدّ الطرفين الأماميين بقوة الحفر. ومخالبه الأمامية طويلة، تبلغ في الحيوان البالغ نحو عشرة سنتيمترات أحيانًا، وخطامه مقعّر المظهر. إنه آلة لاستخراج الجذور وجحور القوارض ومواضع الحشرات، ولمصارعة السلمون في الجداول.

والقطبي نقيضه في كل الأبعاد تقريبًا: جسد مستطيل، رقبة طويلة ترفع الرأس فوق الماء عند السباحة، أذنان صغيرتان، فراء كثيف فوق جلد أسود، ومخالب أقصر وأغلظ غير قابلة للطيّ مطوّعة للإمساك بالجليد لا بالتراب. وأخمص قدميه مغطاة بنتوءات صغيرة ناعمة تمنحه التصاقًا على الجليد الأملس. والعزل الشحمي هو مادة التعبئة.

والأسود متسلّق. لا حدبة على الكتفين، وخطامه مستقيم نسبيًا، ومخالبه قصيرة منحنية للإمساك باللحاء لا لكسر التربة. والدب الأسود البالغ يتسلق الأشجار بانتظام؛ أما الرمادي البالغ فبمخالبه الطويلة الحافرة متسلّق رديء. ضع الأسود إلى جوار الرمادي ترَ أمامك متسلقًا عامًّا ومتخصصًا في الأرض.

## ماذا يأكل كلٌّ منها {#diet}

الأنظمة الثلاثة ثلاث استراتيجيات اقتصادية.

الرمادي القارت الكلاسيكي: جذور ودرنات وأبصال ربيعًا، وحشرات طوال الأشهر الدافئة، وتوتًا وصنوبرًا أبيض اللحاء في أواخر الصيف والخريف، وحيث يهاجر السلمون موسمًا ساحليًا مركّزًا من السعرات. وهو يأخذ صغار ذوات الحوافر والجيفة حين يستطيع. وفي سنة خصبة من الثمار يسمن قارتًا على النبات؛ وفي منظومة السلمون يسمن على السمك.

والقطبي لاحم صرف لا يشبهه فيه الآخران. فغذاؤه فوق الجليد البحري فقمة في الغالب الأعم — الرنانة والملتحية أولًا — ويفضل الجلد الغني بالدهن والشحوم، تاركًا معظم الجثة للثعالب القطبية والنوارس. وكل استراتيجيته الشتوية تقوم على شحم الفقمة، يكسبه في موسم الجليد ويسحبه في الأشهر ذات الماء المفتوح. وحين يخذل الجليد في صيفٍ تنزل الدببة إلى البرّ فتجد ما لا يكاد يعوّض الفقمة: فاليابسة هناك لا تعرض قائمة قارت.

والأسود العامل العام، وأكثر الثلاثة نباتيةً: توتًا ومكسرات وثمار بلوط وزان وجذورًا ونورات وبراعم، مع حشرات وبيض وجيفة وثدييات صغيرة أحيانًا، بأي تركيبة يعرضها الغاب المحلي. وهو النوع الوحيد الذي تكيّف، دون تردد، على طعام يتركه الناس. فمشكلة إدارة الدببة السوداء في بلادها ليست الافتراس؛ إنها مغذيات الطيور.

## الشتاء: السبات، واستثناء الدب القطبي {#winter}

هنا يحتاج القول «الدببة تسبت» إلى جراحة.

الرمادي والأسود من السُّباتيين الحقيقيين. يدخلان الوجر خريفًا — حفرًا في الأرض وتجويفات صخرية، وللأسود أجواف الأشجار — ويمضيان أشهرًا في خمود عميق: يهبط الأيض بشدة، وينزل معدل القلب من عشرات النبضات في الدقيقة إلى ما دون العشرة، والدب لا يأكل ولا يشرب ولا يتغوط، يعيد تدوير اليوريا بدل إهدارها. وتُولد الأشبال داخل الوجر في قلب الشتاء، وهي صغيرة على نحو مدهش: أشبال الأسود تصل في حجم الهاتف الذكي، نحو 0.3–0.5 كيلوغرام، في أبرد أسابيع يناير إلى فبراير، تلتصق لترضع بينما أمها لا تزال في خمود الوجر العميق.

ويكسر القطبي القاعدة بطريقة محددة كثيرًا ما تُشوَّه: فالأنثى الحامل وحدها من يدخل وجرًا أموميًا على اليابسة أو الجليد خريفًا، لتلد واحدًا أو اثنين ونادرًا ثلاثة أشبال — تزن نحو ستمائة غرام، عمياء، في قلب شتاء قطبي. أما القطبية غير الحوامل، ومنها أغلب الذكور البالغة، فتبقى على الجليد طوال الشتاء، لأن الفقمة لا تسبت وهناك عمل يجب أن يُنجز.

وحتى الأنثى التي دخلت الوجر فليست في سبات الرمادي. فانخفاضها الأيضي أخفّ ودرجة حرارة جسمها أعلى من خمود البني والأسود، ولهذا يصف الباحثون وجر القطبية بأنه خمود شتوي لا سبات كامل. فكلمة «سبات» مع الدب القطبي اختزال، لا حقيقة على مستوى الأنسجة.

## لقاءات مع البشر {#encounters}

الترتيب الشائع لخطورة الدببة يجري تقريبًا: رمادي، ثم قطبي، ثم أسود. أما السجل الموثق فيرفض أن يتعاون.

هجمات الدب القطبي أندرها، وأكثرها حين تقع افتراسيةً حسمًا: فهو الوحيد من الثلاثة الذي يعامل الناس بوصفهم طعامًا. وأغلب الوفيات البشرية المسجلة بسبب القطبي ليست دفاع أمٍّ عن أشبالها بل صيد جائع — والجياع على الشاطئ في أشهر أواخر الصيف في مواضع مثل منطقة شيرشل في مانيتوبا هي بالضبط الحالة التي وُجد لكبحها برنامج تنبيه الدببة القطبية في البلدة.

هجمات الرمادي دفاعية في الغالب: أمٌّ بأشبالها، أو دب فوجئ من قرب، أو دب يحمي فريسته. والوفيات موثقة لكنها نادرة. وهذا هو النمط وراء النصيحة المعهودة في بلاد المنتزهات: سافر جمعًا، وأحدث ضجيجًا، وأفسح للحيوان مجاله.

والأسود يقلب الحدس. فالهجمات المميتة منه أندر بعد، وتتبع منحنى عجيب الشكل: في أكثر التجميعات استشهادًا للسجل التاريخي، الذي غطّى الهجمات المميتة بين 1900 و2009، كان جزء كبير من الحالات ذكرًا منفردًا يتصرف بوصفه مفترسًا — يطلب إنسانًا بعينه ويأكله — لا أمًّا تدافع عن أشبالها ولا متصدّرًا لطعامها. والأم بأشبالها خطر؛ لكن الخطر النظامي من الأسود كان ذكرًا مفترسًا، ومع ذلك تبقى الأرقام صغيرة.

وبحساب «لكل لقاء»، وهو المقام الصادق الوحيد، فالدب الأسود بأوسع هامش أقل الثلاثة خطرًا. والذي يستخفه الناس نظامًا هو القطبي، والسبب بسيط: إنه الوحيد الذي يصطاد.

ورذاذ الفلفل هو التدخل الوحيد الذي يؤيده السجل بثبات. ففي دراسة واسعة الاستشهاد، جمع باحثون 72 مواجهة قريبة استُخدم فيها الرذاذ فوجدوه يوقف سلوك الدب في كل الحالات إلا واحدة، مع إصابات في حفنة محدودة منها فقط. يعمل الرذاذ بإغراق أنف الدب وجفنيه، وقد اعتمده الجميع من ألاسكا إلى شيرشل، حيث يحمله المرشدون مع المشاعل والأسلحة النارية. وقاعدة الأدلة صغيرة بما يستحق لغة متحفظة — فالمواجهات أبلغ عنها أصحابها، وكانت العينات صغيرة — لكن الخلاصة صمدت أمام النقد.

## أين يلتقي الثلاثة {#ranges}

للأسود أوسع البلدان: غابات أمريكا الشمالية من ألاسكا والأقاليم الشمالية عبر شرق الولايات المتحدة حتى سييرا مادري المكسيكية. وهو الوحيد من الثلاثة الذي لا يتراجع مداه.

الرمادي في قالب الغرب المفتوح: مروج وجوفات جبلية وتندرا، وعلى نحو متزايد أطراف المدن. وامتد مداه التاريخي عبر السهول الكبرى؛ أما اليوم فمجتمعاته الجنوبية متناثرة في الروكيز الشمالية — منظومة يلوستون الكبرى ونهر الجليد والمنحدر القاري الشمالي — بينما تحمل ألاسكا وغرب كندا الثقل الأكبر.

والقطبي كائن جليد بحري بمدًى قطبي محيطي، في موطنه الجليد في الشتاء، واليابسة في موسم الماء المفتوح الطويل جنوبي خليج هدسون صيفًا. فذلك الازدحام الموسمي من الدببة حول شيرشل هو سبب صيرورة البلدة عاصمة العالم للدب القطبي.

والتداخلات تحكي أي الصراعات حقيقية. فالرمادي والأسود يتشاركان مساحات شاسعة من الداخل، وحيث يلتقيان يتنحى الأسود: فالرمادي مهيمن عند مصادر الغذاء، وتشير دراسات التداخل إلى أن الأسود يحوّل نشاطه ليتجنب ساعات الرمادي — وفي أقصى درجات ذلك، نبش وكر أسود شتوي سلوك موثق. ويلتقي مدى القطبي والرمادي الآن في جزر القطب الشمالي الكندي الغربية، حيث تقدمت الرمادية شمالًا؛ وفي مناسبات نادرة جدًا يتزاوج النوعان، وهو موضوع أولى بروايته كاملة من إلقائه عابرًا — {{link:polar-grizzly-hybrids|مسألة هجين الدب القطبي والرمادي}}. وفي البلد حول شيرشل، أبلغ مسؤولون عن الحياة البرية في 2021 أن دبًّا قطبيًا بالغًا قتل دبين بنيَّين شردا على التندرا — تذكير مفيد بأيهما الأكبر في البلد الذي تداخل فيه النوعان. أما مدى القطبي والأسود فلا يتلامسان إلا عند سواحل شمالية متناثرة، حيث لا يكاد أحدهما يرى الآخر.

## نقطة عدم الترتيب {#no-winner}

لا بطل هنا، وهذا ليس ضعفًا في المقارنة بل نتيجتها.

اسأل أيّ الدببة أكبر أو أشدّ أو أخطر، فالجواب الصادق دائمًا: «بحسب البلاد والفصل». وهذا أقل إرضاءً من رقم، لكنه الرقم الذي أصدرته الطبيعة فعلًا. فالأنواع لا تُرتَّب بجدارة، إنما تُقرَن بموئل: القطبي بكامله شحم فقمة وجليد — لا نظير له في ساحته، ويقف إن ذاب ميدانه. والرمادي الآكل المرن القادر على الانتقال من الحفر إلى السلمون إلى التوت، وركبت حظوظه السياسة كما ركبت الأحياء: فالحيوان نفسه الذي وثّق {{link:grizzly-399|سجل حياة الدببة 399}} إلى جوار الطريق هو الذي أعاد إعمار الغرب الجبلي. أما الأسود الأصغر والأقل درامية، فميزته أن بيولوجيته المتكيفة لا الدرامية هي التي تكسب المسابقة الوحيدة الحاسمة: التعداد.
`,
  },
};