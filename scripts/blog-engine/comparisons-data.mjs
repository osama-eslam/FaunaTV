/**
 * Animal Comparisons — seed data for the /compare feature.
 *
 * Sourcing policy (mirrors animals-data.mjs):
 *   - Every measurable claim (weight, speed, bite force) must be backed by
 *     the two animals' own documented facts in animals-data.mjs — nothing
 *     new is invented here.
 *   - No "winner" is declared. `keyDifferences`/`similarities`/`body` describe
 *     documented traits and let the reader draw conclusions; this mirrors the
 *     schema itself, which has no winner column by design
 *     (see supabase-blog/migrations/0002_knowledge_platform.sql).
 *   - Where the two species do not share a native range (e.g. an African
 *     crocodile against a South American snake), the copy says so explicitly
 *     rather than implying a real encounter is plausible in the wild — the
 *     comparison exists because Fauna TV produced a documentary matchup, not
 *     because the animals would ever actually meet.
 *
 * Each entry pairs two animals already published via run-animals.mjs (by
 * their language-neutral `slug` in blog_animals — animalASlug/animalBSlug)
 * and, where one exists, the Fauna TV "one-vs-one" legend it backs.
 */

export const COMPARISONS = [
  // ===========================================================================
  {
    slug: "lion-vs-tiger",
    animalASlug: "lion",
    animalBSlug: "tiger",
    faunatvLegendSlug: "LOIN_VS_TIGER",
    imageQueries: ["lion and tiger comparison", "lion tiger side by side", "Panthera leo tigris"],
    sources: [
      { title: "IUCN Red List assessments, Panthera leo and Panthera tigris", publisher: "IUCN" },
    ],
    en: {
      title: "Lion vs Tiger", slug: "lion-vs-tiger",
      summary: "Two of the largest cats on Earth, shaped by opposite ways of life: the lion by open-plain group living, the tiger by solitary forest ambush.",
      keyDifferences:
        "Tigers are generally the larger of the two by documented weight and length ranges, with the Amur (Siberian) subspecies reaching the top of the range for any living cat. Lions are social, living in prides, while tigers are solitary outside mating and cub-rearing. Their ranges do not overlap in the wild — lions are almost entirely African (with one relict Asiatic population in India's Gir Forest), while tigers are confined to fragmented parts of Asia.",
      similarities:
        "Both are apex predators of the genus Panthera, capable of taking down large ungulate prey, and both are threatened by habitat loss and historical hunting — the lion classified Vulnerable and the tiger Endangered by the IUCN.",
      body:
        "Lions and tigers never meet in the wild, since their ranges do not overlap — the closest historical exception, Asiatic lions in India's Gir Forest, still live thousands of kilometres from any wild tiger population. Any comparison between them is necessarily about documented traits rather than an observed contest: tigers tend to outweigh and outreach lions by most published size ranges, while lions compensate in the wild with coordinated pride hunting that a solitary tiger does not use. Captive and historical fighting-pit encounters exist in the record but are not representative of either species' natural behaviour or ecology, and are not treated here as evidence of anything beyond captivity conditions.",
      seoTitle: "Lion vs Tiger: Size, Behaviour & Real Differences",
      seoDescription: "A factual lion vs tiger comparison: documented size, social structure, range and conservation status — no fabricated 'winner'.",
      keywords: ["lion vs tiger", "lion tiger comparison", "lion tiger size difference"],
      imageAlt: "A lion and a tiger shown side by side",
    },
    ar: {
      title: "الأسد مقابل النمر", slug: "الأسد-مقابل-النمر",
      summary: "قطّان من أكبر القطط على وجه الأرض، شكّلهما أسلوبا حياة متضادان: الأسد بالعيش الجماعي في السهول المفتوحة، والنمر بالكمين المنفرد في الغابة.",
      keyDifferences:
        "النمر عمومًا أكبر بين الاثنين وفق نطاقات الوزن والطول الموثقة، وتصل سلالة الأمور (السيبيرية) إلى أعلى النطاق بين القطط الحية كافة. الأسد اجتماعي يعيش في زمر، بينما النمر منفرد خارج التزاوج وتربية الصغار. لا يتداخل مداهما في البرية — فالأسد أفريقي بمعظمه (مع مجتمع آسيوي متبقٍ واحد في غابة جير بالهند)، بينما ينحصر النمر في أجزاء متناثرة من آسيا.",
      similarities:
        "كلاهما مفترس قمّي من جنس Panthera، قادر على إسقاط فرائس عاشبة كبيرة، وكلاهما مهدد بفقدان الموئل والصيد التاريخي — الأسد مصنف «معرضًا للخطر» والنمر «مهددًا بالانقراض» وفق الاتحاد الدولي لصون الطبيعة.",
      body:
        "لا يلتقي الأسد والنمر في البرية أبدًا، إذ لا يتداخل مداهما — وأقرب استثناء تاريخي، أسود آسيا في غابة جير الهندية، لا يزال يعيش على بعد آلاف الكيلومترات من أي مجتمع نمور برية. فأي مقارنة بينهما هي بالضرورة عن سمات موثقة لا عن مواجهة رُصدت: يميل النمر لتجاوز الأسد وزنًا وطولًا وفق معظم النطاقات المنشورة، بينما يعوّض الأسد في البرية بصيد زمرة منسّق لا يستخدمه النمر المنفرد. توجد في السجل مواجهات أسيرة وتاريخية في حلبات قتال، لكنها لا تمثل السلوك أو البيئة الطبيعية لأي من النوعين، ولا تُعامل هنا دليلًا على شيء يتجاوز ظروف الأسر.",
      seoTitle: "الأسد مقابل النمر: الحجم والسلوك والفروق الحقيقية",
      seoDescription: "مقارنة واقعية بين الأسد والنمر: الحجم الموثق والبنية الاجتماعية والمدى وحالة الحفظ — دون «فائز» مختلق.",
      keywords: ["الأسد مقابل النمر", "مقارنة الأسد والنمر", "فرق الحجم بين الأسد والنمر"],
      imageAlt: "أسد ونمر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "polar-bear-vs-grizzly-bear",
    animalASlug: "polar-bear",
    animalBSlug: "grizzly-bear",
    faunatvLegendSlug: "polar-bear-vs-grizzly-bear",
    imageQueries: ["polar bear and grizzly bear", "Ursus maritimus arctos comparison", "polar bear grizzly hybrid"],
    sources: [
      { title: "IUCN Red List assessments, Ursus maritimus and Ursus arctos", publisher: "IUCN" },
    ],
    en: {
      title: "Polar Bear vs Grizzly Bear", slug: "polar-bear-vs-grizzly-bear",
      summary: "Two close relatives on the same family tree, split by habitat: one a sea-ice seal hunter, the other an omnivorous forest and meadow forager — and, increasingly, in genuine geographic contact as ranges shift.",
      keyDifferences:
        "Polar bears are generally heavier by documented weight range and are almost entirely carnivorous, hunting seals from sea ice. Grizzly bears are omnivorous, eating a wide range of plant and animal food, and lack the polar bear's specialised sea-ice hunting strategy. Polar bears are also strong long-distance swimmers to a degree grizzlies are not.",
      similarities:
        "Both are large members of genus Ursus, capable of confirmed interbreeding — documented hybrid offspring ('pizzly' or 'grolar' bears) have been confirmed by DNA testing in the wild in Canada's Arctic, evidence the two lineages remain genetically compatible despite ecological divergence.",
      body:
        "Unlike lion and tiger, polar bears and grizzly bears do have overlapping range at the northern edge of North America, and confirmed wild hybrids have been documented via DNA testing — a rare, verifiable case of two large bear lineages meeting in the wild. Polar bears rank among the largest living land carnivores and depend on sea ice to hunt seals; grizzlies are smaller on average, omnivorous, and adapted to forest and alpine terrain rather than ice. As Arctic sea ice declines, the two species' ranges are shifting into greater contact, a dynamic climate researchers continue to monitor rather than a settled historical pattern.",
      seoTitle: "Polar Bear vs Grizzly Bear: Facts & Real Hybrids",
      seoDescription: "A factual polar bear vs grizzly bear comparison: documented size, diet, range overlap and confirmed wild hybrids.",
      keywords: ["polar bear vs grizzly bear", "pizzly bear", "grolar bear", "polar bear grizzly hybrid"],
      imageAlt: "A polar bear and a grizzly bear shown side by side",
    },
    ar: {
      title: "الدب القطبي مقابل الدب الرمادي", slug: "الدب-القطبي-مقابل-الدب-الرمادي",
      summary: "قريبان في الشجرة العائلية نفسها، فرّق بينهما الموئل: أحدهما صياد فقمات على الجليد البحري، والآخر باحث عاشب لاحم في الغابات والمروج — وباتا، مع تحول المديات، على تماس جغرافي فعلي متزايد.",
      keyDifferences:
        "الدب القطبي أثقل عمومًا وفق نطاق الوزن الموثق، ولاحم بمعظمه، يصطاد الفقمات من الجليد البحري. الدب الرمادي عاشب لاحم، يأكل مجموعة واسعة من الغذاء النباتي والحيواني، ويفتقر إلى استراتيجية صيد الجليد البحري المتخصصة للدب القطبي. كما أن الدب القطبي سبّاح قوي لمسافات طويلة بدرجة لا يملكها الرمادي.",
      similarities:
        "كلاهما فرد كبير من جنس Ursus، وقادران على تزاوج مؤكد — وُثّق نسل هجين («بيزلي» أو «غرولار») بفحص الحمض النووي في البرية بقطب كندا الشمالي، دليل أن النسلين لا يزالان متوافقين وراثيًا رغم التباعد البيئي.",
      body:
        "بخلاف الأسد والنمر، يتداخل مدى الدب القطبي والدب الرمادي فعليًا عند الحافة الشمالية لأمريكا الشمالية، ووُثّقت هجائن برية مؤكدة بفحص الحمض النووي — حالة نادرة وقابلة للتحقق يلتقي فيها نسلا دببة كبيرين في البرية. يُعد الدب القطبي من أكبر اللواحم البرية الحية ويعتمد على الجليد البحري لصيد الفقمات؛ بينما الرمادي أصغر في المتوسط، وعاشب لاحم، ومتكيف مع الغابات والتضاريس الجبلية لا الجليد. ومع تراجع الجليد البحري القطبي، يتحول مدى النوعين نحو تماس أكبر، وهي ديناميكية يواصل باحثو المناخ مراقبتها لا نمط تاريخي مستقر.",
      seoTitle: "الدب القطبي مقابل الدب الرمادي: حقائق وهجائن حقيقية",
      seoDescription: "مقارنة واقعية بين الدب القطبي والدب الرمادي: الحجم الموثق والغذاء وتداخل المدى والهجائن البرية المؤكدة.",
      keywords: ["الدب القطبي مقابل الدب الرمادي", "هجين الدب القطبي والرمادي", "بيزلي بير"],
      imageAlt: "دب قطبي ودب رمادي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "orca-vs-great-white-shark",
    animalASlug: "orca",
    animalBSlug: "great-white-shark",
    faunatvLegendSlug: "killer-orca-vs-great-white-shark-the-ocean-apex-showdown",
    imageQueries: ["orca and great white shark", "killer whale shark comparison", "orca hunting shark"],
    sources: [
      { title: "IUCN Red List assessments, Orcinus orca and Carcharodon carcharias", publisher: "IUCN" },
      { title: "Documented orca predation on great white sharks, South Africa", publisher: "Various peer-reviewed sources" },
    ],
    en: {
      title: "Orca vs Great White Shark", slug: "orca-vs-great-white-shark",
      summary: "A mammal and a fish occupying the same ocean apex — and, unusually for two headline predators, one with directly observed evidence of the outcome when they meet.",
      keyDifferences:
        "Orcas are far larger and heavier by documented range, are warm-blooded mammals with complex social structures and echolocation, and hunt cooperatively in pods. Great white sharks are solitary, cold-blooded fish relying on electroreception and ambush.",
      similarities:
        "Both are apex predators at or near the top of their ocean food webs, both are highly migratory, and both are protected in various jurisdictions due to conservation concern.",
      body:
        "This is one of the few big-predator matchups with directly observed field evidence rather than pure inference: researchers off South Africa have documented orcas killing great white sharks and specifically extracting the liver, and have recorded white sharks fleeing areas where orcas are present for extended periods afterward. This is not a claim that every encounter goes the same way, and single observed events in one region do not establish a universal outcome — but it is a documented pattern, not speculation.",
      seoTitle: "Orca vs Great White Shark: What's Actually Documented",
      seoDescription: "A factual orca vs great white shark comparison, including documented field observations of orca predation on white sharks.",
      keywords: ["orca vs great white shark", "killer whale vs shark", "orca eats shark liver"],
      imageAlt: "An orca and a great white shark shown side by side",
    },
    ar: {
      title: "الأوركا مقابل القرش الأبيض الكبير", slug: "الأوركا-مقابل-القرش-الأبيض-الكبير",
      summary: "ثديي وسمكة يشغلان القمة نفسها في المحيط — وبشكل غير معتاد بين مفترسين بارزين، هناك دليل ميداني مباشر على ما يحدث عند التقائهما.",
      keyDifferences:
        "الأوركا أكبر وأثقل بكثير وفق النطاق الموثق، وثديي ذو دم دافئ ببنية اجتماعية معقدة وتحديد صدى، ويصطاد تعاونيًا في مجموعات. القرش الأبيض الكبير منفرد، ذو دم بارد، يعتمد على الاستقبال الكهربائي والكمين.",
      similarities:
        "كلاهما مفترس قمّي عند قمة شبكته الغذائية المحيطية أو قربها، وكلاهما شديد الهجرة، وكلاهما محمي في ولايات قضائية مختلفة بدافع القلق على الحفظ.",
      body:
        "هذه واحدة من مواجهات المفترسات الكبيرة القليلة التي تملك دليلًا ميدانيًا مباشرًا لا استنتاجًا محضًا: وثّق باحثون قبالة جنوب أفريقيا الأوركا تقتل قروشًا بيضاء كبيرة وتستخرج الكبد تحديدًا، وسجّلوا فرار القروش البيضاء من مناطق وجود الأوركا لفترات ممتدة بعدها. هذا ليس ادعاءً بأن كل مواجهة تسير بالطريقة نفسها، ولا تُثبت أحداث مرصودة مفردة في منطقة واحدة نتيجة عامة — لكنه نمط موثق، لا تكهن.",
      seoTitle: "الأوركا مقابل القرش الأبيض الكبير: ما هو موثق فعلًا",
      seoDescription: "مقارنة واقعية بين الأوركا والقرش الأبيض الكبير، تتضمن ملاحظات ميدانية موثقة لافتراس الأوركا للقروش البيضاء.",
      keywords: ["الأوركا مقابل القرش الأبيض", "الحوت القاتل مقابل القرش", "الأوركا تأكل كبد القرش"],
      imageAlt: "أوركا وقرش أبيض كبير معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "saltwater-crocodile-vs-great-white-shark",
    animalASlug: "saltwater-crocodile",
    animalBSlug: "great-white-shark",
    faunatvLegendSlug: "saltwater-crocodile-vs-shark-the-ultimate-coastal-showdown",
    imageQueries: ["saltwater crocodile and shark", "crocodile shark coastal comparison"],
    sources: [
      { title: "IUCN Red List assessments, Crocodylus porosus and Carcharodon carcharias", publisher: "IUCN" },
    ],
    en: {
      title: "Saltwater Crocodile vs Great White Shark", slug: "saltwater-crocodile-vs-great-white-shark",
      summary: "A reptile capable of crossing open ocean meets a shark built for it — two apex predators whose ranges can genuinely overlap in coastal Indo-Pacific waters, unlike most 'showdown' pairings.",
      keyDifferences:
        "Saltwater crocodiles are ambush predators reliant on stealth and an extremely powerful directly measured bite, typically hunting in shallow coastal water, river mouths and open sea crossings. Great white sharks are pursuit-and-ambush hunters of the open ocean and continental shelf, relying on speed and electroreception rather than raw bite force alone.",
      similarities:
        "Both are large apex predators of coastal and offshore waters, both undertake long-distance travel (crocodiles via ocean-current-timed swims, sharks via migration), and both have documented, if rare, records of preying on large marine animals within the other's general size class.",
      body:
        "Unlike several of Fauna TV's other 'apex showdown' pairings, saltwater crocodiles and great white sharks can genuinely share coastal Indo-Pacific waters, since crocodile satellite tracking has confirmed open-ocean travel between islands. Direct documented encounters between the two species are nonetheless rare and not systematically studied, so this comparison draws on each species' independently measured traits — bite force, hunting method, and habitat — rather than a documented contest between them.",
      seoTitle: "Saltwater Crocodile vs Great White Shark: Facts",
      seoDescription: "A factual saltwater crocodile vs great white shark comparison based on documented bite force, hunting method and range overlap.",
      keywords: ["saltwater crocodile vs shark", "crocodile vs great white shark", "crocodile shark comparison"],
      imageAlt: "A saltwater crocodile and a great white shark shown side by side",
    },
    ar: {
      title: "تمساح المياه المالحة مقابل القرش الأبيض الكبير", slug: "تمساح-المياه-المالحة-مقابل-القرش-الأبيض-الكبير",
      summary: "زاحف قادر على عبور المحيط المفتوح يلتقي قرشًا مصممًا لذلك — مفترسان قمّيان قد يتداخل مداهما فعليًا في مياه المحيط الهندي-الهادئ الساحلية، بخلاف معظم أزواج «المواجهات».",
      keyDifferences:
        "تمساح المياه المالحة مفترس كمين يعتمد على التخفي وعضة قوية للغاية مقيسة مباشرة، ويصطاد عادة في المياه الساحلية الضحلة ومصبات الأنهار وعبورات البحر المفتوح. القرش الأبيض الكبير صياد مطاردة وكمين في المحيط المفتوح والجرف القاري، يعتمد على السرعة والاستقبال الكهربائي لا قوة العضة الخام وحدها.",
      similarities:
        "كلاهما مفترس قمّي كبير في المياه الساحلية والبعيدة، وكلاهما يقوم برحلات طويلة المدى (التماسيح عبر سباحات موقوتة بتيارات المحيط، والقروش عبر الهجرة)، ولكليهما سجلات موثقة، وإن نادرة، لافتراس حيوانات بحرية كبيرة ضمن الفئة الحجمية العامة للآخر.",
      body:
        "بخلاف عدة أزواج «مواجهة قمّية» أخرى لدى فاونا تيفي، يمكن لتمساح المياه المالحة والقرش الأبيض الكبير أن يتشاركا فعليًا مياه المحيط الهندي-الهادئ الساحلية، إذ أكد التتبع بالأقمار الصناعية للتماسيح سفرها عبر المحيط المفتوح بين الجزر. ومع ذلك، فالمواجهات المباشرة الموثقة بين النوعين نادرة وغير مدروسة منهجيًا، فتستند هذه المقارنة إلى السمات المقيسة لكل نوع بشكل مستقل — قوة العضة وأسلوب الصيد والموئل — لا إلى مواجهة موثقة بينهما.",
      seoTitle: "تمساح المياه المالحة مقابل القرش الأبيض الكبير: حقائق",
      seoDescription: "مقارنة واقعية بين تمساح المياه المالحة والقرش الأبيض الكبير استنادًا إلى قوة العضة الموثقة وأسلوب الصيد وتداخل المدى.",
      keywords: ["تمساح مقابل قرش", "تمساح المياه المالحة مقابل القرش الأبيض", "مقارنة التمساح والقرش"],
      imageAlt: "تمساح مياه مالحة وقرش أبيض كبير معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "nile-crocodile-vs-green-anaconda",
    animalASlug: "nile-crocodile",
    animalBSlug: "green-anaconda",
    faunatvLegendSlug: "crocodile-vs-anaconda-the-swamp-apex-showdown",
    imageQueries: ["crocodile and anaconda comparison", "Nile crocodile anaconda swamp"],
    sources: [
      { title: "IUCN Red List assessments, Crocodylus niloticus and Eunectes murinus", publisher: "IUCN" },
    ],
    en: {
      title: "Nile Crocodile vs Green Anaconda", slug: "nile-crocodile-vs-green-anaconda",
      summary: "Two of the largest reptiles associated with freshwater swamps and rivers — from continents that never put them in the same water.",
      keyDifferences:
        "The Nile crocodile is native to Africa and kills primarily through an extremely powerful bite and the 'death roll'; it is not a constrictor. The green anaconda is native to tropical South America and has no comparable bite strength, killing instead by constriction. The Nile crocodile has armoured, bony scutes; the anaconda's defence is bulk, camouflage and retreat into water.",
      similarities:
        "Both are large, semi-aquatic ambush predators of slow-moving fresh water, both rely on concealment before a short, powerful strike, and both are documented apex predators within their respective ecosystems capable of taking large vertebrate prey.",
      body:
        "It is worth stating plainly: the Nile crocodile and the green anaconda do not share a native range — one is African, the other South American — so this comparison, unlike the orca/white-shark or crocodile/shark pairings above, describes a hypothetical matchup rather than any documented or even geographically possible wild encounter. Fauna TV's documentary framing treats it as such. What can be honestly compared is each species' independently measured biology: the crocodile's bite-and-roll killing method versus the anaconda's constriction, and their very different size and weight ranges as documented by IUCN and published field research.",
      seoTitle: "Nile Crocodile vs Green Anaconda: Facts (Hypothetical Matchup)",
      seoDescription: "A factual, honest Nile crocodile vs green anaconda comparison — including why these species never actually meet in the wild.",
      keywords: ["crocodile vs anaconda", "nile crocodile vs anaconda", "crocodile anaconda comparison"],
      imageAlt: "A Nile crocodile and a green anaconda shown side by side",
    },
    ar: {
      title: "تمساح النيل مقابل الأناكوندا الخضراء", slug: "تمساح-النيل-مقابل-الأناكوندا-الخضراء",
      summary: "من أكبر الزواحف المرتبطة بالمستنقعات والأنهار العذبة — من قارتين لم تضعهما يومًا في الماء نفسه.",
      keyDifferences:
        "تمساح النيل أصيل أفريقيا ويقتل أساسًا بعضة قوية للغاية و«لفة الموت»؛ وهو ليس خانقًا. الأناكوندا الخضراء أصيلة أمريكا الجنوبية الاستوائية ولا تملك قوة عضة مماثلة، بل تقتل بالخنق. لتمساح النيل صفائح عظمية مدرَّعة؛ ودفاع الأناكوندا هو الضخامة والتمويه والانسحاب إلى الماء.",
      similarities:
        "كلاهما مفترس كمين كبير شبه مائي في المياه العذبة البطيئة الجريان، وكلاهما يعتمد على الاختباء قبل انقضاضة قصيرة قوية، وكلاهما مفترس قمّي موثّق ضمن نظامه البيئي قادر على أخذ فرائس فقارية كبيرة.",
      body:
        "يجدر القول بوضوح: لا يتشارك تمساح النيل والأناكوندا الخضراء مدى طبيعيًا — أحدهما أفريقي والآخر من أمريكا الجنوبية — فهذه المقارنة، بخلاف زوجي الأوركا/القرش الأبيض أو التمساح/القرش أعلاه، تصف مواجهة افتراضية لا لقاءً بريًا موثقًا أو حتى ممكنًا جغرافيًا. وإطار فاونا تيفي الوثائقي يعاملها على هذا الأساس. وما يمكن مقارنته بأمانة هو بيولوجيا كل نوع المقيسة باستقلالية: أسلوب قتل التمساح بالعض واللف مقابل خنق الأناكوندا، ونطاقا حجمهما ووزنهما المختلفان جدًا كما وثّقهما الاتحاد الدولي لصون الطبيعة والأبحاث الميدانية المنشورة.",
      seoTitle: "تمساح النيل مقابل الأناكوندا الخضراء: حقائق (مواجهة افتراضية)",
      seoDescription: "مقارنة واقعية وأمينة بين تمساح النيل والأناكوندا الخضراء — بما في ذلك سبب عدم التقاء النوعين فعليًا في البرية.",
      keywords: ["التمساح مقابل الأناكوندا", "تمساح النيل مقابل الأناكوندا", "مقارنة التمساح والأناكوندا"],
      imageAlt: "تمساح نيلي وأناكوندا خضراء معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "honey-badger-vs-king-cobra",
    animalASlug: "honey-badger",
    animalBSlug: "king-cobra",
    faunatvLegendSlug: "honey-badger-vs-snake-the-venomous-showdown",
    imageQueries: ["honey badger and cobra", "honey badger snake comparison"],
    sources: [
      { title: "IUCN Red List assessments, Mellivora capensis and Ophiophagus hannah", publisher: "IUCN" },
    ],
    en: {
      title: "Honey Badger vs King Cobra", slug: "honey-badger-vs-king-cobra",
      summary: "A mammal with documented partial venom resistance against the world's longest venomous snake — a matchup whose real-world outcome is genuinely inconsistent, not a settled contest.",
      keyDifferences:
        "The honey badger relies on thick, loose skin and some measured venom resistance rather than avoidance of venomous prey — it is a known predator of venomous snakes in parts of its African and Asian range. The king cobra relies on a large venom yield per bite and is itself a specialist snake-eater, though its typical prey is other snakes, not mammals of the honey badger's size. Their ranges only partly overlap (parts of South and Southeast Asia), and their most-cited documented interactions come from sub-Saharan Africa involving other cobra species, not the king cobra specifically.",
      similarities:
        "Both are apex or near-apex predators within their prey classes, both rely on a form of resistance or tolerance to danger (venom resistance in the badger, potent venom in the cobra) rather than sheer size, and both are documented to occasionally kill and eat animals within a similar size range to themselves.",
      body:
        "Honey badgers have documented venom resistance, and field accounts exist of them surviving cobra bites that would kill most other mammals their size — but resistance is not immunity, and a large enough venom dose from a large snake can still be fatal. Most of the specific documented honey-badger-versus-cobra encounters involve African cobra species rather than the king cobra, whose range is centred in South and Southeast Asia; the two do not commonly interact in the wild. This comparison should be read as two independently remarkable predators rather than a documented rivalry.",
      seoTitle: "Honey Badger vs King Cobra: Venom Resistance Facts",
      seoDescription: "A factual honey badger vs king cobra comparison, covering documented venom resistance, range overlap and hunting behaviour.",
      keywords: ["honey badger vs cobra", "honey badger vs king cobra", "honey badger venom resistance"],
      imageAlt: "A honey badger and a king cobra shown side by side",
    },
    ar: {
      title: "غرير العسل مقابل الكوبرا الملكية", slug: "غرير-العسل-مقابل-الكوبرا-الملكية",
      summary: "ثديي بمقاومة سم موثقة جزئيًا في مواجهة أطول ثعبان سام في العالم — مواجهة نتيجتها الواقعية غير ثابتة فعلًا، لا صراع محسوم.",
      keyDifferences:
        "يعتمد غرير العسل على جلد سميك رخو ومقاومة سم مقيسة جزئيًا لا على تجنب الفرائس السامة — وهو مفترس معروف للثعابين السامة في أجزاء من مداه الأفريقي والآسيوي. تعتمد الكوبرا الملكية على كمية سم كبيرة لكل عضة وهي بذاتها آكلة ثعابين متخصصة، وإن كانت فريستها المعتادة ثعابين أخرى لا ثدييات بحجم غرير العسل. يتداخل مداهما جزئيًا فقط (أجزاء من جنوب وجنوب شرق آسيا)، وأكثر التفاعلات الموثقة استشهادًا تأتي من أفريقيا جنوب الصحراء وتشمل أنواع كوبرا أخرى لا الكوبرا الملكية تحديدًا.",
      similarities:
        "كلاهما مفترس قمّي أو شبه قمّي ضمن فئة فرائسه، وكلاهما يعتمد على شكل من أشكال مقاومة الخطر أو تحمله (مقاومة السم عند الغرير، وسم قوي عند الكوبرا) لا على الحجم الخام، وكلاهما موثّق أنه يقتل ويأكل أحيانًا حيوانات ضمن فئة حجمية مشابهة لحجمه.",
      body:
        "لغرير العسل مقاومة سم موثقة، وتوجد روايات ميدانية عن نجاته من عضات كوبرا كانت لتقتل معظم الثدييات الأخرى بحجمه — لكن المقاومة ليست مناعة، وقد تكون جرعة سم كبيرة كفاية من ثعبان كبير قاتلة. ومعظم مواجهات غرير العسل والكوبرا الموثقة تحديدًا تشمل أنواع كوبرا أفريقية لا الكوبرا الملكية التي ينحصر مداها في جنوب وجنوب شرق آسيا؛ ولا يتفاعل النوعان عادة في البرية. ينبغي قراءة هذه المقارنة بوصفها مفترسين لافتين كل بمفرده لا خصومة موثقة بينهما.",
      seoTitle: "غرير العسل مقابل الكوبرا الملكية: حقائق مقاومة السم",
      seoDescription: "مقارنة واقعية بين غرير العسل والكوبرا الملكية، تغطي مقاومة السم الموثقة وتداخل المدى وسلوك الصيد.",
      keywords: ["غرير العسل مقابل الكوبرا", "غرير العسل مقابل الكوبرا الملكية", "مقاومة السم عند غرير العسل"],
      imageAlt: "غرير عسل وكوبرا ملكية معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "gray-wolf-vs-spotted-hyena",
    animalASlug: "gray-wolf",
    animalBSlug: "spotted-hyena",
    faunatvLegendSlug: "wolf-vs-hyena-the-ultimate-wild-predator-showdown",
    imageQueries: ["gray wolf and hyena comparison", "wolf pack hyena clan"],
    sources: [
      { title: "IUCN Red List assessments, Canis lupus and Crocuta crocuta", publisher: "IUCN" },
    ],
    en: {
      title: "Gray Wolf vs Spotted Hyena", slug: "gray-wolf-vs-spotted-hyena",
      summary: "Two cooperative pack hunters that independently evolved complex group societies — one shaped by a strict male-led hierarchy, the other by female dominance.",
      keyDifferences:
        "Spotted hyenas are generally heavier than gray wolves by documented weight range and have proportionally more powerful, bone-cracking jaws. Gray wolf packs are typically led by a breeding pair with no strict sex-based dominance rule; spotted hyena clans are strictly matriarchal, with every adult female outranking every adult male. Their native ranges barely overlap — wolves are Holarctic (North America, Europe, Asia), while spotted hyenas are confined to sub-Saharan Africa.",
      similarities:
        "Both are highly social carnivores that hunt cooperatively in coordinated groups, both are capable of taking down prey much larger than a single individual, and both compete with lions over kills in ecosystems where their ranges overlap with lion populations.",
      body:
        "Gray wolves and spotted hyenas occupy a similar ecological role — cooperative pack hunters capable of taking large prey — on different continents, so like several pairings here, this is a comparison of independently evolved traits rather than a documented wild rivalry. Where the pairing is genuinely informative is in social structure: wolf packs typically follow a breeding-pair-led structure without a strict sex hierarchy, while hyena clans are rigidly matriarchal, a rare arrangement among mammals. Both are also frequently mischaracterised in popular culture — hyenas as pure scavengers (most of their food is actually hunted) and wolves as purely solitary or lone-hunting (most wolf hunting is pack-coordinated).",
      seoTitle: "Gray Wolf vs Spotted Hyena: Pack Structure & Facts",
      seoDescription: "A factual gray wolf vs spotted hyena comparison: documented size, social structure, hunting behaviour and range.",
      keywords: ["wolf vs hyena", "gray wolf vs spotted hyena", "wolf hyena comparison"],
      imageAlt: "A gray wolf and a spotted hyena shown side by side",
    },
    ar: {
      title: "الذئب الرمادي مقابل الضبع المرقط", slug: "الذئب-الرمادي-مقابل-الضبع-المرقط",
      summary: "صيّادا قطيع تعاونيان طوّرا مستقلين مجتمعات جماعية معقدة — أحدهما شكّله تراتب صارم يقوده الذكور، والآخر هيمنة الإناث.",
      keyDifferences:
        "الضبع المرقط أثقل عمومًا من الذئب الرمادي وفق نطاق الوزن الموثق، وله أفكاك أقوى نسبيًا كاسرة للعظم. تقود قطعان الذئاب الرمادية عادة زوج تناسل دون قاعدة هيمنة صارمة قائمة على الجنس؛ بينما عشائر الضبع المرقط أمومية صارمة، وكل أنثى بالغة أعلى رتبة من كل ذكر بالغ. لا يتداخل مداهما الطبيعي إلا بالكاد — فالذئاب قطبية شمالية (أمريكا الشمالية وأوروبا وآسيا)، بينما ينحصر الضبع المرقط في أفريقيا جنوب الصحراء.",
      similarities:
        "كلاهما لاحم اجتماعي بشدة يصطاد تعاونيًا في مجموعات منسّقة، وكلاهما قادر على إسقاط فرائس أكبر بكثير من فرد واحد، وكلاهما ينافس الأسود على الفرائس في النظم البيئية التي يتداخل فيها مداه مع مجتمعات الأسود.",
      body:
        "يشغل الذئب الرمادي والضبع المرقط دورًا بيئيًا متشابهًا — صيادا قطيع تعاونيان قادران على إسقاط فرائس كبيرة — في قارتين مختلفتين، فهذه المقارنة، كعدة أزواج هنا، تقارن سمات تطورت مستقلة لا خصومة برية موثقة. وحيث تكون المقارنة مفيدة فعلًا هو البنية الاجتماعية: تتبع قطعان الذئاب عادة بنية يقودها زوج تناسل دون تراتب صارم قائم على الجنس، بينما عشائر الضباع أمومية صارمة، ترتيب نادر بين الثدييات. كما يُساء تصوير كليهما شائعًا — الضباع بوصفها نبّاشة محضة (معظم غذائها فعليًا مصطاد)، والذئاب بوصفها منفردة أو صيادة وحيدة محضة (معظم صيد الذئاب منسّق جماعيًا).",
      seoTitle: "الذئب الرمادي مقابل الضبع المرقط: بنية القطيع وحقائق",
      seoDescription: "مقارنة واقعية بين الذئب الرمادي والضبع المرقط: الحجم الموثق والبنية الاجتماعية وسلوك الصيد والمدى.",
      keywords: ["الذئب مقابل الضبع", "الذئب الرمادي مقابل الضبع المرقط", "مقارنة الذئب والضبع"],
      imageAlt: "ذئب رمادي وضبع مرقط معروضان جنبًا إلى جنب",
    },
  },
];
