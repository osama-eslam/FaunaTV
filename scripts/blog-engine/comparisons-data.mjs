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
      title: "الأسد مقابل النمر", slug: "lion-vs-tiger",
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
      title: "الدب القطبي مقابل الدب الرمادي", slug: "polar-bear-vs-grizzly-bear",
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
      title: "الأوركا مقابل القرش الأبيض الكبير", slug: "orca-vs-great-white-shark",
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
      title: "تمساح المياه المالحة مقابل القرش الأبيض الكبير", slug: "saltwater-crocodile-vs-great-white-shark",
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
      title: "تمساح النيل مقابل الأناكوندا الخضراء", slug: "nile-crocodile-vs-green-anaconda",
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
      title: "غرير العسل مقابل الكوبرا الملكية", slug: "honey-badger-vs-king-cobra",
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
      title: "الذئب الرمادي مقابل الضبع المرقط", slug: "gray-wolf-vs-spotted-hyena",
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
  // ===========================================================================
  {
    slug: "snow-leopard-vs-cougar",
    animalASlug: "snow-leopard",
    animalBSlug: "cougar",
    imageQueries: ["snow leopard and cougar comparison", "Panthera uncia Puma concolor", "mountain cats comparison"],
    sources: [
      { title: "IUCN Red List assessments, Panthera uncia and Puma concolor", publisher: "IUCN" },
    ],
    en: {
      title: "Snow Leopard vs Cougar", slug: "snow-leopard-vs-cougar",
      summary: "Two solitary, ambush-hunting mountain cats that independently evolved similar lifestyles on opposite sides of the world, without ever sharing a continent.",
      keyDifferences:
        "The cougar has by far the larger range of any wild cat in the Americas, spanning from Canada to the southern Andes, while the snow leopard is confined to the high mountains of Central and South Asia. The snow leopard is adapted to extreme cold and altitude with a thick coat and enlarged nasal cavity for breathing thin air, while the cougar occupies a far broader range of climates and elevations. The cougar is generally the heavier of the two by documented weight ranges, though the snow leopard has proportionally longer hind legs relative to its body size.",
      similarities:
        "Both are solitary, elusive ambush predators that rely on stealth and a powerful pounce rather than sustained pursuit, both are exceptional climbers and jumpers adapted to steep, rugged terrain, and neither roars — both make cat sounds closer to a domestic cat's, since true roaring is limited to a small number of big cat species.",
      body:
        "Snow leopards and cougars never meet in the wild, since one is confined to Asian high mountains and the other to the Americas, so this comparison sets independently evolved traits side by side rather than describing an observed rivalry. Both species solved a similar problem — hunting large prey alone on steep terrain — with strikingly similar adaptations: powerful hind limbs for enormous vertical leaps, long tails for balance, and a preference for ambush over chase. Where they differ most is habitat breadth: the cougar holds the largest north-south range of any land mammal in the Western Hemisphere, from Canadian boreal forest to Patagonian steppe, while the snow leopard's entire range is a narrow band of high-altitude mountains across a dozen Asian countries.",
      seoTitle: "Snow Leopard vs Cougar: Facts & Real Differences",
      seoDescription: "A factual snow leopard vs cougar comparison: documented size, range, and mountain-hunting adaptations — no fabricated winner.",
      keywords: ["snow leopard vs cougar", "snow leopard puma comparison", "mountain cat comparison"],
      imageAlt: "A snow leopard and a cougar shown side by side",
    },
    ar: {
      title: "النمر الثلجي مقابل الكوغر", slug: "snow-leopard-vs-cougar",
      summary: "قطّان جبليان منفردان يصطادان كمينًا، طوّرا مستقلين أسلوبي حياة متشابهين على طرفي نقيض من العالم، دون أن يتشاركا قارة قط.",
      keyDifferences:
        "للكوغر أوسع مدى بكثير لأي قط بري في الأمريكتين، يمتد من كندا إلى جنوب الأنديز، بينما ينحصر النمر الثلجي في جبال وسط وجنوب آسيا العالية. تكيّف النمر الثلجي مع البرد الشديد والارتفاع بفراء سميك وتجويف أنفي موسّع لتنفس هواء رقيق، بينما يشغل الكوغر نطاقًا أوسع بكثير من المناخات والارتفاعات. الكوغر أثقل عمومًا وفق نطاقات الوزن الموثقة، وإن كانت أرجل النمر الثلجي الخلفية أطول نسبيًا مقارنة بحجم جسده.",
      similarities:
        "كلاهما مفترس كمين منفرد ومراوغ يعتمد على التخفي والانقضاض القوي لا المطاردة المستمرة، وكلاهما متسلق وقافز استثنائي متكيف مع تضاريس وعرة شديدة الانحدار، ولا يزأر أي منهما — فكلاهما يصدر أصواتًا أقرب لقطة منزلية، إذ الزئير الحقيقي محصور بعدد قليل من أنواع القطط الكبيرة.",
      body:
        "لا يلتقي النمر الثلجي والكوغر في البرية أبدًا، إذ ينحصر أحدهما في جبال آسيا العالية والآخر في الأمريكتين، فهذه المقارنة تضع سمات تطورت مستقلة جنبًا إلى جنب لا خصومة برية رُصدت. حلّ النوعان مشكلة متشابهة — صيد فرائس كبيرة منفردين على تضاريس وعرة — بتكيفات متشابهة بشكل لافت: أطراف خلفية قوية لقفزات عمودية هائلة، وذيول طويلة للتوازن، وتفضيل الكمين على المطاردة. وأكبر اختلاف بينهما اتساع الموئل: يمتلك الكوغر أوسع مدى شمالي-جنوبي لأي ثديي بري في نصف الكرة الغربي، من غابات كندا الشمالية إلى سهوب باتاغونيا، بينما ينحصر كامل مدى النمر الثلجي في شريط ضيق من جبال عالية الارتفاع عبر عشرات الدول الآسيوية.",
      seoTitle: "النمر الثلجي مقابل الكوغر: حقائق وفروق حقيقية",
      seoDescription: "مقارنة واقعية بين النمر الثلجي والكوغر: الحجم والمدى الموثقين وتكيفات الصيد الجبلي — دون فائز مختلق.",
      keywords: ["النمر الثلجي مقابل الكوغر", "مقارنة النمر الثلجي والكوغر", "مقارنة القطط الجبلية"],
      imageAlt: "نمر ثلجي وكوغر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "bull-shark-vs-hammerhead-shark",
    animalASlug: "bull-shark",
    animalBSlug: "hammerhead-shark",
    imageQueries: ["bull shark and hammerhead shark comparison", "Carcharhinus leucas Sphyrna mokarran", "shark species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Carcharhinus leucas and Sphyrna mokarran", publisher: "IUCN" },
    ],
    en: {
      title: "Bull Shark vs Hammerhead Shark", slug: "bull-shark-vs-hammerhead-shark",
      summary: "Two large predatory sharks with unusual, highly specialised traits — one able to survive in fresh water far from the ocean, the other built around a head shape that gives it a sensory advantage no other shark family has.",
      keyDifferences:
        "The bull shark has a rare physiological ability among sharks to tolerate fresh water for extended periods, allowing it to travel far up rivers, while the hammerhead is strictly a marine species. The great hammerhead is generally the larger of the two by documented length. The hammerhead's laterally extended head (the cephalofoil) spreads its electroreceptor organs over a much wider area than the bull shark's more conventionally shaped head, giving it a wider sensory field for detecting buried prey such as stingrays.",
      similarities:
        "Both are large, apex predatory sharks found in warm coastal waters worldwide, both are listed as threatened by the IUCN primarily due to overfishing and bycatch, and both are capable of preying on other sharks and rays.",
      body:
        "The bull shark and hammerhead shark occupy similar ecological niches as large coastal apex predators but rely on very different specialised adaptations. The bull shark's standout trait is physiological: a rare salt-regulation ability that lets it move between salt and fresh water, with confirmed records far up major rivers on multiple continents, a range of habitat use unusual among sharks. The hammerhead's standout trait is anatomical: its distinctively shaped head spreads electroreceptor and visual sensory organs across a wide span, which research suggests improves its ability to detect and pin down prey, particularly stingrays buried in sand. Neither trait makes one species definitively 'stronger' than the other — they represent two different evolutionary answers to being a large shark.",
      seoTitle: "Bull Shark vs Hammerhead Shark: Facts & Differences",
      seoDescription: "A factual bull shark vs hammerhead shark comparison: freshwater tolerance, head shape and sensory adaptations — no fabricated winner.",
      keywords: ["bull shark vs hammerhead shark", "shark comparison", "bull shark hammerhead differences"],
      imageAlt: "A bull shark and a hammerhead shark shown side by side",
    },
    ar: {
      title: "قرش الثور مقابل قرش المطرقة", slug: "bull-shark-vs-hammerhead-shark",
      summary: "قرشان مفترسان كبيران بسمات غير معتادة وشديدة التخصص — أحدهما قادر على النجاة في الماء العذب بعيدًا عن المحيط، والآخر مبني حول شكل رأس يمنحه ميزة حسية لا تملكها أي فصيلة قرش أخرى.",
      keyDifferences:
        "يمتلك قرش الثور قدرة فسيولوجية نادرة بين القروش على تحمل الماء العذب لفترات طويلة، ما يتيح له السفر بعيدًا في الأنهار، بينما قرش المطرقة نوع بحري صرف. قرش المطرقة الكبير أكبر عمومًا وفق الطول الموثق. رأس المطرقة الممتد جانبيًا يوزّع أعضاء استقباله الكهربائي على مساحة أوسع بكثير من رأس قرش الثور التقليدي الشكل، ما يمنحه مجالًا حسيًا أوسع لكشف فرائس مدفونة كأسماك الراي اللاسع.",
      similarities:
        "كلاهما مفترس قمّي كبير يوجد في مياه ساحلية دافئة حول العالم، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة أساسًا بسبب الصيد الجائر والصيد العرضي، وكلاهما قادر على افتراس قروش وأسماك راي أخرى.",
      body:
        "يشغل قرش الثور وقرش المطرقة أدوارًا بيئية متشابهة كمفترسين ساحليين قميين كبيرين، لكنهما يعتمدان على تكيفات متخصصة مختلفة تمامًا. سمة قرش الثور البارزة فسيولوجية: قدرة نادرة على تنظيم الملوحة تتيح له التنقل بين الماء المالح والعذب، بسجلات مؤكدة لسفره بعيدًا في أنهار كبرى عبر قارات عدة، استخدام موئل غير معتاد بين القروش. سمة قرش المطرقة البارزة تشريحية: رأسه المميز الشكل يوزّع أعضاء استقبال كهربائي وبصري عبر مساحة واسعة، ما تشير الأبحاث إلى أنه يحسّن قدرته على كشف وتثبيت الفريسة، خصوصًا أسماك الراي اللاسع المدفونة في الرمل. لا تجعل أي من السمتين نوعًا «أقوى» بشكل قاطع من الآخر — فهما يمثلان إجابتين تطوريتين مختلفتين على كون الحيوان قرشًا كبيرًا.",
      seoTitle: "قرش الثور مقابل قرش المطرقة: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين قرش الثور وقرش المطرقة: تحمل الماء العذب وشكل الرأس والتكيفات الحسية — دون فائز مختلق.",
      keywords: ["قرش الثور مقابل قرش المطرقة", "مقارنة القروش", "فروق قرش الثور والمطرقة"],
      imageAlt: "قرش ثور وقرش مطرقة معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "golden-eagle-vs-harpy-eagle",
    animalASlug: "golden-eagle",
    animalBSlug: "harpy-eagle",
    imageQueries: ["golden eagle and harpy eagle comparison", "Aquila chrysaetos Harpia harpyja", "eagle species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Aquila chrysaetos and Harpia harpyja", publisher: "IUCN" },
    ],
    en: {
      title: "Golden Eagle vs Harpy Eagle", slug: "golden-eagle-vs-harpy-eagle",
      summary: "Two of the most powerful eagles on Earth, one built for open-country soaring and long-distance hunting, the other for explosive short bursts through dense rainforest canopy.",
      keyDifferences:
        "The harpy eagle has proportionally larger talons than the golden eagle, comparable in size to a grizzly bear's claws, adapted for seizing large canopy-dwelling mammals such as sloths and monkeys. The golden eagle has a much larger wingspan and is built for soaring long distances over open terrain, while the harpy eagle has short, broad wings suited to rapid manoeuvring through dense forest rather than sustained soaring. Their ranges do not overlap at all — the golden eagle is found across the Northern Hemisphere, while the harpy eagle is restricted to Central and South American rainforest.",
      similarities:
        "Both are among the largest and most powerful eagles in the world, both are apex aerial predators capable of taking prey as large as small deer or monkeys, and both require large, intact home ranges, making habitat loss a serious threat to each species.",
      body:
        "The golden eagle and harpy eagle never encounter each other in the wild, since their ranges are on entirely different continents and in entirely different habitats, so any comparison is necessarily about documented traits rather than a real rivalry. Their physical differences reflect their opposite environments: the golden eagle's long, broad wings are built for efficient soaring over open mountains and moorland where prey is spotted from a great distance, while the harpy eagle's shorter, rounder wings sacrifice soaring efficiency for the tight manoeuvrability needed to chase prey through dense forest canopy. The harpy eagle's talons are frequently cited as among the largest of any living eagle, an adaptation for gripping and dispatching large, often actively resisting prey like sloths and monkeys at canopy height.",
      seoTitle: "Golden Eagle vs Harpy Eagle: Facts & Differences",
      seoDescription: "A factual golden eagle vs harpy eagle comparison: talon size, wing shape, habitat and hunting adaptations — no fabricated winner.",
      keywords: ["golden eagle vs harpy eagle", "eagle comparison", "largest eagle talons"],
      imageAlt: "A golden eagle and a harpy eagle shown side by side",
    },
    ar: {
      title: "العقاب الذهبي مقابل عقاب الهارپي", slug: "golden-eagle-vs-harpy-eagle",
      summary: "من أقوى العقبان على وجه الأرض، أحدهما مبني للتحليق في الأراضي المفتوحة والصيد بعيد المدى، والآخر لاندفاعات قصيرة انفجارية عبر مظلة الغابة المطيرة الكثيفة.",
      keyDifferences:
        "لعقاب الهارپي مخالب أكبر نسبيًا من العقاب الذهبي، تضاهي حجم مخالب دب الغريزلي، متكيفة للإمساك بثدييات كبيرة تعيش في المظلة كالكسلان والقرود. للعقاب الذهبي باع جناحين أكبر بكثير ومبني للتحليق مسافات طويلة فوق تضاريس مفتوحة، بينما لعقاب الهارپي جناحان قصيران عريضان يناسبان المناورة السريعة عبر الغابة الكثيفة لا التحليق المستمر. لا يتداخل مداهما إطلاقًا — يوجد العقاب الذهبي عبر نصف الكرة الشمالي، بينما ينحصر عقاب الهارپي في غابات وسط وجنوب أمريكا المطيرة.",
      similarities:
        "كلاهما من أكبر وأقوى العقبان في العالم، وكلاهما مفترس جوي قمّي قادر على أخذ فرائس بحجم غزلان صغيرة أو قرود، وكلاهما يحتاج نطاقات منزلية واسعة وسليمة، ما يجعل فقدان الموئل تهديدًا خطرًا لكل نوع.",
      body:
        "لا يلتقي العقاب الذهبي وعقاب الهارپي في البرية أبدًا، إذ يقع مداهما في قارتين مختلفتين كليًا وموطنين مختلفين كليًا، فأي مقارنة بينهما هي بالضرورة عن سمات موثقة لا خصومة حقيقية. تعكس فروقهما الجسدية بيئتيهما المتضادتين: أجنحة العقاب الذهبي الطويلة العريضة مبنية للتحليق الكفء فوق جبال وأراضٍ مستنقعية مفتوحة حيث تُرصد الفريسة من مسافة بعيدة، بينما تضحي أجنحة عقاب الهارپي الأقصر الأكثر استدارة بكفاءة التحليق مقابل المناورة الضيقة اللازمة لمطاردة الفريسة عبر مظلة الغابة الكثيفة. غالبًا ما تُذكر مخالب عقاب الهارپي كأكبر مخالب لأي عقاب حي، تكيف للإمساك والقضاء على فرائس كبيرة غالبًا ما تقاوم بنشاط كالكسلان والقرود على ارتفاع المظلة.",
      seoTitle: "العقاب الذهبي مقابل عقاب الهارپي: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين العقاب الذهبي وعقاب الهارپي: حجم المخالب وشكل الجناح والموئل وتكيفات الصيد — دون فائز مختلق.",
      keywords: ["العقاب الذهبي مقابل عقاب الهاربي", "مقارنة العقبان", "أكبر مخالب عقاب"],
      imageAlt: "عقاب ذهبي وعقاب هاربي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "narwhal-vs-beluga-whale",
    animalASlug: "narwhal",
    animalBSlug: "beluga-whale",
    imageQueries: ["narwhal and beluga whale comparison", "Monodon monoceros Delphinapterus leucas", "arctic whale comparison"],
    sources: [
      { title: "IUCN Red List assessments, Monodon monoceros and Delphinapterus leucas", publisher: "IUCN" },
    ],
    en: {
      title: "Narwhal vs Beluga Whale", slug: "narwhal-vs-beluga-whale",
      summary: "Two closely related Arctic whales in the same family, one famous for a single spiralling tusk that inspired unicorn legends, the other for an all-white body and an unusually expressive face.",
      keyDifferences:
        "The narwhal's most distinctive feature is a long, spiralled tusk (an elongated tooth) present mainly in males, which the beluga entirely lacks. Belugas have a flexible, mobile neck (unlike most whales, whose neck vertebrae are fused) and a bulbous forehead called a melon that can change shape, used in echolocation and, some researchers believe, facial expression. Belugas are generally found in a somewhat broader range of Arctic and subarctic waters than the more sea-ice-dependent narwhal.",
      similarities:
        "Both are the only two living members of the family Monodontidae, both are medium-sized Arctic whales adapted to cold water and sea ice, both lack a dorsal fin (an adaptation for swimming under ice), and both are highly vocal, social species.",
      body:
        "The narwhal and beluga whale are each other's closest living relatives, the only two species in the family Monodontidae, and their most obvious differences highlight two very different evolutionary specialisations within that shared lineage. The narwhal's spiralled tusk — actually an overgrown canine tooth that can exceed 2.5 metres in males — has no confirmed single function, though research points to sensory and social roles alongside possible use in male competition; it is widely believed to be a historical source of unicorn legends when narwhal tusks were traded in medieval Europe without the animal itself being seen. The beluga instead specialised its head and neck: its unfused neck vertebrae let it turn its head side to side, and its soft, reshapeable melon aids echolocation in a way scientists believe also produces its famously varied, expressive facial appearance.",
      seoTitle: "Narwhal vs Beluga Whale: Facts & Differences",
      seoDescription: "A factual narwhal vs beluga whale comparison: the tusk, the melon, and their shared Arctic whale family — no fabricated winner.",
      keywords: ["narwhal vs beluga whale", "arctic whale comparison", "narwhal tusk beluga"],
      imageAlt: "A narwhal and a beluga whale shown side by side",
    },
    ar: {
      title: "النارويل مقابل حوت البيلوغا", slug: "narwhal-vs-beluga-whale",
      summary: "حوتان قطبيان شماليان وثيقا القرابة من الفصيلة نفسها، أحدهما مشهور بناب حلزوني واحد ألهم أساطير وحيد القرن، والآخر بجسد أبيض بالكامل ووجه معبّر بشكل غير معتاد.",
      keyDifferences:
        "أبرز سمة للنارويل ناب طويل حلزوني (سنّ ممتدة) يظهر أساسًا في الذكور، يفتقده حوت البيلوغا كليًا. يمتلك البيلوغا رقبة مرنة متحركة (خلافًا لمعظم الحيتان التي تلتحم فقرات رقبتها)، وجبهة منتفخة تُسمى «البطيخة» يمكنها تغيير شكلها، تُستخدم في تحديد الموقع بالصدى ويعتقد بعض الباحثين أنها تُستخدم أيضًا للتعبير الوجهي. يوجد البيلوغا عمومًا في نطاق أوسع نوعًا ما من المياه القطبية الشمالية وشبه القطبية مقارنة بالنارويل الأكثر اعتمادًا على الجليد البحري.",
      similarities:
        "كلاهما العضوان الوحيدان الحيان في فصيلة النارويات والبيلوغا، وكلاهما حوت قطبي شمالي متوسط الحجم متكيف مع الماء البارد والجليد البحري، وكلاهما يفتقر إلى زعنفة ظهرية (تكيف للسباحة تحت الجليد)، وكلاهما نوع اجتماعي شديد الصوتية.",
      body:
        "النارويل وحوت البيلوغا أقرب الأقارب الأحياء لبعضهما، النوعان الوحيدان في فصيلة النارويات والبيلوغا، وأبرز فروقهما تُظهر تخصصين تطوريين مختلفين جدًا داخل هذا النسب المشترك. ناب النارويل الحلزوني — وهو فعليًا سنّ كلابية متضخمة قد يتجاوز طولها 2.5 متر لدى الذكور — ليس له وظيفة واحدة مؤكدة، وإن أشارت الأبحاث إلى أدوار حسية واجتماعية إلى جانب استخدام محتمل في تنافس الذكور؛ ويُعتقد على نطاق واسع أنه مصدر تاريخي لأساطير وحيد القرن حين كانت أنياب النارويل تُتاجَر في أوروبا القرون الوسطى دون رؤية الحيوان نفسه. أما البيلوغا فتخصص في رأسه ورقبته: فقرات رقبته غير الملتحمة تتيح له إدارة رأسه جانبًا، و«بطيخته» الطرية القابلة لإعادة التشكل تساعد تحديد الموقع بالصدى بطريقة يعتقد العلماء أنها تنتج أيضًا مظهره الوجهي المتنوع والمعبّر الشهير.",
      seoTitle: "النارويل مقابل حوت البيلوغا: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين النارويل وحوت البيلوغا: النابّ والبطيخة وفصيلتهما القطبية المشتركة — دون فائز مختلق.",
      keywords: ["النارويل مقابل البيلوغا", "مقارنة الحيتان القطبية", "ناب النارويل"],
      imageAlt: "نارويل وحوت بيلوغا معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "american-bison-vs-musk-ox",
    animalASlug: "american-bison",
    animalBSlug: "musk-ox",
    imageQueries: ["American bison and musk ox comparison", "Bison bison Ovibos moschatus", "North American megafauna comparison"],
    sources: [
      { title: "IUCN Red List assessments, Bison bison and Ovibos moschatus", publisher: "IUCN" },
    ],
    en: {
      title: "American Bison vs Musk Ox", slug: "american-bison-vs-musk-ox",
      summary: "Two large North American herbivores built to survive extreme conditions on opposite ends of the continent's climate range, both defending themselves the same way: standing their ground in a group.",
      keyDifferences:
        "The American bison is generally the larger and heavier of the two by documented weight ranges, and inhabits temperate grassland and plains rather than the musk ox's Arctic tundra. The musk ox has an extremely dense double-layered coat, including an inner wool called qiviut, among the warmest natural fibres known, adapted to some of the coldest inhabited environments on Earth. Bison are more closely related to cattle, while musk oxen are more closely related to goats and sheep despite superficial resemblance to bison.",
      similarities:
        "Both are large, hooved herbivores that once faced severe population collapses from overhunting and have since recovered through dedicated conservation efforts, both live in herds, and both use a similar defensive tactic — forming a tight group, sometimes encircling calves, to face down predators rather than fleeing individually.",
      body:
        "The American bison and musk ox both nearly disappeared from overhunting in the 19th and 20th centuries and both survive today largely because of active conservation, making their comparison as much a conservation story as a biological one. Physically, their most striking shared trait is a defensive herd formation: both species, when threatened by predators such as wolves, will form a tight defensive ring with the most vulnerable individuals, particularly calves, protected in the centre — a strategy documented in both species independently. Their environments explain most of their physical differences: the bison's size and grazing habits suit open temperate grassland, while the musk ox's extraordinarily insulating coat and stocky build are adaptations to Arctic tundra winters that the bison's range does not require it to survive.",
      seoTitle: "American Bison vs Musk Ox: Facts & Differences",
      seoDescription: "A factual American bison vs musk ox comparison: size, coat, range and shared herd-defence behaviour — no fabricated winner.",
      keywords: ["american bison vs musk ox", "bison musk ox comparison", "north american herbivore comparison"],
      imageAlt: "An American bison and a musk ox shown side by side",
    },
    ar: {
      title: "الجاموس الأمريكي مقابل ثور المسك", slug: "american-bison-vs-musk-ox",
      summary: "عاشبان أمريكيان شماليان كبيران مبنيان للنجاة من ظروف قاسية على طرفي نقيض من مدى مناخ القارة، يدافع كلاهما عن نفسه بالطريقة نفسها: الصمود جماعيًا.",
      keyDifferences:
        "الجاموس الأمريكي أكبر وأثقل عمومًا وفق نطاقات الوزن الموثقة، ويسكن أراضي عشبية وسهول معتدلة لا التندرا القطبية لثور المسك. يمتلك ثور المسك فراءً كثيفًا مزدوج الطبقات للغاية، بما فيه صوف داخلي يُسمى «كيفيوت»، من أدفأ الألياف الطبيعية المعروفة، متكيف مع بعض أبرد البيئات المأهولة على الأرض. الجاموس أقرب قرابة للماشية، بينما ثور المسك أقرب قرابة للماعز والأغنام رغم تشابهه السطحي بالجاموس.",
      similarities:
        "كلاهما عاشب كبير ذو حوافر واجه انهيارات سكانية شديدة بسبب الصيد الجائر وتعافى منذ ذلك الحين بفضل جهود حفظ مخصصة، وكلاهما يعيش في قطعان، وكلاهما يستخدم تكتيكًا دفاعيًا مشابهًا — تشكيل مجموعة متراصة، محيطة أحيانًا بالعجول، لمواجهة المفترسات بدل الهروب فرديًا.",
      body:
        "كاد الجاموس الأمريكي وثور المسك يختفيان بسبب الصيد الجائر في القرنين التاسع عشر والعشرين، وينجو كلاهما اليوم أساسًا بفضل حفظ نشط، ما يجعل مقارنتهما قصة حفظ بقدر ما هي بيولوجية. جسديًا، أبرز سمة مشتركة بينهما تشكيلة قطيع دفاعية: يشكل كلا النوعين، عند تهديد مفترسات كالذئاب، حلقة دفاعية متراصة مع حماية الأفراد الأكثر ضعفًا، خصوصًا العجول، في المركز — استراتيجية موثقة لدى النوعين مستقلين. تفسر بيئتاهما معظم فروقهما الجسدية: يناسب حجم الجاموس وعاداته الرعوية الأراضي العشبية المعتدلة المفتوحة، بينما فراء ثور المسك العازل استثنائيًا وبنيته المكتنزة تكيفات لشتاءات التندرا القطبية التي لا يتطلب مدى الجاموس النجاة منها.",
      seoTitle: "الجاموس الأمريكي مقابل ثور المسك: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الجاموس الأمريكي وثور المسك: الحجم والفراء والمدى وسلوك الدفاع الجماعي المشترك — دون فائز مختلق.",
      keywords: ["الجاموس الأمريكي مقابل ثور المسك", "مقارنة العواشب الأمريكية الشمالية"],
      imageAlt: "جاموس أمريكي وثور مسك معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "wolverine-vs-fossa",
    animalASlug: "wolverine",
    animalBSlug: "fossa",
    imageQueries: ["wolverine and fossa comparison", "Gulo gulo Cryptoprocta ferox", "small predator comparison"],
    sources: [
      { title: "IUCN Red List assessments, Gulo gulo and Cryptoprocta ferox", publisher: "IUCN" },
    ],
    en: {
      title: "Wolverine vs Fossa", slug: "wolverine-vs-fossa",
      summary: "Two disproportionately powerful mid-sized predators from opposite ends of the Earth, each the dominant carnivore in an environment where nothing its own size can safely challenge it.",
      keyDifferences:
        "The wolverine, the largest land-dwelling member of the weasel family, is adapted to Arctic and subarctic cold with a frost-resistant coat, while the fossa, Madagascar's largest native carnivore, is a specialised tree-climber built for pursuing lemurs through rainforest canopy. The fossa has semi-retractable claws and flexible ankles that let it climb and descend trees head-first, an ability the wolverine, though a capable climber, does not share to the same degree. The wolverine is generally the heavier of the two by documented weight ranges.",
      similarities:
        "Both are members of the broader weasel/civet lineage (Musteloidea and Eupleridae respectively trace back to related carnivoran ancestors), both are the apex or near-apex predator within their specific ecosystem despite a comparatively modest body size, and both have a reputation, borne out by documented behaviour, for tenacity and for taking prey much larger than themselves.",
      body:
        "The wolverine and fossa fill a similar ecological role — an outsized predator relative to its own body mass — in completely different environments an ocean apart. The wolverine's strength lets it drive bears and wolves off carcasses and bring down prey as large as caribou in deep snow, aided by large paws that act like natural snowshoes. The fossa, Madagascar's largest carnivore since the extinction of larger predators on the island, evolved a body plan that is sometimes described as cat-like but is more closely related to mongooses; its flexible joints make it an exceptional arboreal hunter capable of pursuing lemurs at speed through the canopy, a hunting environment the wolverine never encounters.",
      seoTitle: "Wolverine vs Fossa: Facts & Differences",
      seoDescription: "A factual wolverine vs fossa comparison: cold-climate power versus rainforest tree-climbing specialisation — no fabricated winner.",
      keywords: ["wolverine vs fossa", "wolverine fossa comparison", "small predator comparison"],
      imageAlt: "A wolverine and a fossa shown side by side",
    },
    ar: {
      title: "الولفيرين مقابل الفوسا", slug: "wolverine-vs-fossa",
      summary: "مفترسان متوسطا الحجم بقوة غير متناسبة من طرفي نقيض من الأرض، كل منهما اللاحم المهيمن في بيئة لا يجرؤ فيها شيء بحجمه على تحديه بأمان.",
      keyDifferences:
        "الولفيرين، أكبر عضو بري في فصيلة ابن عرس، متكيف مع برد القطب الشمالي وشبه القطبي بفراء مقاوم للصقيع، بينما الفوسا، أكبر لاحم محلي في مدغشقر، متسلق أشجار متخصص مبني لمطاردة الليمور عبر مظلة الغابة المطيرة. تمتلك الفوسا مخالب شبه قابلة للسحب وكواحل مرنة تتيح لها تسلق الأشجار والنزول منها رأسًا للأسفل، قدرة لا يشاركها فيها الولفيرين بالدرجة نفسها رغم كونه متسلقًا قديرًا. الولفيرين أثقل عمومًا وفق نطاقات الوزن الموثقة.",
      similarities:
        "كلاهما ينتمي لنسب ابن عرس/الزباد الأوسع (تعود Musteloidea وEupleridae على التوالي لأسلاف لاحمة ذات صلة)، وكلاهما المفترس القمّي أو شبه القمّي داخل نظامه البيئي المحدد رغم حجم جسد متواضع نسبيًا، ولكل منهما سمعة، يدعمها سلوك موثق، بالعناد وأخذ فرائس أكبر منه بكثير.",
      body:
        "يشغل الولفيرين والفوسا دورًا بيئيًا متشابهًا — مفترس أكبر من حجم جسده — في بيئتين مختلفتين كليًا يفصل بينهما محيط. تتيح قوة الولفيرين له طرد الدببة والذئاب عن الجيف وإسقاط فرائس بحجم الرنة في ثلج عميق، بمساعدة كفوف كبيرة تعمل كأحذية ثلجية طبيعية. الفوسا، أكبر لاحم في مدغشقر منذ انقراض مفترسات أكبر في الجزيرة، طورت مخططًا جسديًا يُوصف أحيانًا بأنه شبيه بالقطط لكنه أقرب قرابة للنمس؛ ومفاصلها المرنة تجعلها صيادة شجرية استثنائية قادرة على مطاردة الليمور بسرعة عبر المظلة، بيئة صيد لا يواجهها الولفيرين قط.",
      seoTitle: "الولفيرين مقابل الفوسا: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الولفيرين والفوسا: قوة المناخ البارد مقابل تخصص تسلق أشجار الغابة المطيرة — دون فائز مختلق.",
      keywords: ["الولفيرين مقابل الفوسا", "مقارنة المفترسات الصغيرة"],
      imageAlt: "ولفيرين وفوسا معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "mandrill-vs-chimpanzee",
    animalASlug: "mandrill",
    animalBSlug: "chimpanzee",
    imageQueries: ["mandrill and chimpanzee comparison", "Mandrillus sphinx Pan troglodytes", "primate comparison Africa"],
    sources: [
      { title: "IUCN Red List assessments, Mandrillus sphinx and Pan troglodytes", publisher: "IUCN" },
    ],
    en: {
      title: "Mandrill vs Chimpanzee", slug: "mandrill-vs-chimpanzee",
      summary: "Two African primates that share overlapping Central African forest habitat but come from entirely different branches of the primate family tree, with very different intelligence, social structure and appearance.",
      keyDifferences:
        "The chimpanzee is a great ape, humanity's closest living relative alongside the bonobo, while the mandrill is an Old World monkey, a more distant relative; this places them on separate primate branches despite both being African forest dwellers. Chimpanzees are documented tool users with complex, flexible social hierarchies and are considered markedly more cognitively sophisticated by measures such as tool use diversity and social learning. The mandrill is the largest monkey species, while the chimpanzee, despite being a great ape, is smaller-bodied than a fully grown male mandrill in some size comparisons, though chimpanzees are generally stronger relative to body mass.",
      similarities:
        "Both inhabit overlapping Central and West-Central African forest, both are highly social species living in structured group hierarchies, both are omnivorous and highly adaptable foragers, and both face similar threats from habitat loss and bushmeat hunting.",
      body:
        "Mandrills and chimpanzees share forest habitat across parts of Central Africa and both live in complex social groups, but the resemblance largely ends there — one is a great ape and one is a monkey, placing tens of millions of years of separate evolution between them. Chimpanzees are famous for documented tool use, including termite-fishing sticks and nut-cracking stones, along with complex political-style alliances within their communities; mandrills, while intelligent by monkey standards, are not documented using tools in the wild to a comparable degree, and are more famous instead for their striking colour-based social signalling. Because their ranges genuinely overlap, unlike several other pairings in this comparison series, mandrills and chimpanzees can and do encounter each other in the wild, generally avoiding direct conflict as neither typically preys on the other.",
      seoTitle: "Mandrill vs Chimpanzee: Facts & Differences",
      seoDescription: "A factual mandrill vs chimpanzee comparison: great ape versus monkey, tool use, social structure and shared habitat — no fabricated winner.",
      keywords: ["mandrill vs chimpanzee", "primate comparison", "mandrill chimpanzee differences"],
      imageAlt: "A mandrill and a chimpanzee shown side by side",
    },
    ar: {
      title: "الماندريل مقابل الشمبانزي", slug: "mandrill-vs-chimpanzee",
      summary: "رئيسيان أفريقيان يتشاركان موئل غابات وسط أفريقيا لكنهما من فرعين مختلفين كليًا في شجرة عائلة الرئيسيات، بذكاء وبنية اجتماعية ومظهر مختلفين جدًا.",
      keyDifferences:
        "الشمبانزي قرد عليا، أقرب الأقارب الأحياء للبشر إلى جانب البونوبو، بينما الماندريل قرد من العالم القديم، قريب أبعد؛ ما يضعهما على فرعين منفصلين من الرئيسيات رغم كونهما ساكني غابات أفريقية. الشمبانزي مستخدم أدوات موثق ببنى اجتماعية معقدة ومرنة ويُعتبر أكثر تطورًا معرفيًا بمقاييس كتنوع استخدام الأدوات والتعلم الاجتماعي. الماندريل أكبر أنواع القرود، بينما الشمبانزي، رغم كونه قردًا عليا، أصغر جسدًا من ذكر ماندريل بالغ تمامًا في بعض مقارنات الحجم، وإن كان الشمبانزي أقوى عمومًا نسبة لكتلة جسده.",
      similarities:
        "كلاهما يسكن غابات متداخلة في وسط وغرب-وسط أفريقيا، وكلاهما نوع اجتماعي شديد يعيش في تراتبيات جماعية منظمة، وكلاهما قارت للكل وباحث غذاء شديد التكيف، وكلاهما يواجه تهديدات مشابهة من فقدان الموئل وصيد لحم الأدغال.",
      body:
        "يتشارك الماندريل والشمبانزي موئل غابات في أجزاء من وسط أفريقيا ويعيش كلاهما في مجموعات اجتماعية معقدة، لكن التشابه ينتهي إلى حد كبير هناك — أحدهما قرد عليا والآخر قرد، ما يضع عشرات ملايين السنين من التطور المنفصل بينهما. يشتهر الشمبانزي باستخدام أدوات موثق، منها عصي صيد النمل الأبيض وحجارة كسر الجوز، إلى جانب تحالفات معقدة شبيهة بالسياسة داخل مجتمعاته؛ أما الماندريل، رغم ذكائه وفق معايير القرود، فغير موثق استخدامه أدوات في البرية بدرجة مماثلة، ويشتهر بدلًا من ذلك بإشاراته الاجتماعية اللونية اللافتة. ولأن مداهما يتداخل فعليًا، خلافًا لعدة أزواج أخرى في سلسلة المقارنات هذه، يمكن للماندريل والشمبانزي أن يلتقيا فعليًا في البرية، متجنبين عمومًا الصدام المباشر إذ لا يفترس أي منهما الآخر عادة.",
      seoTitle: "الماندريل مقابل الشمبانزي: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الماندريل والشمبانزي: قرد عليا مقابل قرد، واستخدام الأدوات، والبنية الاجتماعية، والموئل المشترك — دون فائز مختلق.",
      keywords: ["الماندريل مقابل الشمبانزي", "مقارنة الرئيسيات"],
      imageAlt: "ماندريل وشمبانزي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "dugong-vs-sea-otter",
    animalASlug: "dugong",
    animalBSlug: "sea-otter",
    imageQueries: ["dugong and sea otter comparison", "Dugong dugon Enhydra lutris", "marine mammal comparison"],
    sources: [
      { title: "IUCN Red List assessments, Dugong dugon and Enhydra lutris", publisher: "IUCN" },
    ],
    en: {
      title: "Dugong vs Sea Otter", slug: "dugong-vs-sea-otter",
      summary: "Two marine mammals with almost opposite lifestyles — one a slow-moving, exclusively vegetarian grazer, the other a tool-using, meat-eating hunter with the densest fur of any animal on Earth.",
      keyDifferences:
        "The dugong is a large, exclusively herbivorous grazer feeding on seagrass, while the sea otter is a carnivore that hunts shellfish, sea urchins and other invertebrates. The sea otter has the densest fur documented in any mammal, used for insulation since it lacks the thick blubber layer that keeps dugongs warm. The dugong is vastly larger, typically weighing hundreds of kilograms compared to the sea otter's tens of kilograms.",
      similarities:
        "Both are marine mammals that depend on healthy nearshore coastal ecosystems, both are considered indicator or keystone species whose presence reflects and helps maintain the wider health of their habitat (seagrass meadows for the dugong, kelp forests for the sea otter), and both face conservation concern tied to coastal habitat degradation.",
      body:
        "The dugong and sea otter demonstrate two very different ways a mammal can specialise for marine life. The dugong depends on blubber for insulation, as most marine mammals do, freeing its fur from any thermal role, while the sea otter, lacking blubber entirely, relies instead on the densest fur documented in the animal kingdom — up to roughly a million hairs per square inch in places — trapping air for insulation and requiring near-constant grooming to function. Ecologically, both are considered keystone species: dugongs maintain seagrass meadow health through their grazing patterns, while sea otters control sea urchin populations that would otherwise overgraze and destroy kelp forests, making both species disproportionately important to their ecosystems relative to their numbers.",
      seoTitle: "Dugong vs Sea Otter: Facts & Differences",
      seoDescription: "A factual dugong vs sea otter comparison: grazer versus hunter, fur versus blubber, and their shared keystone ecological role.",
      keywords: ["dugong vs sea otter", "marine mammal comparison", "dugong sea otter differences"],
      imageAlt: "A dugong and a sea otter shown side by side",
    },
    ar: {
      title: "الدوغونغ مقابل ثعلب البحر", slug: "dugong-vs-sea-otter",
      summary: "ثدييان بحريان بأسلوبي حياة يكادان يكونان متضادين — أحدهما رعّاء بطيء الحركة عاشب حصرًا، والآخر صياد لاحم مستخدم أدوات بأكثف فراء لأي حيوان على وجه الأرض.",
      keyDifferences:
        "الدوغونغ رعّاء كبير عاشب حصرًا يتغذى على الأعشاب البحرية، بينما ثعلب البحر لاحم يصطاد المحار وقنافذ البحر ولافقاريات أخرى. يمتلك ثعلب البحر أكثف فراء موثق لأي ثديي، يُستخدم للعزل إذ يفتقر إلى طبقة الشحم السميكة التي تُدفئ الدوغونغ. الدوغونغ أكبر بكثير، يزن عادة مئات الكيلوغرامات مقارنة بعشرات كيلوغرامات ثعلب البحر.",
      similarities:
        "كلاهما ثديي بحري يعتمد على أنظمة بيئية ساحلية قريبة من الشاطئ سليمة، وكلاهما يُعتبر نوعًا مؤشرًا أو أساسيًا يعكس وجوده ويساعد في الحفاظ على صحة موئله الأوسع (مروج الأعشاب البحرية للدوغونغ، وغابات عشب البحر لثعلب البحر)، وكلاهما يواجه قلقًا حفظيًا مرتبطًا بتدهور الموئل الساحلي.",
      body:
        "يوضح الدوغونغ وثعلب البحر طريقتين مختلفتين جدًا يمكن لثديي التخصص بهما للحياة البحرية. يعتمد الدوغونغ على الشحم للعزل، كمعظم الثدييات البحرية، ما يحرر فراءه من أي دور حراري، بينما يعتمد ثعلب البحر، الذي يفتقر إلى الشحم كليًا، بدلًا من ذلك على أكثف فراء موثق في مملكة الحيوان — نحو مليون شعرة لكل بوصة مربعة في بعض المناطق — يحبس الهواء للعزل ويتطلب تنظيفًا شبه مستمر ليعمل. بيئيًا، يُعتبر كلاهما نوعًا أساسيًا: يحافظ الدوغونغ على صحة مروج الأعشاب البحرية عبر أنماط رعيه، بينما يضبط ثعلب البحر أعداد قنافذ البحر التي قد ترعى بإفراط وتدمر غابات عشب البحر لولا ذلك، ما يجعل كلا النوعين مهمًا بشكل غير متناسب لنظامه البيئي نسبة لأعداده.",
      seoTitle: "الدوغونغ مقابل ثعلب البحر: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الدوغونغ وثعلب البحر: رعّاء مقابل صياد، وفراء مقابل شحم، ودورهما البيئي الأساسي المشترك.",
      keywords: ["الدوغونغ مقابل ثعلب البحر", "مقارنة الثدييات البحرية"],
      imageAlt: "دوغونغ وثعلب بحر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "quokka-vs-koala",
    animalASlug: "quokka",
    animalBSlug: "koala",
    imageQueries: ["quokka and koala comparison", "Setonix brachyurus Phascolarctos cinereus", "Australian marsupial comparison"],
    sources: [
      { title: "IUCN Red List assessments, Setonix brachyurus and Phascolarctos cinereus", publisher: "IUCN" },
    ],
    en: {
      title: "Quokka vs Koala", slug: "quokka-vs-koala",
      summary: "Two of Australia's most internationally recognisable marsupials, one famous for an internet-viral 'smile' and the other for spending nearly its entire life motionless in eucalyptus trees.",
      keyDifferences:
        "The koala is an almost entirely arboreal specialist that spends the vast majority of its life in eucalyptus trees, feeding on a toxic, low-nutrient diet that forces it to sleep up to 20 hours a day to conserve energy, while the quokka is a small, ground-dwelling wallaby that grazes on a broader range of plants. The koala belongs to a distinct marsupial family from macropods; the quokka is a true, if unusually small, member of the wallaby family. The quokka is far smaller and lighter than the koala by documented weight ranges.",
      similarities:
        "Both are herbivorous Australian marsupials found nowhere else in the wild, both are conservation-listed as threatened (Vulnerable) due substantially to habitat loss and, for the koala, disease, and both have become globally recognised icons of Australian wildlife tourism, sometimes to the detriment of the animals themselves through inappropriate human interaction.",
      body:
        "The quokka and koala represent very different marsupial lifestyles despite both being distinctly Australian herbivores. The koala's entire biology is built around a challenging, toxic and nutrient-poor eucalyptus diet: a specialised gut microbiome detoxifies the leaves, and an extremely low-energy lifestyle, including extensive sleep, compensates for the diet's poor caloric return. The quokka feeds on a more typical wallaby diet of grasses and leaves and leads a comparatively active, ground-based life. Both species' global fame today owes more to internet-era photography than to their underlying biology — the koala's teddy-bear appearance and the quokka's smile-like facial structure have made both disproportionately visible relative to many far more numerous, but less photogenic, native Australian species.",
      seoTitle: "Quokka vs Koala: Facts & Differences",
      seoDescription: "A factual quokka vs koala comparison: eucalyptus specialist versus ground-dwelling grazer, and shared conservation status.",
      keywords: ["quokka vs koala", "australian marsupial comparison", "quokka koala differences"],
      imageAlt: "A quokka and a koala shown side by side",
    },
    ar: {
      title: "الكوكا مقابل الكوالا", slug: "quokka-vs-koala",
      summary: "من أكثر جرابيات أستراليا شهرة عالميًا، أحدهما مشهور بـ«ابتسامة» فيروسية على الإنترنت والآخر بقضاء كامل حياته تقريبًا بلا حراك على أشجار الأوكالبتوس.",
      keyDifferences:
        "الكوالا متخصص شجري بالكامل تقريبًا يقضي الغالبية العظمى من حياته على أشجار الأوكالبتوس، متغذيًا على نظام سام قليل التغذية يجبره على النوم حتى 20 ساعة يوميًا للحفاظ على الطاقة، بينما الكوكا والابي صغير أرضي يرعى مجموعة أوسع من النباتات. ينتمي الكوالا لفصيلة جرابية متمايزة عن الكانغرويات؛ والكوكا عضو حقيقي، وإن كان صغيرًا بشكل غير معتاد، في فصيلة الوالابي. الكوكا أصغر وأخف بكثير من الكوالا وفق نطاقات الوزن الموثقة.",
      similarities:
        "كلاهما جرابي عاشب أسترالي لا يوجد في البرية في أي مكان آخر، وكلاهما مصنف حفظيًا معرضًا للخطر أساسًا بسبب فقدان الموئل، وللكوالا أيضًا بسبب المرض، وأصبح كلاهما رمزًا معترفًا به عالميًا للسياحة البرية الأسترالية، أحيانًا على حساب الحيوانات نفسها بسبب تفاعل بشري غير مناسب.",
      body:
        "يمثل الكوكا والكوالا أسلوبي حياة جرابيين مختلفين جدًا رغم كونهما عاشبين أستراليين متمايزين بوضوح. تُبنى بيولوجيا الكوالا بالكامل حول نظام أوكالبتوس صعب وسام وفقير بالمغذيات: ميكروبيوم أمعاء متخصص يزيل سمية الأوراق، وأسلوب حياة منخفض الطاقة للغاية، بما فيه نوم مكثف، يعوّض ضعف العائد السعري للنظام. يتغذى الكوكا على نظام والابي أكثر اعتيادية من الأعشاب والأوراق ويعيش حياة أرضية أكثر نشاطًا نسبيًا. تدين شهرة كلا النوعين العالمية اليوم لتصوير عصر الإنترنت أكثر من بيولوجيتهما الأساسية — فمظهر الكوالا الشبيه بدمية دبّ وبنية وجه الكوكا الشبيهة بالابتسامة جعلا كليهما مرئيين بشكل غير متناسب مقارنة بأنواع أسترالية محلية أكثر عددًا بكثير لكن أقل قابلية للتصوير.",
      seoTitle: "الكوكا مقابل الكوالا: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الكوكا والكوالا: متخصص الأوكالبتوس مقابل الرعّاء الأرضي، وحالة الحفظ المشتركة.",
      keywords: ["الكوكا مقابل الكوالا", "مقارنة الجرابيات الأسترالية"],
      imageAlt: "كوكا وكوالا معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "thorny-devil-vs-veiled-chameleon",
    animalASlug: "thorny-devil",
    animalBSlug: "veiled-chameleon",
    imageQueries: ["thorny devil and veiled chameleon comparison", "Moloch horridus Chamaeleo calyptratus", "reptile adaptation comparison"],
    sources: [
      { title: "IUCN Red List assessments, Moloch horridus and Chamaeleo calyptratus", publisher: "IUCN" },
    ],
    en: {
      title: "Thorny Devil vs Veiled Chameleon", slug: "thorny-devil-vs-veiled-chameleon",
      summary: "Two small reptiles from different continents, each famous for a single extraordinary physiological trick — one drinks through its skin, the other rewrites the colour of its own skin on demand.",
      keyDifferences:
        "The thorny devil is covered entirely in sharp defensive spines and lives exclusively in Australian desert, feeding almost solely on ants, while the veiled chameleon lacks spines, lives in Arabian Peninsula mountain valleys, and eats mainly insects supplemented with plant matter. The thorny devil's signature adaptation is skin that channels water via capillary action to its mouth; the veiled chameleon's is a nanocrystal skin layer that actively changes colour for social signalling. The veiled chameleon also has independently mobile eyes offering near 360-degree vision, an ability the thorny devil does not share.",
      similarities:
        "Both are small, slow-moving lizards that rely on a highly specialised, unusual physiological adaptation rather than speed or size for survival, both live in arid or semi-arid environments, and both are frequently featured in popular science coverage specifically because their signature trait is so unusual among reptiles generally.",
      body:
        "The thorny devil and veiled chameleon never meet in the wild — one is restricted to Australian desert, the other to the Arabian Peninsula — but both illustrate how reptiles can evolve strikingly specific solutions to environmental pressure. The thorny devil's capillary-action skin lets it harvest water from any damp surface, including overnight dew, in an environment where standing water is rare; this is a passive, structural adaptation that requires no active behaviour to work. The veiled chameleon's colour change is instead an active, nervous-system-controlled process used mainly for communication and temperature regulation rather than camouflage, achieved by physically adjusting the spacing of light-reflecting nanocrystals in its skin. Both traits are frequently misunderstood by the public — chameleons are popularly assumed to change colour primarily to hide, which research does not support as the primary driver.",
      seoTitle: "Thorny Devil vs Veiled Chameleon: Facts & Differences",
      seoDescription: "A factual thorny devil vs veiled chameleon comparison: skin-drinking versus colour-changing skin adaptations — no fabricated winner.",
      keywords: ["thorny devil vs chameleon", "reptile adaptation comparison", "desert lizard comparison"],
      imageAlt: "A thorny devil and a veiled chameleon shown side by side",
    },
    ar: {
      title: "الشيطان الشائك مقابل الحرباء اليمنية", slug: "thorny-devil-vs-veiled-chameleon",
      summary: "زاحفان صغيران من قارتين مختلفتين، يشتهر كل منهما بحيلة فسيولوجية استثنائية واحدة — أحدهما يشرب عبر جلده، والآخر يعيد كتابة لون جلده عند الطلب.",
      keyDifferences:
        "الشيطان الشائك مغطى بالكامل بأشواك دفاعية حادة ويعيش حصرًا في الصحراء الأسترالية، متغذيًا على النمل حصرًا تقريبًا، بينما تفتقر الحرباء اليمنية إلى الأشواك، وتعيش في أودية جبال شبه الجزيرة العربية، وتأكل الحشرات أساسًا مع مادة نباتية مكمّلة. تكيف الشيطان الشائك المميز جلد يوصل الماء بالفعل الشعري إلى فمه؛ وتكيف الحرباء اليمنية طبقة جلدية بلورية نانوية تغير اللون بنشاط للتواصل الاجتماعي. تمتلك الحرباء اليمنية أيضًا عينين متحركتين مستقلتين توفران رؤية تقارب 360 درجة، قدرة لا يشاركها فيها الشيطان الشائك.",
      similarities:
        "كلاهما سحلية صغيرة بطيئة الحركة تعتمد على تكيف فسيولوجي متخصص وغير معتاد بشدة لا على السرعة أو الحجم للنجاة، وكلاهما يعيش في بيئة قاحلة أو شبه قاحلة، وكلاهما يظهر بكثرة في تغطية العلوم الشعبية تحديدًا لأن سمته المميزة غير معتادة جدًا بين الزواحف عمومًا.",
      body:
        "لا يلتقي الشيطان الشائك والحرباء اليمنية في البرية أبدًا — ينحصر أحدهما في الصحراء الأسترالية والآخر في شبه الجزيرة العربية — لكن كليهما يوضح كيف يمكن للزواحف تطوير حلول محددة بشكل لافت لضغط بيئي. يتيح جلد الشيطان الشائك ذو الفعل الشعري له حصاد الماء من أي سطح رطب، بما فيه ندى الليل، في بيئة نادرًا ما يوجد فيها ماء راكد؛ وهذا تكيف بنيوي سلبي لا يتطلب سلوكًا نشطًا ليعمل. أما تغيير لون الحرباء اليمنية فعملية نشطة يتحكم بها الجهاز العصبي تُستخدم أساسًا للتواصل وتنظيم الحرارة لا التمويه، تتحقق بتعديل مسافة بلورات نانوية عاكسة للضوء في جلدها فعليًا. وكثيرًا ما يُساء فهم كلتا السمتين شعبيًا — إذ يُفترض شعبيًا أن الحرباء تغير لونها أساسًا للاختباء، وهو ما لا تدعمه الأبحاث كمحرك أساسي.",
      seoTitle: "الشيطان الشائك مقابل الحرباء اليمنية: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين الشيطان الشائك والحرباء اليمنية: الشرب عبر الجلد مقابل تغيير لون الجلد — دون فائز مختلق.",
      keywords: ["الشيطان الشائك مقابل الحرباء", "مقارنة تكيفات الزواحف"],
      imageAlt: "شيطان شائك وحرباء يمنية معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "snow-leopard-vs-clouded-leopard",
    animalASlug: "snow-leopard",
    animalBSlug: "clouded-leopard",
    imageQueries: ["snow leopard and clouded leopard comparison", "Panthera uncia Neofelis nebulosa", "Asian cat comparison"],
    sources: [
      { title: "IUCN Red List assessments, Panthera uncia and Neofelis nebulosa", publisher: "IUCN" },
    ],
    en: {
      title: "Snow Leopard vs Clouded Leopard", slug: "snow-leopard-vs-clouded-leopard",
      summary: "Two elusive Asian cats that never meet in the wild — one a cold-adapted mountain specialist of Central Asia, the other a warm-forest canopy dweller of Southeast Asia.",
      keyDifferences:
        "The snow leopard is adapted to extreme cold and high altitude with a thick pale coat and enlarged nasal passages for breathing thin air, while the clouded leopard is a tropical forest specialist with extraordinary climbing ability and proportionally the longest canine teeth of any living cat. The snow leopard is generally larger by documented weight range, though the clouded leopard has a proportionally longer tail relative to its body, used for balance in the canopy. Their ranges are separated by thousands of kilometres — snow leopards inhabit the high mountains of Central and South Asia, while clouded leopards live in lowland and montane tropical forests from Nepal to Malaysia.",
      similarities:
        "Both are solitary, elusive ambush predators that rely on stealth and a powerful pounce rather than sustained pursuit, both are classified as threatened by the IUCN, and both are exceptional climbers adapted to steep, rugged terrain — one rocky and cold, the other forested and warm.",
      body:
        "Snow leopards and clouded leopards never encounter each other in the wild, since one is confined to Central Asian high mountains and the other to Southeast Asian tropical forests, so this comparison sets independently evolved traits side by side. The snow leopard's adaptations — thick fur, wide paws acting as natural snowshoes, and a long tail for balance on rocky ledges — reflect its life above the treeline. The clouded leopard's adaptations — rotating rear ankles that let it descend trees head-first, and proportionally the longest canines of any living cat relative to body size — reflect a life spent stalking through dense canopy. Despite their very different environments, both species solve the same problem of hunting large prey alone on steep terrain through ambush and a powerful pounce.",
      seoTitle: "Snow Leopard vs Clouded Leopard: Facts & Differences",
      seoDescription: "A factual snow leopard vs clouded leopard comparison: size, climbing adaptations, canine teeth and range — no fabricated winner.",
      keywords: ["snow leopard vs clouded leopard", "asian cat comparison", "neofelis nebulosa panthera uncia"],
      imageAlt: "A snow leopard and a clouded leopard shown side by side",
    },
    ar: {
      title: "النمر الثلجي مقابل النمر الملطخ", slug: "snow-leopard-vs-clouded-leopard",
      summary: "قطّان آسيويان مخفيّان لا يلتقيان في البرية أبدًا — أحدهما متخصص في الجبال الباردة وسط آسيا، والآخر ساكن ظلة الغابات الدافئة في جنوب شرقها.",
      keyDifferences:
        "النمر الثلجي متكيف مع البرد الشديد والارتفاعات العالية بفراء سميك شاحب وممرات أنفية موسّعة لتنفس الهواء الرقيق، بينما النمر الملطخ متخصص في الغابات الاستوائية بقدرة تسلق استثنائية وأنياب أطول نسبيًا من أي قط حي. النمر الثلجي أثقل عمومًا وفق نطاقات الوزن الموثقة، وإن كان للنمر الملطخ ذيل أطول نسبيًا مقارنة بحجم جسمه يستخدمه للتوازن في الظلة. يفصل بين مداهما آلاف الكيلومترات — يسكن النمر الثلجي جبال وسط وجنوب آسيا العالية، بينما يعيش النمر الملطخ في الغابات الاستوائية المنخفضة والجبلية من نيبال إلى ماليزيا.",
      similarities:
        "كلاهما مفترس كمين منفرد ومراوغ يعتمد على التخفي والانقضاض القوي لا المطاردة المستمرة، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، وكلاهما متسلق استثنائي متكيف مع تضاريس وعرة شديدة الانحدار — أحدهما صخري بارد والآخر غابي دافئ.",
      body:
        "لا يلتقي النمر الثلجي والنمر الملطخ في البرية أبدًا، إذ ينحصر أحدهما في جبال وسط آسيا العالية والآخر في غابات جنوب شرق آسيا الاستوائية، فهذه المقارنة تضع سمات تطورت مستقلة جنبًا إلى جنب. تكيفات النمر الثلجي — الفراء السميك، والكفوف الواسعة تعمل كأحذية ثلجية طبيعية، والذيل الطويل للتوازن على المنحدرات الصخرية — تعكس حياته فوق خط الأشجار. تكيفات النمر الملطخ — الكاحل الخلفية الدوّارة التي تتيح له النزول من الأشجار رأسًا أولًا، وأنياب أطول نسبيًا من أي قط حي مقارنة بحجم جسمه — تعكس حياة يتسلل عبر الظلة الكثيفة. رغم بيئتيهما المختلفة جدًا، يحل كلا النوعين مشكلة متشابهة — صيد فرائس كبيرة منفرد على تضاريس وعرة — عبر الكمين والانقضاض القوي.",
      seoTitle: "النمر الثلجي مقابل النمر الملطخ: حقائق وفروق",
      seoDescription: "مقارنة واقعية بين النمر الثلجي والنمر الملطخ: الحجم وتكيفات التسلق والأنياب والمدى — دون فائز مختلق.",
      keywords: ["النمر الثلجي مقابل النمر الملطخ", "مقارنة القطط الآسيوية"],
      imageAlt: "نمر ثلجي ونمر ملطخ معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "cheetah-vs-serval",
    animalASlug: "cheetah",
    animalBSlug: "serval",
    imageQueries: ["cheetah and serval comparison", "Acinonyx jubatus Leptailurus serval", "African cat comparison"],
    sources: [
      { title: "IUCN Red List assessments, Acinonyx jubatus and Leptailurus serval", publisher: "IUCN" },
    ],
    en: {
      title: "Cheetah vs Serval", slug: "cheetah-vs-serval",
      summary: "Two slender African cats built for speed and agility in very different habitats — one the fastest land animal on Earth, the other a wetland specialist that catches birds mid-leap.",
      keyDifferences:
        "The cheetah is the fastest land animal, capable of reaching 100 km/h in short bursts, with a lightweight frame, semi-retractable claws and a deep chest for maximum oxygen intake during sprints. The serval is much smaller by documented weight range, with extraordinarily long legs relative to body size and large ears used for acoustic hunting in tall grass near water. The cheetah is adapted to open grassland and savannah, while the serval is closely associated with wetlands, reed beds and moist grasslands across sub-Saharan Africa.",
      similarities:
        "Both are slender, long-legged African cats adapted for catching prey through speed and agility rather than brute strength, both are classified as threatened by the IUCN, and both have a coat pattern — spots on the cheetah, spots and stripes on the serval — that provides camouflage in their respective habitats.",
      body:
        "Cheetahs and servals occupy similar ecological roles as medium-sized African cats that hunt through speed and agility, but their body plans reflect very different hunting environments. The cheetah's speed — up to 100 km/h — is unmatched by any land animal, powered by a lightweight frame, semi-retractable claws for traction and a flexible spine that extends its stride. The serval compensates for smaller size with extraordinarily long legs that let it leap over two metres vertically to catch birds and insects in flight, and oversized ears that detect prey movement in dense reed beds. Their ranges overlap across much of sub-Saharan Africa, but they rarely compete directly because the cheetah favours open grassland while the serval stays close to water and wetland vegetation.",
      seoTitle: "Cheetah vs Serval: Speed, Size & Hunting Differences",
      seoDescription: "A factual cheetah vs serval comparison: the fastest land cat versus the long-legged wetland specialist — no fabricated winner.",
      keywords: ["cheetah vs serval", "african cat comparison", "cheetah serval differences"],
      imageAlt: "A cheetah and a serval shown side by side",
    },
    ar: {
      title: "الفهد مقابل النمر السرفي", slug: "cheetah-vs-serval",
      summary: "قطّان أفريقيان نحيلان بنيا للسرعة والرشاقة في بيئتين مختلفتين — أحدهما أسرع حيوان بري على وجه الأرض، والآخر متخصص في الأراضي الرطبة يصطاد الطيور قفزًا.",
      keyDifferences:
        "الفهد أسرع حيوان بري، قادر على الوصول إلى 100 كم/ساعة في اندفاعات قصيرة، بإطار خفيف ومخالب قابلة للسحب جزئيًا وصدر عميق لأقصى استيعاب للأكسجين أثناء الاندفاعات. النمر السِرفي أصغر بكثير وفق نطاقات الوزن الموثقة، بأرجل طويلة للغاية نسبة لحجمه وأذنين كبيرتين تستخدمان للصيد الصوتي في الأعشاب العالية قرب الماء. الفهد متكيف مع السهول العشبية والسافانا المفتوحة، بينما النمر السِرفي مرتبط ارتباطًا وثيقًا بالأراضي الرطبة والأعشاب الرتيبة والسهول الرطبة عبر أفريقيا جنوب الصحراء.",
      similarities:
        "كلاهما قط أفريقي نحيل طويل الأرجل متكيف للصيد عبر السرعة والرشاقة لا القوة الغاشمة، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، ولكل منهما نمط معطف — بقع عند الفهد، وبقع وخطوط عند النمر السرفي — يوفر التمويه في بيئتيهما.",
      body:
        "يشغل الفهد والنمر السِرفي أدوارًا بيئية متشابهة كقطط أفريقية متوسطة الحجم تصطاد بالسرعة والرشاقة، لكن مخططاتهما الجسدية تعكس بيئتي صيد مختلفتين جدًا. سرعة الفهد — حتى 100 كم/ساعة — لا مثيل لها لأي حيوان بري، مدعومة بإطار خفيف ومخالب قابلة للسحب جزئيًا للتشبث وعمود فقري مرن يمدّ خطوته. يعوّض النمر السِرفي صغر حجمه بأرجل طويلة للغاية تتيح له القفز أكثر من مترين عموديًا لالتقاط الطيور والحشرات في الهواء، وأذنين كبيرتين تكتشفان حركة الفريسة في الأعشاب الكثيفة. يتداخل مداهما عبر معظم أفريقيا جنوب الصحراء، لكنهما نادرًا ما يتنافسان مباشرة لأن الفهد يفضل الأراضي العشبية المفتوحة بينما يبقى النمر السِرفي قرب الماء والغطاء النباتي الرطب.",
      seoTitle: "الفهد مقابل النمر السِرفي: السرعة والحجم وأساليب الصيد",
      seoDescription: "مقارنة واقعية بين الفهد والنمر السِرفي: القط الأسرع مقابل متخصص الأراضي الرطبة ذي الأرجل الطويلة — دون فائز مختلق.",
      keywords: ["الفهد مقابل النمر السِرفي", "مقارنة القطط الأفريقية"],
      imageAlt: "فهد ونمر سِرفي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "leopard-vs-snow-leopard",
    animalASlug: "leopard",
    animalBSlug: "snow-leopard",
    imageQueries: ["leopard and snow leopard comparison", "Panthera pardus Panthera uncia", "spotted cat comparison"],
    sources: [
      { title: "IUCN Red List assessments, Panthera pardus and Panthera uncia", publisher: "IUCN" },
    ],
    en: {
      title: "Leopard vs Snow Leopard", slug: "leopard-vs-snow-leopard",
      summary: "Two solitary big cats of the genus Panthera with overlapping historical range but very different modern habitats — one a generalist thriving from African savannah to urban edges, the other a cold-climate specialist retreating to high mountains.",
      keyDifferences:
        "The leopard has one of the widest ranges of any wild cat, found across Africa and parts of Asia in habitats from sea-level rainforest to semi-desert, while the snow leopard is confined to high mountains of Central Asia above roughly 3,000 metres. The leopard is a generalist that takes prey ranging from insects to young giraffes, while the snow leopard hunts primarily mountain ungulates such as bharal and ibex. The snow leopard has a proportionally longer, thicker tail used for balance on rocky terrain and as a wrap against cold, and a paler, smoky-grey coat compared to the leopard's rosette-patterned golden coat.",
      similarities:
        "Both are members of the genus Panthera, both are solitary ambush predators adapted to steep, rugged terrain, both are classified as Vulnerable by the IUCN, and both rely on stealth, camouflage and a powerful pounce rather than endurance pursuit to catch prey.",
      body:
        "Leopards and snow leopards are close relatives within the genus Panthera, but they occupy such different modern habitats that they never meet in the wild — leopards thrive from African savannah to urban edges at sea level, while snow leopards are restricted to high-altitude terrain above 3,000 metres. The leopard's success as a generalist is partly due to its extraordinary dietary flexibility: it takes prey as small as rodents and as large as young giraffes, and is comfortable in environments from tropical forest to semi-desert. The snow leopard's specialised mountain adaptations — pale, insulating fur, wide paws for snow travel, and an exceptionally long tail for balance on cliffs — reflect a narrower but highly refined ecological niche. Both species face habitat loss and human persecution, though the snow leopard's remote mountain habitat offers it some protection that the leopard's more accessible range does not.",
      seoTitle: "Leopard vs Snow Leopard: Range, Habitat & Differences",
      seoDescription: "A factual leopard vs snow leopard comparison: the wide-ranging generalist versus the high-altitude specialist — no fabricated winner.",
      keywords: ["leopard vs snow leopard", "panthera pardus uncia", "big cat comparison"],
      imageAlt: "A leopard and a snow leopard shown side by side",
    },
    ar: {
      title: "النمر مقابل النمر الثلجي", slug: "leopard-vs-snow-leopard",
      summary: "قطّان كبيران منفردان من جنس القطط الكبيرة بمدى تاريخي متداخل لكن موائل حديثة مختلفة جدًا — أحدهما عامة ناجح من سافانا أفريقيا إلى أطراف الحضر، والآخر متخصص في المناخ البارد يتراجع إلى الجبال العالية.",
      keyDifferences:
        "للنمر أوسع مدى لأي قط بري، يوجد في أفريقيا وأجزاء من آسيا في موائل من غابات مستوى البحر إلى شبه الصحراء، بينما النمر الثلجي منحصر في جبال وسط آسيا فوق نحو 3,000 متر. النمر عامة يأخذ فرائس تتراوح من الحشرات إلى صغار الفيل، بينما يصطاد النمر الثلجي أساسًا ثدييات جبلية كالأرنب والوعل. للنمر الثلجي ذيل أطول نسبيًا وأكثر كثافة يستخدم للتوازن على تضاريس صخريّة وللتفاف ضد البرد، وفراء أشحب رمادي دخاني مقارنة بمعطف النمر ذي البقع المُرتبة.",
      similarities:
        "كلاهما عضو من جنس القطط الكبيرة، وكلاهما مفترس كمين منفرد متكيف مع تضاريس وعرّة شديدة الانحدار، وكلاهما مصنف مهدّدًا من الاتحاد الدولي لصون الطبيعة، وكلاهما يعتمد على التخفي والتمويه والانقضاض القوي لا المطاردة المستمرة.",
      body:
        "النمر والنمر الثلجي قريبان من بعضهما في جنس القطط الكبيرة، لكنهما يشغلان موائل حديثة مختلفة لدرجة أنهما لا يلتقيان في البرية — يزدهر النمر من سافانا أفريقيا إلى أطراف الحضر عند مستوى البحر، بينما النمر الثلجي مقيد بتضاريس مرتفعة فوق 3,000 متر. نجاح النمر كعامة يعود جزئيًا لمرونته الغذائية الاستثنائية: يأخذ فرائس من القوارض إلى صغار الفيل، ويرتاح في بيئات من الغابات الاستوائية إلى شبه الصحراء. تكيفات النمر الثلجي المتخصصة في الجبال — فراء عازل شاحب، وكفوف واسعة للتنقل عبر الثلج، وذيل طويل للغاية للتوازن على المنحدرات — تعكس حافة بيئية أضيق لكن مصقّلة عاليًا. كلا النوعين يواجهان فقدان الموئل واضطهادًا بشريًا، وإن كانت موائل النمر الثلجي الجبلية البعيدة تمنحه بعض الحماية التي لا تملكها موائل النمر الأكثر سهولة في الوصول.",
      seoTitle: "النمر مقابل النمر الثلجي: المدى والموئل والفروق",
      seoDescription: "مقارنة واقعية بين النمر والنمر الثلجي: العامة واسع المدى مقابل المتخصص عالي الارتفاع — دون فائز مختلق.",
      keywords: ["النمر مقابل النمر الثلجي", "مقارنة القطط الكبيرة"],
      imageAlt: "نمر ونمر ثلجي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "polar-bear-vs-sun-bear",
    animalASlug: "polar-bear",
    animalBSlug: "sun-bear",
    imageQueries: ["polar bear and sun bear comparison", "Ursus maritimus Helarctos malayanus", "bear species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Ursus maritimus and Helarctos malayanus", publisher: "IUCN" },
    ],
    en: {
      title: "Polar Bear vs Sun Bear", slug: "polar-bear-vs-sun-bear",
      summary: "The largest and the smallest living bears — two members of the same family shaped by opposite extremes of climate, one on Arctic sea ice, the other in Southeast Asian tropical rainforest.",
      keyDifferences:
        "The polar bear is the largest living land carnivore, weighing up to 700 kg and almost entirely carnivorous, hunting seals from sea ice. The sun bear is the smallest bear, weighing only 25–65 kg, and is largely frugivorous and insectivorous, using its extremely long tongue — up to 25 cm — to extract honey and insects from tree bark. The polar bear has a thick white or yellowish coat and a heavy layer of blubber for insulation against Arctic cold, while the sun bear has a short, sleek black coat suited to tropical heat and a distinctive golden or orange chest patch.",
      similarities:
        "Both are members of the family Ursidae, both are classified as threatened by the IUCN, and both have an extraordinarily keen sense of smell used to locate food across long distances — in the polar bear's case, seal breathing holes in ice, and in the sun bear's case, beehives and ripe fruit in the forest canopy.",
      body:
        "Polar bears and sun bears represent opposite ends of the bear family's adaptive range, separated by thousands of kilometres and entirely different climates. The polar bear's life revolves around sea ice: it hunts ringed seals by stillness at breathing holes, swims long distances between ice floes, and depends on a thick blubber layer that can make it the heaviest land carnivore alive. The sun bear is the smallest and most arboreal bear, spending much of its time in the forest canopy of Southeast Asian rainforests, where its long tongue and powerful claws extract insects, honey and fruit. Despite their extreme differences, both species share the bear family's characteristic intelligence and adaptability, though those qualities are tested by very different threats — sea ice loss for the polar bear, deforestation for the sun bear.",
      seoTitle: "Polar Bear vs Sun Bear: Size, Diet & Habitat Differences",
      seoDescription: "A factual polar bear vs sun bear comparison: the Arctic giant versus the tropical miniature — no fabricated winner.",
      keywords: ["polar bear vs sun bear", "bear comparison", "ursus maritimus helarctos malayanus"],
      imageAlt: "A polar bear and a sun bear shown side by side",
    },
    ar: {
      title: "الدب القطبي مقابل الدب الشمس", slug: "polar-bear-vs-sun-bear",
      summary: "أكبر وأصغر دببة حية — عضوان من العائلة نفسها شكّلهما تطرف مناخ متضادان، أحدهما على جليد القطب الشمالي والآخر في غابات جنوب شرق آسيا المطيرة.",
      keyDifferences:
        "الدب القطبي أكبر لاحم بري حي، يزن حتى 700 كجم ولاحم في معظمه، يصطاد الفقمات من الجليد البحري. الدب الشمس أصغر دببة، يزن فقط 25–65 كجم، وعشب في معظمه وآكل حشرات، يستخدم لسانه الطويل للغاية — حتى 25 سم — لاستخراج العسل والحشرات من لحاء الأشجار. للدب القطبي فراء أبيض أو مصفر سميك وطبقة شحم ثقيلة للعزل ضد برد القطب الشمالي، بينما للدب الشمس فراء قصير أنيق أسود يناسب الحرارة الاستوائية وبقعة صدرية ذهبية أو برتقالية مميزة.",
      similarities:
        "كلاهما عضو من عائلة الدببة، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، ولكل منهما حاسة شم بالغة الحدة تُستخدم لتحديد مصادر الغذاء عبر مسافات طويلة — عند الدب القطبي ثقوب الفقمات في الجليد، وعند الدب الشمس خلايا النحل والثمار الناضجة في ظلة الغابة.",
      body:
        "يمثل الدب القطبي والدب الشمس طرفي النقيض لنطاق تكيف عائلة الدببة، يفصل بينهما آلاف الكيلومترات ومناخ متضاد كليًا. تدور حياة الدب القطبي حول الجليد البحري: يصطاد فقمات الحلقات بالسكون عند ثقوب التنفس، ويعبر مسافات طويلة بين صفائح الجليد، ويعتمد على طبقة شحم سميكة تجعله أثقل لاحم بري حي. الدب الشمس أصغر دببة وأكثرها شجريًا، يقضي معظم وقته في ظلة غابات جنوب شرق آسيا المطيرة، حيث يستخرج لسانه الطويل ومخالبه القوية الحشرات والعسل والثمار. رغم فروقاتهما المتطرفة، يشترك كلا النوعين في الذكاء والمرونة المميزة لعائلة الدببة، وإن كانت تلك الصفات مُختبرة بتهديدات مختلفة — فقدان الجليد البحري للدب القطبي وإزالة الغابات للدب الشمس.",
      seoTitle: "الدب القطبي مقابل الدب الشمس: الحجم والغذاء والموئل",
      seoDescription: "مقارنة واقعية بين الدب القطبي والدب الشمس: عملاق القطب الشمالي مقابل قزم الاستواء — دون فائز مختلق.",
      keywords: ["الدب القطبي مقابل الدب الشمس", "مقارنة الدببة"],
      imageAlt: "دب قطبي ودب شمس معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "elephant-vs-giraffe",
    animalASlug: "african-bush-elephant",
    animalBSlug: "giraffe",
    imageQueries: ["elephant and giraffe comparison", "Loxodonta africana Giraffa camelopardalis", "African megafauna comparison"],
    sources: [
      { title: "IUCN Red List assessments, Loxodonta africana and Giraffa camelopardalis", publisher: "IUCN" },
    ],
    en: {
      title: "Elephant vs Giraffe", slug: "elephant-vs-giraffe",
      summary: "Two of Africa's most iconic megaherbivores — one the largest land animal alive, the other the tallest — that share the same savannah but feed at completely different heights.",
      keyDifferences:
        "The African bush elephant is the largest living land animal, weighing up to 6,000 kg, with a trunk containing over 40,000 muscles that serves as nose, hand and social tool. The giraffe is the tallest living animal, reaching up to 5.7 metres, with a neck containing only seven vertebrae — the same number as a human — but each enormously elongated to reach high tree foliage. Elephants are generalist browsers and grazers that fell trees and strip bark, while giraffes are specialist high-canopy browsers feeding on acacia leaves no other African herbivore can reach.",
      similarities:
        "Both are large African megaherbivores that shape their ecosystems through feeding — elephants by knocking down trees and opening woodland, giraffes by pruning high canopy — and both are classified as threatened by the IUCN, facing habitat loss, human-wildlife conflict and, for elephants, poaching.",
      body:
        "African elephants and giraffes share savannah and woodland habitat across much of sub-Saharan Africa, but they feed at such different heights that they rarely compete for the same food. The elephant's trunk — an organ with no equivalent in any other animal — serves as nose, hand, water hose and social greeting tool, and its feeding habits as a bulk browser can transform entire landscapes by toppling trees. The giraffe's neck, despite having the same number of vertebrae as a human or most other mammals, is elongated to reach foliage at heights no other herbivore can access, making it a complementary rather than competitive feeder alongside elephants. Both species are socially complex, but in very different ways: elephants live in tight matriarchal family groups with long-term memory, while giraffes form loose, fluid herds that change composition frequently.",
      seoTitle: "Elephant vs Giraffe: Size, Feeding & Ecosystem Roles",
      seoDescription: "A factual elephant vs giraffe comparison: the largest land animal versus the tallest, feeding at different heights on the same savannah.",
      keywords: ["elephant vs giraffe", "african megafauna comparison", "loxodonta giraffe"],
      imageAlt: "An African elephant and a giraffe shown side by side",
    },
    ar: {
      title: "الفيل مقابل الزراف", slug: "elephant-vs-giraffe",
      summary: "من أيقونات أفريقيا العاشبة الكبيرة — أحدهما أكبر حيوان بري حي والآخر أطولها — يتشاركان السافانا لكنهما يطعمان على ارتفاعات مختلفة كليًا.",
      keyDifferences:
        "الفيل الأفريقي أكبر حيوان بري حي، يزن حتى 6,000 كجم، بخرطوم يحوي أكثر من 40,000 عضلة يعمل أنفًا وأداة اجتماعية. الزراف أطول حيوان حي، يصل إلى 5.7 متر، برقبة تحوي سبع فقرات فقط — نفس عددها عند الإنسان — لكن كل منها ممتدة هائلًا للوصول إلى أوراق الأشجار العالية. الفيلة عاشبة عامة تقتلع الأشجار وتقشّر اللحاء، بينما الزراف متخصص في التصفح العلوي للأوراق في الظلة العالية من أشجار السنط لا يصلها أي عاشب أفريقي آخر.",
      similarities:
        "كلاهما عاشب أفريقي كبير يشكل منظومته البيئية عبر التغذية — الفيلة بقتلع الأشجار وفتح الغابات، والزراف بتصحيح الظلة العالية — وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، يواجه فقدان الموئل والصراع بين الإنسان والحياة البرية، وللفيلة الصيد الجائر.",
      body:
        "تتشارك الفيلة والزرافات موئل السافانا والغابات عبر معظم أفريقيا جنوب الصحراء، لكنهما يطعمان على ارتفاعات مختلفة لدرجة أنهما نادرًا ما يتنافسان على نفس الغذاء. الخرطوم — العضو الذي لا مثيل له في أي حيوان آخر — يعمل عند الفيل أنفًا وساقية ماء وأداة ترحيب اجتماعي، وعاداته الغذائية كعاشب ضخم يمكنها تحويل مناظر طبيعية بأكملها بقتلع الأشجار. رقبة الزراف، رغم احتوائها نفس عدد فقرات الإنسان أو معظم الثدييات الأخرى، ممتدة للوصول إلى الأوراق على ارتفاعات لا يصلها أي عاشب آخر، ما يجعلها متكاملة لا منافسة للفيلة في التغذية. كلاهما معقد اجتماعيًا، لكن بطريقتين مختلفتين: الفيلة تعيش في مجموعات عائلية أمومية متماسكة بذاكرة طويلة المدى، بينما الزرافة تشكل قطعان فضفاضة متغيرة التركيب.",
      seoTitle: "الفيل مقابل الزراف: الحجم والتغذية والأدوار البيئية",
      seoDescription: "مقارنة واقعية بين الفيل والزراف: أكبر حيوان بري مقابل أطولها، يطعمان على ارتفاعات مختلفة على السافانا نفسها.",
      keywords: ["الفيل مقابل الزراف", "مقارنة الوحوش الأفريقية الكبيرة"],
      imageAlt: "فيل أفريقي وزراف معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "wolf-vs-dhole",
    animalASlug: "gray-wolf",
    animalBSlug: "dhole",
    imageQueries: ["gray wolf and dhole comparison", "Canis lupus Cuon alpinus", "pack hunting dog comparison"],
    sources: [
      { title: "IUCN Red List assessments, Canis lupus and Cuon alpinus", publisher: "IUCN" },
    ],
    en: {
      title: "Wolf vs Dhole", slug: "wolf-vs-dhole",
      summary: "Two highly social, cooperative pack-hunting canids that evolved on different continents — one a Holarctic generalist with family-based packs, the other an Asian specialist with single-female-led clans.",
      keyDifferences:
        "The gray wolf has one of the widest ranges of any land mammal, spanning the entire Northern Hemisphere from Arctic tundra to temperate forest, while the dhole is restricted to fragmented populations across South and Southeast Asia. Wolf packs are family units led by a breeding pair with offspring, while dhole packs are larger and typically led by a single dominant female, with males transferring between groups. The wolf is significantly heavier by documented weight range, and its bite force is proportionally more powerful, suited to bringing down large ungulates like moose and elk.",
      similarities:
        "Both are highly social canids that hunt cooperatively in coordinated groups, both are classified as threatened by the IUCN, and both rely on endurance pursuit — running prey down over distance rather than ambushing it — to take prey much larger than any single individual.",
      body:
        "Wolves and dholes independently evolved remarkably similar pack-hunting strategies on different continents, making this a comparison of convergent evolution rather than shared ancestry. Wolf packs are family groups — parents and their offspring — where hunting roles are flexible and the breeding pair leads through coordination rather than dominance. Dhole packs are larger, sometimes exceeding 20 individuals, and operate with a single breeding female whose pups are fed by the entire group, a structure more like some African wild dogs than like wolves. Both species are frequently misunderstood: wolves are wrongly depicted as rigidly hierarchical alpha-led groups when wild packs are simply families, while dholes remain poorly known despite being among Asia's most effective predators.",
      seoTitle: "Wolf vs Dhole: Pack Structure & Cooperative Hunting",
      seoDescription: "A factual wolf vs dhole comparison: two pack-hunting canids on different continents with different social structures — no fabricated winner.",
      keywords: ["wolf vs dhole", "pack hunting comparison", "canis lupus cuon alpinus"],
      imageAlt: "A gray wolf and a dhole shown side by side",
    },
    ar: {
      title: "الذئب مقابل الضول", slug: "wolf-vs-dhole",
      summary: "كلبيان اجتماعيان يصطادان تعاونيًا في قطعان، طوّرا على قارتين مختلفتين — أحدهما عامة قطبية شمالية بقطععان عائلية، والآخر متخصص آسيوي بعشيرة تقودها أنثى واحدة.",
      keyDifferences:
        "للذئب الرمادي أوسع مدى لأي ثديي بري، يمتد عبر نصف الكرة الشمالي بالكامل من تندرا القطب إلى غابات معتدلة، بينما الضول منحصر في مجتمعات مجزأة عبر جنوب وجنوب شرق آسيا. قطعان الذئاب عائلات تقودها زوج تناسل ونسله، بينما قطعان الضول أكبر وتتسع لأنثى هيمنة واحدة غالبًا، مع انتقال الذكور بين المجموعات. الذئب أثقل بكثير وفق نطاقات الوزن الموثقة، وعضته أقوى نسبيًا، مناسبة لإسقاط ثدييات جبلية كبيرة كالموظ والأيل.",
      similarities:
        "كلاهما كلب اجتماعي بشدة يصطاد تعاونيًا في مجموعات منسّقة، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، وكلاهما يعتمد على المطاردة التحمّلية — مطاردة الفريسة على المسافة لا كمينها — لأخذ فرائس أكبر بكثير من أي فرد منفرد.",
      body:
        "طوّر الذئاب والضول استراتيجيات صيد قطيع تعاونية متشابهة بشكل لافت بشكل مستقل على قارتين مختلفتين، ما يجعل هذه المقارنة عن تطور تقاربي لا عن نسب مشترك. قطعان الذئاب مجموعات عائلية — الوالدان ونسلهما — حيث مرونة أدوار الصيد والزوج التناسل يقود عبر التنسيق لا السيادة. قطعان الضول أكبر، تتجاوز 20 فردًا أحيانًا، وتعمل بأنثى تناسلية واحدة يُغذّى جروها من المجموعة بأكملها، بنية أشبه ببعض الكلاب الأفريقية البرية من الذئاب. كلا النوعين يُساء فهمهما كثيرًا: يُصوَّر الذئاب بشكل خاطئ بوصفها قطيعًا صارمًا يقوده ذكر «ألفا» بينما القطعان البرية عائلات ببساطة، والضول لا يزال معروفًا بشكل ضعيف رغم كونه من أكثر المفترسات فعالية في آسيا.",
      seoTitle: "الذئب مقابل الضول: بنية القطيع والصيد التعاوني",
      seoDescription: "مقارنة واقعية بين الذئب والضول: كلبيان يصطادان بالقطيع على قارتين ببنية اجتماعية مختلفة — دون فائز مختلق.",
      keywords: ["الذئب مقابل الضول", "مقارنة صيد القطيع"],
      imageAlt: "ذئب رمادي وضول معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "hyena-vs-african-wild-dog",
    animalASlug: "spotted-hyena",
    animalBSlug: "african-wild-dog",
    imageQueries: ["spotted hyena and African wild dog comparison", "Crocuta crocuta Lycaon pictus", "African pack hunter comparison"],
    sources: [
      { title: "IUCN Red List assessments, Crocuta crocuta and Lycaon pictus", publisher: "IUCN" },
    ],
    en: {
      title: "Hyena vs African Wild Dog", slug: "hyena-vs-african-wild-dog",
      summary: "Two of Africa's most successful cooperative hunters — one famous for bone-crushing jaws and female dominance, the other for extraordinary hunting success rates and a painted coat.",
      keyDifferences:
        "Spotted hyenas are significantly heavier by documented weight range, with proportionally more powerful jaws capable of crushing bone, while African wild dogs are lighter, leaner and rely on relay-style endurance pursuit. Hyena clans are strictly matriarchal, with every adult female outranking every adult male, while wild dog packs have a dominance hierarchy less strictly tied to sex. The wild dog has a hunting success rate exceeding 80%, among the highest of any large predator, while the hyena is both a proficient hunter and a well-known scavenger that can drive other predators off kills.",
      similarities:
        "Both are highly social African carnivores that hunt cooperatively in groups, both rely on group coordination rather than individual size to take prey, and both face serious conservation threats from habitat fragmentation, human conflict and disease, with the African wild dog classified as Endangered and the spotted hyena as Least Concern.",
      body:
        "Spotted hyenas and African wild dogs are Africa's two most successful cooperative pack hunters, but they employ very different strategies. The wild dog's strategy is speed and endurance: the pack runs prey down in relay-style pursuit over kilometres, achieving kill rates above 80% that surpass even lions. The hyena's strategy combines hunting with scavenging: its bone-crushing jaws let it access marrow and bone that other predators leave behind, and its large clan size — sometimes exceeding 80 individuals — lets it drive lions off kills. The social structures differ markedly: wild dog packs are typically 6–20 individuals with a breeding pair, while hyena clans are much larger, rigidly matriarchal, and their famous 'giggle' vocalisation is linked to social stress within this complex hierarchy.",
      seoTitle: "Hyena vs African Wild Dog: Pack Hunting & Success Rates",
      seoDescription: "A factual hyena vs African wild dog comparison: bone-crushing jaws versus 80% hunting success — no fabricated winner.",
      keywords: ["hyena vs wild dog", "african pack hunter comparison", "crocuta lycaon"],
      imageAlt: "A spotted hyena and an African wild dog shown side by side",
    },
    ar: {
      title: "الضبع المرقط مقابل الكلب البري الأفريقي", slug: "hyena-vs-african-wild-dog",
      summary: "أكبر صيّادي أفريقيا التعاونية نجاحًا — أحدهما مشهور بأفكاك كاسرة العظم وهيمنة الإناث، والآخر بمعدلات صيد استثنائية ومعطف مُلوَّن.",
      keyDifferences:
        "الضبع المرقط أثقل بكثير وفق نطاقات الوزن الموثقة، بأفكاك أقوى نسبيًا قادرة على كسر العظام، بينما الكلب البري الأفريقي أخف وأكثر نحافة ويعتمد على مطاردة تحمّلية بنمط مرحلي متواصل. عشائر الضبع أمومية صارمة، وكل أنثى بالغة أعلى رتبة من كل ذكر بالغ، بينما قطعان الكلاب البرية لها تراتبية هيمنة أقل ارتباطًا بالجنس صرامةً. معدل صيد الكلب البري يتجاوز 80%، من أعلى المعدلات لأي مفترس كبير، بينما الضبع صياد فعال ونبّاش معروف يستطيع طرد مفترسات أخرى عن الفرائس.",
      similarities:
        "كلاهما لاحم اجتماعي أفريقي يصطاد تعاونيًا في مجموعات، وكلاهما يعتمد على التنسيق الجماعي لا الحجم الفردي لإسقاط الفرائس، وكلاهما يواجه تهديدات حفظية خطيرة من تجزئة الموئل والصراع البشري والمرض، مع تصنيف الكلب البري الأفريقي «مهددًا بالانقراض» والضبع المرقط «أقل خطورة».",
      body:
        "يشغل الضبع المرقط والكلب البري الأفريقي دوري الصيادين التعاونيين الأكثر نجاحًا في أفريقيا، لكنهما يستخدمان استراتيجيات مختلفة جدًا. استراتيجية الكلب البري السرعة والتحمّل: يطارد القطيع الفريسة على مسافات كيلومترات عبر مطاردة متواصلة، محققًا معدلات صيد تتجاوز 80% تتفوق حتى على الأسود. استراتيجية الضبع تجمع بين الصيد والنبش: أفكاكه كاسرة العظم تتيح الوصول إلى نخاع العظام والأجزاء التي يتركها مفترسات أخرى، وحجم عشيرته الكبير — يتجاوز 80 فردًا أحيانًا — يتيح طرد الأسود عن الفرائس. البنيتان الاجتماعيتان مختلفتان بشكل لافت: قطعان الكلاب البرية عادة 6–20 فردًا بزوج تناسل، بينما عشائر الضبع أكبر بكثير وأمومية صارمة، وصوت «الضحكة» الشهير مرتبط بالتوتر الاجتماعي داخل هذا التراتب المعقد.",
      seoTitle: "الضبع المرقط مقابل الكلب البري الأفريقي: الصيد التعاوني ومعدلات النجاح",
      seoDescription: "مقارنة واقعية بين الضبع والكلب البري الأفريقي: أفكاك كاسرة العظم مقابل 80% نسبة صيد — دون فائز مختلق.",
      keywords: ["الضبع مقابل الكلب البري", "مقارنة صيادي أفريقيا التعاونيين"],
      imageAlt: "ضبع مرقط وكلب بري أفريقي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "great-white-shark-vs-tiger-shark",
    animalASlug: "great-white-shark",
    animalBSlug: "tiger-shark",
    imageQueries: ["great white shark and tiger shark comparison", "Carcharodon carcharias Galeocerdo cuvier", "shark species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Carcharodon carcharias and Galeocerdo cuvier", publisher: "IUCN" },
    ],
    en: {
      title: "Great White Shark vs Tiger Shark", slug: "great-white-shark-vs-tiger-shark",
      summary: "Two of the ocean's most formidable predatory sharks — one a specialised hunter of marine mammals, the other an indiscriminate generalist that eats almost anything it encounters.",
      keyDifferences:
        "The great white is generally the larger of the two by documented weight range, built for powerful bursts of speed to ambush seals and sea lions, with a conical snout and large, serrated triangular teeth. The tiger shark has distinctive dark stripes on juveniles that fade with age, a blunter snout and uniquely serrated, cockscomb-shaped teeth adapted for cutting through turtle shells and other hard material. The tiger shark is more of an indiscriminate feeder, known to eat fish, sea turtles, birds, marine mammals and even rubbish, while the great white targets marine mammals more selectively.",
      similarities:
        "Both are large apex predatory sharks found in warm and temperate coastal waters worldwide, both are classified as threatened by the IUCN primarily due to overfishing and bycatch, and both are responsible for a disproportionate share of reported shark-human encounters relative to their population sizes.",
      body:
        "Great white sharks and tiger sharks are the two shark species most frequently involved in encounters with humans, but their ecological roles are quite different. The great white is a specialist predator of marine mammals, using powerful bursts of speed to ambush seals and sea lions from below — its reputation as a man-eater is disproportionate to actual risk, with fatal attacks remaining rare worldwide each year. The tiger shark is the ocean's most indiscriminate large predator, eating virtually anything from sea turtles and birds to rubbish and even smaller sharks, and it plays a critical role as an ocean cleaner. Both species face serious conservation pressure from commercial fishing and bycatch, and both have seen significant population declines in historically fished areas.",
      seoTitle: "Great White Shark vs Tiger Shark: Diet & Behaviour Facts",
      seoDescription: "A factual great white shark vs tiger shark comparison: mammal specialist versus indiscriminate generalist — no fabricated winner.",
      keywords: ["great white shark vs tiger shark", "shark comparison", "carcharodon galeocerdo"],
      imageAlt: "A great white shark and a tiger shark shown side by side",
    },
    ar: {
      title: "القرش الأبيض الكبير مقابل قرش النمر", slug: "great-white-shark-vs-tiger-shark",
      summary: "أكثر قرشين مفترسين فتكًا في المحيط — أحدهما صياد متخصص للثدييات البحرية، والآخر عامة لا يكاد يميز ما يأكله.",
      keyDifferences:
        "القرش الأبيض الكبير أكبر عمومًا وفق نطاقات الوزن الموثق، مبني لاندفاعات سرعة قوية لكمين الفقمات وأسود البحر، بخطم مخروطي وأسنان مثلثة كبيرة مسنّنة. قرش النمر عليه خطوط داكنة مميزة تختفي مع العمر، بخطم أكثر تسطحًا وأسنان مسنّنة بشكل فريد على شكل مشط الديك متكيفة لقطع أصداف السلاحف والمواد الصلبة الأخرى. قرش النمر أكثر انتهازية في أكله، معروف بأكله الأسماك والسلاحف والطيور والثدييات البحرية وحتى النفايات، بينما القرش الأبيض يستهدف الثدييات البحرية بشكل أكثر انتقائية.",
      similarities:
        "كلاهما مفترس قمّي كبير يوجد في مياه ساحلية دافئة ومعتدلة حول العالم، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة أساسًا بسبب الصيد الجائر والصيد العرضي، وكلاهما مسؤول عن حصة غير متناسبة من مواجهات القرش-الإنسان المُبلَّغ عنها نسبةً لأحجام مجتمعاته.",
      body:
        "تُشترك القرش الأبيض الكبير وقرش النمر في كونهما النوعين الأكثر تورطًا في مواجهات مع البشر، لكن أدوارهما البيئية مختلفة إلى حد كبير. القرش الأبيض مفترس متخصص للثدييات البحرية، يستخدم اندفاعات سرعة قوية لكمين الفقمات وأسود البحر من الأسفل — وسمته كآكل للبشر غير متناسبة مع الخطر الفعلي، مع بقائه نادرًا كل عام حول العالم. قرش النمر أكبر مفترس انتهازي في المحيط، يأكل حرفياً أي شيء من السلاحف والنفايات وحتى القروش الأصغر، ويلعب دورًا حاسمًا كمحقق للمحيط. كلا النوعين يواجه ضغطًا حفظيًا خطيرًا من الصيد التجاري والصيد العرضي، وشهد انخفاضات كبيرة في أعدادهما في مناطق الصيد التاريخية.",
      seoTitle: "القرش الأبيض الكبير مقابل قرش النمر: الغذاء والسلوك",
      seoDescription: "مقارنة واقعية بين القرش الأبيض الكبير وقرش النمر: متخصص الثدييات مقابل عامة لا يميز — دون فائز مختلق.",
      keywords: ["القرش الأبيض مقابل قرش النمر", "مقارنة القروش"],
      imageAlt: "قرش أبيض كبير وقرش نمر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "orca-vs-gray-seal",
    animalASlug: "orca",
    animalBSlug: "gray-seal",
    imageQueries: ["orca and gray seal comparison", "Orcinus orca Halichoerus grypus", "marine mammal predator comparison"],
    sources: [
      { title: "IUCN Red List assessments, Orcinus orca and Halichoerus grypus", publisher: "IUCN" },
    ],
    en: {
      title: "Orca vs Gray Seal", slug: "orca-vs-gray-seal",
      summary: "The ocean's apex predator and one of the North Atlantic's most successful diving seals — a matchup where one species actively hunts the other in the wild.",
      keyDifferences:
        "The orca is the largest dolphin, weighing up to 8,500 kg and hunting cooperatively in pods using echolocation and coordinated strategies, while the gray seal is a much smaller pinniped weighing up to 310 kg that dives to over 100 metres to hunt fish. The orca is found in every ocean on Earth, while the gray seal is restricted to the North Atlantic. The orca is a warm-blooded mammal with a complex social structure and cultural knowledge passed between generations, while the gray seal is a deep-diving specialist that hauls out on land to breed and moult.",
      similarities:
        "Both are marine mammals that depend on healthy ocean ecosystems, both are intelligent, social species with complex behaviours, and both face conservation concerns, though from very different threats — the orca from pollution and prey depletion, the gray seal from bycatch and historical culling programmes.",
      body:
        "Unlike many Fauna TV matchups, orcas and gray seals genuinely interact in the wild — orcas prey on seals in North Atlantic waters, and gray seals have adapted their hauling-out behaviour partly in response to orca predation pressure. The orca's intelligence and cooperative hunting make it one of the most formidable predators in any ocean, capable of coordinated strategies that no seal can match individually. The gray seal's diving ability — exceeding 100 metres and lasting over 15 minutes — is impressive by any standard, and its seasonal haul-outs on rocky coasts provide partial refuge, though orcas occasionally hunt at shorelines too. Both species demonstrate remarkable cognitive abilities: orcas in their cultural knowledge-sharing pods, and gray seals in their individual problem-solving during fishing dives.",
      seoTitle: "Orca vs Gray Seal: Predator and Prey in the North Atlantic",
      seoDescription: "A factual orca vs gray seal comparison: a matchup that occurs in the wild, with documented predation dynamics.",
      keywords: ["orca vs gray seal", "marine mammal comparison", "predator prey north atlantic"],
      imageAlt: "An orca and a gray seal shown side by side",
    },
    ar: {
      title: "الأوركا مقابل الفقمة الرمادية", slug: "orca-vs-gray-seal",
      summary: "مفترس المحيط القمّي وأحد ناجحي فقمة الشمال الأطلسي الغوصًا — مواجهة يصطاد فيها نوع فعليًا الآخر في البرية.",
      keyDifferences:
        "الأوركا أكبر دلفين، تزن حتى 8,500 كجم وتصطاد تعاونيًا في مجموعات باستخدام تحديد الصدى واستراتيجيات منسّقة، بينما الفقمة الرمادية زعنفيات أصغر بكثير تزن حتى 310 كجم تغوص إلى أكثر من 100 متر لصيد الأسماك. الأوركا توجد في كل محيط على الأرض، بينما الفقمة الرمادية منحصرة في شمال الأطلسي. الأوركا ثديي ذو دم دافئ ببنية اجتماعية معقدة ومعرفة ثقافية تنتقل بين الأجيال، بينما الفقمة الرمادية متخصصة في الغوص العميق تستريح على اليابسة للتكاثر والتساقط.",
      similarities:
        "كلاهما ثديي بحري يعتمد على محيطات صحية، وكلاهما نوع ذكي اجتماعي بسلوك معقد، وكلاهما يواجه مخاوف حفظية، وإن كانت من تهديدات مختلفة — الأوركا من التلوث ونضوب الفرائس، والفقمة من الصيد العضوي وبرامج الإعدام التاريخية.",
      body:
        "خلافًا لعدة مواجهات أخرى في فاونا تيفي، تتداخل الأوركا والفقمة الرمادية فعليًا في البرية — تصطاد الأوركا الفقمة في مياه شمال الأطلسي، وتكيفت الفقمة الرمادية بسلوك استراحاتها جزئيًا استجابةً لضغط افتراس الأوركا. ذكاء الأوركا وصيدها التعاوني يجعلانها من أخطر المفترسات في أي محيط، بقدرات على استراتيجيات منسّقة لا تضاهيها أي فقمة فرديًا. قدرة الفقمة الرمادية على الغوص — تتجاوز 100 متر وتستمر أكثر من 15 دقيقة — مبهرة بأي معيار، واستراحاتها الموسمية على السواحل الصخرية توفر ملاذًا جزئيًا، وإن كانت الأوركا تصطاد على الشواطئ أحيانًا أيضًا. يظهر كلا النوعين قدرات إدراكية لافتة: الأوركا في مجموعاتها التي تشارك المعرفة الثقافية، والفقمة في حل مشاكلها الفردي أثناء غوصاتها الصيدية.",
      seoTitle: "الأوركا مقابل الفقمة الرمادية: المفترس والفريسة في شمال الأطلسي",
      seoDescription: "مقارنة واقعية بين الأوركا والفقمة الرمادية: مواجهة تحدث في البرية بديناميكيات افتراس موثقة.",
      keywords: ["الأوركا مقابل الفقمة الرمادية", "مقارنة الثدييات البحرية"],
      imageAlt: "أوركا وفقمة رمادية معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "bald-eagle-vs-harpy-eagle",
    animalASlug: "bald-eagle",
    animalBSlug: "harpy-eagle",
    imageQueries: ["bald eagle and harpy eagle comparison", "Haliaeetus leucocephalus Harpia harpyja", "eagle species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Haliaeetus leucocephalus and Harpia harpyja", publisher: "IUCN" },
    ],
    en: {
      title: "Bald Eagle vs Harpy Eagle", slug: "bald-eagle-vs-harpy-eagle",
      summary: "Two of the world's most powerful eagles — one a widespread fish-eater and conservation icon, the other a rainforest specialist with talons as large as a grizzly bear's claws.",
      keyDifferences:
        "The harpy eagle has the largest talons of any living eagle, comparable in size to a grizzly bear's claws, adapted for seizing large canopy-dwelling mammals such as sloths and monkeys. The bald eagle is a fish-specialist with a massive wingspan built for soaring over open water and nesting near coasts and lakes. The bald eagle has one of the widest ranges of any eagle, found across North America, while the harpy eagle is restricted to tropical rainforest from southern Mexico to northern Argentina. The bald eagle is generally larger by body weight, though the harpy eagle's feet and talons are substantially more powerful.",
      similarities:
        "Both are among the largest and most powerful eagles in the world, both are apex aerial predators capable of taking large prey, and both have been focal species for conservation efforts — the bald eagle recovered from near-extinction in the United States after DDT was banned, while the harpy eagle faces ongoing habitat loss across its range.",
      body:
        "Bald eagles and harpy eagles never meet in the wild, since their ranges are on different continents and in different habitats — the bald eagle along North American coasts and waterways, the harpy eagle in Central and South American rainforest. The bald eagle's conservation story is one of the most celebrated in the United States: once devastated by DDT eggshell thinning, it recovered spectacularly after the chemical was banned and is now abundant across much of its range. The harpy eagle's story is less well known but equally compelling: as the apex aerial predator of the Neotropical rainforest, it requires large, intact forest tracts, making it a sensitive indicator of forest health. The two eagles are adapted to very different prey — the bald eagle's fish-catching technique involves plunging feet-first into water, while the harpy eagle's massive talons seize mammals from tree branches.",
      seoTitle: "Bald Eagle vs Harpy Eagle: Talons, Habitat & Recovery",
      seoDescription: "A factual bald eagle vs harpy eagle comparison: the conservation icon versus the rainforest giant — no fabricated winner.",
      keywords: ["bald eagle vs harpy eagle", "eagle comparison", "harpy eagle talons"],
      imageAlt: "A bald eagle and a harpy eagle shown side by side",
    },
    ar: {
      title: "العقاب النسوي مقابل عقاب الهاربي", slug: "bald-eagle-vs-harpy-eagle",
      summary: "من أقوى العقبان في العالم — أحدهما آكل أسماك واسع الانتشار ورمز للحفظ، والآخر متخصص في الغابات المطيرة بمخالب بحجم مخالب دب الغريزلي.",
      keyDifferences:
        "لعقاب الهاربي أكبر مخالب لأي عقاب حي، تضاهي حجم مخالب دب الغريزلي، متكيفة للإمساك بثدييات كبيرة تعيش في المظلة كالكسلان والقرود. العقاب النسوي متخصص في الأسماك بجناح ضخم مبني للتحليق فوق الماء المفتوح بالقرب من السواحل والبحيرات. للعقاب النسوي أوسع مدى لأي عقاب، يوجد في أمريكا الشمالية، بينما عقاب الهاربي منحصر في الغابات المطيرة الاستوائية من جنوب المكسيك إلى شمال الأرجنتين. العقاب النسوي أثقل عمومًا بكتلة الجسم، وإن كانت قدماه ومخالبه أقوى بكثير.",
      similarities:
        "كلاهما من أكبر وأقوى العقبان في العالم، وكلاهما مفترس جوي قمّي قادر على أخذ فرائس كبيرة، وكلاهما كان نوعًا محوريًا لجهود الحفظ — تعافى العقاب النسوي من الاندثار في الولايات المتحدة بعد حظر مادة DDT، بينما عقاب الهاربي يواجه فقدان موئل مستمر في مداه.",
      body:
        "لا يلتقي العقاب النسوي وعقاب الهاربي في البرية أبدًا، إذ يقع مداهما في قارتين مختلفتين وبيئتين مختلفتين — العقاب النسوي على طول مياه أمريكا الشمالية ومجاريها، وعقاب الهاربي في غابات وسط وجنوب أمريكا المطيرة. قصة حفظ العقاب النسوي من أكثر القصص احتفالًا في الولايات المتحدة: كان مدمّرًا تقريبًا بفعل ترقق بيض DDT، لكنه تعافى بشكل لافت بعد حظر المادة وهو يزدهر الآن عبر معظم مداه. قصة عقاب الهاربي أقل شهرة لكنها جذابة بالمثل: بوصفه المفترس الجوي القمّي للغابات المطيرة الاستوائية، يحتاج إلى مساحات غابية واسعة وسليمة، ما يجعله مؤشرًا حساسًا لصحة الغابة. فالنوعان متكيفان لفريستين مختلفتين — تقنية صيد الأسماك للعقاب النسوي تشمل الغطس بأقدام في الماء، بينما مخالب عقاب الهاربي الضخمة تلتقط الثدييات من أغصان الأشجار.",
      seoTitle: "العقاب النسوي مقابل عقاب الهاربي: المخالب والموئل والتعافي",
      seoDescription: "مقارنة واقعية بين العقاب النسوي وعقاب الهاربي: رمز الحفظ مقابل عملاق الغابات المطيرة — دون فائز مختلق.",
      keywords: ["العقاب النسوي مقابل عقاب الهاربي", "مقارنة العقبان"],
      imageAlt: "عقاب نسوي وعقاب هاربي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "king-penguin-vs-kiwi",
    animalASlug: "king-penguin",
    animalBSlug: "kiwi",
    imageQueries: ["king penguin and kiwi comparison", "Aptenodytes patagonicus Apteryx mantelli", "bird comparison"],
    sources: [
      { title: "IUCN Red List assessments, Aptenodytes patagonicus and Apteryx mantelli", publisher: "IUCN" },
    ],
    en: {
      title: "King Penguin vs Kiwi", slug: "king-penguin-vs-kiwi",
      summary: "Two birds that could not be more different in lifestyle — one a colonial, ocean-diving fish specialist of the sub-Antarctic, the other a solitary, nocturnal insect prober endemic to New Zealand.",
      keyDifferences:
        "The king penguin is the second-largest penguin, standing up to one metre tall, and dives beyond 300 metres to catch fish and squid in cold Southern Ocean waters. The kiwi is a small, nearly wingless, nocturnal bird weighing only 1.5–3.3 kg that finds food by smell using nostrils at the tip of its long bill. The king penguin is colonial, living in breeding aggregations of hundreds of thousands, while the kiwi is solitary and territorial, calling to its mate at night across forest floor.",
      similarities:
        "Both are birds that have evolved far from the typical avian template — the penguin by losing flight and becoming an underwater swimmer, the kiwi by losing flight and becoming a ground-dwelling nocturnal prober — and both face conservation threats from introduced predators and climate-driven changes to their food sources.",
      body:
        "King penguins and kiwis represent two of the most extreme deviations from the typical bird body plan, though they arrived at their unusual forms through very different evolutionary paths. The king penguin incubates its single egg on top of its feet beneath a warm brood pouch — never touching the cold ground — and its chick takes up to 16 months to fledge, one of the longest rearing periods of any bird. The kiwi produces an egg that can reach 15–20% of the female's body weight, proportionally the largest egg of any bird, and finds its invertebrate prey by sniffing through the forest floor with nostrils uniquely positioned at the bill tip. Both species demonstrate that the bird body plan is remarkably flexible, though the pressures they face — climate-driven prey shifts for the penguin, introduced predators for the kiwi — could undo millions of years of specialisation.",
      seoTitle: "King Penguin vs Kiwi: Two Extreme Birds Compared",
      seoDescription: "A factual king penguin vs kiwi comparison: the foot-incubating diver versus the smell-hunting nocturnal prober — no fabricated winner.",
      keywords: ["king penguin vs kiwi", "bird comparison", "flightless birds"],
      imageAlt: "A king penguin and a kiwi shown side by side",
    },
    ar: {
      title: "بطريق الملك مقابل الكيوي", slug: "king-penguin-vs-kiwi",
      summary: "طائران لا يشبهان نموذج الطائر النموذجي بأي شكل — أحدهما مستعمر غاطس في المحيط متخصص بالأسماك في ما تحت القطب الجنوبي، والآخر ليلي منفرد يتحسس الحشرات مستوطن في نيوزيلندا.",
      keyDifferences:
        "بطريق الملك ثاني أكبر بطاريق، يقف حتى متر واحد، ويغوص إلى أبعد من 300 متر لصيد الأسماك والحبار في مياه المحيط الجنوبي الباردة. الكيوي طائر صغير لا يكاد يملك أجنحة، ليلي، يزن فقط 1.5–3.3 كجم، يجد طعامه بالرائحة عبر منخرين في طرف منقاره الطويل. بطريق الملك مستعمر، يعيش في تجمعات تكاثر تضمن مئات الألوف، بينما الكيوي منفرد وإقليمي، يتواصل مع شريكته ليلًا عبر أرض الغابة.",
      similarities:
        "كلاهما طائر تطور بعيدًا عن النموذج الطيري النموذجي — البطريق بفقدان الطيران وتحوله إلى سبّاح تحت الماء، والكيوي بفقدان الطيران وتحوله إلى محفور ليلي أرضي — وكلاهما يواجه تهديدات حفظية من مفترسات مقحومة وتأثيرات مرتبطة بالمناخ على مصادر غذائه.",
      body:
        "يمثل بطريق الملك والكيوي أبعد الانحرافات عن المخطط الجسدي للطائر النموذجي، وإن وصلا إلى أشكالهما غير المعتادة عبر مسارات تطورية مختلفة جدًا. بطريق الملك يُحضّن بيضته الوحيدة فوق قدميه تحت طية حاضنة دافئة — لا تلمس الأرض الباردة أبدًا — وفرخه يستغرق حتى 16 شهرًا ليُكمّل ريشه، من أطول فترات التربية عند أي طائر. الكيوي يُنتج بيضة قد تصل إلى 15–20% من وزن جسم الأنثى، أكبر نسبة بيضة إلى جسم عند أي طائر، ويجد فرائسه اللافقارية بالشم عبر أرض الغابة بمنخرين فريدين في طرف المنقار. يظهر كلا النوعين مرونة مذهلة في مخطط الطائر، وإن كانت الضغوط التي يواجهها — تحولات فرائس مرتبطة بالمناخ للبطريق ومفترسات مقحومة للكيوي — قد تلغي ملايين السنين من التخصص.",
      seoTitle: "بطريق الملك مقابل الكيوي: طائران متطرفان قياسًا",
      seoDescription: "مقارنة واقعية بين بطريق الملك والكيوي: الغطّاس الذي يُحضّن بيضته على قدميه مقابل المحفور الليلي بالرائحة — دون فائز مختلق.",
      keywords: ["بطريق الملك مقابل الكيوي", "مقارنة الطيور"],
      imageAlt: "بطريق ملك وكيوي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "gharial-vs-saltwater-crocodile",
    animalASlug: "gharial",
    animalBSlug: "saltwater-crocodile",
    imageQueries: ["gharial and saltwater crocodile comparison", "Gavialis gangeticus Crocodylus porosus", "crocodilian comparison"],
    sources: [
      { title: "IUCN Red List assessments, Gavialis gangeticus and Crocodylus porosus", publisher: "IUCN" },
    ],
    en: {
      title: "Gharial vs Saltwater Crocodile", slug: "gharial-vs-saltwater-crocodile",
      summary: "Two crocodilians that illustrate opposite evolutionary strategies — one with an extremely narrow, fish-catching snout and Critically Endangered status, the other the largest living reptile and a broad-snouted generalist.",
      keyDifferences:
        "The gharial has an extremely long, narrow snout filled with interlocking needle-like teeth, perfectly adapted for catching fish with a rapid sideways snap in water, while the saltwater crocodile has a broad, powerful snout and the strongest directly measured bite force of any living animal. The saltwater crocodile is the largest living reptile, reaching over 6 metres and 1,000 kg, while the gharial is smaller and weighs considerably less. The gharial is Critically Endangered with fewer than 500 adults remaining, while the saltwater crocodile is Least Concern and has recovered strongly in parts of its range.",
      similarities:
        "Both are large crocodilians that depend on aquatic habitats, both are ambush predators that rely on stealth and a powerful strike, and both have undergone significant historical population declines — though the gharial's decline has been far more severe.",
      body:
        "Gharials and saltwater crocodiles represent the extremes of crocodilian snout design, each perfectly adapted to different prey. The gharial's extraordinarily narrow snout — so thin it would break under the stress of struggling mammalian prey — is lined with over 100 interlocking needle teeth that snap shut on fish with a rapid sideways motion. The saltwater crocodile's broad, muscular snout generates the strongest directly measured bite of any living animal and can crush bone, take prey as large as water buffalo and survive ocean crossings between islands. Their ranges do not overlap — the gharial is confined to rivers of the Indian subcontinent, while the saltwater crocodile ranges from eastern India to northern Australia — and their divergent conservation trajectories underscore how different two crocodilians' fates can be: one on the brink of extinction, the other abundant and expanding.",
      seoTitle: "Gharial vs Saltwater Crocodile: Snout Shape & Conservation",
      seoDescription: "A factual gharial vs saltwater crocodile comparison: narrow fish-snatcher versus broad-jawed generalist — no fabricated winner.",
      keywords: ["gharial vs saltwater crocodile", "crocodilian comparison", "gavialis crocodylus"],
      imageAlt: "A gharial and a saltwater crocodile shown side by side",
    },
    ar: {
      title: "الغاريال مقابل تمساح المياه المالحة", slug: "gharial-vs-saltwater-crocodile",
      summary: "تمساحيان يُظهران استراتيجيات تطورية متضادة — أحدهما بخطم ضيق للغاية يصطاد به الأسماك وحالة «مهدد بالانقراض حرجًا»، والآخر أكبر زاحف حي وخطم عريض عامة.",
      keyDifferences:
        "للغاريال خطم طويل للغاية ضيق مفروش بأسنان إبرية متداخلة، متكيف تمامًا لصيد الأسماك باندفاع جانبي سريع في الماء، بينما لتمساح المياه المالحة خطم عريض قوي وقوة عضة مباشرة مقيسة هي الأقوى بين أي حيوان حي. تمساح المياه المالحة أكبر زاحف حي، يتجاوز 6 أمتار و1,000 كجم، بينما الغاريال أصغر وأخف بكثير. الغاريال «مهدد بالانقراض حرجًا» بأقل من 500 بالغ متبقي، بينما تمساح المياه المالحة «أقل خطورة» وقد تعافى بقوة في أجزاء من مداه.",
      similarities:
        "كلاهما تمساح كبير يعتمد على الموائل المائية، وكلاهما مفترس كمين يعتمد على التخفي والانقضاض القوي، وكلاهما شهد انخفاضات تاريخية كبيرة في أعداده — وإن كانت انخفاضات الغاريال أشد بكثير.",
      body:
        "يمثل الغاريال وتمساح المياه المالحة طرفي النقيض في تصميم خطم التمساحيات، كل منهما متكيف تمامًا لفريستين مختلفتين. خطم الغاريال الضيق للغاية — رقيق لدرجة أنه ينكسر تحت إجهاد الثدييات المقاومة — مفروش بأكثر من 100 سن إبري متداخل ينطبق على الأسماك بحركة جانبي. خطم تمساح المياه المالحة العريض العضلي يُنتج أقوى قوة عضة مباشرة مقيسة لأي حيوان حي ويمكنه كسر العظام وأخذ فرائس بحجم جاموس الماء والعبور من الجزر. لا يتداخل مداهما — الغاريال منحصر في أنهار شبه القارة الهندية، بينما تمساح المياه المالحة يمتد من شرق الهند إلى شمال أستراليا — ومسارات الحفظ المتبادلة تُبرز مدى اختلاف مصيرين ممكنين لتمساحيين: أحدهما على حافة الانقراض والآخر وافي العدد وتوسّع.",
      seoTitle: "الغاريال مقابل تمساح المياه المالحة: شكل الخطم والحفظ",
      seoDescription: "مقارنة واقعية بين الغاريال وتمساح المياه المالحة: صائد الأسماك الضيق الخطم مقابل العريض العامة — دون فائز مختلق.",
      keywords: ["الغاريال مقابل تمساح المياه المالحة", "مقارنة التمساحيات"],
      imageAlt: "غاريال وتمساح مياه مالحة معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "green-sea-turtle-vs-leatherback-turtle",
    animalASlug: "green-sea-turtle",
    animalBSlug: "leatherback-turtle",
    imageQueries: ["green sea turtle and leatherback comparison", "Chelonia mydas Dermochelys coriacea", "sea turtle comparison"],
    sources: [
      { title: "IUCN Red List assessments, Chelonia mydas and Dermochelys coriacea", publisher: "IUCN" },
    ],
    en: {
      title: "Green Sea Turtle vs Leatherback Turtle", slug: "green-sea-turtle-vs-leatherback-turtle",
      summary: "Two sea turtles that diverged so far from each other that one has a hard shell and eats seagrass, while the other has a flexible leather carapace and dives to over 1,200 metres to hunt jellyfish.",
      keyDifferences:
        "The green sea turtle is a herbivorous grazer feeding on seagrass and algae, with a hard, bony carapace, while the leatherback is a carnivorous jellyfish specialist with a unique flexible, leathery carapace supported by cartilage rather than bone. The leatherback is the largest living turtle, reaching up to 900 kg, while the green sea turtle typically weighs up to 200 kg. The leatherback can dive to over 1,200 metres and tolerate near-freezing water temperatures, while the green sea turtle is restricted to warmer tropical and subtropical waters.",
      similarities:
        "Both are large sea turtles that undertake long migrations between feeding grounds and nesting beaches, both are classified as threatened by the IUCN, and both face serious threats from plastic pollution, bycatch in fishing gear and coastal development on nesting beaches.",
      body:
        "Green sea turtles and leatherback turtles represent such divergent evolutionary paths that they are now placed in entirely different families — the green sea turtle in Cheloniidae with its hard shell, the leatherback in Dermochelyidae with its unique flexible carapace. The green sea turtle's herbivorous diet of seagrass makes it a critical grazer that maintains seagrass bed health, much as a lawn mower maintains a lawn. The leatherback's jellyfish diet makes it an important control on jellyfish populations, and its ability to dive to crushing depths and tolerate near-freezing water sets it apart from every other sea turtle. Both species' nesting beaches are under severe pressure from development and rising sea levels, and both ingest plastic bags and debris that resemble their jellyfish and seagrass prey respectively.",
      seoTitle: "Green Sea Turtle vs Leatherback: Shell, Diet & Diving",
      seoDescription: "A factual green sea turtle vs leatherback comparison: hard shell versus leathery carapace, herbivore versus jellyfish hunter.",
      keywords: ["green sea turtle vs leatherback", "sea turtle comparison", "chelonia dermochelys"],
      imageAlt: "A green sea turtle and a leatherback turtle shown side by side",
    },
    ar: {
      title: "سلحفاة البحر الخضراء مقابل السلحفاة الجلدية الظهر", slug: "green-sea-turtle-vs-leatherback-turtle",
      summary: "سلحفاتان بحريتان تباعدا لدرجة أن إحداهما ذات صلبة صلبة ترعى الأعشاب البحرية والأخرى بدرع جلدي مرن تغوص إلى أكثر من 1,200 متر لصيد قنادق البحر.",
      keyDifferences:
        "سلحفاة البحر الخضراء رعّاء عاشبة تتغذى على الأعشاب البحرية والطحالب، بدرع عظمي صلب، بينما السلحفاة الجلدية الظهر لاحمة متخصصة في قنادق البحر بدرع مرن جلدي مدعوم بغضاريف لا عظام. السلحفاة الجلدية الظهر أكبر سلحفاة حية، تصل إلى 900 كجم، بينما الخضراء تزن عادة حتى 200 كجم. الجلدية تغوص إلى أكثر من 1,200 متر وتتحمل درجات حرارة قريبة من التجمد، بينما الخضراء مقيدة في المياه الدافئة الاستوائية وشبه الاستوائية.",
      similarities:
        "كلاهما سلحفاة بحرية كبيرة تقوم برحلات طويلة بين أماكن التغذى وشواطئ التعشيش، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، وكلاهما يواجه تهديدات خطيرة من التلوث البلاستيكي والصيد العرضي والتنمية الساحلية على شواطئ التعشيش.",
      body:
        "تمثل سلحفاة البحر الخضراء والسلحفاة الجلدية الظهر مسارين تطوريين متباينين لدرجة أنهما الآن في فصيلتين مختلفتين كليًا — الخضراء في فصيلة السلاحف البحرية بصدفتها الصلبة، والجلدية في فصيلة السلاحف الجلدية بدرعها المرن الفريد. نظام الخضراء الغذائي العاشبي من الأعشاب البحرية يجعلها حارسًا حاسمًا يحافظ على صحة مروج الأعشاب البحرية. نظام الجلدية من قنادق البحر يجعلها ضابطة مهمة لأعدادها، وقدرتها على الغوص لأعماق ساحقة وتحمل حرارة قريبة من التجمد تجعلها تختلف عن كل سلحفاة بحرية أخرى. شواطئ التعشيش لكلا النوعين تحت ضغط شديد من التنمية وارتفاع مستوى البحر، وكلاهما يبتلع أكياسًا بلاستيكية وحطامًا يشبه فريسته — قنادق البحر للجلدية والأعشاب البحرية للخضراء.",
      seoTitle: "سلحفاة البحر الخضراء مقابل الجلدية: الصلبة والغذاء والغوص",
      seoDescription: "مقارنة واقعية بين سلحفاة البحر الخضراء والجلدية: الصلبة مقابل الدروع المرنة، العاشبة مقابل صيدة قنادق البحر.",
      keywords: ["سلحفاة البحر الخضراء مقابل الجلدية", "مقارنة السلاحف البحرية"],
      imageAlt: "سلحفاة بحرية خضراء وجلدية معروضتان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "common-octopus-vs-common-cuttlefish",
    animalASlug: "common-octopus",
    animalBSlug: "common-cuttlefish",
    imageQueries: ["common octopus and common cuttlefish comparison", "Octopus vulgaris Sepia officinalis", "cephalopod camouflage comparison"],
    sources: [
      { title: "Species Fact Sheet: Sepia officinalis, and behaviour research on Octopus vulgaris", publisher: "FAO / peer-reviewed cephalopod literature" },
    ],
    en: {
      title: "Common Octopus vs Common Cuttlefish", slug: "common-octopus-vs-common-cuttlefish",
      summary: "Two coastal cephalopods famous for the same abilities from different branches of the family tree — camouflage so refined it looks like changing shape, distributed brains, and short, semelparous lives.",
      keyDifferences:
        "The common octopus is the larger of the two by documented weight — up to about 10 kg with an arm span approaching one metre — while the common cuttlefish reaches roughly 4 kg with a mantle under 40 cm. The octopus hunts by probing crevices with its arms and is the more famous problem-solver; the cuttlefish hunts by hovering and striking with two long, rapidly extendable tentacles armed with suction cups. The octopus is widely distributed across temperate and tropical seas including the Mediterranean and eastern Atlantic, while the cuttlefish is concentrated in the eastern North Atlantic, the Mediterranean and the Black Sea.",
      similarities:
        "Both belong to the cephalopods and carry the group's hallmark traits: neurons spread outside the central brain, skin colour and texture changing in fractions of a second for camouflage, an ink cloud and jet propulsion backing a rapid escape, and semelparous life cycles — both breed once and die within roughly one to two years.",
      body:
        "No two animals show the cephalopod toolkit better than the common octopus and the common cuttlefish, and their ranges genuinely overlap in coastal Mediterranean and eastern Atlantic waters. Where they differ is how the shared machinery is used. The common octopus is the classic study subject of invertebrate cognition — captive individuals escape tanks, open jars from the inside and improvise solutions to new problems — and it moves through life with a soft, boneless body that can pass through any gap wider than its beak. The common cuttlefish applies the same distributed nervous system to a different hunting style: it stalks by hovering and flashing passing colour waves at prey before shooting out two long tentacles, and its W-shaped pupils — unique among animals — and an internal buoyancy cuttlebone let it drift precisely at any depth. Both rely on the same defence: skin that matches colour and texture in moments, backed by ink and jet propulsion, and both live fast and short, dying shortly after a single breeding season.",
      seoTitle: "Common Octopus vs Common Cuttlefish: Camouflage & Minds",
      seoDescription: "A factual common octopus vs common cuttlefish comparison: distributed brains, camouflage, hunting styles and short semelparous lives.",
      keywords: ["common octopus vs common cuttlefish", "cephalopod comparison", "octopus cuttlefish camouflage"],
      imageAlt: "A common octopus and a common cuttlefish shown side by side",
    },
    ar: {
      title: "الأخطبوط الشائع مقابل السبيدج الشائع", slug: "common-octopus-vs-common-cuttlefish",
      summary: "رأسبقدمان ساحليان اشتهرا بالقدرات نفسها عبر فرعي شجرة عائلية مختلفين — تمويه بالغ الرقة يبدو كأنه يغيّر الشكل، وأدمغة موزعة، وحياة قصيرة يختمها التكاثر.",
      keyDifferences:
        "الأخطبوط الشائع أكبر الاثنين وفق الوزن الموثق — حتى نحو 10 كجم بامتداد أذرع يقارب مترًا — بينما يبلغ السبيدج الشائع نحو 4 كجم بعباءة دون 40 سم. يصطاد الأخطبوط بتفحص الشقوق بأذرعه، وهو الأشهر بصفته حلالًا للمشكلات؛ أما السبيدج فيصطاد بالتحويم ثم الانقضاض بمجسين طويلين سريعي الامتداد مزودين بأكواب ماصة. الأخطبوط الشائع واسع الانتشار في بحار معتدلة واستوائية تشمل المتوسط وشرق الأطلسي، بينما يتركز السبيدج في شرق شمال الأطلسي والمتوسط والبحر الأسود.",
      similarities:
        "كلاهما من الرأسقدميات ويحملان سمات المجموعة المميزة: خلايا عصبية موزعة خارج الدماغ المركزي، ولون جلد وملمس يتغيران في كسرات الثانية للتمويه، وسحابة حبر ودفع نفاث يساندان الهروب السريع، ودورة حياة انتهائية — يتكاثر كل منهما مرة واحدة ثم يموت خلال سنة إلى سنتين تقريبًا.",
      body:
        "لا يُظهر حيوانان مجموعة أدوات الرأسقدميات أفضل من الأخطبوط الشائع والسبيدج الشائع، ويتداخل مداهما فعليًا في المياه الساحلية للمتوسط وشرق الأطلسي. واختلافهما في كيفية توظيف هذه الآلية المشتركة. الأخطبوط الشائع هو موضوع الدراسة الكلاسيكي لإدراك اللافقاريات — أفراد أسيرة تهرب من الأحواض، وتفتح الجرار من الداخل، وترتجل حلولًا لمشكلات جديدة — ويتحرك في الحياة بجسد رخو بلا عظام يستطيع المرور عبر أي فجوة أوسع من منقاره. يطبق السبيدج الشائع الجهاز العصبي الموزع نفسه على أسلوب صيد مختلف: يترصد بالتحويم ويومض موجات لونية عابرة نحو الفريسة قبل مدّ مجسّيه الطويلين، وبؤبؤه على شكل W — الفريد بين الحيوانات — وعظم الحبار الداخلي للطفو يتيحان له الانجراف بدقة عند أي عمق. ويعتمد كلاهما الدفاع نفسه: جلد يطابق اللون والملمس في لحظة، وخلفه الحبر والدفع النفاث، وكلاهما يعيش بسرعة وبقصر، إذ يموت بعد موسم تكاثر واحد بقليل.",
      seoTitle: "الأخطبوط الشائع مقابل السبيدج الشائع: التمويه والعقول",
      seoDescription: "مقارنة واقعية بين الأخطبوط الشائع والسبيدج الشائع: الأدمغة الموزعة والتمويه وأساليب الصيد والحياة القصيرة.",
      keywords: ["الأخطبوط الشائع مقابل السبيدج الشائع", "مقارنة الرأسيات", "تمويه الأخطبوط والحبار"],
      imageAlt: "أخطبوط شائع وسبيدج شائع معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "manatee-vs-dugong",
    animalASlug: "manatee",
    animalBSlug: "dugong",
    imageQueries: ["manatee and dugong comparison", "Trichechus manatus Dugong dugon", "sirenian marine mammal comparison"],
    sources: [
      { title: "IUCN Red List assessments, Trichechus manatus and Dugong dugon", publisher: "IUCN" },
    ],
    en: {
      title: "Manatee vs Dugong", slug: "manatee-vs-dugong",
      summary: "The only two surviving families of sea cows — both gentle, seagrass-grazing marine mammals, but with different ranges, body shapes and levels of conservation concern.",
      keyDifferences:
        "The West Indian manatee weighs up to 590 kg and is found in the Atlantic from Florida to Brazil, including rivers and freshwater springs, while the dugong weighs up to 420 kg and is restricted to the Indo-Pacific from East Africa to Australia. The manatee has a rounded, paddle-shaped tail used for propulsion, while the dugong has a fluked, whale-like tail. The manatee can tolerate fresh water and regularly enters rivers, while the dugong is strictly marine and never enters fresh water. The manatee has molars that are replaced for life, migrating forward through the jaw, while the dugong has continuously growing tusks in both sexes.",
      similarities:
        "Both are the only surviving members of the order Sirenia, both are large, slow-moving herbivorous marine mammals that graze on seagrass, both are classified as threatened by the IUCN, and both face serious threats from boat strikes, habitat loss and entanglement in fishing gear.",
      body:
        "Manatees and dugongs are the last surviving members of the order Sirenia, once diverse and widespread, and their comparison highlights both their shared heritage and their divergent adaptations. Both are among the least energetic marine mammals, spending most of their time grazing on seagrass at a slow, peaceful pace that makes them uniquely vulnerable to boat strikes — the leading cause of manatee mortality in Florida. The manatee's tolerance of fresh water gives it access to river habitats unavailable to the strictly marine dugong, potentially offering some resilience as ocean conditions change. The dugong's more restricted range and dependence on extensive seagrass meadows makes it more vulnerable to coastal development and habitat degradation, and it is classified as Vulnerable globally while the manatee is Least Concern.",
      seoTitle: "Manatee vs Dugong: Sea Cow Comparison",
      seoDescription: "A factual manatee vs dugong comparison: two sea cow species with different ranges, tail shapes and conservation status.",
      keywords: ["manatee vs dugong", "sea cow comparison", "sirenian comparison"],
      imageAlt: "A manatee and a dugong shown side by side",
    },
    ar: {
      title: "خروف البحر مقابل الدوغونغ", slug: "manatee-vs-dugong",
      summary: "العائلتان الوحيدتان المتبقيتان من بقرات البحر — كلاهما عاشبان بحريان بطيئا الحركة يرعيان الأعشاب البحرية، لكن بمداهما وشكل جسمهما ومستوى القلق على حفظهما المختلف.",
      keyDifferences:
        "خروف البحر غرب الهندي يزن حتى 590 كجم ويوجد في الأطلسي من فلوريدا إلى البرازيل، بما في ذلك الأنهار والينابيع العذبة، بينما الدوغونغ يزن حتى 420 كجم ومنحصر في المحيط الهندي-الهادئ من شرق أفريقيا إلى أستراليا. خروف البحر له ذيل مستدير شكل مجداف يُستخدم للدفع، بينما الدوغونغ ذيل شقّي شبيه بالحيتاني. خروف البحر يتحمل الماء العذب ويدخل الأنهار بانتظام، بينما الدوغونغ بحري صرف ولا يدخل الماء العذب أبدًا. لخروف البحر أضراس تُستبدل مدى الحياة، تهاجر عبر الفك، بينما الدوغونغ له أنياب تنمو باستمرار في كلا الجنسين.",
      similarities:
        "كلاهما العضوان الوحيدان الحيين في رتبة الخيلانيات، وكلاهما ثديي بحري كبير بطيء الحركة عاشب يرعى الأعشاب البحرية، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، وكلاهما يواجه تهديدات خطيرة من اصطدام القوارب وفقدان الموئل والتفاف معدات الصيد.",
      body:
        "يمثل خروف البحر والدوغونغ آخر الأعضاء الحيين في رتبة الخيلانيات، التي كانت واسعة الانتشار ومتعددة الأنواع ذات يوم، ومقارنتهما تُبرز تراثهما المشترك وتكيفاتهما المتباعدة. كلاهما من أقل الثدييات البحرية نشاطًا، يقضي معظم وقته في رعي الأعشاب البحرية بوتيرة بطيئة ومسالمة تجعله عرضة بشكل فريد لاصطدام القوارب — السبب الرئيسي لوفيات خروف البحر في فلوريدا. تحمل خروف البحر للماء العذب يمنحه وصولًا لأنهار لا يتاحها الدوغونغ البحري الصرف، ما قد يمنحه بعض المرونة مع تغير ظروف المحيط. مدى الدوغونغ الأضيق واعتماديته على مروج الأعشاب البحرية الواسعة تجعله أكثر عرضة للتنمية الساحلية وتدهور الموئل، وهو مصنف «معرض للخطر» عالميًا بينما خروف البحر «أقل خطورة».",
      seoTitle: "خروف البحر مقابل الدوغونغ: مقارنة بقرات البحر",
      seoDescription: "مقارنة واقعية بين خروف البحر والدوغونغ: نوعان من بقرات البحر بمداهما وذيليهما وحالة حفظهما المختلف.",
      keywords: ["خروف البحر مقابل الدوغونغ", "مقارنة بقرات البحر"],
      imageAlt: "خروف بحر ودوغونغ معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "komodo-dragon-vs-gila-monster",
    animalASlug: "komodo-dragon",
    animalBSlug: "gila-monster",
    imageQueries: ["komodo dragon and gila monster comparison", "Varanus komodoensis Heloderma suspectum", "venomous lizard comparison"],
    sources: [
      { title: "IUCN Red List assessments, Varanus komodoensis and Heloderma suspectum", publisher: "IUCN" },
    ],
    en: {
      title: "Komodo Dragon vs Gila Monster", slug: "komodo-dragon-vs-gila-monster",
      summary: "Two of the world's few venomous lizards — one the largest living lizard and a formidable apex predator, the other a small, slow-moving desert dweller with a surprisingly painful bite.",
      keyDifferences:
        "The Komodo dragon is the largest living lizard, reaching up to 3 metres and 70 kg, and is an active predator that chases and ambushes prey including deer, pigs and even water buffalo. The Gila monster is much smaller, reaching only 50–60 cm and weighing up to 1 kg, and is a slow-moving, primarily burrowing lizard that feeds on eggs, nestling birds and small mammals. The Komodo dragon's venom causes rapid blood loss and shock through anticoagulant toxins, while the Gila monster's venom causes intense pain and swelling through neurotoxic and proteolytic components. Their ranges are on opposite sides of the world — Komodo dragons are restricted to a few Indonesian islands, while Gila monsters are found in the deserts of the southwestern United States and northwestern Mexico.",
      similarities:
        "Both are among the very few venomous lizards known to science, both rely on a combination of venom and physical attack rather than purely mechanical killing methods, and both are classified as near-threatened or threatened by habitat loss and human persecution.",
      body:
        "Komodo dragons and Gila monsters are two of only a handful of confirmed venomous lizards in the world, though they evolved their venom independently and deploy it in very different ways. The Komodo dragon was long thought to kill primarily through septic bacteria in its bite, but recent research confirmed venom glands producing anticoagulant toxins that cause rapid blood loss and prey collapse. The Gila monster's venom, delivered through grooved teeth in its lower jaw, causes excruciating pain and is one of the very few lizard venoms studied for potential medical applications — a compound derived from its saliva is now used in a diabetes drug. Neither species poses a significant threat to humans in normal circumstances, though Komodo dragon attacks on people, while rare, can be fatal.",
      seoTitle: "Komodo Dragon vs Gila Monster: Venomous Lizard Facts",
      seoDescription: "A factual Komodo dragon vs Gila monster comparison: two venomous lizards on opposite sides of the world.",
      keywords: ["komodo dragon vs gila monster", "venomous lizard comparison", "varanus heloderma"],
      imageAlt: "A Komodo dragon and a Gila monster shown side by side",
    },
    ar: {
      title: "تنين كومودو مقابل وحش جيلا", slug: "komodo-dragon-vs-gila-monster",
      summary: "من قلة قليلة جدًا من السحالي السامة في العالم — أحدهما أكبر سحلية حية ومفترس قمّي مرعب، والآخر صغير بطيء يعيش في الصحراء بعضة مثيرة للآلام.",
      keyDifferences:
        "تنين كومودو أكبر سحلية حية، يصل إلى 3 أمتار و70 كجم، ومفترس نشط يطارد ويكمن لفرائس تشمل الغزلان والخنازير وحتى جاموس الماء. وحش جيلا أصغر بكثير، يصل فقط إلى 50–60 سم ويزن حتى 1 كجم، وسحلية بطيئة الحركة تعيش في الجحور أساسًا وتتغذى على البيض والطيور العديدة والثدييات الصغيرة. سم تنين كومودو يسبب فقدانًا سريعًا للدم والصدمة عبر سموم مضادة للتخثر، بينما سم وحش جيلا يسبب ألمًا شديدًا وتورمًا عبر مكونات عصبية وإنزيمية. مداهما على طرفي نقيض من العالم — تنين كومودو منحصر في بضع جزر إندونيسية، بينما وحش جيلا يوجد في صحاري جنوب غرب الولايات المتحدة وشمال غرب المكسيك.",
      similarities:
        "كلاهما من قلة قليلة جدًا من السحالي السامة المعروفة للعلم، وكلاهما يعتمد على مزيج من السم والهجوم الجسدي لا أساليب القتل الميكانيكية المحضة، وكلاهما مصنف قريبًا من الخطر أو مهددًا بفقدان الموئل واضطهاد بشري.",
      body:
        "يمثل تنين كومودو وحش جيلا اثنين من القلة القليلة من السحالي السامة المؤكدة في العالم، وإن طوّرا سميهما بشكل مستقل وينفذانه بطرق مختلفة جدًا. ظنّ لوقت طويل أن تنين كومودو يقتل أساسًا عبر بكتيريا التعفن في عضته، لكن الأبحاث الحديثة أكدت غددًا سمية تُنتج سمومًا مضادة للتخثر تسبب فقدانًا سريعًا للدم وانهيار الفريسة. سم وحش جيلا، المُسلَّم عبر أسنان محززة في فكه السفلي، يسبب ألمًا معذبًا وهو واحدة من قلة سموم السحالي التي دُرست لتطبيقات طبية محتملة — مركب مشتق من لعابه يُستخدم الآن في دواء داء السكري. لا يشكل أي من النوعين تهديدًا كبيرًا للبشر في الظروف العادية، رغم أن هجمات تنين كومودو على البشر، وإن نادرة، قد تكون قاتلة.",
      seoTitle: "تنين كومودو مقابل وحش جيلا: حقائق السحالي السامة",
      seoDescription: "مقارنة واقعية بين تنين كومودو ووحش جيلا: سحاليان سامان على طرفي نقيض من العالم.",
      keywords: ["تنين كومودو مقابل وحش جيلا", "مقارنة السحالي السامة"],
      imageAlt: "تنين كومودو ووحش جيلا معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "black-mamba-vs-king-cobra",
    animalASlug: "black-mamba",
    animalBSlug: "king-cobra",
    imageQueries: ["black mamba and king cobra comparison", "Dendroaspis polylepis Ophiophagus hannah", "venomous snake comparison"],
    sources: [
      { title: "IUCN Red List assessments, Dendroaspis polylepis and Ophiophagus hannah", publisher: "IUCN" },
    ],
    en: {
      title: "Black Mamba vs King Cobra", slug: "black-mamba-vs-king-cobra",
      summary: "Two of the most feared large venomous snakes on their respective continents — the reputedly rapid hunter of African savannah and the longest venomous snake of Asian forests — both armed with potent neurotoxic venom.",
      keyDifferences:
        "The black mamba is Africa's longest venomous snake, typically 2–3 metres and up to about 1.6 kg, an alert active hunter of savannah and woodland with a reputation for speed and rapid repeated strikes. The king cobra is the longest venomous snake anywhere, commonly reaching 3–4 metres and up to about 9 kg, a forest species of South and Southeast Asia and a specialist predator of other snakes. The mamba is named for the black interior of its mouth, shown as a warning before a strike, while the cobra warns by raising a third of its body off the ground and spreading a hood. Their ranges sit on different continents and never overlap.",
      similarities:
        "Both are members of the family Elapidae, both deliver a primarily neurotoxic venom that attacks the nervous system, and both are capable of raising a substantial portion of the body off the ground defensively. Untreated bites from either are genuinely dangerous to humans — the black mamba's untreated bite was fatal in close to all cases before antivenom — and both face heavy human persecution on top of habitat pressures.",
      body:
        "The black mamba and the king cobra are each the defining large venomous snake of its region — one of the African savannah, the other of Asian forest — so this comparison is about two independently evolved lineages rather than two animals that could ever meet across their separated continents. The black mamba impresses through activity: it actively pursues small mammals and birds, can track by scent with the tongue and Jacobson's organ, and is frequently billed as one of the fastest snakes over short distances, though the classic top-speed figures trace to informal accounts rather than controlled measurement. The king cobra impresses through scale and craft: the world's longest venomous snake delivers a large volume of neurotoxin per bite, feeds almost exclusively on other snakes, and is the only snake documented to build a nest for its eggs, which the female guards. Both rely on neurotoxic venom and both are killed out of fear wherever they meet people, yet neither is naturally aggressive toward humans — most strikes are defensive.",
      seoTitle: "Black Mamba vs King Cobra: Venom, Speed & Size",
      seoDescription: "A factual black mamba vs king cobra comparison: the two continents' most feared venomous snakes, their venom, speed and behaviour.",
      keywords: ["black mamba vs king cobra", "venomous snake comparison", "dendroaspis ophiophagus"],
      imageAlt: "A black mamba and a king cobra shown side by side",
    },
    ar: {
      title: "المامبا السوداء مقابل الكوبرا الملكية", slug: "black-mamba-vs-king-cobra",
      summary: "اثنان من أكثر الثعابين السامة الكبيرة إثارة للخوف في قارتيهما — صياد سافانا أفريقيا المرتقب بسرعته وأطول ثعبان سام في غابات آسيا — كلاهما مسلح بسم عصبي قوي.",
      keyDifferences:
        "المامبا السوداء أطول ثعبان سام في أفريقيا، عادةً 2–3 أمتار وحتى نحو 1.6 كجم، صيادة نشطة متيقظة في السافانا والغابات بسمعة سرعة وانقضاضات متتالية. الكوبرا الملكية أطول ثعبان سام على الإطلاق، تصل عادة 3–4 أمتار وحتى نحو 9 كجم، نوع غابوي في جنوب وجنوب شرق آسيا ومفترس متخصص بثعابين أخرى. سُميت المامبا بسواد داخل فمها، تعرضه تحذيرًا قبل الانقضاض، بينما تحذر الكوبرا برفع ثلث جسدها عن الأرض ونشر قلنسوتها. مداهما في قارتين مختلفتين ولا يتداخلان أبدًا.",
      similarities:
        "كلاهما عضو في فصيلة العرابيد، وكلاهما يقدم سمًا عصبيًا أساسًا يهاجم الجهاز العصبي، وكلاهما قادر على رفع جزء معتبر من جسده عن الأرض دفاعيًا. العضات غير المعالجة لأي منهما خطيرة فعلًا على البشر — وكانت عضة المامبا السوداء دون علاج قاتلة في جل الحالات قبل مضاد السم — وكلاهما يواجه اضطهادًا بشريًا ثقيلًا فوق ضغوط الموئل.",
      body:
        "المامبا السوداء والكوبرا الملكية كل منهما الثعبان السام الكبير المُعرَّف بمنطقته — أحدهما في سافانا أفريقيا والآخر في غابات آسيا — فهذه المقارنة بين نسلين تطورا مستقلين لا بين حيوانين يمكن أن يلتقيا عبر قارتين منفصلتين. تُبهر المامبا بنشاطها: تطاردة نشطة للثدييات والطيور الصغيرة، وتتعقب بالرائحة عبر اللسان وعضو جاكوبسون، وتُوصف عادةً من أسرع الثعابين عبر المسافات القصيرة، وإن كانت الأرقام الكلاسيكية للسرعة تعود إلى روايات غير رسمية لا قياس مضبوط. تُبهر الكوبرا الملكية بالحجم والبراعة: أطول ثعبان سام في العالم يحقن كمية كبيرة من السم العصبي في كل عضة، ويتغذى حصرًا تقريبًا على ثعابين أخرى، وهو الثعبان الوحيد الموثق ببناء عش لبيضه تحرسه الأنثى. كلاهما يعتمد السم العصبي وكلاهما يُقتل خوفًا حيثما يلاقي الناس، لكن لا شيء منهما عدواني تجاه البشر طبيعيًا — ومعظم الانقضاضات دفاعية.",
      seoTitle: "المامبا السوداء مقابل الكوبرا الملكية: السم والسرعة والحجم",
      seoDescription: "مقارنة واقعية بين المامبا السوداء والكوبرا الملكية: أكثر ثعابين القارتين سمية وفتكًا، السم والسرعة والسلوك.",
      keywords: ["المامبا السوداء مقابل الكوبرا الملكية", "مقارنة الثعابين السامة"],
      imageAlt: "مامبا سوداء وكوبرا ملكية معروضتان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "indian-rhinoceros-vs-white-rhinoceros",
    animalASlug: "indian-rhinoceros",
    animalBSlug: "white-rhinoceros",
    imageQueries: ["Indian rhinoceros and white rhinoceros comparison", "Rhinoceros unicornis Ceratotherium simum", "rhino horn comparison"],
    sources: [
      { title: "IUCN Red List assessments, Rhinoceros unicornis and Ceratotherium simum", publisher: "IUCN" },
    ],
    en: {
      title: "Indian Rhinoceros vs White Rhinoceros", slug: "indian-rhinoceros-vs-white-rhinoceros",
      summary: "Two of the five living rhino species, shaped for opposite homes — a single-horned swamp-grassland giant of South Asia in armour-like skin, and the largest and most social of all rhinos, a two-horned grazer of African savannah.",
      keyDifferences:
        "The Indian (greater one-horned) rhino carries a single horn on a body of thick, plated, armour-like skin and lives in the wet floodplain grasslands of India and Nepal, where it grazes tall grasses, wallows in mud and swims readily. The white rhino carries two horns, is the largest living rhino species by documented weight (up to about 3,600 kg against the Indian rhino's roughly 2,200 kg) and lives in the open savannah of southern Africa, grazing short grass with a wide, flat lip. The Indian rhino is largely solitary with territorial bulls; the white rhino is the most social rhino, forming loose groups. They are IUCN Vulnerable and Near Threatened respectively, and as an Asian and an African species they never meet in the wild.",
      similarities:
        "Both are heavy, thick-skinned grazers among the five surviving rhino species, both rely on a horn of keratin as a defence, both have relatively poor eyesight compensated by keen hearing and smell, and both carry a single calf after a gestation of about 16 months. Both are also threatened by poaching for their horn and both have been brought back from very low numbers by sustained protection.",
      body:
        "The Indian rhinoceros and the white rhinoceros are two of the five living rhino species, and between them they cover much of the family's variety. The Indian rhino is a conservation success built in hiding: hunted to fewer than 200 individuals in the early 20th century, it was rebuilt to several thousand, almost all in protected parks of India and Nepal, where its plated skin, single horn and strong swimming suit a life of floodplain grass and river. The white rhino tells a story in two subspecies: the southern form recovered from fewer than 100 individuals around 1900 to more than 10,000 through sustained protection — one of conservation's clearest rebounds — while the northern subspecies is functionally extinct, with only two females left. One-horned and largely solitary against two-horned and loosely social, an Asian wetland specialist against an African savannah grazer, the two never naturally meet — their comparison is one of two very different, and both very close-run, recoveries from the brink.",
      seoTitle: "Indian Rhinoceros vs White Rhinoceros: Two Recoveries",
      seoDescription: "A factual Indian rhino vs white rhino comparison: one horn versus two, solitary versus social, and two conservation recoveries from the brink.",
      keywords: ["indian rhino vs white rhino", "rhinoceros comparison", "rhinoceros unicornis ceratotherium simum"],
      imageAlt: "An Indian rhinoceros and a white rhinoceros shown side by side",
    },
    ar: {
      title: "وحيد القرن الهندي مقابل وحيد القرن الأبيض", slug: "indian-rhinoceros-vs-white-rhinoceros",
      summary: "اثنان من أنواع وحيد القرن الخمسة الحية، شكّلهما موطنان متضادان — عملاق سهول فيضية مستنقعية في جنوب آسيا بقرن واحد وجلد مدرّع، وأكبر وحيد القرن وأكثرها اجتماعية، راعي سافانا أفريقية بقرنين.",
      keyDifferences:
        "وحيد القرن الهندي (أحادي القرن الكبير) يحمل قرنًا واحدًا فوق جسد من جلد سميك مصفّح يشبه الدروع، ويعيش في مراعي السهول الفيضية الرطبة في الهند ونيبال، حيث يرعى الأعشاب الطويلة ويتدحرج في الوحل ويسبح بيسر. ووحيد القرن الأبيض يحمل قرنين، وهو أكبر أنواع وحيد القرن الحية وفق الوزن الموثق (حتى نحو 3,600 كجم مقابل نحو 2,200 كجم للهندي)، ويعيش في سافانا جنوب أفريقيا المفتوحة، يرعى العشب القصير بشفة عريضة مسطحة. الهندي منعزل إلى حد كبير بثيران إقليمية؛ والأبيض أكثر وحيد القرن اجتماعية، إذ يكوّن مجموعات فضفاضة. وهما على الترتيب «معرض للخطر» و«قريب من الخطر» وفق الاتحاد الدولي لصون الطبيعة، وبوصفهما نوعين آسيويًا وأفريقيًا لا يلتقيان في البرية أبدًا.",
      similarities:
        "كلاهما راعٍ ثقيل سميك الجلد من الأنواع الخمسة المتبقية، وكلاهما يعتمد قرنًا من الكيراتين دفاعًا، وكلاهما بصر ضعيف نسبيًا يعوّضه سمع وشم حادان، وكلاهما يحمل عجلًا واحدًا بعد حمل نحو 16 شهرًا. كما أن كليهما مهدد بالصيد غير المشروع لأجل قرنه، وكلاهما أُعيد من أعداد ضئيلة جدًا بحماية متواصلة.",
      body:
        "يمثل وحيد القرن الهندي والأبيض اثنين من أنواع وحيد القرن الخمسة الحية، وبينهما يغطيان قدرًا كبيرًا من تنوع العائلة. الهندي قصة نجاح في الحفظ بنيت على الاختفاء: صِيد حتى أقل من 200 فرد في أوائل القرن العشرين ثم أُعيد بناؤه إلى عدة آلاف، كلها تقريبًا في منتزهات محمية في الهند ونيبال، حيث يلائم جلده المصفّح وقرنه الواحد وسباحته القوية حياة العشب الفيضي والأنهار. ويحكي الأبيض قصة في سلالتين: تعافت الجنوبية من أقل من 100 فرد نحو 1900 إلى أكثر من 10 آلاف بحماية متواصلة — من أوضح حالات الانتعاش في الحفظ — بينما السلالة الشمالية منقرضة وظيفيًا ولم يبقَ منها سوى أنثيين. أحادي القرن المنعزل مقابل ثنائي القرون الاجتماعي، ومتخصص الأراضي الرطبة الآسيوية مقابل راعي السافانا الأفريقي، لا يلتقي الاثنان طبيعيًا أبدًا — ومقارنتهما مقارنة بين مساري تعافيين مختلفين جدًا يقفان معًا قرب حافة الهاوية.",
      seoTitle: "وحيد القرن الهندي مقابل الأبيض: تعافيان من حافة الهاوية",
      seoDescription: "مقارنة واقعية بين وحيد القرن الهندي والأبيض: قرن مقابل قرنين، ومنعزل مقابل اجتماعي، وتعافيان من حافة الهاوية.",
      keywords: ["وحيد القرن الهندي مقابل الأبيض", "مقارنة وحيد القرن"],
      imageAlt: "وحيد قرن هندي وأبيض معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "hercules-beetle-vs-japanese-spider-crab",
    animalASlug: "hercules-beetle",
    animalBSlug: "japanese-spider-crab",
    imageQueries: ["Hercules beetle and Japanese spider crab comparison", "Dynastes hercules Macrocheira kaempferi", "giant arthropod comparison"],
    sources: [
      { title: "Animal Diversity Web — Dynastes hercules", publisher: "University of Michigan Museum of Zoology" },
      { title: "Occurrence records and distribution data, Macrocheira kaempferi", publisher: "GBIF" },
    ],
    en: {
      title: "Hercules Beetle vs Japanese Spider Crab", slug: "hercules-beetle-vs-japanese-spider-crab",
      summary: "Two icons of extreme arthropod size on opposite ends of the body-plan spectrum — a heavily armoured fighter of the cloud forests, often described as the heaviest of insects, and a slow, long-legged deep-sea scavenger that holds the record for the greatest leg span of any living arthropod.",
      keyDifferences:
        "The Hercules beetle is an insect of the Americas' cloud forests with a huge, fork-shaped thoracic horn in males that can approach half the total body length, so a large male reaches about 17 cm overall — while the Japanese spider crab, a crustacean of deep Pacific waters off southern Japan, reaches a leg span of more than 3.5 metres from claw to claw and can approach about 19 kg in its largest individuals. The beetle's larvae tunnel through rotting wood for a year or more and the winged adult lives only a few months; the spider crab may live for decades, with age only estimated and centenarian claims never confirmed. Both grow by moulting: the beetle through larval instars into a pupa, the crab through a lifetime of moults that also let it regenerate lost legs.",
      similarities:
        "Both are among the largest arthropods on the planet, both depend on a hard exoskeleton that they must shed to grow, both are most extreme in their largest adult forms, and both are solitary outside breeding — the beetle duelling only in horn contests over sap sites, the crab meeting others mainly in its shallow spring breeding grounds.",
      body:
        "The Hercules beetle and the Japanese spider crab sit at opposite ends of what an arthropod body can do. The beetle is the insect side of the record: popular accounts routinely call it the heaviest insect, though its adult mass figures are not standardised measurements — its fame rests on the males' horn, which can rival half the body's length and is used to lever rivals off trunk sap sites in genuine strength tests. The spider crab is the crustacean side: its enormous limbs give it the widest leg span of any living arthropod, an adaptation for covering deep, dim seabed slowly while its body and eyes stay above the sediment, and its ability to shed and regrow legs keeps a very slow-growing animal functional over decades. Their habitats could not be more different — humid forest canopy against open sea floor — and their life histories are similarly opposite: the beetle races through egg, larva, pupa and a short winged adulthood; the crab grows so slowly that it may simply keep moulting for decades, which is why very old individuals are so disproportionately large.",
      seoTitle: "Hercules Beetle vs Japanese Spider Crab: Arthropod Giants",
      seoDescription: "A factual Hercules beetle vs Japanese spider crab comparison: the horned forest fighter versus the record leg-span deep-sea crab.",
      keywords: ["hercules beetle vs japanese spider crab", "giant arthropod comparison", "dynastes macrocheira"],
      imageAlt: "A Hercules beetle and a Japanese spider crab shown side by side",
    },
    ar: {
      title: "خنفساء هرقل مقابل سلطعون العنكبوت الياباني", slug: "hercules-beetle-vs-japanese-spider-crab",
      summary: "أيقونتا حجم متطرف بين المفصليات على طرفي نقيض من مخططات الأجسام — مقاتلة مدرّعة ثقيلة في غابات الضباب، تُوصف غالبًا بأثقل الحشرات، وقارت بطيء طويل الأرجل في أعماق البحار يحمل الرقم القياسي لأوسع باع بين المفصليات الحية.",
      keyDifferences:
        "خنفساء هرقل حشرة من غابات ضباب الأمريكتين، يحمل ذكورها قرنًا صدريًا ضخمًا مشقوقًا قد يقارب نصف طول الجسم الكلي، فيبلغ الذكر الكبير نحو 17 سم إجمالًا — بينما سلطعون العنكبوت الياباني، قشري من مياه المحيط الهادئ العميقة قبالة جنوب اليابان، يبلغ باعه من مخلاب إلى مخلاب أكثر من 3.5 أمتار وقد يقارب نحو 19 كجم في أكبر أفراده. تحفر يرقات الخنفساء في الخشب المتحلل سنة أو أكثر، ولا يعيش البالغ المجنح إلا شهورًا قليلة؛ أما سلطعون العنكبوت فقد يعيش عقودًا، بعمر تقديري لا مؤكد. كلاهما ينمو بالانسلاخ: الخنفساء عبر أطوار يرقية إلى عذراء، والسلطعون عبر انسلاخات مدى الحياة تتيح له أيضًا إعادة نمو أرجل مفقودة.",
      similarities:
        "كلاهما من أكبر مفصليات الأرجل على الكوكب، وكلاهما يعتمد هيكلًا خارجيًا صلبًا عليه أن يسلخه لينمو، وكلاهما أكبر في أشكاله البالغة الأقصى، وكلاهما منعزل خارج التكاثر — الخنفساء لا تتبارز إلا بمبارزات القرن على مواقع النسغ، والسلطعون لا يلتقي بغيره إلا في أراضي التكاثر الربيعية الضحلة.",
      body:
        "يقف سلطعون العنكبوت الياباني وخنفساء هرقل على طرفي نقيض مما يمكن لجسم مفصلي أن يفعله. الخنفساء في جانب الحشرات من السجل: تصفه الروايات الشعبية باستمرار بأثقل حشرات، رغم أن أرقام كتلته البالغة ليست مقاييس موحدة — شهرته في قرن الذكور الذي قد يزاحم نصف طول الجسم ويُستخدم لنزع المنافسين عن مواقع النسغ في اختبارات قوة حقيقية. وسلطعون العنكبوت في جانب القشريات: أطرافه الهائلة تمنحه أوسع باع لمفصليات الأرجل، تكيف لتغطية قاع بحر شاسع مظلم ببطء مع إبقاء الجسد والعينين فوق الرواسب، وقدرته على إسقاط الأرجل وإعادة نموها تُبقي حيوانًا شديد بطء النمو فعالًا عبر عقود. لا يمكن لموئليهما أن يكونا أكثر اختلافًا — مظلة الغابة الرطبة مقابل قاع البحر المفتوح — وسيرتاهما الحياتيتان متضادتان بالمثل: تهرول الخنفساء عبر البيضة واليرقة والعذراء وبلوغ مجنح قصير، وينمو السلطعون ببطء شديد بحيث قد يستمر في الانسلاخ عقودًا، ولهذا تكون الأفراد شديدة التقدم في العمر ضخامًا بشكل غير متناسب.",
      seoTitle: "خنفساء هرقل مقابل سلطعون العنكبوت الياباني: عمالقة المفصليات",
      seoDescription: "مقارنة واقعية بين خنفساء هرقل وسلطعون العنكبوت الياباني: مقاتلة الغابة المقرنة مقابل سلطعون أعماق المحيط صاحب الرقم القياسي في الباع.",
      keywords: ["خنفساء هرقل مقابل سلطعون العنكبوت الياباني", "مقارنة المفصليات العملاقة"],
      imageAlt: "خنفساء هرقل وسلطعون عنكبوت ياباني معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "japanese-spider-crab-vs-american-lobster",
    animalASlug: "japanese-spider-crab",
    animalBSlug: "american-lobster",
    imageQueries: ["Japanese spider crab and American lobster comparison", "Macrocheira kaempferi Homarus americanus", "large decapod comparison"],
    sources: [
      { title: "Japanese giant spider crab fishery and husbandry literature", publisher: "Peer-reviewed fishery and aquarium sources" },
      { title: "American lobster stock assessments and management reports", publisher: "Atlantic States Marine Fisheries Commission" },
    ],
    en: {
      title: "Japanese Spider Crab vs American Lobster", slug: "japanese-spider-crab-vs-american-lobster",
      summary: "Two of the most extreme decapod crustaceans of the north — the record leg-span giant of Pacific depths and the cold-water clawed commercial staple of the Northwest Atlantic.",
      keyDifferences:
        "The Japanese spider crab of southern Pacific Japanese waters is the wider animal by far, with a leg span exceeding 3.5 metres from claw to claw, and its largest fully grown individuals approach around 19 kg; it lives a slow scavenging life at 50–600 metres and may live for decades. The American lobster of the cold Northwest Atlantic is far smaller — market-size adults weigh about 0.5–1.5 kg and reach about 64 cm — but it is the master of the asymmetrical claw: one heavy crusher for smashing hard-shelled prey and one sharp pincher for cutting flesh, regenerated as a smaller replacement claw over successive moults if lost. The crab has long, slender claws; the lobster's are the point of the animal.",
      similarities:
        "Both are decapod crustaceans that grow only by moulting, can regrow lost limbs across those moults, and live remarkably long for invertebrates — the lobster for decades, the spider crab with age only ever estimated. Both are solitary bottom-dwellers that read their dark world mainly through chemical and touch senses, and both support commercial fisheries in their home waters.",
      body:
        "The Japanese spider crab and the American lobster are the giants of two different north-ocean shelves, and their comparison is really one of two different ways to be a very large crustacean. The spider crab invests in reach: legs so long that, measured claw to claw, they give it the widest leg span of any living arthropod, letting a slow scavenger cover the deep, dim sea floor off Japan with its body kept above the sediment — a strategy that works because very few predators hunt at its depths. The lobster invests in force: a heavily armoured, blue-blooded predator-scavenger that prowls rocky bottoms at night, smashing crabs and whelks with its crusher claw and cutting with its pincher, and that can regenerate any claw or limb it loses. They also embody opposite fisheries: the spider crab supports a regulated Japanese fishery while remaining largely out of sight at depth, whereas the American lobster anchors one of the Northwest Atlantic's best-known and most valuable fisheries, with stocks in its southern range now shrinking sharply as the Gulf of Maine warms. Two arthropods from opposite sides of the world, they never meet in the wild — the Pacific crab against the Atlantic lobster.",
      seoTitle: "Japanese Spider Crab vs American Lobster: Giants of the North",
      seoDescription: "A factual Japanese spider crab vs American lobster comparison: the record leg-span deep-sea crab versus the clawed Northwest Atlantic fishery icon.",
      keywords: ["japanese spider crab vs american lobster", "giant crustacean comparison", "macrocheira homarus"],
      imageAlt: "A Japanese spider crab and an American lobster shown side by side",
    },
    ar: {
      title: "سلطعون العنكبوت الياباني مقابل الكركند الأمريكي", slug: "japanese-spider-crab-vs-american-lobster",
      summary: "اثنان من أكثر القشريات العشرية تطرفًا في الشمال — عملاق أعماق المحيط الهادئ صاحب الرقم القياسي في الباع، وعملاق مخالب شامخ في شمال غرب الأطلسي البارد يؤسس صيدًا تجاريًا شهيرًا.",
      keyDifferences:
        "سلطعون العنكبوت الياباني من مياه المحيط الهادئ العميقة قبالة جنوب اليابان هو الأوسع بفارق كبير، إذ يتجاوز باعه من مخلاب إلى مخلاب 3.5 أمتار، ويقارب أكبر الأفراد مكتملي النمو نحو 19 كجم؛ ويعيش حياة جيف بطيئة على أعماق 50–600 متر وقد يبقى عقودًا. أما الكركند الأمريكي في شمال غرب الأطلسي البارد فأصغر بكثير — يزن البالغ بقياس السوق نحو 0.5–1.5 كجم ويبلغ نحو 64 سم — لكنه سيد المخلاب غير المتماثل: مخلاب ساحِق ثقيل لتحطيم الفرائس صلبة القشرة، ومخلاب قاطع حاد لتمزيق اللحم، يُعاد نموه مخلابًا أصغر عبر انسلاخات متتالية إن فُقد. مخالب السلطعون طويلة نحيلة؛ أما مخلابا الكركند فهما نقطة قوته.",
      similarities:
        "كلاهما قشري عشري لا ينمو إلا بالانسلاخ، ويستطيع إعادة نمو أطراف مفقودة عبر تلك الانسلاخات، ويعيش طويلًا بشكل لافت للافقاريات — الكركند عقودًا، وسلطعون العنكبوت بعمر لا يُقدر إلا تخمينًا. وكلاهما قاطن قاع منفرد يقرأ عالمه المظلم عبر الحواس الكيميائية واللمس أساسًا، وكلاهما يقوم عليه صيد تجاري في مياهه الأصلية.",
      body:
        "سلطعون العنكبوت الياباني والكركند الأمريكي عملاقا جرفين محيطيين شماليين مختلفين، ومقارنتهما في جوهرها مقارنة بين طريقتين مختلفتين لكونهما قشريًا ضخمًا. يستثمر سلطعون العنكبوت في المدى: أرجل طويلة لدرجة أنها، مقيسة من مخلاب إلى مخلاب، تمنحه أوسع باع لأي مفصلي حي، ما يتيح لقارت بطيء تغطية قاع البحر العميق المظلم قبالة اليابان مع إبقاء جسده فوق الرواسب — استراتيجية تنجح لأن قليلًا من المفترسات يصطاد في أعماقه. ويستثمر الكركند في القوة: قشري مدرّع مفترس وجيّاف يجوب القيعان الصخرية ليلًا، يحطم السرطانات والودع بمخلابه الساحق ويقطع بمخلابه القاطع، ويستطيع تجديد أي مخلاب أو طرف يخسره. كما يجسدان مصيدتين متضادتين: سلطعون العنكبوت يقوم عليه صيد ياباني منظم مع بقائه بعيدًا عن الأبصار في العمق، بينما الكركند الأمريكي يرتكز عليه واحد من أشهر المصائد وأكثرها قيمة في شمال غرب الأطلسي، مع تراجع حاد لمخزوناته الجنوبية مع ارتفاع حرارة خليج مين. مفصليان من طرفي نقيض من العالم لا يلتقيان في البرية أبدًا — سلطعون المحيط الهادئ مقابل كركند الأطلسي.",
      seoTitle: "سلطعون العنكبوت الياباني مقابل الكركند الأمريكي: عملاقا الشمال",
      seoDescription: "مقارنة واقعية بين سلطعون العنكبوت الياباني والكركند الأمريكي: سلطعون أعماق المحيط صاحب الرقم القياسي في الباع مقابل أيقونة مصايد شمال غرب الأطلسي.",
      keywords: ["سلطعون العنكبوت الياباني مقابل الكركند الأمريكي", "مقارنة القشريات العملاقة"],
      imageAlt: "سلطعون عنكبوت ياباني وكركند أمريكي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "african-wild-dog-vs-dhole",
    animalASlug: "african-wild-dog",
    animalBSlug: "dhole",
    imageQueries: ["African wild dog and dhole comparison", "Lycaon pictus Cuon alpinus", "cooperative pack hunting canid"],
    sources: [
      { title: "IUCN Red List assessments, Lycaon pictus and Cuon alpinus", publisher: "IUCN" },
    ],
    en: {
      title: "African Wild Dog vs Dhole", slug: "african-wild-dog-vs-dhole",
      summary: "Two of the world's most cooperative pack hunters, on opposite sides of the globe — the painted dog of Africa's plains and the whistling dog of Asia's forests, both endangered and both masters of hunting as a team.",
      keyDifferences:
        "The African wild dog is one of Africa's most endangered carnivores, with roughly 6,600 adults left in fragmented packs; it weighs about 18–36 kg at 100–150 cm head-body length, and it hunts medium antelope like impala and kudu on open savannah. The dhole, weighing about 10–21 kg at 88–115 cm head-body length, is Asia's counterpart, preying on deer, wild pigs and even gaur calves across forests and open habitats from India to Southeast Asia. They are different genera — Lycaon and Cuon — and never meet, separated by continents. Their most striking difference in habit is one of voice: the wild dog communicates with a characteristic sneeze-voting signal to move the pack, while the dhole is famously the 'whistling dog', coordinating its hunts by whistling calls.",
      similarities:
        "Both are medium-sized, highly social canids that hunt cooperatively in coordinated packs, both are endangered from habitat loss, depleted prey and disease carried by domestic dogs, and in both the pack raises its young collectively — African wild dog pups eat before adults at a kill, while a dhole pack typically rears the litters of a single breeding female.",
      body:
        "The African wild dog and the dhole are an exercise in convergent evolution: two endangered wild canids, on separate continents, that independently refined the same survival strategy — hunting as a coordinated team rather than as individuals. The African wild dog, Lycaon pictus, is one of the most effective predators on its continent, with a measured hunting-success rate among the highest of any large carnivore, achieved through endurance chases and coordination rather than individual strength; its pups are fed before the adults at a kill, an unusual reversal of canine priorities. The dhole, Cuon alpinus, fills the same role in Asia, using stamina and whistling calls to drive down prey far heavier than any single member — a large pack has even been recorded forcing leopards and tigers off their kills. Both species are IUCN Endangered, and both are being squeezed by the same pressures: shrinking habitat, declining prey, conflict with people and disease from domestic dogs that spills into wild packs. One guards the plains of Africa, the other the forests of Asia — they never meet, but their fates and their tactics run closely parallel.",
      seoTitle: "African Wild Dog vs Dhole: Cooperative Pack Hunters",
      seoDescription: "A factual African wild dog vs dhole comparison: Africa's painted dog versus Asia's whistling dog, both endangered cooperative pack hunters.",
      keywords: ["african wild dog vs dhole", "cooperative pack hunting canid", "lycaon pictus cuon alpinus"],
      imageAlt: "An African wild dog and a dhole shown side by side",
    },
    ar: {
      title: "الكلب البري الأفريقي مقابل الضَّوْل", slug: "african-wild-dog-vs-dhole",
      summary: "اثنان من أكثر صيادي القطيع تعاونًا في العالم، على طرفي نقيض من الكوكب — الكلب الملوَّن في سهول أفريقيا وكلب الصفير في غابات آسيا، كلاهما مهدد بالانقراض وكلاهما سيد الصيد الجماعي.",
      keyDifferences:
        "الكلب البري الأفريقي من أكثر لواحم أفريقيا تهديدًا، بقي منه نحو 6,600 بالغ في قطعان متفرقة؛ يزن نحو 18–36 كجم وطوله من الرأس للجسم 100–150 سم، ويصطاد الظباء المتوسطة كالإمبالا والكودو في السافانا المفتوحة. والضَّوْل بوزن نحو 10–21 كجم وطول 88–115 سم هو النظير الآسيوي، يفترس الغزلان والخنازير البرية وحتى عجول الغاور عبر الغابات والموائل المفتوحة من الهند إلى جنوب شرق آسيا. وهما جنسان مختلفان — Lycaon وCuon — ولا يلتقيان أبدًا، تفصلهما قارتان. وأبرز فرق في السلوك يخص الصوت: يتواصل الكلب البري الأفريقي بالتصرافة المميزة للتصويت على انتقال القطيع، بينما الضَّوْل شهير بأنه 'الكلب الصافرة'، إذ ينسّق صيده بنداءات الصفير.",
      similarities:
        "كلاهما كلبي متوسط الحجم اجتماعي بشدة يصطاد تعاونيًا في قطعان منسقة، وكلاهما مهدد بالانقراض من فقدان الموئل ونضوب الفرائس والمرض المنقول من الكلاب الأليفة، وفي كليهما يربي القطيع صغاره جماعيًا — جراء الكلب البري الأفريقي تأكل قبل البالغين عند الفريسة، بينما قطيع الضَّوْل يربي عادة بطنات أنثى متكاثرة واحدة.",
      body:
        "الكلب البري الأفريقي والضَّوْل مثال على التطور المتقارب: كلبيان بريان مهددان، في قارتين منفصلتين، صقلا استقلالًا ذاتيًا استراتيجية النجاة ذاتها — الصيد جماعة منسقة لا فرادى. الكلب البري الأفريقي Lycaon pictus من أكثر المفترسات فعالية في قارته، بمعدل نجاح صيد مقيس بين الأعلى لأي لاحم كبير، تُحقق عبر مطاردات التحمل والتنسيق لا القوة الفردية؛ وتُغذى صغاره قبل البالغين عند الفريسة، انعكاس غير معتاد لأولويات الكلبيات. والضَّوْل Cuon alpinus يملأ الدور ذاته في آسيا، مستعينًا بالتحمل ونداءات الصفير لإسقاط فرائس أثقل بكثير من أي فرد منفرد — وسُجل أن قطيعًا كبيرًا أجبر الفهود والنمور على ترك فرائسها. كلا النوعين مهدد بالانقراض وفق الاتحاد الدولي لصون الطبيعة، وكلاهما تزحمه الضغوط ذاتها: تقلص الموئل وتراجع الفرائس والصراع مع البشر والمرض القادم من الكلاب الأليفة إلى القطعان البرية. أحدهما يحرس سهول أفريقيا والآخر غابات آسيا — لا يلتقيان أبدًا، لكن مصيريهما وتكتيكيهما يسيران على توازٍ وثيق.",
      seoTitle: "الكلب البري الأفريقي مقابل الضَّوْل: صيادا القطيع التعاونيان",
      seoDescription: "مقارنة واقعية بين الكلب البري الأفريقي والضَّوْل: كلب أفريقيا الملوَّن مقابل كلب آسيا الصافرة، كلاهما صيادا قطيع تعاونيان مهددان.",
      keywords: ["الكلب البري الأفريقي مقابل الضول", "مقارنة الكلبيين الصيادين", "الكلب البري الأفريقي الضول"],
      imageAlt: "كلب بري أفريقي وضَوْل معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "hippo-vs-white-rhino",
    animalASlug: "hippopotamus",
    animalBSlug: "white-rhinoceros",
    imageQueries: ["hippo and white rhino comparison", "Hippopotamus amphibius Ceratotherium simum", "African megaherbivore comparison"],
    sources: [
      { title: "IUCN Red List assessments, Hippopotamus amphibius and Ceratotherium simum", publisher: "IUCN" },
    ],
    en: {
      title: "Hippo vs White Rhino", slug: "hippo-vs-white-rhino",
      summary: "Two of Africa's largest terrestrial megaherbivores — one a semi-aquatic river-dweller with one of the most dangerous bites in Africa, the other the largest living rhinoceros and a dedicated grazer.",
      keyDifferences:
        "The hippopotamus is a semi-aquatic animal weighing up to 1,800 kg that spends most of the day submerged in rivers and lakes, emerging at night to graze on land. The white rhinoceros is the largest living rhinoceros, weighing up to 2,300 kg, and is a dedicated terrestrial grazer with a wide, square lip adapted for cropping short grass. The hippo has one of the most powerful bites of any land animal — its canines can exceed 50 cm — while the white rhino has no significant biting ability and relies instead on its horn and sheer mass for defence.",
      similarities:
        "Both are large African megaherbivores with few natural predators as adults, both are classified as threatened by the IUCN, and both are critically endangered by poaching — hippos for their teeth and rhinos for their horns — making them among the most at-risk large mammals in Africa.",
      body:
        "Hippos and white rhinos are among Africa's largest and most vulnerable megaherbivores, both shaped by millions of years of evolution into highly specialised forms that are now under severe pressure from human activity. The hippo's semi-aquatic lifestyle — spending up to 16 hours a day submerged to avoid the African sun — is unique among large mammals and gives it access to a food source (night-time grass grazing) that avoids competition with other herbivores. The white rhino's wide, square-lipped mouth is a perfect grazing adaptation for the short grasses of the African savannah, and its large size means adults have virtually no natural predators. Both species are under catastrophic pressure from poaching: rhinos for their horn, which is composed of keratin and has no proven medicinal value, and hippos for their ivory-like teeth.",
      seoTitle: "Hippo vs White Rhino: Africa's Largest Grazers",
      seoDescription: "A factual hippo vs white rhino comparison: semi-aquatic giant versus largest rhinoceros, both critically threatened by poaching.",
      keywords: ["hippo vs white rhino", "african megaherbivore comparison", "hippopotamus ceratotherium"],
      imageAlt: "A hippo and a white rhino shown side by side",
    },
    ar: {
      title: "الفهد المائي مقابل وحيد القرن الأبيض", slug: "hippo-vs-white-rhino",
      summary: "من أكبر الوحوش العاشبة البرية في أفريقيا — أحدهما شبه مائي يعيش في الأنهار بأقوى عضة في القارة، والآخر أكبر وحيد قرن حي ورعّاء مخصص.",
      keyDifferences:
        "الفهد المائي حيوان شبه مائي يزن حتى 1,800 كجم يقضي معظم اليوم مغمورًا في الأنهار والبحيرات، ويظهر ليلًا للرعي على اليابسة. وحيد القرن الأبيض أكبر وحيد قرن حي، يزن حتى 2,300 كجم، ورعّاء مخصص بري بشفة عريضة مربعة متكيفة لقص العشب القصير. للفهد المائي من أقوى العضات لأي حيوان بري — كلابيه قد تتجاوز 50 سم — بينما وحيد القرن الأبيض بلا قدرة عض معتبرة ويعتمد بدلًا من ذلك على قرنه وكتلته للدفاع.",
      similarities:
        "كلاهما عاشب أفريقي كبير بمفترسات طبيعية قليلة بالغًا، وكلاهما مصنف مهددًا من الاتحاد الدولي لصون الطبيعة، وكلاهما مهدد بشكل حرج بالصيد غير المشروع — الفهد لأجل أسنانه ووحيد القرن لأجل قرنه — ما يجعله من أكثر الثدييات الكبيرة عرضة للخطر في أفريقيا.",
      body:
        "يمثل الفهد المائي ووحيد القرن الأبيض من أكثر الوحوش العاشبة الكبيرة وأكثرها ضعفًا في أفريقيا، كلاهما شكّله ملايين السنين من التطور في أشكال متخصصة للغاية تواجه الآن ضغطًا شديدًا من النشاط البشري. أسلوب الفهد المائي شبه المائي — قضاء حتى 16 ساعة يوميًا مغمورًا لتجنب شمس أفريقيا — فريد بين الثدييات الكبيرة ويمنحه وصولًا لمصدر غذائي (رعي العشب ليلًا) يتجنب المنافسة مع عاشبات أخرى. فم وحيد القرن الأبيض العريض المربع المسطح تكيف مثالي لرعية العشب القصير في سافانا أفريقيا، وحجمه الكبير يعني أن البالغين لا يملكان مفترسات طبيعية عمليًا. كلا النوعين تحت ضغط كارثي بالصيد غير المشروع: وحيد القرن لأجل قرنه المصنوع من الكيراتين بلا قيمة طبية مؤكدة، والفهد لأجل أسنانه شبيهة العاج.",
      seoTitle: "الفهد المائي مقابل وحيد القرن الأبيض: أكبر الرعاة في أفريقيا",
      seoDescription: "مقارنة واقعية بين الفهد المائي ووحيد القرن الأبيض: عملاق شبه مائي مقابل أكبر وحيد قرن، كلاهما مهدد بشكل حرج بالصيد.",
      keywords: ["الفهد المائي مقابل وحيد القرن الأبيض", "مقارنة الوحوش العاشبة الأفريقية"],
      imageAlt: "فهد مائي ووحيد قرن أبيض معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "jaguar-vs-leopard",
    animalASlug: "jaguar",
    animalBSlug: "leopard",
    imageQueries: ["jaguar and leopard comparison", "Panthera onca Panthera pardus", "big spotted cat comparison"],
    sources: [
      { title: "IUCN Red List assessments, Panthera onca and Panthera pardus", publisher: "IUCN" },
    ],
    en: {
      title: "Jaguar vs Leopard", slug: "jaguar-vs-leopard",
      summary: "Two large spotted cats that are often confused but live on opposite sides of the Atlantic — one a powerful New World ambush hunter with an exceptionally strong bite, the other the most widespread Old World big cat.",
      keyDifferences:
        "The jaguar is generally the larger and heavier of the two, weighing up to about 96 kg, with a stockier build, a broader head and a bite force among the strongest of any cat, adapted for crushing turtle shells and reptile armour. The leopard weighs up to about 90 kg and is more slender, with longer legs relative to its body and a distinctively long tail for balance in the trees. The jaguar has rosette spots with darker dots inside them, while the leopard's rosettes are smaller and have no inner dots. The jaguar is confined to the Americas, from the southwestern United States to northern Argentina, while the leopard ranges across Africa and much of Asia.",
      similarities:
        "Both are spotted big cats of the genus Panthera, both are solitary ambush hunters that rely on stealth and powerful final attacks rather than sustained chases, and both are classified as threatened or near-threatened by the IUCN, primarily due to habitat loss and conflict with humans.",
      body:
        "Jaguars and leopards are two of the most recognisable spotted cats on Earth, yet they never meet in the wild: the jaguar is the largest cat of the Americas, and the leopard the most widely distributed of all big cats across Africa and Asia. Their similar coats evolved independently as camouflage for life in dappled forest light — a case of convergent evolution rather than close similarity of habit. The jaguar's heavier skull and remarkable bite force let it pierce the shells of turtles and caiman, a hunting niche no other cat matches, while the leopard is the supreme tree-climber of the big cats, hauling prey into branches to keep it from scavengers like hyenas. Both face mounting pressure from habitat loss and being hunted in retaliation for livestock losses, but neither species is descending as steeply as some other cats, thanks to wide ranges and adaptability.",
      seoTitle: "Jaguar vs Leopard: Size, Bite and Range Differences",
      seoDescription: "A factual jaguar vs leopard comparison: bite force and stocky build versus climbing agility — no fabricated winner.",
      keywords: ["jaguar vs leopard", "big cat comparison", "panthera onca pardus"],
      imageAlt: "A jaguar and a leopard shown side by side",
    },
    ar: {
      title: "اليغور مقابل النمر", slug: "jaguar-vs-leopard",
      summary: "قطّان مرقطان كبيران كثيرًا ما يُخلط بينهما ويعيشان على ضفتي الأطلسي المتقابلتين — أحدهما صياد كمين قوي في العالم الجديد بعضة استثنائية، والآخر أكثر قط كبير انتشارًا في العالم القديم.",
      keyDifferences:
        "اليغور عادة الأكبر والأثقل بينهما، يصل وزنه إلى نحو 96 كجم، ببنية أضخم ورأس أعرض وقوة عضة من الأقوى بين أي قط، متكيفة لسحق أصداف السلاحف ودماء الزواحف. النمر يصل وزنه إلى نحو 90 كجم وهو أكثر رشاقة، بأرجل أطول نسبيًا لجسمه وذيل طويل مميز للتوازن في الأشجار. لليغور بقع وردية بداخلها نقاط داكنة، بينما ورديات النمر أصغر وبلا نقاط داخلية. اليغور منحصر في الأمريكتين، من جنوب غرب الولايات المتحدة إلى شمال الأرجنتين، بينما يمتد مدى النمر عبر أفريقيا ومعظم آسيا.",
      similarities:
        "كلاهما قط مرقط كبير من جنس القطط الكبيرة، وكلاهما مفترس كمين منفرد يعتمد على التخفي والهجوم النهائي القوي لا المطاردة المستمرة، وكلاهما مصنف مهددًا أو قريبًا من التهديد من الاتحاد الدولي لصون الطبيعة، أساسًا بسبب فقدان الموئل والصراع مع البشر.",
      body:
        "اليغور والنمر من أشهر القطط المرقطة على الأرض، لكنهما لا يلتقيان أبدًا في البرية: اليغور أكبر قط في الأمريكتين، والنمر الأكثر انتشارًا بين كل القطط الكبيرة عبر أفريقيا وآسيا. طوّر معطفاهما المتشابهان تطورًا مستقلًا كتمويه للحياة في ضوء الغابات المرقّش — حالة تطور تقاربي لا تشابهًا في العادات. جمجمة اليغور الأثقل وقوة عضته المذهلة تتيحان له اختراق أصداف السلاحف وقشور الكيمن، موطن صيد لا يضاهيه أي قط آخر، بينما النمر المتسلق الأفضل بين القطط الكبيرة، يسحب فريسته إلى الأغصان لإبعادها عن القادحين كالضباع. يواجه كلاهما ضغطًا متصاعدًا من فقدان الموئل والصيد الانتقامي للمواشي، لكن لا تنحدر أعداد أي منهما بحدّة بعض القطط الأخرى، بفضل مداهما الواسع وقدرتهما على التكيف.",
      seoTitle: "اليغور مقابل النمر: الحجم وقوة العضة والمدى",
      seoDescription: "مقارنة واقعية بين اليغور والنمر: قوة العضة والبنية الضخمة مقابل رشاقة التسلق — دون فائز مختلق.",
      keywords: ["اليغور مقابل النمر", "مقارنة القطط الكبيرة"],
      imageAlt: "يغور ونمر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "gorilla-vs-orangutan",
    animalASlug: "gorilla",
    animalBSlug: "orangutan",
    imageQueries: ["gorilla and orangutan comparison", "Gorilla gorilla Pongo pygmaeus", "great ape comparison"],
    sources: [
      { title: "IUCN Red List assessments, Gorilla spp. and Pongo spp.", publisher: "IUCN" },
    ],
    en: {
      title: "Gorilla vs Orangutan", slug: "gorilla-vs-orangutan",
      summary: "Two great apes of Africa and Asia that represent opposite extremes of lifestyle — one a huge ground-dwelling group leader, the other a solitary arboreal specialist of the rainforest canopy.",
      keyDifferences:
        "The gorilla is the largest living primate, with adult males ('silverbacks') weighing up to about 200 kg, while the orangutan is lighter, with adult males up to about 90 kg. Gorillas are predominantly terrestrial, living in cohesive family groups led by a dominant silverback male, while orangutans are highly arboreal and largely solitary, with adult males defending territories and moving through the canopy using their powerful arms. The orangutan has the male-female size difference among the largest of any great ape, and both sexes spend most of their lives in the trees; gorillas build ground nests and knuckle-walk on all fours.",
      similarities:
        "Both are great apes — among humanity's closest living relatives — and both are exceptionally intelligent, tool-using problem solvers with long childhoods and strong mother-infant bonds. Both are classified as Critically Endangered by the IUCN, threatened by deforestation, poaching and disease.",
      body:
        "Gorillas and orangutans are two of the four living great ape genera, split from a common ancestor millions of years ago and adapted to very different worlds. The gorilla, split into eastern and western species, is built for a largely ground-dwelling life in African forests and montane habitats, where a dominant silverback male protects a family group of females and young from threats. The orangutan, confined to the rainforests of Borneo and Sumatra, is the most arboreal of the great apes, spending almost its whole life in the canopy of trees, where its long arms and grasping feet make it a graceful though ponderous climber. Their intelligence converges: both use tools — orangutans use leaves as umbrellas and for tool-use experiments, and gorillas use sticks to gauge water depth — and both pass down learned behaviour across generations. Their conservation stories are similarly dire, with habitat loss to palm oil and logging, hunting and the illegal pet trade pushing every gorilla and orangutan species toward extinction.",
      seoTitle: "Gorilla vs Orangutan: Group Life vs Solo Treetop Life",
      seoDescription: "A factual gorilla vs orangutan comparison: the largest primate versus the most arboreal great ape — no fabricated winner.",
      keywords: ["gorilla vs orangutan", "great ape comparison", "primate comparison"],
      imageAlt: "A gorilla and an orangutan shown side by side",
    },
    ar: {
      title: "الغوريلا مقابل إنسان الغاب", slug: "gorilla-vs-orangutan",
      summary: "قردان عظيمان من أفريقيا وآسيا يمثلان طرفي النقيض في أسلوب الحياة — أحدهما قائد مجموعة ضخم يعيش على الأرض، والآخر متخصص شجري منفرد في ظلة الغابات المطيرة.",
      keyDifferences:
        "الغوريلا أكبر رئيسيات حية، بذكور بالغة («ظهر فضّي») يصل وزنها إلى نحو 200 كجم، بينما إنسان الغاب أخف، بذكور بالغة حتى نحو 90 كجم. الغوريلا أرضية في معظمها، تعيش في مجموعات عائلية متماسكة يقودها ذكر مهيمن ذو ظهر فضي، بينما إنسان الغاب شجري بشدة ومنفرد في معظمه، يدافع الذكور البالغون عن أقاليم ويتنقلون في الظلة بأذرعهم القوية. لدى إنسان الغاب من أكبر فروق الحجم بين الجنسين عند أي قرد عظيم، ويقضي كلا الجنسين معظم حياته في الأشجار؛ الغوريلا تبني أعشاشًا أرضية وتمشي على مفاصل أصابعها بأربع.",
      similarities:
        "كلاهما قرد عظيم — من أقرب الأقارب الأحياء للإنسان — وكلاهما ذكي استثنائيًا، حلال مشاكل يستخدم الأدوات بطفولة طويلة وروابط قوية بين الأم والرضيع. وكلاهما مصنف «مهددًا بالانقراض حرجًا» من الاتحاد الدولي لصون الطبيعة، مهددًا بإزالة الغابات والصيد والمرض.",
      body:
        "الغوريلا وإنسان الغاب جنسان من أجناس القردة العظيمة الأربعة الحية، انفصلا عن سلف مشترك قبل ملايين السنين وتكيفا مع عالمين مختلفين جدًا. الغوريلا، المنقسمة إلى نوعين شرقي وغربي، بنيت لحياة أرضية في معظمها في غابات أفريقيا وموائلها الجبلية، حيث يحمي ذكر مهيمن ذو ظهر فضي مجموعة عائلية من الإناث والصغار من التهديدات. إنسان الغاب، المنحصر في غابات بورنيو وسومطرة المطيرة، أكثر القردة العظيمة شجريًا، يقضي حياته كلها تقريبًا في ظلة الأشجار، حيث تجعل أذرعه الطويلة وأقدامه القادرة على الإمساك منه متسلقًا رشيقًا وإن بطيئًا. يتقارب ذكاؤهما: كلاهما يستخدم الأدوات — يستخدم إنسان الغاب الأوراق كمظلات ولتجارب استخدام الأدوات، وتستخدم الغوريلا العصي لقياس عمق الماء — وكلاهما ينقل السلوك المكتسب عبر الأجيال. قصتاهما في الحفظ مأساويتان بالمثل، إذ يدفع فقدان الموئل لصالح زيت النخيل وقطع الأشجار والصيد والتجارة غير المشروعة بالحيوانات الأليفة كل نوع من الغوريلا وإنسان الغاب نحو الانقراض.",
      seoTitle: "الغوريلا مقابل إنسان الغاب: الحياة الجماعية مقابل حياة الأشجار المنفردة",
      seoDescription: "مقارنة واقعية بين الغوريلا وإنسان الغاب: أكبر رئيسيات مقابل أكثر القردة العظيمة شجريًا — دون فائز مختلق.",
      keywords: ["الغوريلا مقابل إنسان الغاب", "مقارنة القردة العظيمة"],
      imageAlt: "غوريلا وإنسان غاب معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "blue-whale-vs-humpback-whale",
    animalASlug: "blue-whale",
    animalBSlug: "humpback-whale",
    imageQueries: ["blue whale and humpback whale comparison", "Balaenoptera musculus Megaptera novaeangliae", "baleen whale comparison"],
    sources: [
      { title: "IUCN Red List assessments, Balaenoptera musculus and Megaptera novaeangliae", publisher: "IUCN" },
    ],
    en: {
      title: "Blue Whale vs Humpback Whale: Size and Song", slug: "blue-whale-vs-humpback-whale",
      summary: "Two of the largest animals ever to live on Earth — the blue whale, the largest animal known, and the humpback, a smaller relative famous for its haunting songs and spectacular breaches.",
      keyDifferences:
        "The blue whale is the largest animal known to have ever existed, with confirmed individuals approaching 30 metres and a weight range estimated at roughly 100,000–150,000 kg; the humpback is much smaller, reaching about 16 metres and 25,000–40,000 kg. The blue whale is a sleek, streamlined gulper that feeds almost exclusively on krill, lunging through dense swarms; the humpback is more robust, with very long pectoral flippers, a small dorsal fin and a more varied diet that includes krill and small schooling fish. Humpbacks are famous for complex, repeating songs produced by males, and for breaching boats' expectations with spectacular leaps, while blue whales produce low-frequency calls that can travel hundreds of kilometres across the ocean.",
      similarities:
        "Both are baleen whales that feed by filtering food from seawater using rows of baleen plates, and both undertake some of the longest migrations of any mammal between cold feeding grounds and warm breeding grounds.",
      body:
        "The blue and humpback whales belong to the same family of rorquals, yet they are very different animals. The blue whale is the largest creature that has ever lived — bigger than any dinosaur — and its sheer scale is hard to grasp: a single adult can outweigh the heaviest land mammals many times over. The humpback is a showman by comparison, celebrated for its acrobatic breaches, its enormous white-and-flipper wings, and the long, evolving songs that males sing, which researchers believe play a role in mating. Both species filter-feed on krill and small fish using comb-like baleen, and both undertake enormous migrations, often covering thousands of kilometres each year. Both were hunted to the brink during the whaling era, and while blue whales remain classified as Endangered and humpbacks have recovered more strongly to Least Concern, both still face threats from ship strikes, entanglement and ocean noise.",
      seoTitle: "Blue Whale vs Humpback: Ocean's Giants Compared",
      seoDescription: "A factual blue whale vs humpback comparison: the largest animal ever versus the great singer and acrobat — no fabricated winner.",
      keywords: ["blue whale vs humpback", "whale comparison", "rorqual comparison"],
      imageAlt: "A blue whale and a humpback whale shown side by side",
    },
    ar: {
      title: "الحوت الأزرق مقابل الحوت الأحدب", slug: "blue-whale-vs-humpback-whale",
      summary: "اثنان من أضخم الحيوانات التي عاشت على الأرض — الحوت الأزرق أكبر حيوان معروف، والأحدب قريبه الأصغر الشهير بأغانيه المؤثرة وقفزاته المذهلة.",
      keyDifferences:
        "الحوت الأزرق أكبر حيوان معروف على الإطلاق، بفرد مؤكد يقارب 30 مترًا ونطاق وزن يُقدَّر بنحو 100,000–150,000 كجم؛ الأحدب أصغر بكثير، يبلغ نحو 16 مترًا و25,000–40,000 كجم. الحوت الأزرق صائد انسيابي يتغذى حصريًا تقريبًا على الكريل، ينقض عبر أسراب كثيفة؛ الأحدب أكثر ضخامة، بزعانف صدرية طويلة جدًا وزعنفة ظهرية صغيرة ونظام غذائي أكثر تنوعًا يشمل الكريل والأسماك الصغيرة المتجمعة. تشتهر الحيتان الأحدبة بأغانٍ معقدة متكررة يُصدِرها الذكور، وبقفزاتها المذهلة، بينما يُصدر الحوت الأزرق نداءات منخفضة التردد قد تنتقل مئات الكيلومترات عبر المحيط.",
      similarities:
        "كلاهما حوت باليني يتغذى بترشيح الغذاء من ماء البحر عبر صفوف ألواح البالين، وكلاهما يقوم ببعض أطول هجرات أي ثديي بين مناطق تغذية باردة ومناطق تكاثر دافئة.",
      body:
        "ينتمي الحوتان الأزرق والأحدب إلى عائلة الحيتان الروركوال نفسها، لكنهما حيوانان مختلفان جدًا. الحوت الأزرق أكبر مخلوق عاش على الإطلاق — أكبر من أي ديناصور — وحجمه الهائل يصعب إدراكه: فرد بالغ واحد قد يفوق أشد الثدييات البرية وزنًا أضعافًا مضاعفة. الأحدب ممثل استعراضي بالمقارنة، محتفى به لقفزاته البهلوانية وزعانفه الطويلة الكبيرة، وللأغاني الطويلة المتطورة التي يغنيها الذكور ويظن الباحثون أنها تلعب دورًا في التزاوج. يتغذى كلا النوعين بالترشيح على الكريل والأسماك الصغيرة باستخدام بالين مشطيّ الشكل، ويقومان بهجرات ضخمة غالبًا ما تغطي آلاف الكيلومترات كل عام. كلا النوعين صيد حتى حافة الانقراض في عصر صيد الحيتان، وبينما يبقى الحوت الأزرق مصنفًا «مهددًا بالانقراض» وقد تعافى الأحدب بقوة ليصبح «أقل خطورة»، ما زال كلاهما يواجه تهديدات من اصطدام السفن والتشابك وضوضاء المحيط.",
      seoTitle: "الحوت الأزرق مقابل الأحدب: عملاقا المحيط",
      seoDescription: "مقارنة واقعية بين الحوت الأزرق والأحدب: أكبر حيوان على الإطلاق مقابل المغني والبهلوان العظيم — دون فائز مختلق.",
      keywords: ["الحوت الأزرق مقابل الأحدب", "مقارنة الحيتان"],
      imageAlt: "حوت أزرق وحوت أحدب معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "sperm-whale-vs-bottlenose-dolphin",
    animalASlug: "sperm-whale",
    animalBSlug: "bottlenose-dolphin",
    imageQueries: ["sperm whale and bottlenose dolphin comparison", "Physeter macrocephalus Tursiops truncatus", "toothed whale comparison"],
    sources: [
      { title: "IUCN Red List assessments, Physeter macrocephalus and Tursiops truncatus", publisher: "IUCN" },
    ],
    en: {
      title: "Sperm Whale vs Bottlenose Dolphin", slug: "sperm-whale-vs-bottlenose-dolphin",
      summary: "The largest toothed whale and one of the most familiar dolphins — two members of the toothed-whale group with a shared whale heritage but radically different sizes and lives.",
      keyDifferences:
        "The sperm whale is the largest toothed whale, with males reaching up to about 20 metres and 45,000 kg and females considerably smaller, while the bottlenose dolphin reaches only about 4 metres and 650 kg. The sperm whale has an enormous, almost box-shaped head containing spermaceti oil, and dives to more than 1,000 metres to hunt giant squid, while the bottlenose dolphin is a shallow-water social hunter that uses echolocation to find fish and squid near the surface. Sperm whales live in matrilineal units and are led by the oldest females, while bottlenose dolphins live in fluid fission-fusion societies of larger groups.",
      similarities:
        "Both are toothed whales that use echolocation to hunt, and both are highly social and intelligent, with complex vocal communication and strong, long-lasting bonds between individuals.",
      body:
        "Sperm whales and bottlenose dolphins share a common ancestor and both belong to the odontocetes, or toothed whales, yet they are separated by an enormous gulf of size and ecology. The sperm whale is the largest animal with teeth, famed for its deep, record-setting dives after giant squid in the dark depths far below the surface; its huge head houses the spermaceti organ thought to help focus sound for echolocation. Bottlenose dolphins, by contrast, are among the most widespread and adaptable cetaceans, living in coastal and oceanic waters in fluid social groups and using clicks and whistles to navigate, communicate and cooperate in hunting. Both communicate with sophisticated sound and both are long-lived and slow to reproduce. Today the sperm whale is classified as Vulnerable and the bottlenose dolphin as Least Concern, but both feel the effects of ship traffic, noise and entanglement in fishing gear.",
      seoTitle: "Sperm Whale vs Bottlenose Dolphin: Deep Diver vs Social Hunter",
      seoDescription: "A factual sperm whale vs bottlenose dolphin comparison: the giant squid hunter versus the coastal acrobat — no fabricated winner.",
      keywords: ["sperm whale vs bottlenose dolphin", "toothed whale comparison", "cetacean comparison"],
      imageAlt: "A sperm whale and a bottlenose dolphin shown side by side",
    },
    ar: {
      title: "حوت العنبر مقابل الدلفين قاروري الأنف", slug: "sperm-whale-vs-bottlenose-dolphin",
      summary: "أكبر حوت مسنّن وأحد أشهر الدلافين — عضوان في مجموعة الحيتان المسننة بتراث حوتي مشترك لكن بأحجام وحياة مختلفة جذريًا.",
      keyDifferences:
        "حوت العنبر أكبر حوت مسنّن، بذكور تصل إلى نحو 20 مترًا و45,000 كجم وإناث أصغر بكثير، بينما يبلغ الدلفين قاروري الأنف نحو 4 أمتار و650 كجم فقط. لحوت العنبر رأس ضخم شبه مكعب يحوي زيت العنبر، ويغوص إلى أكثر من 1,000 متر لاصطياد الحبار العملاق، بينما الدلفين قاروري الأنف صياد اجتماعي في المياه الضحلة يستخدم تحديد الصدى للعثور على الأسماك والحبار قرب السطح. يعيش حوت العنبر في وحدات أمومية تقودها الإناث الأكبر سنًا، بينما يعيش الدلفين قاروري الأنف في مجتمعات سائلة متحولة من مجموعات أكبر.",
      similarities:
        "كلاهما حوت مسنّن يستخدم تحديد الصدى للصيد، وكلاهما اجتماعي وذكي بشدة، بتواصل صوتي معقد وروابط قوية طويلة الأمد بين الأفراد.",
      body:
        "يشترك حوت العنبر والدلفين قاروري الأنف في سلف مشترك وينتمي كلاهما إلى الحيتان المسننة، ومع ذلك يفصل بينهما هوة شاسعة من الحجم والبيئة. حوت العنبر أكبر حيوان بأسنان، مشهور بغوصاته العميقة القياسية في أثر الحبار العملاق في الأعماق المظلمة بعيدًا عن السطح؛ رأسه الضخم يضم عضو العنبر الذي يُظن أنه يساعد في تركيز الصوت لتحديد الصدى. الدلفين قاروري الأنف بالمقابل من أكثر الحيتان انتشارًا وقابلية للتكيف، يعيش في مياه ساحلية ومحيطية في مجموعات اجتماعية سائلة ويستخدم النقرات والصفارات للتنقل والتواصل والتعاون في الصيد. كلاهما يتواصل بأصوات متطورة وكلاهما طويل العمر بطيء التكاثر. اليوم حوت العنبر مصنف «معرضًا للخطر» والدلفين قاروري الأنف «أقل خطورة»، لكن كلاهما يشعر بآثار حركة السفن والضوضاء والتشابك في معدات الصيد.",
      seoTitle: "حوت العنبر مقابل الدلفين قاروري الأنف: الغواص العميق مقابل الصياد الاجتماعي",
      seoDescription: "مقارنة واقعية بين حوت العنبر والدلفين قاروري الأنف: صياد الحبار العملاق مقابل البهلوان الساحلي — دون فائز مختلق.",
      keywords: ["حوت العنبر مقابل الدلفين قاروري الأنف", "مقارنة الحيتان المسننة"],
      imageAlt: "حوت عنبر ودلفين قاروري أنف معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "american-alligator-vs-nile-crocodile",
    animalASlug: "american-alligator",
    animalBSlug: "nile-crocodile",
    imageQueries: ["American alligator and Nile crocodile comparison", "Alligator mississippiensis Crocodylus niloticus", "crocodilian comparison"],
    sources: [
      { title: "IUCN Red List assessments, Alligator mississippiensis and Crocodylus niloticus", publisher: "IUCN" },
    ],
    en: {
      title: "American Alligator vs Nile Crocodile", slug: "american-alligator-vs-nile-crocodile",
      summary: "Two of the world's most famous crocodilians from opposite continents — one a broad-snouted American freshwater giant, the other an African apex predator known for taking large prey.",
      keyDifferences:
        "The Nile crocodile is generally the larger of the two by documented weight, reaching up to about 750 kg and 5 metres, while the American alligator reaches about 450 kg and 4.5 metres. The alligator has a broad, U-shaped snout, while the Nile crocodile has a longer, more pointed V-shaped snout. When the jaws are closed, the alligator's upper teeth overlap the lower, hiding them, whereas the crocodile's lower fourth tooth fits into a notch in the upper jaw and remains visible. The alligator is confined to the southeastern United States, while the Nile crocodile ranges across most of sub-Saharan Africa and Madagascar.",
      similarities:
        "Both are large, semi-aquatic ambush predators that lie in wait at the water's edge and seize prey with a powerful bite, and both are important ecosystem engineers that build and maintain wetland habitats and nesting mounds.",
      body:
        "American alligators and Nile crocodiles are often described interchangeably, but they belong to different subfamilies and live on different continents. The alligator is a freshwater specialist of the American Southeast, and its broad snout is built for crushing prey such as turtles and fish, while the Nile crocodile's longer snout reflects its more varied diet of fish, mammals and birds, taken both in water and at the water's edge. Both are ambush predators of enormous patience, lying still for hours before a lightning strike, and both are impressive parents, guarding nests and carrying hatchlings to water. The alligator is classified as Least Concern and recovered strongly after protection, while the Nile crocodile is also Least Concern and remains abundant across much of Africa despite heavy historical hunting.",
      seoTitle: "American Alligator vs Nile Crocodile: Snout and Range",
      seoDescription: "A factual American alligator vs Nile crocodile comparison: broad U-shaped snout versus pointed V-shaped snout — no fabricated winner.",
      keywords: ["american alligator vs nile crocodile", "crocodilian comparison", "alligator crocodile difference"],
      imageAlt: "An American alligator and a Nile crocodile shown side by side",
    },
    ar: {
      title: "التمساح الأمريكي مقابل تمساح النيل", slug: "american-alligator-vs-nile-crocodile",
      summary: "اثنان من أشهر التمساحيات في العالم من قارتين متقابلتين — أحدهما عملاق أمريكي عريض الخطم يعيش في المياه العذبة، والآخر مفترس أفريقي قمّي معروف بأخذه فرائس كبيرة.",
      keyDifferences:
        "تمساح النيل عادة الأكبر بينهما وفق الوزن الموثق، يصل إلى نحو 750 كجم و5 أمتار، بينما يبلغ التمساح الأمريكي نحو 450 كجم و4.5 متر. للتمساح الأمريكي خطم عريض على شكل حرف U، بينما لتمساح النيل خطم أطول أكثر حدّة على شكل حرف V. عندما تُغلق الفكان تتداخل أسنان التمساح الأمريكي العلوية فوق السفلية فتُخفيها، بينما السن السفلية الرابعة لتمساح النيل تنطبق في شقّ بالفك العلوي وتبقى ظاهرة. التمساح الأمريكي منحصر في جنوب شرق الولايات المتحدة، بينما يمتد مدى تمساح النيل عبر معظم أفريقيا جنوب الصحراء ومدغشقر.",
      similarities:
        "كلاهما مفترس كمين كبير شبه مائي ينتظر عند حافة الماء ويمسك فريسته بعضة قوية، وكلاهما مهندسا بيئة مهمان يبنيان ويحافظان على موائل الأراضي الرطبة وأكوام التعشيش.",
      body:
        "يُوصف التمساح الأمريكي وتمساح النيل غالبًا كمترادفين، لكنهما ينتميان إلى فصيلتين فرعيتين مختلفتين ويعيشان في قارتين مختلفتين. التمساح الأمريكي متخصص في المياه العذبة في جنوب شرق أمريكا، وخطمه العريض مبني لسحق فرائس كالسلاحف والأسماك، بينما يعكس خطم تمساح النيل الأطول نظامه الغذائي الأكثر تنوعًا من الأسماك والثدييات والطيور، التي يأخذها في الماء وعند حافة الماء. كلاهما مفترس كمين بصبر هائل، يظل ساكنًا لساعات قبل انقضاض خاطف، وكلاهما أبوان مثيران للإعجاب، يحرسان الأعشاش وينقلان الصغار إلى الماء. التمساح الأمريكي مصنف «أقل خطورة» وقد تعافى بقوة بعد الحماية، بينما تمساح النيل أيضًا «أقل خطورة» ويبقى وفيرًا عبر معظم أفريقيا رغم الصيد التاريخي الكثيف.",
      seoTitle: "التمساح الأمريكي مقابل تمساح النيل: الخطم والمدى",
      seoDescription: "مقارنة واقعية بين التمساح الأمريكي وتمساح النيل: الخطم العريض على شكل U مقابل الحدّي على شكل V — دون فائز مختلق.",
      keywords: ["التمساح الأمريكي مقابل تمساح النيل", "مقارنة التمساحيات"],
      imageAlt: "تمساح أمريكي وتمساح نيل معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "african-buffalo-vs-american-bison",
    animalASlug: "african-buffalo",
    animalBSlug: "american-bison",
    imageQueries: ["African buffalo and American bison comparison", "Syncerus caffer Bison bison", "wild cattle comparison"],
    sources: [
      { title: "IUCN Red List assessments, Syncerus caffer and Bison bison", publisher: "IUCN" },
    ],
    en: {
      title: "African Buffalo vs American Bison", slug: "african-buffalo-vs-american-bison",
      summary: "Two of the largest wild cattle on Earth from Africa and North America — one a dark, thick-horned savannah grazer with an unrivalled reputation for danger, the other a shaggy prairie giant that nearly vanished before being saved by conservation.",
      keyDifferences:
        "The American bison is generally the heavier of the two by documented weight, reaching up to about 1,000 kg, while the African buffalo tops out near 900 kg. The bison has a massive, shaggy mane, a hump over the front shoulders and short, black horns, adapted to cold prairie winters, while the African buffalo has short hair, a broad chest and the famous continuously growing 'boss' of fused horn bases across the top of the skull. The bison is a robust grazer of grasslands and open plains in North America, while the African buffalo lives in savannahs and forests across sub-Saharan Africa, in much larger and more complex herds.",
      similarities:
        "Both are large ruminant grazers that form herds and have long, complicated relationships with humans, both were hunted to near-extinction in the 19th century and later saved by conservation, and both remain symbols of their continents' wild open country.",
      body:
        "The African buffalo and American bison are often called 'buffalo' in different parts of the world, but they are not even closely related as the term suggests: the bison is a relative of cattle, while the African buffalo is a distinct lineage of wild ox. The bison, with its shaggy winter coat and powerful hump, once numbered in the tens of millions across the Great Plains, only to be driven nearly to extinction by commercial hunting before early conservationists saved the survivors. The African buffalo, equally imposing in its own way, never faces cold but has developed one of the fiercest reputations among African game, charging relentlessly when wounded or threatened. Both are keystone grazers that shape grassland ecosystems, and both illustrate how conservation intervention can rescue a species from collapse.",
      seoTitle: "African Buffalo vs American Bison: Two Grassland Giants",
      seoDescription: "A factual African buffalo vs American bison comparison: the feared savannah grazer versus the recovered prairie giant — no fabricated winner.",
      keywords: ["african buffalo vs american bison", "wild cattle comparison", "grassland grazer comparison"],
      imageAlt: "An African buffalo and an American bison shown side by side",
    },
    ar: {
      title: "الجاموس الأفريقي مقابل البيسون الأمريكي", slug: "african-buffalo-vs-american-bison",
      summary: "اثنان من أكبر الأبقار البرية على الأرض من أفريقيا وأمريكا الشمالية — أحدهما رعّاء سافانا داكن ثخين القرون بسمعة لا تضاهى في الخطورة، والآخر عملاق البُراري الأشعث الذي كاد يختفي قبل أن تنقذه جهود الحفظ.",
      keyDifferences:
        "البيسون الأمريكي عادة الأثقل بينهما وفق الوزن الموثق، يصل إلى نحو 1,000 كجم، بينما يبلغ الجاموس الأفريقي نحو 900 كجم. للبيسون لبدة أشعث ضخمة وسنام فوق الكتفين الأماميين وقرون سوداء قصيرة، متكيّف مع شتاءات البُراري الباردة، بينما للجاموس الأفريقي شعر قصير وصدر عريض و«خوذة» شهيرة من قواعد القرون المندمجة سريعة النمو عبر قمة الجمجمة. البيسون رعّاء قوي للأراضي العشبية والسهول المفتوحة في أمريكا الشمالية، بينما يعيش الجاموس الأفريقي في السافانا والغابات عبر أفريقيا جنوب الصحراء، في قطعان أكبر وأكثر تعقيدًا.",
      similarities:
        "كلاهما مجترّ كبير يرعى في قطعان وعلاقته طويلة ومعقدة بالإنسان، وكلاهما صيد حتى شبه الانقراض في القرن التاسع عشر ثم أنقذه الحفظ، وكلاهما يبقى رمزًا للبرية المفتوحة في قارته.",
      body:
        "الجاموس الأفريقي والبيسون الأمريكي يُطلق عليهما غالبًا «البوفالو» في أجزاء مختلفة من العالم، لكنهما ليسا قريبين كما يوحي المصطلح: البيسون قريب للأبقار الداجنة، بينما الجاموس الأفريقي سلالة متميزة من الثور البري. البيسون، بمعطفه الشتوي الأشعث وسنامه القوي، كان يُعدّ بعشرات الملايين عبر السهول العظمى، قبل أن يُدفع إلى شبه الانقراض بفعل الصيد التجاري، ثم أنقذ روّاد الحفظ الأوائل الناجين. الجاموس الأفريقي، المهيب بمقدار متساوٍ بطريقته الخاصة، لا يواجه البرد أبدًا لكنه طوّر واحدة من أشرس السمعة بين طرائد أفريقيا، يهاجم بلا هوادة عند إصابته أو تهديده. كلاهما رعّاء أساسي يشكل النظم البيئية العشبية، وكلاهما يوضح كيف يستطيع تدخل الحفظ إنقاذ نوع من الانهيار.",
      seoTitle: "الجاموس الأفريقي مقابل البيسون الأمريكي: عملاقا الأراضي العشبية",
      seoDescription: "مقارنة واقعية بين الجاموس الأفريقي والبيسون الأمريكي: رعّاء السافانا المخيف مقابل عملاق البُراري المتعافى — دون فائز مختلق.",
      keywords: ["الجاموس الأفريقي مقابل البيسون الأمريكي", "مقارنة الأبقار البرية"],
      imageAlt: "جاموس أفريقي وبيسون أمريكي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "red-fox-vs-arctic-fox",
    animalASlug: "red-fox",
    animalBSlug: "arctic-fox",
    imageQueries: ["red fox and arctic fox comparison", "Vulpes vulpes Vulpes lagopus", "fox species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Vulpes vulpes and Vulpes lagopus", publisher: "IUCN" },
    ],
    en: {
      title: "Red Fox vs Arctic Fox", slug: "red-fox-vs-arctic-fox",
      summary: "Two foxes that are close relatives but adapted to opposite ends of the climate map — one the world's most widespread wild canid, the other a specialist of the frozen Arctic with colour-changing fur.",
      keyDifferences:
        "The red fox is typically the larger of the two, reaching up to about 14 kg and 90 cm in head-body length, while the arctic fox reaches about 9.4 kg and 68 cm. The red fox has a reddish-orange coat, a white-tipped bushy tail and is found on nearly every continent in a huge range of habitats, while the arctic fox has a thick coat that turns white in winter and brown or blue-grey in summer, and lives almost entirely on Arctic tundra and sea ice. The arctic fox has shorter ears and legs and rounder, fur-covered feet suited to snow and extreme cold, while the red fox has longer ears and legs better adapted to varied terrain.",
      similarities:
        "Both are members of the genus Vulpes — the true foxes — and both are opportunistic omnivores with a highly varied diet that changes with the seasons, and both use similar dens and scent-marking to defend small territories.",
      body:
        "The red fox and arctic fox are close relatives within the true fox group, but they have adapted to some of the most different environments on Earth. The red fox is arguably the most successful wild carnivore on the planet, found across Europe, Asia, North America, North Africa and even Australia, where it thrives in everything from forests and farmland to city suburbs. The arctic fox, by contrast, is a cold specialist, its small rounded ears and short muzzle minimising heat loss, and its famous seasonal coat providing camouflage on snow in winter and tundra in summer. Both are clever, adaptable omnivores that cache surplus food, but the arctic fox must also follow polar bears across the sea ice to scavenge in a far more demanding world. Their populations have different fortunes: the red fox is Least Concern and expanding in many places, while the arctic fox is classified as Least Concern globally but is struggling in parts of Scandinavia under pressure from the larger red fox.",
      seoTitle: "Red Fox vs Arctic Fox: The Most Widespread vs The Polar Specialist",
      seoDescription: "A factual red fox vs arctic fox comparison: global generalist versus cold-climate specialist — no fabricated winner.",
      keywords: ["red fox vs arctic fox", "fox comparison", "canid comparison"],
      imageAlt: "A red fox and an arctic fox shown side by side",
    },
    ar: {
      title: "الثعلب الأحمر مقابل الثعلب القطبي", slug: "red-fox-vs-arctic-fox",
      summary: "ثعلبان قريبا قرابة وثيقة لكنهما تكيفا مع طرفي خريطة المناخ المتقابلين — أحدهما أكثر كلبيات البرية انتشارًا في العالم، والآخر متخصص في القطب المتجمد بفراء متغير اللون.",
      keyDifferences:
        "الثعلب الأحمر عادة الأكبر بينهما، يصل إلى نحو 14 كجم و90 سم في طول الرأس-الجسم، بينما يبلغ الثعلب القطبي نحو 9.4 كجم و68 سم. للثعلب الأحمر معطف برتقالي محمر وذيل كثيف أبيض الطرف، يوجد في كل قارة تقريبًا في مدى ضخم من الموائل، بينما الثعلب القطبي له معطف كثيف يتحول إلى الأبيض شتاءً والبني أو الرمادي المزرق صيفًا، ويعيش حصريًا تقريبًا على تندرا القطب الشمالي والجليد البحري. للثعلب القطبي أذنان وأرجل أقصر وأقدام دائرية مغطاة بالفراء مناسبة للثلج والبرد الشديد، بينما للثعلب الأحمر أذنان وأرجل أطول متكيفة مع تضاريس متنوعة.",
      similarities:
        "كلاهما عضو من جنس الثعالب الحقيقية، وكلاهما قارت انتهازي بنظام غذائي شديد التنوع يتغير مع الفصول، وكلاهما يستخدم جحورًا مماثلة ووسمًا بالرائحة للدفاع عن أقاليم صغيرة.",
      body:
        "الثعلب الأحمر والثعلب القطبي قريبان ضمن مجموعة الثعالب الحقيقية، لكنهما تكيفا مع بعض من أكثر بيئات الأرض اختلافًا. الثعلب الأحمر ربما أنجح لاحم بري على الكوكب، يوجد عبر أوروبا وآسيا وأمريكا الشمالية وشمال أفريقيا وحتى أستراليا، حيث يزدهر في كل شيء من الغابات والأراضي الزراعية إلى ضواحي المدن. الثعلب القطبي بالمقابل متخصص برد، أذناه الدائرتان الصغيرتان وخطمه القصير يقللان فقدان الحرارة، ومعطفه الموسمي الشهير يوفر تمويهًا على الثلج شتاءً وعلى التندرا صيفًا. كلاهما قارت ذكي قابل للتكيف يخبئ الغذاء الفائض، لكن الثعلب القطبي يجب أيضًا أن يتبع الدببة القطبية عبر الجليد البحري ليقتحم في عالم أشد إجهادًا بكثير. مصير مجتمعيهما مختلف: الثعلب الأحمر «أقل خطورة» ومتوسع في أماكن كثيرة، بينما الثعلب القطبي مصنف «أقل خطورة» عالميًا لكنه يعاني في أجزاء من إسكندنافيا تحت ضغط الثعلب الأحمر الأكبر.",
      seoTitle: "الثعلب الأحمر مقابل القطبي: الأكثر انتشارًا مقابل متخصص القطب",
      seoDescription: "مقارنة واقعية بين الثعلب الأحمر والقطبي: العمومي العالمي مقابل متخصص المناخ البارد — دون فائز مختلق.",
      keywords: ["الثعلب الأحمر مقابل الثعلب القطبي", "مقارنة الثعالب"],
      imageAlt: "ثعلب أحمر وثعلب قطبي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "coyote-vs-gray-wolf",
    animalASlug: "coyote",
    animalBSlug: "gray-wolf",
    imageQueries: ["coyote and gray wolf comparison", "Canis latrans Canis lupus", "canid size comparison"],
    sources: [
      { title: "IUCN Red List assessments, Canis latrans and Canis lupus", publisher: "IUCN" },
    ],
    en: {
      title: "Coyote vs Gray Wolf", slug: "coyote-vs-gray-wolf",
      summary: "The two most familiar large canids of North America — one a smaller, adaptable opportunist that thrives alongside humans, the other a much larger pack hunter with a complex social structure.",
      keyDifferences:
        "The gray wolf is considerably larger, with a weight range of about 23–60 kg and a body length up to 1.6 metres, while the coyote reaches only about 7–21 kg and 1 metre. The wolf has a broad head, thick neck and legs built for long-distance pursuit and taking down large prey such as elk and moose, while the coyote is sleeker and lighter, adapted for hunting small mammals and scavenging. Wolves hunt cooperatively in tight family packs, while coyotes are flexible, often living alone, in pairs or in small loose groups, and are famous for expanding their range into cities and suburbs.",
      similarities:
        "Both belong to the genus Canis, both are highly intelligent with keen senses of smell and hearing, and both communicate using howls, barks and body language to keep families and packs in contact.",
      body:
        "The coyote and gray wolf are close relatives that share much of their North American range, but they are very different animals. The gray wolf is a formidable pack hunter that was once widespread across the Northern Hemisphere, and its recovery and recolonisation of parts of its former range has been a major conservation story. The coyote is a smaller, more flexible survivor, one of the few large carnivores to have actually expanded its range as human settlement grew, now thriving in grasslands, forests, mountains and many cities. Historically wolves suppressed coyotes in many areas, but as wolf numbers have fluctuated, coyotes have filled the gaps. Both are classified as Least Concern, though wolves remain under pressure in some regions, and the two species can even hybridise where their ranges meet.",
      seoTitle: "Coyote vs Gray Wolf: Pack Hunter vs Urban Survivor",
      seoDescription: "A factual coyote vs gray wolf comparison: giant pack hunter versus smaller adaptable generalist — no fabricated winner.",
      keywords: ["coyote vs gray wolf", "canid comparison", "wolf coyote difference"],
      imageAlt: "A coyote and a gray wolf shown side by side",
    },
    ar: {
      title: "القيوط مقابل الذئب الرمادي", slug: "coyote-vs-gray-wolf",
      summary: "أشهر كلبيين كبيرين في أمريكا الشمالية — أحدهما انتهازي أصغر قابل للتكيف يزدهر بجانب البشر، والآخر صياد قطيع أكبر بكثير ببنية اجتماعية معقدة.",
      keyDifferences:
        "الذئب الرمادي أكبر كثيرًا، بنطاق وزن يبلغ نحو 23–60 كجم وطول جسم يصل إلى 1.6 متر، بينما يصل القيوط إلى نحو 7–21 كجم ومتر واحد. للذئب رأس عريض ورقبة سميكة وأرجل بنيت للمطاردة الطويلة وإسقاط الفرائس الكبيرة كالأيائل والموظ، بينما القيوط أنحف وأخف، متكيّف لصيد الثدييات الصغيرة والقصد. تصطاد الذئاب تعاونيًا في قطعان عائلية متماسكة، بينما القيوط مرن، يعيش غالبًا منفردًا أو أزواجًا أو في مجموعات صغيرة فضفاضة، ومشهور بتوسيع مداه إلى المدن والضواحي.",
      similarities:
        "كلاهما عضو في جنس الكلبيات، وكلاهما ذكي بشدة بحاستي شم وسمع حادتين، وكلاهما يتواصل بالعواء والنباح ولغة الجسد لإبقاء العائلات والقطعان على اتصال.",
      body:
        "القيوط والذئب الرمادي قريبان يشتركان في معظم مداهما في أمريكا الشمالية، لكنهما حيوانان مختلفان جدًا. الذئب الرمادي صياد قطيع هائل كان واسع الانتشار عبر نصف الكرة الشمالي، وكان تعافيه وإعادة استيطانه أجزاء من مداه السابق قصة حفظ كبرى. القيوط ناجٍ أصغر وأكثر مرونة، أحد اللواحم الكبيرة القليلة التي وسّعت مداها فعليًا كلما نما الاستيطان البشري، ويزدهر الآن في الأراضي العشبية والغابات والجبال ومدن كثيرة. تاريخيًا كبحت الذئاب أعداد القيوط في مناطق كثيرة، لكن مع تذبذب أعداد الذئاب ملأ القيوط الفراغات. كلاهما مصنف «أقل خطورة»، رغم بقاء الذئاب تحت ضغط في بعض المناطق، ويمكن للنوعين أن يتهجنا حيث يلتقي مداهما.",
      seoTitle: "القيوط مقابل الذئب الرمادي: صياد القطيع مقابل الناجي الحضري",
      seoDescription: "مقارنة واقعية بين القيوط والذئب الرمادي: صياد القطيع العملاق مقابل العمومي الأصغر القابل للتكيف — دون فائز مختلق.",
      keywords: ["القيوط مقابل الذئب الرمادي", "مقارنة الكلبيات"],
      imageAlt: "قيوط وذئب رمادي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "giant-panda-vs-red-panda",
    animalASlug: "giant-panda",
    animalBSlug: "red-panda",
    imageQueries: ["giant panda and red panda comparison", "Ailuropoda melanoleuca Ailurus fulgens", "panda species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Ailuropoda melanoleuca and Ailurus fulgens", publisher: "IUCN" },
    ],
    en: {
      title: "Giant Panda vs Red Panda", slug: "giant-panda-vs-red-panda",
      summary: "Two bamboo-eating mammals that share the name 'panda' and a taste for shoots — but one is a bear-like giant of the mountains and the other a small, tree-climbing raccoon relative.",
      keyDifferences:
        "The giant panda is a large bear-like mammal reaching up to about 125 kg and 1.9 metres, while the red panda is small, reaching only about 6.2 kg and 64 cm in head-body length. The giant panda is almost exclusively herbivorous, feeding on bamboo shoots and leaves and possessing a modified thumb-like wrist bone for gripping stems, while the red panda eats bamboo too but is more omnivorous, also taking fruit, acorns, birds' eggs and small animals. The giant panda is a powerful, largely terrestrial animal, while the red panda is a superb climber with a ringed, bushy tail used for balance, and is more closely related to raccoons and weasels than to bears.",
      similarities:
        "Both feed primarily on bamboo, both are native to forested mountain regions of Asia — the giant panda in central China, the red panda in the eastern Himalayas and southwestern China — and both are classified as Endangered by the IUCN, threatened by habitat loss and fragmentation.",
      body:
        "Despite their shared name, the giant panda and red panda are only distantly related: the giant panda is a true bear, while the red panda belongs to its own family more closely allied with raccoons and mustelids. Both nevertheless evolved to exploit bamboo, a tough, low-nutrition food that requires enormous volumes of daily eating and a specialised thumb-like structure in each species to grasp the stems. The giant panda's famous black-and-white coat and round face have made it a global conservation icon, and its withdrawal from the Endangered list to Vulnerable in recent years reflects significant protection efforts. The red panda, smaller, shyer and largely nocturnal, is less well known but faces similar pressures from deforestation and poaching, and remains Endangered across its fragmented mountain range.",
      seoTitle: "Giant Panda vs Red Panda: Two Bamboo Eaters Compared",
      seoDescription: "A factual giant panda vs red panda comparison: bear giant versus raccoon relative, both bamboo specialists — no fabricated winner.",
      keywords: ["giant panda vs red panda", "panda comparison", "bamboo eater comparison"],
      imageAlt: "A giant panda and a red panda shown side by side",
    },
    ar: {
      title: "الباندا العملاق مقابل الباندا الأحمر", slug: "giant-panda-vs-red-panda",
      summary: "ثدييان آكلان للخيزران يتشاركان اسم «الباندا» والولع بالبراعم — لكن أحدهما عملاق شبيه بالدببة في الجبال والآخر قريب صغير من الراكون يعيش على الأشجار.",
      keyDifferences:
        "الباندا العملاق ثديي كبير شبيه بالدببة يصل إلى نحو 125 كجم و1.9 متر، بينما الباندا الأحمر صغير، يصل إلى نحو 6.2 كجم و64 سم في طول الرأس-الجسم. الباندا العملاق عاشب حصري تقريبًا، يتغذى على براعم وأوراق الخيزران ويملك عظمة معصم معدّلة شبيهة بالإبهام لإمساك السيقان، بينما الباندا الأحمر يأكل الخيزران أيضًا لكنه أكثر تنوعًا، ويتناول الفاكهة والجوز وبيض الطيور والحيوانات الصغيرة. الباندا العملاق حيوان قوي أرضي في معظمه، بينما الباندا الأحمر متسلق ماهر بذيل كثيف مخطط يستخدمه للتوازن، وهو أقرب قرابة للراكون والقاقم منه للدببة.",
      similarities:
        "كلاهما يتغذى أساسًا على الخيزران، وكلاهما أصيل في مناطق جبلية غابية في آسيا — الباندا العملاق في وسط الصين، والباندا الأحمر في شرق الهيمالايا وجنوب غرب الصين — وكلاهما مصنف «مهددًا بالانقراض» من الاتحاد الدولي لصون الطبيعة، مهددًا بفقدان الموئل وتجزئته.",
      body:
        "رغم اسمهما المشترك، الباندا العملاق والباندا الأحمر قريبان قربًا بعيدًا فقط: الباندا العملاق دب حقيقي، بينما ينتمي الباندا الأحمر إلى فصيلة خاصة به أقرب قرابة للراكون والقاقمّيات. ومع ذلك طوّر كلاهما استغلال الخيزران، طعام صلب قليل التغذية يتطلب كميات هائلة من الأكل اليومي وبنية متخصصة شبيهة بالإبهام في كل نوع للإمساك بالسيقان. معطف الباندا العملاق الشهير الأبيض والأسود ووجهه الدائري جعلاه أيقونة حفظ عالمية، ويعكس نقله من قائمة المهددة إلى «معرض للخطر» في السنوات الأخيرة جهود حماية كبيرة. الباندا الأحمر، الأصغر والأكثر خجلًا والليلي في معظمه، أقل شهرة لكنه يواجه ضغوطًا مماثلة من إزالة الغابات والصيد الجائر، ويبقى «مهددًا بالانقراض» عبر مداه الجبلي المجزأ.",
      seoTitle: "الباندا العملاق مقابل الباندا الأحمر: آكلا خيزران",
      seoDescription: "مقارنة واقعية بين الباندا العملاق والباندا الأحمر: عملاق الدببة مقابل قريب الراكون، كلاهما متخصص في الخيزران — دون فائز مختلق.",
      keywords: ["الباندا العملاق مقابل الباندا الأحمر", "مقارنة الباندات"],
      imageAlt: "باندا عملاق وباندا أحمر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "tasmanian-devil-vs-wombat",
    animalASlug: "tasmanian-devil",
    animalBSlug: "wombat",
    imageQueries: ["Tasmanian devil and wombat comparison", "Sarcophilus harrisii Vombatus ursinus", "Tasmanian marsupial comparison"],
    sources: [
      { title: "IUCN Red List assessments, Sarcophilus harrisii and Vombatus ursinus", publisher: "IUCN" },
    ],
    en: {
      title: "Tasmanian Devil vs Wombat", slug: "tasmanian-devil-vs-wombat",
      summary: "Two iconic marsupials of the Australian island of Tasmania and the mainland — one a famously aggressive scavenger and hunter with a powerful bite, the other a stocky, burrowing grazer armed with a hard rear shield.",
      keyDifferences:
        "The Tasmanian devil is a carnivorous marsupial reaching about 4–12 kg and 65 cm in length, with one of the strongest bites for its size of any mammal, able to crush bone; the wombat is a herbivorous burrower reaching about 20–35 kg and 1.2 metres. The devil lives alone or in loose groups and is primarily a scavenger and opportunistic hunter, while the wombat is a mostly solitary grazer that digs extensive burrow systems. The wombat has a hard, bony plate over its rear that protects it from predators and block their burrow entrances, while the devil has powerful jaws and a piercing scream and is famous for its fierce temper.",
      similarities:
        "Both are marsupials — mammals that rear their young in a pouch — and both are nocturnal and dig or den extensively, the devil in hollows and the wombat in burrows.",
      body:
        "The Tasmanian devil and wombat are both marsupials of icy-tasmanian and mainland ecosystems, but they could hardly be more different in lifestyle. The devil is a bold, sharp-toothed scavenger that once ranged across mainland Australia, and is now famously restricted to Tasmania and best known for its rasping, guttural screams, its powerful bone-crushing bite, and its fierce feeding at carcasses. The wombat, by contrast, is a gentle, slow-moving grazer with strong front claws for digging, rearward-facing pouch (so it doesn't fill with dirt while burrowing) and a famously tough rear end used to block predators in narrow tunnels. The devil is classified as Endangered, devastated by the contagious facial tumour disease that has struck its population, while the wombat is Least Concern and widespread, though the endangered northern hairy-nosed wombat is a rare exception.",
      seoTitle: "Tasmanian Devil vs Wombat: Aggressive Scavenger vs Burrowing Grazer",
      seoDescription: "A factual Tasmanian devil vs wombat comparison: bone-crushing scavenger versus armoured burrowing grazer — no fabricated winner.",
      keywords: ["tasmanian devil vs wombat", "tasmanian marsupial comparison", "australian marsupial comparison"],
      imageAlt: "A Tasmanian devil and a wombat shown side by side",
    },
    ar: {
      title: "الشيطان التسماني مقابل الومبت", slug: "tasmanian-devil-vs-wombat",
      summary: "جرابيان أيقونيان من جزيرة تسمانيا الأسترالية والبر الرئيسي — أحدهما قمّام وصياد عدواني مشهور بعضة قوية، والآخر رعّاء حافر مكتنز مدرّع بمؤخرة صلبة.",
      keyDifferences:
        "الشيطان التسماني جرابي لاحم يصل إلى نحو 4–12 كجم و65 سم، بإحدى أقوى العضات بالنسبة لحجمه بين أي ثديي، قادر على سحق العظم؛ الومبت حافر عاشب يصل إلى نحو 20–35 كجم و1.2 متر. يعيش الشيطان منفردًا أو في مجموعات فضفاضة وهو قمّام وصياد انتهازي في معظمه، بينما الومبت رعّاء شبه انفرادي يحفر أنظمة جحور واسعة. للومبت صفيحة عظمية صلبة فوق مؤخرته تحميه من المفترسات وتسد مداخل جحوره، بينما للشيطان فكان قويان وصرخة خارقة ومشهور بمزاجه الشرس.",
      similarities:
        "كلاهما جرابي — ثديي يربي صغاره في جراب — وكلاهما ليلي ويحفر أو يأوي بكثرة، الشيطان في تجاويف والومبت في جحور.",
      body:
        "الشيطان التسماني والومبت كلاهما جرابي في نُظُم تسمانيا والبر الرئيسي البيئية، لكنهما لا يمكن أن يكونا مختلفين أكثر في أسلوب الحياة. الشيطان قمّام جريء حاد الأسنان كان يجوب البر الرئيسي الأسترالي ذات يوم، وهو اليوم منحصر بشكل شهير في تسمانيا وأشهر بصرخاته الخشنة الأجشّة، وعضته الساحقة للعظم، وتناوشه الشرس على الجيف. الومبت بالمقابل رعّاء وديع بطيء الحركة بمخالب أمامية قوية للحفر، وجراب متجه للخلف (كي لا يمتلئ بالتراب أثناء الحفر)، ومؤخرة صلبة مشهورة تُستخدم لسد الجحور الضيقة أمام المفترسات. الشيطان مصنف «مهددًا بالانقراض»، أهلكه مرض الورم الوجهي المعدي الذي ضرب مجتمعه، بينما الومبت «أقل خطورة» وواسع الانتشار، وإن كان الومبت الشمالي الأشعث المهدد استثناءً نادرًا.",
      seoTitle: "الشيطان التسماني مقابل الومبت: القمّام العدواني مقابل الرعّاء الحافر",
      seoDescription: "مقارنة واقعية بين الشيطان التسماني والومبت: قمّام ساحق للعظم مقابل رعّاء حافر مدرّع — دون فائز مختلق.",
      keywords: ["الشيطان التسماني مقابل الومبت", "مقارنة جرابيات تسمانيا"],
      imageAlt: "شيطان تسماني وومبت معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "emperor-penguin-vs-king-penguin",
    animalASlug: "emperor-penguin",
    animalBSlug: "king-penguin",
    imageQueries: ["emperor penguin and king penguin comparison", "Aptenodytes forsteri Aptenodytes patagonicus", "penguin species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Aptenodytes forsteri and Aptenodytes patagonicus", publisher: "IUCN" },
    ],
    en: {
      title: "Emperor Penguin vs King Penguin", slug: "emperor-penguin-vs-king-penguin",
      summary: "The two largest living penguins, close relatives of the Antarctic and sub-Antarctic — one the tallest and heaviest, breeding on the sea ice in the dead of the Antarctic winter, the other a slightly smaller island breeder.",
      keyDifferences:
        "The emperor penguin is the largest living penguin, standing about 130 cm tall and weighing 22–45 kg, breeding on Antarctic sea ice during the harsh winter; the king penguin is the second-largest, standing about 100 cm and weighing 9–18 kg, breeding on sub-Antarctic islands. The emperor penguin lays its single egg in winter and the male incubates it for about two months on his feet under a brood pouch while fasting in the extreme cold; the king penguin lays its egg in spring and both parents share incubation. The emperor has a black-and-white body with large yellow-to-orange ear patches, while the king has much brighter, larger orange ear patches and a more colourful neck.",
      similarities:
        "Both are the two largest penguins and both belong to the same genus, Aphtenodytes; both incubate their single egg on top of the feet beneath a warm brood pouch and never let it touch the ice or ground.",
      body:
        "The emperor and king penguins are the two giants of the penguin world and the only two members of their genus, yet they face very different worlds. The emperor is the only animal to breed during the Antarctic winter, with males enduring months of fasting, howling winds and temperatures below −40°C while incubating the egg on their feet. The king penguin, breeding on the relatively milder sub-Antarctic islands, does not face such extremes but still balances its single egg on its feet, and its chick takes up to 16 months to fledge, one of the longest juvenile periods of any bird. Both feed primarily on fish and squid caught on deep dives. Their conservation status differs, with the emperor classified as Near Threatened and the king as Least Concern, but both face pressure from climate change and shifting ocean food webs.",
      seoTitle: "Emperor Penguin vs King Penguin: Two Antarctic Giants",
      seoDescription: "A factual emperor penguin vs king penguin comparison: ice-breeding giant versus island-breeding giant — no fabricated winner.",
      keywords: ["emperor penguin vs king penguin", "penguin comparison", "apterodytes comparison"],
      imageAlt: "An emperor penguin and a king penguin shown side by side",
    },
    ar: {
      title: "بطريق الإمبراطور مقابل بطريق الملك", slug: "emperor-penguin-vs-king-penguin",
      summary: "أكبر بطريقين حيين، قريبا قرابة وثيقة من القطب الجنوبي وشبه القطب الجنوبي — أحدهما الأطول والأثقل، يتكاثر على الجليد البحري في عزّ شتاء القطب الجنوبي، والآخر متكاثر على الجزر الأصغر قليلًا.",
      keyDifferences:
        "بطريق الإمبراطور أكبر بطريق حي، يبلغ نحو 130 سم ويزن 22–45 كجم، يتكاثر على جليد القطب الجنوبي البحري خلال الشتاء القاسي؛ بطريق الملك الثاني في الحجم، يبلغ نحو 100 سم ويزن 9–18 كجم، يتكاثر على جزر شبه القطب الجنوبي. يضع بطريق الإمبراطور بيضته الوحيدة شتاءً ويحتضنها الذكر نحو شهرين على قدميه تحت طية حاضنة وهو صائم في البرد الشديد؛ يضع بطريق الملك بيضته ربيعًا ويتشارك الوالدان الحضانة. للإمبراطور جسم أبيض وأسود مع بقع أذن كبيرة صفراء إلى برتقالية، بينما للملك بقع أذن برتقالية أكبر وأكثر سطوعًا ورقبة أكثر تلوّنًا.",
      similarities:
        "كلاهما أكبر بطريقين وكلاهما ينتمي إلى الجنس نفسه، وكلاهما يحتضن بيضته الوحيدة فوق قدميه تحت طية حاضنة دافئة ولا يتركها تلمس الجليد أو الأرض أبدًا.",
      body:
        "بطريقا الإمبراطور والملك عملاقا عالم البطاريق والعضوان الوحيدان في جنسهما، ومع ذلك يواجهان عالمين مختلفين جدًا. الإمبراطور الحيوان الوحيد الذي يتكاثر خلال شتاء القطب الجنوبي، يتحمل الذكور أشهرًا من الصيام والرياح العاتية ودرجات حرارة دون −40 درجة مئوية وهم يحتضنون البيضة على أقدامهم. بطريق الملك، المتكاثر على جزر شبه القطب الجنوبي الأكثر اعتدالًا نسبيًا، لا يواجه تلك الأقسى لكنه ما زال يوازن بيضته الوحيدة على قدميه، وفرخه يستغرق حتى 16 شهرًا ليُكمّل ريشه، من أطول فترات الصغار عند أي طائر. يتغذى كلاهما أساسًا على الأسماك والحبار التي يصطادها في غوصات عميقة. تختلف حالتهما في الحفظ، فالإمبراطور مصنف «قريب من التهديد» والملك «أقل خطورة»، لكن كليهما يواجه ضغطًا من تغير المناخ وتحول السلاسل الغذائية المحيطية.",
      seoTitle: "بطريق الإمبراطور مقابل بطريق الملك: عملاقا القطب الجنوبي",
      seoDescription: "مقارنة واقعية بين بطريق الإمبراطور وبطريق الملك: عملاق متكاثر على الجليد مقابل عملاق متكاثر على الجزر — دون فائز مختلق.",
      keywords: ["بطريق الإمبراطور مقابل بطريق الملك", "مقارنة البطاريق"],
      imageAlt: "بطريق إمبراطور وبطريق ملك معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "african-penguin-vs-atlantic-puffin",
    animalASlug: "african-penguin",
    animalBSlug: "atlantic-puffin",
    imageQueries: ["African penguin and Atlantic puffin comparison", "Spheniscus demersus Fratercula arctica", "seabird comparison"],
    sources: [
      { title: "IUCN Red List assessments, Spheniscus demersus and Fratercula arctica", publisher: "IUCN" },
    ],
    en: {
      title: "African Penguin vs Atlantic Puffin", slug: "african-penguin-vs-atlantic-puffin",
      summary: "Two of the world's most distinctive black-and-white seabirds from opposite hemispheres — one a flightless warm-water penguin, the other a flying, cliff-nesting auk with a brightly coloured bill.",
      keyDifferences:
        "The African penguin is a flightless bird of about 2–4 kg and 60–70 cm, living on the coasts of southern Africa and breeding in burrows and under bushes; the Atlantic puffin is a small flying seabird of about 0.4–0.69 kg and 26–36 cm, nesting in burrows on North Atlantic cliffs. The African penguin cannot fly and uses its wings to swim underwater; the puffin is an excellent flyer and swimmer, and breeds in huge colonies on exposed sea-cliffs and islands. The puffin has a striking, brightly coloured, triangular bill that is most vivid in the breeding season, while the penguin has a black-and-white bicoloured face and a black band across its chest.",
      similarities:
        "Both are black and white, social seabirds that nest in burrows and raise a single chick, and both feed primarily on small fish such as sandeels and anchovies caught by diving from the sea surface.",
      body:
        "The African penguin and Atlantic puffin are both beautifully marked black-and-white seabirds, but they belong to very different worlds. The African penguin is the only penguin breeding in Africa, and like all penguins it has traded flight for swimming, using its stiff flippers to 'fly' through the water after fish and squid off the coasts of South Africa and Namibia. The Atlantic puffin, in contrast, is a true flying seabird of the North Atlantic's cold waters, able to both fly powerfully and swim and dive using its wings, and famous for carrying many fish crosswise in its bill at once. Both species nest colonially in burrows and both have seen serious population declines, with the African penguin now classified as Endangered — threatened by oil spills, overfishing and disturbance — and the Atlantic puffin as Vulnerable, threatened by shifts in its prey and changing sea temperatures.",
      seoTitle: "African Penguin vs Atlantic Puffin: Flightless vs Flying Seabird",
      seoDescription: "A factual African penguin vs Atlantic puffin comparison: warm-water flightless diver versus cold-water flying auk — no fabricated winner.",
      keywords: ["african penguin vs atlantic puffin", "seabird comparison", "penguin puffin comparison"],
      imageAlt: "An African penguin and an Atlantic puffin shown side by side",
    },
    ar: {
      title: "بطريق أفريقيا مقابل البفن الأطلسي", slug: "african-penguin-vs-atlantic-puffin",
      summary: "اثنان من أكثر طيور البحر تميزًا بالأبيض والأسود من نصفي الكرة المتقابلين — أحدهما بطريق بلا طيران في مياه دافئة، والآخر أوك طائر يعشش على المنحدرات بمنقار زاهي اللون.",
      keyDifferences:
        "بطريق أفريقيا طائر بلا طيران يزن نحو 2–4 كجم و60–70 سم، يعيش على سواحل جنوب أفريقيا ويتكاثر في جحور وتحت الشجيرات؛ البفن الأطلسي طائر بحري صغير طائر يزن نحو 0.4–0.69 كجم و26–36 سم، يعشش في جحور على منحدرات شمال الأطلسي. بطريق أفريقيا لا يستطيع الطيران ويستخدم جناحيه للسباحة تحت الماء؛ البفن طيّار وسبّاح ممتاز، ويتكاثر في مستعمرات ضخمة على المنحدرات البحرية المكشوفة والجزر. للبفن منقار مثلثي زاهي متعدد الألوان يبلغ أوج سطوعه في موسم التكاثر، بينما للبطريق وجه ثنائي اللون أبيض وأسود وشريط أسود عبر صدره.",
      similarities:
        "كلاهما طير بحري أبيض وأسود اجتماعي يعشش في جحور ويربي فرخًا واحدًا، وكلاهما يتغذى أساسًا على الأسماك الصغيرة كالأنشوجة وسمك الرمال التي يصطادها بالغوص من سطح البحر.",
      body:
        "بطريق أفريقيا والبفن الأطلسي كلاهما طير بحري أبيض وأسود جميلا العلامات، لكنهما ينتميان إلى عالمين مختلفين جدًا. بطريق أفريقيا البطريق الوحيد الذي يتكاثر في أفريقيا، ومثل كل البطاريق مقايض الطيران بالسباحة، يستخدم زعانفه الصلبة «للطيران» في الماء في أثر الأسماك والحبار قبالة سواحل جنوب أفريقيا وناميبيا. البفن الأطلسي بالمقابل طير بحري طائر حقيقي في المياه الباردة لشمال الأطلسي، قادر على الطيران بقوة والسباحة والغوص بجناحيه، ومشهور بحمله أسماكًا كثيرة عرضيًا في منقاره في وقت واحد. كلا النوعين يعشش استعماريًا في جحور وكلا النوعين شهد انحدارات سكانية خطيرة، إذ صُنف بطريق أفريقيا الآن «مهددًا بالانقراض» — مهددًا بتسربات النفط والصيد الجائر والإزعاج — والبفن الأطلسي «معرضًا للخطر»، مهددًا بتحول فريسته وتغير درجات حرارة البحر.",
      seoTitle: "بطريق أفريقيا مقابل البفن الأطلسي: بلا طيران مقابل طائر",
      seoDescription: "مقارنة واقعية بين بطريق أفريقيا والبفن الأطلسي: الغاطس بلا طيران في المياه الدافئة مقابل الأوك الطائر في المياه الباردة — دون فائز مختلق.",
      keywords: ["بطريق أفريقيا مقابل البفن الأطلسي", "مقارنة طيور البحر"],
      imageAlt: "بطريق أفريقي وبفن أطلسي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "peregrine-falcon-vs-osprey",
    animalASlug: "peregrine-falcon",
    animalBSlug: "osprey",
    imageQueries: ["peregrine falcon and osprey comparison", "Falco peregrinus Pandion haliaetus", "raptor comparison"],
    sources: [
      { title: "IUCN Red List assessments, Falco peregrinus and Pandion haliaetus", publisher: "IUCN" },
    ],
    en: {
      title: "Peregrine Falcon vs Osprey", slug: "peregrine-falcon-vs-osprey",
      summary: "Two world-class avian hunters with completely different specialities — the peregrine, the fastest animal on Earth, that strikes birds in mid-air, and the osprey, a master fisher that plunges feet-first into water.",
      keyDifferences:
        "The osprey is generally the larger of the two, weighing about 1.2–2 kg with a wingspan up to about 1.8 metres, while the peregrine falcon weighs about 0.33–1.5 kg. The peregrine is renowned as the fastest animal on Earth, reaching more than 300 km/h in a stoop (diving) to knock birds out of the air, while the osprey has long, angled wings and catches fish by hovering and plunging talons-first into the water. The osprey has reversible outer toes and spiny foot pads for gripping fish, while the peregrine has long, pointed wings and sharp talons for striking and grasping birds.",
      similarities:
        "Both are powerful birds of prey found worldwide on nearly every continent, both feed almost exclusively on animals, and both suffered dramatic declines from the pesticide DDT before recovering strongly after legal protection.",
      body:
        "The peregrine falcon and osprey are two of the world's most celebrated birds of prey, but they have specialised in entirely different ways of making a living. The peregrine hunts almost entirely in the air, using an astonishing high-speed dive — the fastest recorded for any animal — to strike birds in flight with a hooked claw before they can react. The osprey, sometimes called the fish hawk, has reversed its approach: it flies high above lakes, rivers and coasts, hovers, then plunges feet-first into the water to spear a fish with its powerful, spiny-taloned feet, before flying off carrying its catch head-first. Both species are among the most widely distributed raptors, and both are notable conservation successes, having rebounded from the brink after DDT was banned, with the peregrine now Least Concern and the osprey Least Concern across much of its range.",
      seoTitle: "Peregrine Falcon vs Osprey: Diving Predator vs Fishing Hawk",
      seoDescription: "A factual peregrine falcon vs osprey comparison: the fastest animal versus a specialised fisher — no fabricated winner.",
      keywords: ["peregrine falcon vs osprey", "raptor comparison", "bird of prey comparison"],
      imageAlt: "A peregrine falcon and an osprey shown side by side",
    },
    ar: {
      title: "الشاهين مقابل العقاب النساري", slug: "peregrine-falcon-vs-osprey",
      summary: "صيّادا طير جويان عالميان بتخصصين مختلفين تمامًا — الشاهين، أسرع حيوان على الأرض، يضرب الطيور في الجو، والعقاب النساري، صياد أسماك ماهر ينقض بأقدامه في الماء.",
      keyDifferences:
        "العقاب النساري عادة الأكبر بينهما، يزن نحو 1.2–2 كجم بجناح يصل إلى نحو 1.8 متر، بينما يزن الشاهين نحو 0.33–1.5 كجم. الشاهين مشهور كأسرع حيوان على الأرض، يتجاوز 300 كم/س في الانقضاض لإسقاط الطيور من الجو، بينما للعقاب النساري أجنحة طويلة مائلة ويصطاد الأسماك بالتحليق ثم الانقضاض بمخالبه أولًا في الماء. للعقاب النساري إصبعان خارجيان قابلان للانعكاس ووسائد قدم شوكية لإمساك الأسماك، بينما للشاهين أجنحة طويلة مدببة ومخالب حادة لضرب وقبض الطيور.",
      similarities:
        "كلاهما طير جارح قوي يوجد في كل قارة تقريبًا حول العالم، وكلاهما يتغذى حصريًا تقريبًا على الحيوانات، وكلاهما شهد انحدارات مدمرة من مبيد الدي دي تي قبل أن يتعافى بقوة بعد الحماية القانونية.",
      body:
        "الشاهين والعقاب النساري من أشهر طيور الجارحة في العالم، لكنهما تخصصا في طريقتين مختلفتين تمامًا لكسب العيش. يصطاد الشاهين في الجو حصريًا تقريبًا، مستخدمًا انقضاضه عالي السرعة المذهل — الأسرع المسجل لأي حيوان — ليضرب الطيور في الطيران بمخلب معقوف قبل أن تتمكن من التفاعل. العقاب النساري، المسمى أحيانًا صقر السمك، عكس نهجه: يحلق عاليًا فوق البحيرات والأنهار والسواحل، يطفو، ثم ينقض بأقدامه أولًا في الماء لينغرس سمكة بأقدامه القوية الشوكية، قبل أن يطير حاملًا صيده باتجاه الرأس أولًا. كلا النوعين من أكثر الجوارح انتشارًا، وكلا النوعين نجاحا حفظي بارز، إذ انتعشا من حافة الانقراض بعد حظر الدي دي تي، مع الشاهين الآن «أقل خطورة» والعقاب النساري «أقل خطورة» عبر معظم مداه.",
      seoTitle: "الشاهين مقابل العقاب النساري: مفترس الغطس مقابل صقر الصيد",
      seoDescription: "مقارنة واقعية بين الشاهين والعقاب النساري: أسرع حيوان مقابل صياد أسماك متخصص — دون فائز مختلق.",
      keywords: ["الشاهين مقابل العقاب النساري", "مقارنة الجوارح"],
      imageAlt: "شاهين وعقاب نساري معروضان جنبًا إلى جنب",
    },
  },

// ===========================================================================
  {
    slug: "black-mamba-vs-western-diamondback-rattlesnake",
    animalASlug: "black-mamba",
    animalBSlug: "western-diamondback-rattlesnake",
    imageQueries: ["black mamba and western diamondback rattlesnake comparison", "Dendroaspis polylepis Crotalus atrox", "venomous snake comparison"],
    sources: [
      { title: "IUCN Red List assessments, Dendroaspis polylepis and Crotalus atrox", publisher: "IUCN" },
    ],
    en: {
      title: "Black Mamba vs Western Diamondback Rattlesnake", slug: "black-mamba-vs-western-diamondback-rattlesnake",
      summary: "Two famous venomous snakes from Africa and North America — the black mamba, Africa's longest venomous snake and one of the fastest, and the rattlesnake, a heavy-bodied pit viper with a rattling warning tail.",
      keyDifferences:
        "The black mamba is Africa's longest venomous snake, exceeding 4 metres in exceptional cases, with a weight of about 1–1.6 kg, while the western diamondback rattlesnake is a shorter, much heavier pit viper reaching about 6.7 kg and up to 2.3 metres. The mamba's venom is a potent neurotoxin that attacks the nervous system, while the rattlesnake's is primarily hemotoxic, damaging blood and tissue. The mamba is agile, fast and largely arboreal, retreating into trees, while the rattlesnake is slow-moving, terrestrial and famous for the keratin rattle on its tail that it vibrates as a warning. The mamba is not venomous in the viper sense of hinged long fangs, but has short fixed fangs; the rattlesnake has long, hinged, retractable fangs.",
      similarities:
        "Both are highly venomous snakes whose bites can be lethal to humans without prompt treatment, both are found mainly in warm, dry or open habitats, and both are capable of striking with speed and accuracy when threatened.",
      body:
        "The black mamba and western diamondback rattlesnake are both instantly recognisable venomous snakes, but they are built for very different lives. The black mamba, despite its name, is grey or brown, gaining its name from the black inside of its mouth, which it shows when it rears and flattens its neck in defence; it is one of the fastest and most agile snakes, moving quickly across open ground and up into trees. The western diamondback is a heavy-bodied sit-and-wait hunter that relies on camouflage and its rattle, which it sounds to warn away threats before it strikes. Both deliver dangerous bites, and both are medically significant, though their venoms act in different ways. Both are classified as Least Concern, still widespread and abundant, though the mamba is a protected species in parts of Africa.",
      seoTitle: "Black Mamba vs Diamondback Rattlesnake: Speed vs Warning",
      seoDescription: "A factual black mamba vs western diamondback rattlesnake comparison: fast neurotoxic hunter versus heavy hemotoxic pit viper — no fabricated winner.",
      keywords: ["black mamba vs rattlesnake", "venomous snake comparison", "snake venom comparison"],
      imageAlt: "A black mamba and a western diamondback rattlesnake shown side by side",
    },
    ar: {
      title: "المامبا السوداء مقابل الأفعى المجلجلة الغربية", slug: "black-mamba-vs-western-diamondback-rattlesnake",
      summary: "ثعبانان سامان شهيران من أفريقيا وأمريكا الشمالية — المامبا السوداء أطول ثعبان سام في أفريقيا وأحد أسرعها، والأفعى المجلجلة أفعى حفريّة ثقيلة الجسم بذيل جلجلة تحذيري.",
      keyDifferences:
        "المامبا السوداء أطول ثعبان سام في أفريقيا، يتجاوز 4 أمتار في حالات استثنائية، بوزن نحو 1–1.6 كجم، بينما الأفعى المجلجلة الغربية أفعى حفرية أقصر وأثقل بكثير تصل إلى نحو 6.7 كجم و2.3 متر. سم المامبا عصبي قوي يهاجم الجهاز العصبي، بينما سم المجلجلة نزفي في المقام الأول يدمر الدم والأنسجة. المامبا رشيقة سريعة وشبه شجرية، تنسحب إلى الأشجار، بينما المجلجلة بطيئة الحركة أرضية ومشهورة بذيلها الجلجلي الكيراتيني الذي تهتزه كتحذير. المامبا ليست سامة بالنمط الحفري ذي الأنياب الطويلة المفصلية، بل لها أنياب قصيرة ثابتة؛ للمجلجلة أنياب طويلة مفصلية قابلة للطيّ.",
      similarities:
        "كلاهما ثعبان شديد السمية قد تكون لدغته قاتلة للبشر دون علاج سريع، وكلاهما يوجد أساسًا في موائل دافئة جافة أو مفتوحة، وكلاهما قادر على الضرب بسرعة ودقة عند التهديد.",
      body:
        "المامبا السوداء والأفعى المجلجلة الغربية كلاهما ثعبان سام فوري التمييز، لكنهما مبنيان لحياتين مختلفتين جدًا. المامبا السوداء رغم اسمها رمادية أو بنية، اكتسبت اسمها من سواد داخل فمها الذي تُظهره عند الانتصاب وتسطيح رقبتها دفاعًا؛ وهي من أسرع وأرشق الثعابين، تتحرك بسرعة عبر الأرض المفتوحة وحتى في الأشجار. المجلجلة الغربية صيّاد ثقيل الجسم ينتظر بلا حراك ويعتمد على التمويه وجلجلة ذيله التي يصدرها لتحذير التهديدات قبل ضربها. كلاهما يوجه لدغات خطيرة، وكلاهما ذو أهمية طبية، وإن كانت سمومهما تعمل بطرق مختلفة. كلاهما مصنف «أقل خطورة»، ما زال واسع الانتشار وفيرًا، رغم أن المامبا نوع محمي في أجزاء من أفريقيا.",
      seoTitle: "المامبا السوداء مقابل المجلجلة الغربية: السرعة مقابل التحذير",
      seoDescription: "مقارنة واقعية بين المامبا السوداء والأفعى المجلجلة الغربية: صيّاد عصبي سريع مقابل أفعى حفرية نزفية ثقيلة — دون فائز مختلق.",
      keywords: ["المامبا السوداء مقابل الأفعى المجلجلة", "مقارنة الثعابين السامة"],
      imageAlt: "مامبا سوداء وأفعى مجلجلة غربية معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "indian-cobra-vs-king-cobra",
    animalASlug: "indian-cobra",
    animalBSlug: "king-cobra",
    imageQueries: ["Indian cobra and king cobra comparison", "Naja naja Ophiophagus hannah", "cobra comparison"],
    sources: [
      { title: "IUCN Red List assessments, Naja naja and Ophiophagus hannah", publisher: "IUCN" },
    ],
    en: {
      title: "Indian Cobra vs King Cobra", slug: "indian-cobra-vs-king-cobra",
      summary: "Two of Asia's most famous snakes, both cobras in the popular sense — one the widespread hooded symbol of India with a true cytotoxic venom, the other the world's longest venomous snake and a snake-eating specialist.",
      keyDifferences:
        "The king cobra is the world's longest venomous snake, reaching up to about 5.85 metres and 9 kg, while the Indian cobra (spectacled cobra) is much smaller, reaching about 2.2 metres and a few kilograms. The king cobra is largely a snake-eater, feeding almost exclusively on other snakes, while the Indian cobra eats small mammals, amphibians, birds and other animals. The Indian cobra's venom is primarily cytotoxic, causing tissue damage at the bite site, while the king cobra's venom is primarily neurotoxic, attacking the nervous system. The Indian cobra famously spreads a hood and hisses, while the king cobra is also notable for rearing up high and producing a deep, growl-like hiss.",
      similarities:
        "Both are cobras that raise the front of the body and spread a hood as a threat display, both are found across parts of southern and Southeast Asia, and both are medically significant venomous snakes responsible for bites in their regions.",
      body:
        "The Indian cobra and king cobra are both cobras in the loose sense, but they belong to very different groups: the Indian cobra is a true cobra of the genus Naja, while the king cobra is the only member of its own genus, Ophiophagus, whose scientific name means 'snake-eater'. The Indian cobra is the most culturally iconic snake of the subcontinent, its hooded image used by snake charmers, and its cytotoxic venom can cause severe local tissue damage and, untreated, death. The king cobra, by contrast, is a specialist hunter of other snakes, which may explain why its venom is a potent neurotoxin; it is shy and generally avoids humans but when threatened rears to a striking height and can deliver a rapid, powerful bite. Both are protected in parts of their range, and both remain widespread, with the Indian cobra classified as Not Evaluated by the IUCN and the king cobra as Vulnerable.",
      seoTitle: "Indian Cobra vs King Cobra: Hooded Icon vs Snake-Eater",
      seoDescription: "A factual Indian cobra vs king cobra comparison: cytotoxic true cobra versus neurotoxic snake-eating giant — no fabricated winner.",
      keywords: ["indian cobra vs king cobra", "cobra comparison", "snake comparison southern asia"],
      imageAlt: "An Indian cobra and a king cobra shown side by side",
    },
    ar: {
      title: "الكوبرا الهندية مقابل الكوبرا الملكية", slug: "indian-cobra-vs-king-cobra",
      summary: "اثنتان من أشهر ثعابين آسيا، كلتاهما كوبرا بالمعنى الشعبي — إحداهما أيقونة الهند الواسعة بغطائها وسمها الخلوي الحقيقي، والأخرى أطول ثعبان سام في العالم ومتخصص في أكل الثعابين.",
      keyDifferences:
        "الكوبرا الملكية أطول ثعبان سام في العالم، تصل إلى نحو 5.85 متر و9 كجم، بينما الكوبرا الهندية (ذات النظارة) أصغر بكثير، تصل إلى نحو 2.2 متر وبضعة كيلوغرامات. الكوبرا الملكية آكلة ثعابين في معظمها، تتغذى حصريًا تقريبًا على ثعابين أخرى، بينما تأكل الكوبرا الهندية الثدييات الصغيرة والبرمائيات والطيور والحيوانات الأخرى. سم الكوبرا الهندية خلوي في المقام الأول، يسبب تلفًا في الأنسجة في موضع العضة، بينما سم الكوبرا الملكية عصبي في المقام الأول يهاجم الجهاز العصبي. الكوبرا الهندية تشتهر ببسط غطائها والهسهسة، بينما الكوبرا الملكية معروفة أيضًا بانتصابها عاليًا وإصدار هسهسة عميقة شبيهة بالزمجرة.",
      similarities:
        "كلتاهما كوبرا ترفع الجزء الأمامي من جسمها وتبسط غطاءً كعرض تهديد، وكلتاهما توجدان عبر أجزاء من جنوب وجنوب شرق آسيا، وكلتاهما ثعبان سام ذو أهمية طبية مسؤولة عن لدغات في منطقتيهما.",
      body:
        "الكوبرا الهندية والملكية كلتاهما كوبرا بالمعنى الفضفاض، لكنهما تنتميان إلى مجموعتين مختلفتين جدًا: الكوبرا الهندية كوبرا حقيقية من جنس النجا، بينما الكوبرا الملكية العضو الوحيد في جنسها الخاص، واسمها العلمي يعني «آكل الثعابين». الكوبرا الهندية أكثر ثعبان يمثل الثقافة في شبه القارة، صورتها بغطائها يستخدمها مشعوذو الثعابين، وسمها الخلوي قد يسبب تلفًا شديدًا في الأنسجة محليًا و، إن لم يُعالج، الموت. الكوبرا الملكية بالمقابل صيّاد متخصص لثعابين أخرى، وهو ما قد يفسر كون سمها عصبيًا قويًا؛ وهي خجولة تتجنب البشر عمومًا لكنها عند التهديد تنتصب إلى ارتفاع ضربة ويمكن أن توجه لدغة سريعة قوية. كلتاهما محمية في أجزاء من مداهما، وكلتاهما ما زالتا واسعتي الانتشار، مع الكوبرا الهندية مصنفة «غير مقيمة» من الاتحاد الدولي لصون الطبيعة والملكية «معرضة للخطر».",
      seoTitle: "الكوبرا الهندية مقابل الملكية: أيقونة الغطاء مقابل آكلة الثعابين",
      seoDescription: "مقارنة واقعية بين الكوبرا الهندية والملكية: الكوبرا الخلوية الحقيقية مقابل العملاق العصبي الآكل للثعابين — دون فائز مختلق.",
      keywords: ["الكوبرا الهندية مقابل الملكية", "مقارنة الكوبرا"],
      imageAlt: "كوبرا هندية وكوبرا ملكية معروضتان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "loggerhead-sea-turtle-vs-green-sea-turtle",
    animalASlug: "loggerhead-sea-turtle",
    animalBSlug: "green-sea-turtle",
    imageQueries: ["loggerhead and green sea turtle comparison", "Caretta caretta Chelonia mydas", "sea turtle comparison"],
    sources: [
      { title: "IUCN Red List assessments, Caretta caretta and Chelonia mydas", publisher: "IUCN" },
    ],
    en: {
      title: "Loggerhead vs Green Sea Turtle", slug: "loggerhead-sea-turtle-vs-green-sea-turtle",
      summary: "Two of the most widespread sea turtles, often sharing the same warm oceans — one a powerful mollusc-eating carnivore with a huge head and jaw, the other the only largely herbivorous sea turtle that grazes on seagrass.",
      keyDifferences:
        "The loggerhead sea turtle, named for its large head, is a marine carnivore that feeds on hard-shelled prey such as crabs, molluscs and sea urchins, crushing them with powerful jaws, and weighs up to about 200 kg. The green sea turtle is a largely herbivorous species that grazes on seagrass and algae, with a more rounded snout, and weighs up to about 190 kg. The loggerhead has a reddish-brown carapace and a wider head, while the green turtle has a smoother, darker, more heart-shaped shell. Both migrate vast distances, but the green turtle makes some of the longest migrations of any marine animal.",
      similarities:
        "Both are large, long-lived sea turtles found in warm and temperate oceans around the world, both nest on sandy beaches and their hatchlings face a perilous journey to the sea, and both are classified as threatened, facing threats from bycatch, habitat loss, pollution and climate change.",
      body:
        "Loggerhead and green sea turtles share many beaches and oceans, but they occupy very different roles in the ecosystem. The loggerhead, with its enormous head and jaw muscles, is a benthic hunter of hard-shelled prey, crushing crabs, clams and sea urchins on the seabed, and its feeding helps to keep these populations in check. The green sea turtle is the sea's largest herbivore, grazing on seagrass meadows and algae, and by cropping the grass it keeps the meadows healthy and productive for many other species. Both species undertake enormous migrations between feeding grounds and the beaches where they were born, and both face serious pressure from accidental capture in fishing gear, loss of nesting beaches to development, plastic pollution, and the effects of a warming climate on nesting success and hatchling sex ratios.",
      seoTitle: "Loggerhead vs Green Sea Turtle: Carnivore vs Seagrass Grazer",
      seoDescription: "A factual loggerhead vs green sea turtle comparison: shell-crushing carnivore versus the sea's largest herbivore — no fabricated winner.",
      keywords: ["loggerhead vs green sea turtle", "sea turtle comparison", "marine reptile comparison"],
      imageAlt: "A loggerhead and a green sea turtle shown side by side",
    },
    ar: {
      title: "السلحفاة ضخمة الرأس مقابل السلحفاة الخضراء", slug: "loggerhead-sea-turtle-vs-green-sea-turtle",
      summary: "اثنتان من أكثر السلاحف البحرية انتشارًا، تشتركان غالبًا في نفس المحيطات الدافئة — إحداهما لاحمة قوية آكلة للمحاريات برأس وفك ضخمين، والأخرى السلحفاة البحرية العاشبة في معظمها الوحيدة التي ترعى الأعشاب البحرية.",
      keyDifferences:
        "السلحفاة ضخمة الرأس، المسماة لرأسها الكبير، لاحم بحري يتغذى على فرائس صلبة القشرة كالسرطانات والمحاريات وقنافذ البحر، يسحقها بفكيه القويين، ويصل وزنها إلى نحو 200 كجم. السلحفاة الخضراء عاشبة في معظمها ترعى الأعشاب البحرية والطحالب، بخطم أكثر استدارة، ويصل وزنها إلى نحو 190 كجم. لضخمة الرأس قوقعة بنية محمرة ورأس أعرض، بينما للخضراء صدفة أنعم وأغمق وأكثر شبها بالقلب. تهاجر كلتاهما مسافات شاسعة، لكن الخضراء تقوم ببعض أطول هجرات أي حيوان بحري.",
      similarities:
        "كلتاهما سلحفاة بحرية كبيرة طويلة العمر توجد في محيطات دافئة ومعتدلة حول العالم، وكلتاهما تعشش على شواطئ رملية وفراخهما تواجه رحلة محفوفة بالمخاطر إلى البحر، وكلتاهما مصنفة مهددة، تواجه تهديدات من الصيد العرضي وفقدان الموئل والتلوث وتغير المناخ.",
      body:
        "تشترك السلحفاة ضخمة الرأس والخضراء في شواطئ ومحيطات كثيرة، لكنهما تشغلان دورين مختلفين جدًا في النظام البيئي. ضخمة الرأس، برأسها وفكها الهائلين، صيّادة قاعية لفرائس صلبة القشرة، تسحق السرطانات والمحاريات وقنافذ البحر على قاع البحر، وتساعد تغذيتها في ضبط هذه المجتمعات. السلحفاة الخضراء أكبر عاشب في البحر، ترعى مروج الأعشاب البحرية والطحالب، وبقصّها العشب تُبقي المروج صحية ومنتجة لأنواع كثيرة أخرى. تقوم كلتا السلاحف بهجرات هائلة بين مناطق التغذية والشواطئ التي وُلدت فيها، وكلتاهما تواجه ضغطًا خطيرًا من الالتقاط العرضي في معدات الصيد، وفقدان شواطئ التعشيش للتنمية، والتلوث البلاستيكي، وآثار المناخ المتغير على نجاح التعشيش ونِسَب جنس الصغار.",
      seoTitle: "ضخمة الرأس مقابل السلحفاة الخضراء: آكل اللحوم مقابل راعية الأعشاب",
      seoDescription: "مقارنة واقعية بين ضخمة الرأس والسلحفاة الخضراء: لاحمة تسحق الأصداف مقابل أكبر عاشب في البحر — دون فائز مختلق.",
      keywords: ["ضخمة الرأس مقابل السلحفاة الخضراء", "مقارنة السلاحف البحرية"],
      imageAlt: "سلحفاة ضخمة رأس وسلحفاة خضراء معروضتان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "mantis-shrimp-vs-american-lobster",
    animalASlug: "mantis-shrimp",
    animalBSlug: "american-lobster",
    imageQueries: ["mantis shrimp and American lobster comparison", "Stomatopoda Homarus americanus", "crustacean comparison"],
    sources: [
      { title: "IUCN Red List assessments and fisheries data, stomatopods and Homarus americanus", publisher: "IUCN / NOAA" },
    ],
    en: {
      title: "Mantis Shrimp vs American Lobster", slug: "mantis-shrimp-vs-american-lobster",
      summary: "Two formidable crustaceans with astonishingly powerful weaponry — the mantis shrimp, a small reef hunter that strikes with the speed of a bullet, and the American lobster, a heavyweight bottom-dweller crushing prey with massive claws.",
      keyDifferences:
        "The American lobster is far larger, reaching about 25–64 cm and up to 4.5 kg, while most mantis shrimps are much smaller, only 3–18 cm long and up to about 0.1 kg. The lobster has two enormous, very different claws — a large crusher claw and a sharper pincer claw — used to crush and tear prey; the mantis shrimp has specialised appendages that either club or spear prey with a strike so fast it can punch through aquarium glass. The lobster is a slow-moving bottom scavenger and hunter, while the mantis shrimp is a highly aggressive, fast-striking reef predator with some of the most complex eyes in the animal kingdom.",
      similarities:
        "Both are arthropods with powerful weaponry used to break open the shells of their prey, both are found in warm or cold coastal waters of the Americas, and both have remarkable senses and sophisticated behaviours.",
      body:
        "The mantis shrimp and American lobster are both crustaceans equipped with some of the most powerful weapons for their size in the animal kingdom, but they use them very differently. The mantis shrimp is small but its strike is legendary — some species swing their club-like appendages fast enough to generate a shockwave in water and crack open clam shells, and the strike is among the fastest movements in the animal kingdom. The American lobster is a heavyweight of the rocky northeast Atlantic seabed, using its massive crusher claw to smash the shells of crabs, clams and sea urchins, and its sharper claw to cut and tear. Both are prized, the mantis shrimp as a lure and dish in many cuisines though hard to catch, and the lobster as one of the most valuable commercial fisheries in North America, where it is sustainably managed and classified as Data Deficient by the IUCN.",
      seoTitle: "Mantis Shrimp vs American Lobster: Fastest Strike vs Crushing Claw",
      seoDescription: "A factual mantis shrimp vs American lobster comparison: bullet-fast reef striker versus heavyweight crusher — no fabricated winner.",
      keywords: ["mantis shrimp vs american lobster", "crustacean comparison", "arthropod weaponry comparison"],
      imageAlt: "A mantis shrimp and an American lobster shown side by side",
    },
    ar: {
      title: "الجمبري السرعوفي مقابل الكركند الأمريكي", slug: "mantis-shrimp-vs-american-lobster",
      summary: "قشريّان هائلان بأسلحة قوية مذهلة — الجمبري السرعوفي، صيّاد شعاب صغير يضرب بسرعة رصاصة، والكركند الأمريكي، وزن ثقيل يعيش في القاع يسحق فريسته بمخالب ضخمة.",
      keyDifferences:
        "الكركند الأمريكي أكبر بكثير، يصل إلى نحو 25–64 سم وحتى 4.5 كجم، بينما معظم الجمبري السرعوفي أصغر بكثير، طوله 3–18 سم فقط وحتى نحو 0.1 كجم. للكركند مخلبان ضخمان مختلفان جدًا — مخلب ساحق كبير ومخلب قرصي أحدّ — يستخدمان لسحق فريسته وتمزيقها؛ للجمبري السرعوفي زوائد متخصصة إما تضرب بالهراوة أو تطعن الفريسة بضربة سريعة لدرجة أنها قد تخترق زجاج الأحواض. الكركند قمّام وصياد قاعي بطيء الحركة، بينما الجمبري السرعوفي مفترس شعاب سريع الضربة شديد العدوانية ببعض من أكثر العيون تعقيدًا في مملكة الحيوان.",
      similarities:
        "كلاهما مفصلي بأسلحة قوية تستخدم لكسر أصداف الفرائس، وكلاهما يوجد في مياه ساحلية دافئة أو باردة في الأمريكتين، وكلاهما بحواس لافتة وسلوكيات متطورة.",
      body:
        "الجمبري السرعوفي والكركند الأمريكي كلاهما قشري مزود ببعض من أقوى الأسلحة بالنسبة لحجمه في مملكة الحيوان، لكنهما يستخدمانها بشكل مختلف جدًا. الجمبري السرعوفي صغير لكن ضربته أسطورية — بعض الأنواع تلوّح بزوائدها الهراوية بسرعة كافية لتوليد موجة صدمة في الماء وكسر أصداف المحار، والضربة من أسرع الحركات في مملكة الحيوان. الكركند الأمريكي وزن ثقيل في قاع شمال شرق الأطلسي الصخري، يستخدم مخلب سحقه الضخم لتحطيم أصداف السرطانات والمحاريات وقنافذ البحر، ومخلبه الأحدّ للقطع والتمزيق. كلاهما مرغوب، الجمبري السرعوفي كطُعم وطبق في مطابخ كثيرة رغم صعوبة اصطياده، والكركند كأحد أثمن مصايد أمريكا الشمالية التجارية، حيث يُدار باستدامة ويُصنف «ناقص البيانات» من الاتحاد الدولي لصون الطبيعة.",
      seoTitle: "الجمبري السرعوفي مقابل الكركند الأمريكي: أسرع ضربة مقابل مخلب يسحق",
      seoDescription: "مقارنة واقعية بين الجمبري السرعوفي والكركند الأمريكي: ضارب الشعاب بسرعة الرصاص مقابل الوزن الثقيل الساحق — دون فائز مختلق.",
      keywords: ["الجمبري السرعوفي مقابل الكركند الأمريكي", "مقارنة القشريات"],
      imageAlt: "جمبري سرعوفي وكركند أمريكي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "greenland-shark-vs-tiger-shark",
    animalASlug: "greenland-shark",
    animalBSlug: "tiger-shark",
    imageQueries: ["Greenland shark and tiger shark comparison", "Somniosus microcephalus Galeocerdo cuvier", "shark species comparison"],
    sources: [
      { title: "IUCN Red List assessments, Somniosus microcephalus and Galeocerdo cuvier", publisher: "IUCN" },
    ],
    en: {
      title: "Greenland Shark vs Tiger Shark", slug: "greenland-shark-vs-tiger-shark",
      summary: "Two sharks from opposite poles of the ocean — one a gigantic, slow-moving inhabitant of the freezing Arctic depths famous for extraordinary longevity, the other a warm-water generalist of the tropics with a famously indiscriminate appetite.",
      keyDifferences:
        "The Greenland shark lives in the cold, deep Arctic and North Atlantic, where it is among the slowest-swimming sharks and one of the longest-lived vertebrates, with estimates suggesting some individuals may live for centuries; the tiger shark is a warm-water shark of tropical and subtropical oceans. The tiger shark reaches up to about 800 kg and 5.5 metres, with a blunt snout and jagged, cockscomb-shaped teeth for cutting through shells, while the Greenland shark is bulkier and reaches similar lengths, with a short rounded snout and a diet of fish and carrion. The Greenland shark's flesh is toxic and it is a slow bottom and midwater predator, while the tiger shark is an aggressive, wide-ranging hunter of almost anything.",
      similarities:
        "Both are large apex sharks, both are among the longest-lived sharks with slow growth and late maturity, and both are classified as Vulnerable or Near Threatened, at risk from fisheries and slow reproduction.",
      body:
        "The Greenland shark and tiger shark could hardly have more different lives, yet both occupy the top of their respective food chains. The Greenland shark, adapted to near-freezing depths, is one of the most mysterious of sharks: it moves slowly, may live for hundreds of years based on radiocarbon dating, and its flesh, toxic from trimethylamine oxide, is eaten only after special preparation in Iceland. The tiger shark, nicknamed the 'wastebasket of the sea', roams warm tropical waters and eats almost anything it encounters, from fish and turtles to birds and even inanimate objects, and is one of the sharks most often involved in encounters with humans. The Greenland shark is classified as Vulnerable, threatened by slow reproduction and historical hunting, while the tiger shark is Near Threatened, at risk from overfishing in many regions.",
      seoTitle: "Greenland Shark vs Tiger Shark: Arctic Long-Liver vs Tropical Glutton",
      seoDescription: "A factual Greenland shark vs tiger shark comparison: the deep cold century-old shark versus the warm-water generalist — no fabricated winner.",
      keywords: ["greenland shark vs tiger shark", "shark comparison", "arctic tropical shark comparison"],
      imageAlt: "A Greenland shark and a tiger shark shown side by side",
    },
    ar: {
      title: "قرش غرينلاند مقابل قرش النمر", slug: "greenland-shark-vs-tiger-shark",
      summary: "قرشان من قطبي المحيط المتقابلين — أحدهما عملاق بطيء الحركة في أعماق القطب الشمالي المتجمدة مشهور بطول عمره الاستثنائي، والآخر عامي المياه الدافئة في المناطق المدارية بشهية سيئة السمعة لا تميز شيئًا.",
      keyDifferences:
        "يعيش قرش غرينلاند في أعماق القطب الشمالي وشمال الأطلسي الباردة، حيث من أبطأ القروش سباحة وأطول الفقاريات عمرًا، بتقديرات تشير إلى أن بعض الأفراد قد يعيش قرونًا؛ قرش النمر قرش مياه دافئة في محيطات استوائية وشبه استوائية. يصل قرش النمر إلى نحو 800 كجم و5.5 متر، بخطم بليد وأسنان مسنّنة على شكل مشط الديك لقطع الأصداف، بينما قرش غرينلاند أضخم جسمًا ويصل أطوالًا مماثلة، بخطم قصير مستدير ونظام غذائي من الأسماك والجيف. لحم قرش غرينلاند سام وهو مفترس بطيء في القاع والعمق المتوسط، بينما قرش النمر صيّاد عدواني واسع المدى يأكل أي شيء تقريبًا.",
      similarities:
        "كلاهما قرش قمّي كبير، وكلاهما من أطول القروش عمرًا بنمو بطيء ونضج متأخر، وكلاهما مصنف «معرضًا للخطر» أو «قريبًا من التهديد»، معرضان لخطر المصايد والتكاثر البطيء.",
      body:
        "لم يكن لقرش غرينلاند وقرش النمر حياة أكثر اختلافًا، ومع ذلك يشغل كلاهما قمة سلسلته الغذائية. قرش غرينلاند، المتكيّف مع الأعماق القريبة من التجمد، من أكثر القروش غموضًا: يتحرك ببطء، وقد يعيش مئات السنين وفق تأريخ الكربون المشع، ولحمه السام من أكسيد ثلاثي ميثيل الأمين لا يُؤكل إلا بعد تحضير خاص في آيسلندا. قرش النمر، الملقب بـ«سلة مهملات البحر»، يجوب المياه المدارية الدافئة ويأكل كل شيء تقريبًا يصادفه، من الأسماك والسلاحف إلى الطيور وحتى الأجسام الجامدة، وهو من القروش الأكثر تورطًا في مواجهات مع البشر. قرش غرينلاند مصنف «معرضًا للخطر»، مهددًا بالتكاثر البطيء والصيد التاريخي، بينما قرش النمر «قريب من التهديد»، معرض لخطر الصيد الجائر في مناطق كثيرة.",
      seoTitle: "قرش غرينلاند مقابل قرش النمر: طويل العمر القطبي مقابل شره المناطق المدارية",
      seoDescription: "مقارنة واقعية بين قرش غرينلاند وقرش النمر: قرش الأعماق الباردة ذو القرن مقابل عامي المياه الدافئة — دون فائز مختلق.",
      keywords: ["قرش غرينلاند مقابل قرش النمر", "مقارنة القروش"],
      imageAlt: "قرش غرينلاند وقرش نمر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "whale-shark-vs-manta-ray",
    animalASlug: "whale-shark",
    animalBSlug: "manta-ray",
    imageQueries: ["whale shark and manta ray comparison", "Rhincodon typus Mobula birostris", "ocean giant comparison"],
    sources: [
      { title: "IUCN Red List assessments, Rhincodon typus and Mobula birostris", publisher: "IUCN" },
    ],
    en: {
      title: "Whale Shark vs Manta Ray", slug: "whale-shark-vs-manta-ray",
      summary: "Two of the largest and most gentle giants of the open ocean — the whale shark, the biggest fish on Earth, and the manta ray, a graceful plankton feeder with the largest brain-to-body ratio of any fish.",
      keyDifferences:
        "The whale shark is the largest living fish, reaching up to about 19 metres and 20,000 kg, while the giant manta ray is much smaller, with wingspans approaching 9 metres and a weight of about 1,000–2,000 kg. The whale shark is a shark with a broad, flat head, a large terminal mouth and a body covered in a distinctive spot-and-stripe pattern; the manta ray is a cartilaginous fish with wing-like pectoral fins and two horn-like 'cephalic' fins used to channel water into its mouth. The whale shark is a filter feeder that swims slowly through plankton and small fish swarms, while the manta ray is a fast, acrobatic swimmer that also filter-feeds but can leap clear of the water.",
      similarities:
        "Both are enormous, harmless filter feeders that sieve plankton and small organisms from the water, both are found in warm tropical and subtropical oceans worldwide, and both are classified as Endangered by the IUCN, threatened by fishing, bycatch and boat strikes.",
      body:
        "The whale shark and manta ray are two of the most awe-inspiring gentle giants of the tropical oceans, and both have traded teeth and hunting for a simple life of filter feeding. The whale shark, despite its size, is a placid filter feeder: it opens its enormous mouth and strains huge volumes of water for plankton and small fish, often gathering where plankton blooms concentrate. The giant manta ray is a related but distinct ocean giant, a fast, graceful swimmer that glides through the water with its enormous wing-like fins, sometimes leaping clear of the surface, and it possesses the largest brain relative to body size of any fish. Both are highly migratory and both are vulnerable: as large, slow-reproducing animals they are easily caught as bycatch, and both have suffered population declines, leading to their Endangered status.",
      seoTitle: "Whale Shark vs Manta Ray: Gentle Giants Compared",
      seoDescription: "A factual whale shark vs manta ray comparison: the largest fish versus a graceful plankton giant — no fabricated winner.",
      keywords: ["whale shark vs manta ray", "ocean giant comparison", "filter feeder comparison"],
      imageAlt: "A whale shark and a manta ray shown side by side",
    },
    ar: {
      title: "القرش الحوتي مقابل شيطان البحر", slug: "whale-shark-vs-manta-ray",
      summary: "اثنان من أكبر وألطف عمالقة المحيط المفتوح — القرش الحوتي، أكبر سمكة على الأرض، وشيطان البحر، مغذّي بلانكتون رشيق بأكبر نسبة دماغ إلى جسم بين أي سمكة.",
      keyDifferences:
        "القرش الحوتي أكبر سمكة حية، يصل إلى نحو 19 مترًا و20,000 كجم، بينما شيطان البحر العملاق أصغر بكثير، بجناحيه المقتربين من 9 أمتار ووزن نحو 1,000–2,000 كجم. القرش الحوتي قرش برأس عريض مسطح وفم طرفي كبير وجسم مغطى بنمط مميز من البقع والخطوط؛ شيطان البحر سمكة غضروفية بزعانف صدرية شبيهة بالأجنحة وزعنفتين «رأسيتين» قرنيتين تستخدمان لتوجيه الماء إلى فمه. القرش الحوتي مغذّي ترشيح يسبح ببطء عبر تجمعات البلانكتون والأسماك الصغيرة، بينما شيطان البحر سبّاح سريع بهلواني يرشح الغذاء أيضًا لكنه يقفز من الماء.",
      similarities:
        "كلاهما عملاق لطيف مغذّي ترشيح يغربل البلانكتون والكائنات الصغيرة من الماء، وكلاهما يوجد في محيطات دافئة استوائية وشبه استوائية حول العالم، وكلاهما مصنف «مهددًا بالانقراض» من الاتحاد الدولي لصون الطبيعة، مهددًا بالصيد والصيد العرضي واصطدام القوارب.",
      body:
        "القرش الحوتي وشيطان البحر من أكثر عمالقة المحيطات الاستوائية إلهامًا للرهبة، وكلاهما استبدل الأسنان والافتراس بحياة بسيطة من الترشيح. القرش الحوتي رغم حجمه مغذّي ترشيح هادئ: يفتح فمه الهائل ويغربل كميات ضخمة من الماء للبلانكتون والأسماك الصغيرة، كثيرًا ما يتجمع حيث تتركز أزهار البلانكتون. شيطان البحر العملاق عملاق محيطي قريب لكن متميز، سبّاح سريع رشيق ينساب في الماء بزعانفه الهائلة الشبيهة بالأجنحة، أحيانًا يقفز فوق السطح، ويملك أكبر دماغ نسبيًا إلى الجسم بين أي سمكة. كلاهما شديد الهجرة وكلاهما معرض للخطر: كحيوانين كبيرين بطيئي التكاثر يُصطادان بسهولة كصيد عرضي، وكلاهما شهد انحدارات سكانية أدت إلى حالتهما المهددة.",
      seoTitle: "القرش الحوتي مقابل شيطان البحر: العمالقة اللطفاء",
      seoDescription: "مقارنة واقعية بين القرش الحوتي وشيطان البحر: أكبر سمكة مقابل عملاق بلانكتون رشيق — دون فائز مختلق.",
      keywords: ["القرش الحوتي مقابل شيطان البحر", "مقارنة عمالقة المحيط"],
      imageAlt: "قرش حوتي وشيطان بحر معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "echidna-vs-platypus",
    animalASlug: "echidna",
    animalBSlug: "platypus",
    imageQueries: ["echidna and platypus comparison", "Tachyglossus aculeatus Ornithorhynchus anatinus", "monotreme comparison"],
    sources: [
      { title: "IUCN Red List assessments, Tachyglossus aculeatus and Ornithorhynchus anatinus", publisher: "IUCN" },
    ],
    en: {
      title: "Echidna vs Platypus", slug: "echidna-vs-platypus",
      summary: "The world's only two monotremes — egg-laying mammals that are among the earliest branches of the mammal family tree, one a spiny digging ant-eater of the land, the other a duck-billed swimmer of rivers and creeks.",
      keyDifferences:
        "The short-beaked echidna is a terrestrial, spiny animal covered in long, sturdy spines over a coat of fur, reaching about 2–7 kg and 53 cm, while the platypus is a semi-aquatic animal with a duck-like bill, a beaver-like tail and webbed feet, reaching about 0.7–2.4 kg and 60 cm. The echidna feeds on ants and termites, catching them with its long, sticky tongue and digging with its strong claws, while the platypus hunts aquatic insects, worms and small crustaceans underwater, locating prey with electroreceptors in its bill. The male platypus has a venomous spur on its hind leg, while the echidna has purely defensive spines.",
      similarities:
        "Both are monotremes — mammals that lay eggs instead of giving birth to live young — and both are found only in Australia and New Guinea, and both have a powerful electrosense used to detect prey, a remarkable ability shared by few other mammals.",
      body:
        "The echidna and platypus are the only living monotremes, a group that split from the rest of the mammal tree very early, retaining the primitive trait of laying eggs. The platypus, with its duck-like bill, rubbery skin and webbed feet, is a specialist of eastern Australian rivers and creeks, using electroreceptors in its bill to find prey in murky water and, unusually among mammals, producing venom from a spur on the male's hind leg. The echidna is a tough, spiny terrestrial specialist that rolls into a ball when threatened, digs for ants and termites with powerful claws, and carries its single egg in a pouch. Both species are classified as Least Concern but face pressures from habitat change, and the platypus especially from water pollution and drought in much of its range.",
      seoTitle: "Echidna vs Platypus: The World's Only Egg-Laying Mammals",
      seoDescription: "A factual echidna vs platypus comparison: spiny terrestrial anteater versus duck-billed river swimmer — no fabricated winner.",
      keywords: ["echidna vs platypus", "monotreme comparison", "egg-laying mammal comparison"],
      imageAlt: "An echidna and a platypus shown side by side",
    },
    ar: {
      title: "إيكيدنا مقابل خلد الماء", slug: "echidna-vs-platypus",
      summary: "الثدييات الأحادية الوحيدة في العالم — ثدييات تضع البيض من أقدم فروع شجرة الثدييات، أحدهما آكل نمل شوكي يحفر في اليابسة، والآخر سبّاح بمنقار البطة في الأنهار والجداول.",
      keyDifferences:
        "إيكيدنا قصير المنقار حيوان أرضي شوكي مغطى بأشواك طويلة صلبة فوق طبقة فراء، يصل إلى نحو 2–7 كجم و53 سم، بينما خلد الماء حيوان شبه مائي بمنقار شبيه بمنقار البطة وذيل شبيه بذيل القندس وأقدام مكففة، يصل إلى نحو 0.7–2.4 كجم و60 سم. تتغذى الإيكيدنا على النمل والنمل الأبيض، تلتقطها بلسانها الطويل اللزج وتحفر بمخالبها القوية، بينما يصطاد خلد الماء الحشرات المائية والديدان والقشريات الصغيرة تحت الماء، محددًا موقع الفريسة بمستقبلات كهربائية في منقاره. لخلد الماء الذكر مهماز سام على رجله الخلفية، بينما للإيكيدنا أشواك دفاعية بحتة.",
      similarities:
        "كلاهما ثديي أحادي — ثديي يضع البيض بدلًا من ولادة صغار أحياء — وكلاهما يوجد فقط في أستراليا وغينيا الجديدة، وكلاهما يملك حاسة كهربائية قوية تستخدم لكشف الفريسة، قدرة لافتة لا يشاركهما فيها إلا قلة من الثدييات.",
      body:
        "الإيكيدنا وخلد الماء الثدييان الأحاديان الوحيدان الحيان، مجموعة انفصلت عن بقية شجرة الثدييات مبكرًا جدًا محتفظة بالسمة البدائية لطرح البيض. خلد الماء، بمنقاره الشبيه بمنقار البطة وجلده المطاطي وأقدامه المكففة، متخصص في أنهار وجداول شرق أستراليا، يستخدم مستقبلات كهربائية في منقاره للعثور على الفريسة في الماء العكر، وينتج سمًا من مهماز في رجل الذكر الخلفية بشكل غير معتاد بين الثدييات. الإيكيدنا متخصص أرضي شوكي صلب يتدحرج ككرة عند التهديد، ويحفر بحثًا عن النمل والنمل الأبيض بمخالب قوية، ويحمل بيضته الوحيدة في جراب. كلا النوعين مصنف «أقل خطورة» لكنهما يواجهان ضغوطًا من تغير الموئل، وخلد الماء خاصةً من تلوث المياه والجفاف في معظم مداه.",
      seoTitle: "إيكيدنا مقابل خلد الماء: الثدييات الوحيدة التي تضع البيض في العالم",
      seoDescription: "مقارنة واقعية بين إيكيدنا وخلد الماء: آكل النمل الشوكي الأرضي مقابل سبّاح الأنهار ذي منقار البطة — دون فائز مختلق.",
      keywords: ["إيكيدنا مقابل خلد الماء", "مقارنة الثدييات البياضة"],
      imageAlt: "إيكيدنا وخلد ماء معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "capybara-vs-wombat",
    animalASlug: "capybara",
    animalBSlug: "wombat",
    imageQueries: ["capybara and wombat comparison", "Hydrochoerus hydrochaeris Vombatus ursinus", "large rodent comparison"],
    sources: [
      { title: "IUCN Red List assessments, Hydrochoerus hydrochaeris and Vombatus ursinus", publisher: "IUCN" },
    ],
    en: {
      title: "Capybara vs Wombat", slug: "capybara-vs-wombat",
      summary: "Two of the world's largest burrowing or semi-aquatic rodents-like mammals from opposite hemispheres — the capybara, the largest living rodent of South America, and the wombat, a powerful Australian burrower.",
      keyDifferences:
        "The capybara is the largest living rodent, reaching about 35–66 kg and 1.3 metres, while the wombat is a marsupial that is not a rodent, reaching about 20–35 kg and 1.2 metres, with a pouch facing backwards. The capybara is semi-aquatic, spending much time in water with eyes, nostrils and ears high on its head, while the wombat is a fully terrestrial burrower that digs extensive tunnels with strong claws. The capybara lives in large herds by water and feeds on grasses and aquatic plants, while the wombat is largely solitary, feeding on grasses and roots and defending its burrow with a bony rear plate.",
      similarities:
        "Both are heavy-set, short-legged grazers of grasses and plants, both are largely found in open or grassy habitats, and both are known for their gentle, slow-moving temperament despite their size.",
      body:
        "The capybara and wombat are both stocky, ground-dwelling plant-eaters that are often compared for their similar-looking build, but they belong to very different evolutionary lines. The capybara is a true rodent, in fact the largest rodent in the world, a semi-aquatic grazer of South American rivers, lakes and wetlands, where it lives in herds and, when threatened, escapes into water. The wombat is a marsupial of Australia, a powerful burrower with continuously growing teeth like a rodent but a pouch and egg far removed, and it uses its strong rear to block predators in its tunnel. Both are classified as Least Concern and are abundant in their ranges, with the capybara a familiar sight across much of South America and the wombat common across southeastern Australia, though its closest relative in parts of the north is Endangered.",
      seoTitle: "Capybara vs Wombat: Two Stocky Grass Eaters",
      seoDescription: "A factual capybara vs wombat comparison: the largest rodent versus an armoured Australian burrower — no fabricated winner.",
      keywords: ["capybara vs wombat", "grass eater comparison", "semi-aquatic vs burrowing mammal"],
      imageAlt: "A capybara and a wombat shown side by side",
    },
    ar: {
      title: "الكابيبارا مقابل الومبت", slug: "capybara-vs-wombat",
      summary: "اثنان من أكبر الثدييات القارضة أو الحافرة شبه المائية في العالم من نصفي الكرة المتقابلين — الكابيبارا، أكبر قارض حي في أمريكا الجنوبية، والومبت، حافر أسترالي قوي.",
      keyDifferences:
        "الكابيبارا أكبر قارض حي، يصل إلى نحو 35–66 كجم و1.3 متر، بينما الومبت جرابي ليس قارضًا، يصل إلى نحو 20–35 كجم و1.2 متر، بجراب متجه للخلف. الكابيبارا شبه مائي، يقضي وقتًا طويلًا في الماء بعينيه ومنخريه وأذنيه عالية على رأسه، بينما الومبت حافر أرضي كليًا يحفر أنفاقًا واسعة بمخالب قوية. تعيش الكابيبارا في قطعان كبيرة قرب الماء وتتغذى على الأعشاب والنباتات المائية، بينما الومبت شبه منفرد، يتغذى على الأعشاب والجذور ويدافع عن جحره بصفيحة عظمية خلفية.",
      similarities:
        "كلاهما رعّاء قصير الأرجل ثقيل الجسم يأكل الأعشاب والنباتات، وكلاهما يوجد أساسًا في موائل عشبية أو مفتوحة، وكلاهما معروف بمزاجه اللطيف البطيء رغم حجمه.",
      body:
        "الكابيبارا والومبت كلاهما آكل نباتات أرضي مكتنز يُقارن غالبًا لتشابه بنيتهما، لكنهما ينتميان إلى خطين تطوريين مختلفين جدًا. الكابيبارا قارض حقيقي، في الواقع أكبر قارض في العالم، رعّاء شبه مائي لأنهار وبحيرات وأراضٍ رطبة في أمريكا الجنوبية، يعيش في قطعان ويهرب إلى الماء عند التهديد. الومبت جرابي أسترالي، حافر قوي بأسنان تنمو باستمرار كالقوارض لكن بجراب وبيض بعيدين كل البعد، ويستخدم مؤخرته القوية لسد الجحر أمام المفترسات. كلاهما مصنف «أقل خطورة» ووفير في مداه، والكابيبارا مشهد مألوف عبر معظم أمريكا الجنوبية والومبت شائع عبر جنوب شرق أستراليا، وإن كان أقرب أقربائه في أجزاء من الشمال مهددًا بالانقراض.",
      seoTitle: "الكابيبارا مقابل الومبت: آكلا عشب مكتنزان",
      seoDescription: "مقارنة واقعية بين الكابيبارا والومبت: أكبر قارض مقابل حافر أسترالي مدرّع — دون فائز مختلق.",
      keywords: ["الكابيبارا مقابل الومبت", "مقارنة آكلي العشب"],
      imageAlt: "كابيبارا وومبت معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "aardvark-vs-giant-anteater",
    animalASlug: "aardvark",
    animalBSlug: "giant-anteater",
    imageQueries: ["aardvark and giant anteater comparison", "Orycteropus afer Myrmecophaga tridactyla", "anteater comparison"],
    sources: [
      { title: "IUCN Red List assessments, Orycteropus afer and Myrmecophaga tridactyla", publisher: "IUCN" },
    ],
    en: {
      title: "Aardvark vs Giant Anteater", slug: "aardvark-vs-giant-anteater",
      summary: "Two remarkable mammal specialist insect-eaters from Africa and South America that converged on the same bizarre lifestyle — using long, sticky tongues and powerful claws to raid the nests of ants and termites.",
      keyDifferences:
        "The giant anteater is the larger of the two, reaching about 22–39 kg and 2.2 metres including a huge bushy tail, and has no teeth, relying entirely on its long, sticky tongue; the aardvark reaches about 40–82 kg and 1.5 metres and has simple peg-like teeth that grind ants and termites. The giant anteater is strictly a terrestrial forager of open grassland and scrub, walking on its knuckles and carrying its young on its back; the aardvark is a nocturnal, fast-digging burrower with large ears and a pig-like snout, feeding mostly at night and creating burrows used by many other animals. The giant anteater is found from Central to South America, while the aardvark is found across most of Africa.",
      similarities:
        "Both are solitary, specialised feeders on ants and termites, both have extremely long, sticky tongues and powerful digging claws for breaking into hard termite mounds, and both roll their tongue rapidly to scoop up thousands of insects in seconds.",
      body:
        "The aardvark and giant anteater are among the most extraordinary examples of convergent evolution: distantly related mammals on separate continents that evolved the same bizarre specialised lifestyle of raiding ants and termites. Both have long, tube-like snouts, slender sticky tongues that can extend far beyond the mouth, and huge claws for tearing open the hard, concrete-like nests of termites. The giant anteater of the Americas is a daytime forager of grasslands and scrub, distinguished by its enormous, flowing bushy tail and a bold black-and-grey coat, and its tongue flicks in and out up to 150 times per minute. The aardvark of Africa is nocturnal, with distinctive large ears, a blunt pig-like snout, and, unusually, it digs its own burrows, which provide shelter for countless other species. The giant anteater is classified as Vulnerable and the aardvark as Least Concern.",
      seoTitle: "Aardvark vs Giant Anteater: Converged Insect Hunters",
      seoDescription: "A factual aardvark vs giant anteater comparison: Africa's night digger versus South America's day forager — no fabricated winner.",
      keywords: ["aardvark vs giant anteater", "anteater comparison", "convergent evolution comparison"],
      imageAlt: "An aardvark and a giant anteater shown side by side",
    },
    ar: {
      title: "الخنزير الأرضي مقابل آكل النمل العملاق", slug: "aardvark-vs-giant-anteater",
      summary: "ثدييان لافتان متخصصان في أكل الحشرات من أفريقيا وأمريكا الجنوبية تقاربا على نفس أسلوب الحياة الغريب — استخدام ألسنة طويلة لزجة ومخالب قوية لاقتحام أعشاش النمل والنمل الأبيض.",
      keyDifferences:
        "آكل النمل العملاق الأكبر بينهما، يصل إلى نحو 22–39 كجم و2.2 متر بما فيه ذيل ضخم كثيف، ودون أسنان، يعتمد كليًا على لسانه الطويل اللزج؛ الخنزير الأرضي يصل إلى نحو 40–82 كجم و1.5 متر وله أسنان وتدية بسيطة تطحن النمل والنمل الأبيض. آكل النمل العملاق باحث أرضي صرف في الأراضي العشبية المفتوحة والشجيرات، يمشي على مفاصل أصابعه ويحمل صغاره على ظهره؛ الخنزير الأرضي حافر ليلي سريع بأذنين كبيرتين وخطم شبيه بخطم الخنزير، يتغذى ليلًا في معظمه ويحفر جحورًا تستخدمها حيوانات كثيرة أخرى. يوجد آكل النمل العملاق من أمريكا الوسطى إلى أمريكا الجنوبية، بينما يوجد الخنزير الأرضي عبر معظم أفريقيا.",
      similarities:
        "كلاهما متخصص منفرد في أكل النمل والنمل الأبيض، وكلاهما بلسان طويل جدًا لزج ومخالب حفر قوية لكسر تلال النمل الأبيض الصلبة، وكلاهما يحرك لسانه سريعًا لغرف آلاف الحشرات في ثوانٍ.",
      body:
        "الخنزير الأرضي وآكل النمل العملاق من أبرز أمثلة التطور التقاربي: ثدييان بعيدا القرابة في قارتين منفصلتين طوّرا نفس أسلوب الحياة المتخصص الغريب لاقتحام النمل والنمل الأبيض. كلاهما بخطوم طويلة أنبوبية وألسنة رفيعة لزجة تمتد بعيدًا خارج الفم، ومخالب ضخمة لتمزيق أعشاش النمل الأبيض الصلبة شبيهة الخرسانة. آكل النمل العملاق في الأمريكتين باحث نهاري في الأراضي العشبية والشجيرات، يتميز بذيله الضخم الكثيف المتدفق ومعطفه الأسود والرمادي الجريء، ولسانه ينطلق ويعود حتى 150 مرة في الدقيقة. الخنزير الأرضي في أفريقيا ليلي، بأذنين كبيرتين مميزتين وخطم بليد شبيه بالخنزير، و بشكل غير معتاد، يحفر جحوره الخاصة التي توفر مأوى لأنواع لا تُحصى. آكل النمل العملاق مصنف «معرضًا للخطر» والخنزير الأرضي «أقل خطورة».",
      seoTitle: "الخنزير الأرضي مقابل آكل النمل العملاق: صيادا حشرات متقاربان",
      seoDescription: "مقارنة واقعية بين الخنزير الأرضي وآكل النمل العملاق: الحافر الليلي الأفريقي مقابل الباحث النهاري في أمريكا الجنوبية — دون فائز مختلق.",
      keywords: ["الخنزير الأرضي مقابل آكل النمل العملاق", "مقارنة آكلي النمل"],
      imageAlt: "خنزير أرضي وآكل نمل عملاق معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "fennec-fox-vs-coyote",
    animalASlug: "fennec-fox",
    animalBSlug: "coyote",
    imageQueries: ["fennec fox and coyote comparison", "Vulpes zerda Canis latrans", "canid contrast comparison"],
    sources: [
      { title: "IUCN Red List assessments, Vulpes zerda and Canis latrans", publisher: "IUCN" },
    ],
    en: {
      title: "Fennec Fox vs Coyote", slug: "fennec-fox-vs-coyote",
      summary: "Two canids at opposite extremes of size and habitat — the tiny, huge-eared fennec fox of the Sahara, the smallest wild canid, and the coyote, a much larger, highly adaptable New World survivor.",
      keyDifferences:
        "The coyote is far larger, reaching about 7–21 kg and 1 metre, while the fennec fox is the smallest wild canid, reaching only about 0.7–1.6 kg and 41 cm, with enormous ears that can be up to 15 cm long. The fennec fox lives in the scorching deserts of North Africa and the Sahara, where its large ears radiate heat and help it locate prey, its feet are furred for walking on hot sand, and it is largely nocturnal; the coyote lives across North America in nearly every habitat from deserts to cities. The fennec fox feeds mainly on insects, small rodents and plants, while the coyote is a versatile predator of rodents, rabbits, deer and carrion.",
      similarities:
        "Both are canids (members of the dog family), both are largely nocturnal or crepuscular hunters that also eat plant matter, and both are highly adaptive survivors able to live in harsh and changing environments.",
      body:
        "The fennec fox and coyote are both members of the dog family, but they inhabit opposite worlds. The fennec fox is the world's smallest wild canid, a tiny desert dweller of the Sahara and North Africa whose enormous ears are not just striking but functional, working like radiators to dissipate heat and giving it superb hearing to detect insects and small prey moving beneath the sand. The coyote is the opposite in almost every way: a robust, medium-sized canid that has expanded its range across North America, thriving in forests, grasslands, mountains and cities. Both are adaptable and intelligent, but they face different pressures: the coyote is widespread and Least Concern, while the fennec fox, also Least Concern, is nonetheless threatened in parts of its range by the illegal pet trade and habitat disturbance.",
      seoTitle: "Fennec Fox vs Coyote: Desert Miniature vs New World Generalist",
      seoDescription: "A factual fennec fox vs coyote comparison: the tiny-eared Sahara specialist versus a widespread adaptable survivor — no fabricated winner.",
      keywords: ["fennec fox vs coyote", "canid comparison", "desert fox vs coyote"],
      imageAlt: "A fennec fox and a coyote shown side by side",
    },
    ar: {
      title: "الفهنك مقابل القيوط", slug: "fennec-fox-vs-coyote",
      summary: "كلبيّان في طرفي نقيض من الحجم والموئل — الفهِنك صغير كبير الأذن في الصحراء الكبرى وهو أصغر كلبي بري، والقيوط ناجٍ أكبر بكثير شديد التكيف في العالم الجديد.",
      keyDifferences:
        "القيوط أكبر بكثير، يصل إلى نحو 7–21 كجم ومتر واحد، بينما الفهِنك أصغر كلبي بري، يصل إلى نحو 0.7–1.6 كجم و41 سم، بأذنين هائلتين قد تصلان إلى 15 سم. يعيش الفهِنك في صحاري شمال أفريقيا والصحراء الكبرى الحارقة، حيث تبدد أذناه الكبيرتان الحرارة وتساعدانه على تحديد موقع الفريسة، وأقدامه مكسوة بالفراء للسير على الرمل الحار، وهو ليلي في معظمه؛ يعيش القيوط عبر أمريكا الشمالية في كل موئل تقريبًا من الصحاري إلى المدن. يتغذى الفهِنك أساسًا على الحشرات والقوارض الصغيرة والنباتات، بينما القيوط مفترس متعدد القدرات للقوارض والأرانب والأيائل والجيف.",
      similarities:
        "كلاهما كلبي (عضو في عائلة الكلاب)، وكلاهما صياد ليلي أو شفقي في معظمه يأكل أيضًا مواد نباتية، وكلاهما ناجٍ شديد التكيف قادر على العيش في بيئات قاسية ومتغيرة.",
      body:
        "الفهِنك والقيوط كلاهما عضو في عائلة الكلاب، لكنهما يقيمان في عالمين متقابلين. الفهِنك أصغر كلبي بري في العالم، ساكن صحراوي صغير في الصحراء الكبرى وشمال أفريقيا، أذناه الهائلتان ليستا مجرد سمة لافتة بل وظيفيتان، تعملان كمبددات حرارة وتمنحانه سمعًا فائقًا لكشف الحشرات والفرائس الصغيرة المتحركة تحت الرمل. القيوط العكس في كل شيء تقريبًا: كلبي متوسط الحجم قوي وسّع مداه عبر أمريكا الشمالية، يزدهر في الغابات والأراضي العشبية والجبال والمدن. كلاهما قابل للتكيف وذكي، لكنهما يواجهان ضغوطًا مختلفة: القيوط واسع الانتشار و«أقل خطورة»، بينما الفهِنك، وهو أيضًا «أقل خطورة»، مهدد مع ذلك في أجزاء من مداه بتجارة الحيوانات الأليفة غير المشروعة واضطراب الموئل.",
      seoTitle: "الفهنك مقابل القيوط: قزم الصحراء مقابل عامي العالم الجديد",
      seoDescription: "مقارنة واقعية بين الفهِنك والقيوط: متخصص الصحراء الصغير كبير الأذن مقابل ناجٍ واسع الانتشار قابل للتكيف — دون فائز مختلق.",
      keywords: ["الفهنك مقابل القيوط", "مقارنة الكلبيات"],
      imageAlt: "فهنك وقيوط معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "ring-tailed-lemur-vs-aye-aye",
    animalASlug: "ring-tailed-lemur",
    animalBSlug: "aye-aye",
    imageQueries: ["ring-tailed lemur and aye-aye comparison", "Lemur catta Daubentonia madagascariensis", "lemur comparison"],
    sources: [
      { title: "IUCN Red List assessments, Lemur catta and Daubentonia madagascariensis", publisher: "IUCN" },
    ],
    en: {
      title: "Ring-Tailed Lemur vs Aye-Aye", slug: "ring-tailed-lemur-vs-aye-aye",
      summary: "Two of Madagascar's most distinctive lemurs, showing how wildly the island's primates vary — one a ground-living, ring-tied social species of open habitats, the other a bizarre nocturnal specialist that taps on trees to find grubs.",
      keyDifferences:
        "The ring-tailed lemur is a social, largely terrestrial lemur of about 2–3.5 kg, famous for its long, black-and-white-ringed tail and its matriarchal troops sunning in open woodland; the aye-aye is a nocturnal, arboreal equivalent lemur of about 2–3 kg with a long, thin middle finger and rodent-like continuously growing incisors. The ring-tailed lemur is diurnal and lives in troops of up to 30 individuals, while the aye-aye is solitary in most of its activity and is the largest nocturnal primate. The aye-aye uses tap-scanning, tapping on wood with its long finger and listening for the hollow sound of insect larvae beneath, a unique foraging strategy among primates.",
      similarities:
        "Both are lemurs endemic to Madagascar, both are classified as Endangered by the IUCN, and both are long-lived, intelligent primates with complex communication.",
      body:
        "The ring-tailed lemur and aye-aye could not be more different in appearance or behaviour, yet both are lemurs found only on the island of Madagascar — a place whose lemurs have diversified into an extraordinary range of forms. The ring-tailed lemur is one of the most social of all lemurs, living in female-dominated troops that communicate with loud calls and scent signals and sun themselves in open woodland and scrub, on the ground as much as in the trees. The aye-aye is one of the strangest primates alive: a nocturnal specialist with large eyes, huge ears, and an elongated, skeletal middle finger that it uses to tap on wood and extract the grubs it detects by sound, filling an ecological role usually held by woodpeckers. Both species are Endangered, threatened by deforestation and hunting on Madagascar, and their survival is increasingly tied to protected reserves.",
      seoTitle: "Ring-Tailed Lemur vs Aye-Aye: Social Sun-Bather vs Tap-Scanning Nocturnal",
      seoDescription: "A factual ring-tailed lemur vs aye-aye comparison: a social troop lemur versus a bizarre wood-tapping nocturnal specialist — no fabricated winner.",
      keywords: ["ring-tailed lemur vs aye-aye", "lemur comparison", "madagascar primate comparison"],
      imageAlt: "A ring-tailed lemur and an aye-aye shown side by side",
    },
    ar: {
      title: "الليمور حلقي الذيل مقابل الإيي آيي", slug: "ring-tailed-lemur-vs-aye-aye",
      summary: "اثنان من أكثر ليمور مدغشقر تميزًا، يظهران كيف تتنوع رئيسيات الجزيرة بتنوع مذهل — أحدهما نوع اجتماعي أرضي حلقي الذيل في الموائل المفتوحة، والآخر متخصص ليلي غريب ينقر الأشجار ليجد الديدان.",
      keyDifferences:
        "الليمور حلقي الذيل ليمور اجتماعي أرضي في معظمه يزن نحو 2–3.5 كجم، مشهور بذيله الطويل المخطط بالأبيض والأسود وبقطعانه الأمومية التي تتشمس في الغابات المفتوحة؛ الإيي آيي ليمور ليلي شجري مكافئ يزن نحو 2–3 كجم بإصبع وسطي طويلة رفيعة وقواطع تشبه قواطع القوارض تنمو باستمرار. الليمور حلقي الذيل نهاري ي عيش في قطعان تصل إلى 30 فردًا، بينما الإيي آيي شبه منفرد في معظم نشاطه وهو أكبر رئيسيات ليلية. يستخدم الإيي آيي المسح بالنقر، ينقر الخشب بإصبعه الطويلة ويستمع لصوت اليرقات تحت اللحاء المجوّف، استراتيجية تقتات فريدة بين الرئيسيات.",
      similarities:
        "كلاهما ليمور مستوطن في مدغشقر، وكلاهما مصنف «مهددًا بالانقراض» من الاتحاد الدولي لصون الطبيعة، وكلاهما رئيسيات طويلة العمر ذكية بتواصل معقد.",
      body:
        "الليمور حلقي الذيل والإيي آيي لا يمكن أن يكونا أكثر اختلافًا في المظهر أو السلوك، ومع ذلك كلاهما ليمور يوجد فقط في جزيرة مدغشقر — مكان تنوعت ليموراته إلى نطاق استثنائي من الأشكال. الليمور حلقي الذيل من أكثر الليمورات اجتماعية على الإطلاق، يعيش في قطعان تقودها الإناث تتواصل بنداءات عالية وإشارات رائحية وتتشمس في الغابات والشجيرات المفتوحة، على الأرض بقدر ما في الأشجار. الإيي آيي من أغرب الرئيسيات الحية: متخصص ليلي بعينين كبيرتين وأذنين ضخمتين وإصبع وسطي ممدودة هيكلية يستخدمها للنقر على الخشب واستخراج الديدان التي يكتشفها بالسمع، فيملأ دورًا بيئيًا تشغله عادة نقار الخشب. كلا النوعين مهدد بالانقراض، مهددًا بإزالة الغابات والصيد في مدغشقر، ونجاتهما مرتبطة بدرجة متزايدة بالمحميات.",
      seoTitle: "الليمور حلقي الذيل مقابل الإيي آيي: المتشمس الاجتماعي مقابل المتخصص الليلي بالنقر",
      seoDescription: "مقارنة واقعية بين الليمور حلقي الذيل والإيي آيي: ليمور قطيعي اجتماعي مقابل متخصص ليلي ينقر الخشب — دون فائز مختلق.",
      keywords: ["الليمور حلقي الذيل مقابل الإيي آيي", "مقارنة الليمورات"],
      imageAlt: "ليمور حلقي ذيل وإيي آيي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "saiga-vs-reindeer",
    animalASlug: "saiga",
    animalBSlug: "reindeer",
    imageQueries: ["saiga antelope and reindeer comparison", "Saiga tatarica Rangifer tarandus", "cold steppe ungulate comparison"],
    sources: [
      { title: "IUCN Red List assessments, Saiga tatarica and Rangifer tarandus", publisher: "IUCN" },
    ],
    en: {
      title: "Saiga vs Reindeer", slug: "saiga-vs-reindeer",
      summary: "Two hoofed mammals of the cold northern steppes and tundra — one an ancient antelope with a bizarre inflatable nose, the other a wide-ranging deer famous for its antlers, migrations and long partnership with humans.",
      keyDifferences:
        "The reindeer (caribou in North America) is the larger of the two, reaching about 80–180 kg and 2.1 metres, and is a deer in which both sexes grow antlers, with uniquely adapted hooves for walking on snow; the saiga is a small antelope reaching about 25–51 kg and 1.3 metres, with no antlers and a distinctive, swollen, trunk-like nose that filters air and dust. The reindeer is found across the Arctic and subarctic of North America and Eurasia, while the saiga is confined to the dry steppes and semi-deserts of Central Asia. Reindeer are renowned for long-distance migrations and have been domesticated for thousands of years, while the saiga is wild and famous for a strange defence: it can zoom across open plain in large herds.",
      similarities:
        "Both are herding, grazing or browsing ungulates of cold, open northern landscapes, both undertakes long seasonal migrations, and both have endured dramatic population crashes followed by partial recovery through conservation.",
      body:
        "The saiga and reindeer are both remarkable survivors of the great cold grassland and tundra ecosystems of the north, but they are very different animals. The reindeer is a deer with the remarkable trait that both sexes grow antlers, and its wide, cloven hooves act like snowshoes, while its vast seasonal migrations across the Arctic tundra are among the greatest spectacles of the animal world; it has also been domesticated for millennia across northern Eurasia. The saiga, in contrast, is a small, ancient antelope of the dry Central Asian steppes, most famous for its strange, inflated, forward-pointing nose, a trunk-like structure that warms and filters the freezing dusty air as it runs. Both populations collapsed catastrophically in the 20th century — the saiga from hunting and disease, the reindeer from overhunting — and both now depend on careful conservation: the saiga is Near Threatened and the reindeer Vulnerable.",
      seoTitle: "Saiga vs Reindeer: Inflatable Nose vs Antlered Migrant",
      seoDescription: "A factual saiga vs reindeer comparison: a bizarre-nosed steppe antelope versus the antlered Arctic deer — no fabricated winner.",
      keywords: ["saiga vs reindeer", "steppe ungulate comparison", "antelope deer comparison"],
      imageAlt: "A saiga and a reindeer shown side by side",
    },
    ar: {
      title: "السايغا مقابل الرنة", slug: "saiga-vs-reindeer",
      summary: "ثدييان حافران في السهوب والتندرا الشمالية الباردة — أحدهما ظبي قديم بأنف منتفخ غريب، والآخر أيل واسع المدى مشهور بقرونه وهجراته وشراكته الطويلة مع البشر.",
      keyDifferences:
        "الرنة (الكاريبو في أمريكا الشمالية) الأكبر بينهما، تصل إلى نحو 80–180 كجم و2.1 متر، وهي أيل ينمو فيه القرنان لدى كلا الجنسين، بحوافر متكيفة بشكل فريد للسير على الثلج؛ السايغا ظبي صغير يصل إلى نحو 25–51 كجم و1.3 متر، بلا قرون و بأنف منتفخ مميز شبيه بالجذع يرشح الهواء والغبار. توجد الرنة عبر القطب الشمالي وشبه القطبي في أمريكا الشمالية وأوراسيا، بينما تنحصر السايغا في السهوب الجافة وشبه الصحاري في آسيا الوسطى. تشتهر الرنة بهجراتها الطويلة المدى وقد استُأنست منذ آلاف السنين، بينما السايغا برية و مشهورة بدفاعها الغريب: يمكنها الانطلاق عبر السهل المفتوح في قطعان كبيرة.",
      similarities:
        "كلاهما حيوان قطيعي راعٍ أو متصفح للأعشاب في المناظر الشمالية الباردة المفتوحة، وكلاهما يقوم بهجرات موسمية طويلة، وكلاهما عانى انهيارات سكانية مدمرة أعقبها تعافٍ جزئي عبر الحفظ.",
      body:
        "السايغا والرنة كلاهما ناجيان لافتان في نُظُم الأراضي العشبية والتندرا الباردة الواسعة في الشمال، لكنهما حيوانان مختلفان جدًا. الرنة أيل بالسمة الرائعة أن كلا الجنسين ينمو له قرنان، وحوافرها العريضة المشقوقة تعمل كمزلاجات ثلجية، بينما هجراتها الموسمية الهائلة عبر تندرا القطب الشمالي من أعظم مشاهد عالم الحيوان؛ وقد استُأنست أيضًا منذ آلاف السنين عبر شمال أوراسيا. السايغا بالمقابل ظبي صغير قديم في سهوب آسيا الوسطى الجافة، أشهر ما يميزه أنفه الغريب المنتفخ المتجه للأمام، بنية شبيهة بالجذع تدفّئ وترشح الهواء المتجمد المغبر وهو يعدو. انهار مجتمعا النوعين كارثيًا في القرن العشرين — السايغا من الصيد والمرض، والرنة من الصيد الجائر — وكلاهما يعتمد الآن على حفظ حذر: السايغا «قريب من التهديد» والرنة «معرضة للخطر».",
      seoTitle: "السايغا مقابل الرنة: الأنف المنتفخ مقابل المهاجر صاحب القرون",
      seoDescription: "مقارنة واقعية بين السايغا والرنة: ظبي السهوب الغريب الأنف مقابل أيل القطب الشمالي صاحب القرون — دون فائز مختلق.",
      keywords: ["السايغا مقابل الرنة", "مقارنة حافريات السهوب"],
      imageAlt: "سايغا ورنة معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "walrus-vs-california-sea-lion",
    animalASlug: "walrus",
    animalBSlug: "california-sea-lion",
    imageQueries: ["walrus and California sea lion comparison", "Odobenus rosmarus Zalophus californianus", "pinniped comparison"],
    sources: [
      { title: "IUCN Red List assessments, Odobenus rosmarus and Zalophus californianus", publisher: "IUCN" },
    ],
    en: {
      title: "Walrus vs California Sea Lion", slug: "walrus-vs-california-sea-lion",
      summary: "Two large marine mammals of the pinniped group with very different lives — the walrus, a giant Arctic icon with enormous tusks, and the California sea lion, an agile, intelligent and familiar coast-dweller.",
      keyDifferences:
        "The walrus is far larger, reaching about 400–1,700 kg and 3.6 metres, with two enormous tusks, whiskers and a thick, wrinkled hide, while the California sea lion reaches about 50–390 kg and 2.4 metres, with visible external ear flaps and long front flippers used for swimming. The walrus is an Arctic specialist of sea ice and shallow seas that uses its tusks and whiskers to dig for clams and other shellfish on the seabed, while the California sea lion is a fast, agile swimmer of the Pacific coast, preying on fish and squid. The sea lion has small, external ears (an 'eared' seal) and can walk on its rear flippers, while the walrus walks on all fours and has only small ear openings.",
      similarities:
        "Both are pinnipeds (marine mammals with flippers) that haul out on land or ice to rest, breed and give birth, both are highly social and gregarious, and both are long-lived, slow-reproducing animals that have been hunted by humans.",
      body:
        "The walrus and California sea lion are both pinnipeds, yet they represent very different branches and ways of life within that group. The walrus is an unmistakable giant of the Arctic, famed for its enormous tusks — actually elongated canine teeth — which it uses to haul itself onto ice and to defend itself, while it feeds by whisking the seabed with sensitive whiskers to find clams and shellfish. The California sea lion is an agile, intelligent and characterful Pacific coast predator, famous for its ability to swim fast, dive deep, balance objects and learn tricks, and it is a common sight hauled out on beaches and docks throughout California. Walruses are classified as Vulnerable, facing pressure from sea ice loss and noise, while California sea lions are Least Concern and abundant, though they remain under pressure from fishing interactions and disease.",
      seoTitle: "Walrus vs California Sea Lion: Arctic Tusk Giant vs Agile Coast Dweller",
      seoDescription: "A factual walrus vs California sea lion comparison: tusk-wielding Arctic giant versus fast, intelligent Pacific coast swimmer — no fabricated winner.",
      keywords: ["walrus vs california sea lion", "pinniped comparison", "marine mammal comparison"],
      imageAlt: "A walrus and a California sea lion shown side by side",
    },
    ar: {
      title: "الفظ مقابل أسد كاليفورنيا البحري", slug: "walrus-vs-california-sea-lion",
      summary: "ثدييان بحريان كبيران من مجموعة زعنفيات الأقدام بحياتين مختلفتين جدًا — الفظ، عملاق القطب الشمالي الأيقوني بأنياب هائلة، وأسد كاليفورنيا البحري، ساكن ساحل رشيق ذكي ومألوف.",
      keyDifferences:
        "الفظ أكبر بكثير، يصل إلى نحو 400–1,700 كجم و3.6 متر، بنابين هائلين وشوارب وجلد سميك متجعد، بينما يصل أسد كاليفورنيا البحري إلى نحو 50–390 كجم و2.4 متر، بصدفتي أذن خارجيتين ظاهرتين وزعانف أمامية طويلة تستخدم للسباحة. الفظ متخصص قطبي في الجليد البحري والبحار الضحلة يستخدم نابيه وشواربه للحفر عن المحار وغيره من الرخويات الصدفية على قاع البحر، بينما أسد كاليفورنيا البحري سبّاح سريع رشيق على ساحل المحيط الهادئ، يفترس الأسماك والحبار. لأسد البحر أذنان خارجيتان صغيرتان (فقمة «ذات أذنين») ويمكنه المشي على زعانفه الخلفية، بينما يمشي الفظ على أرجله الأربع وله فتحات أذن صغيرة فقط.",
      similarities:
        "كلاهما زعنفيات الأقدام (ثديي بحري بزعانف) يخرجان إلى اليابسة أو الجليد للراحة والتكاثر والولادة، وكلاهما اجتماعي شديد الازدحام، وكلاهما حيوان طويل العمر بطيء التكاثر اصطاده البشر.",
      body:
        "الفظ وأسد كاليفورنيا البحري كلاهما زعنفيات الأقدام، ومع ذلك يمثلان فرعين وطريقي حياة مختلفين جدًا ضمن تلك المجموعة. الفظ عملاق القطب الشمالي الذي لا يُخطئ، مشهور بنابيه الهائلين — وهما في الواقع سنان كلابيتان ممتدتان — يستخدمهما لسحب نفسه إلى الجليد والدفاع عن نفسه، بينما يتغذى بمسح قاع البحر بشوارب حساسة ليجد المحار والرخويات الصدفية. أسد كاليفورنيا البحري مفترس ساحل المحيط الهادئ رشيق ذكي مميز، مشهور بقدرته على السباحة السريعة والغوص العميق وموازنة الأجسام وتعلم الحيل، وهو مشهد شائع متكدس على الشواطئ والأرصفة في كاليفورنيا كلها. الفظ مصنف «معرضًا للخطر»، يواجه ضغطًا من فقدان الجليد البحري والضوضاء، بينما أسد كاليفورنيا البحري «أقل خطورة» ووفير، رغم بقائه تحت ضغط من تفاعلات الصيد والمرض.",
      seoTitle: "الفظ مقابل أسد كاليفورنيا البحري: عملاق الأنياب القطبي مقابل ساكن الساحل الرشيق",
      seoDescription: "مقارنة واقعية بين الفظ وأسد كاليفورنيا البحري: عملاق القطب الشمالي صاحب الأنياب مقابل سبّاح ساحل المحيط الهادئ السريع الذكي — دون فائز مختلق.",
      keywords: ["الفظ مقابل أسد كاليفورنيا البحري", "مقارنة زعنفيات الأقدام"],
      imageAlt: "فظ وأسد كاليفورنيا بحري معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "seahorse-vs-lionfish",
    animalASlug: "seahorse",
    animalBSlug: "lionfish",
    imageQueries: ["seahorse and lionfish comparison", "Hippocampus spp. Pterois volitans", "reef fish comparison"],
    sources: [
      { title: "IUCN Red List assessments and fisheries data, Hippocampus spp. and Pterois volitans", publisher: "IUCN" },
    ],
    en: {
      title: "Seahorse vs Lionfish", slug: "seahorse-vs-lionfish",
      summary: "Two of the most visually striking fish of warm seas, one behaviourally bizarre and the other dangerously venomous — the tiny, upright, pipe-muzzled seahorse and the boldly striped, spine-plumed lionfish.",
      keyDifferences:
        "The seahorse is a small, upright fish reaching only about 10–15 cm, with a tubular snout, a prehensile tail and bony armoured plates, and is unique among fish in that the male carries and births the young; the lionfish reaches about 30–47 cm and 1.3 kg, with bold reddish-brown zebra-like stripes and long, venomous fin spines. The seahorse is a weak, slow swimmer that anchors itself to seagrass and coral with its tail and feeds by sucking tiny crustaceans through its snout; the lionfish is an active predator that uses its fan-like fins to corner and swallow small fish, and its venomous spines deliver a painful sting. The seahorse is found in warm, weedy coastal waters worldwide, while the lionfish, native to the Indo-Pacific, has become a damaging invasive species in the Atlantic and Caribbean.",
      similarities:
        "Both are warm-water marine fish with striking, unusual body forms that evolved for camouflage, both occur mainly in shallow coastal reefs and seagrass beds, and both are popular in the aquarium trade.",
      body:
        "The seahorse and lionfish could hardly look more different, but both are masters of the same warm, shallow reef world. The seahorse is one of the most unusual fish alive: it swims upright, uses its curling tail to hold onto seagrass and coral against strong currents, and is famous for reversed parenting, with the male carrying the eggs in a brood pouch and giving birth. The lionfish, with its dramatic venomous spines and bold stripes, is an aggressive and effective predator native to the reefs of the Indo-Pacific, but since an accidental release it has invaded the Atlantic and Caribbean, where it has few natural predators and spreads rapidly, harming native reef fish. Both are threatened in their own ways: many seahorse species are Vulnerable or Endangered from overfishing for traditional medicine and the aquarium trade, while the lionfish is Least Concern but a major management problem in the Atlantic.",
      seoTitle: "Seahorse vs Lionfish: Gentle Pipe-Fish vs Venomous Invader",
      seoDescription: "A factual seahorse vs lionfish comparison: a tiny upright pipe-muzzled fish versus a boldly striped venomous predator — no fabricated winner.",
      keywords: ["seahorse vs lionfish", "reef fish comparison", "marine fish comparison"],
      imageAlt: "A seahorse and a lionfish shown side by side",
    },
    ar: {
      title: "فرس البحر مقابل السمكة الأسد", slug: "seahorse-vs-lionfish",
      summary: "اثنتان من أكثر أسماك البحار الدافئة إبهارًا بصريًا، إحداهما غريبة السلوك والأخرى سامة بشكل خطير — فرس البحر الصغير المنتصب ذو الخطم الأنبوبي، والسمكة الأسد المخططة بعمودها الفقري السام.",
      keyDifferences:
        "فرس البحر سمكة صغيرة منتصبة تصل إلى نحو 10–15 سم فقط، بخطم أنبوبي وذيل قابل للالتفاف وألواح عظمية مدرّعة، وفريد بين الأسماك في أن الذكر يحمل ويلد الصغار؛ السمكة الأسد تصل إلى نحو 30–47 سم و1.3 كجم، بخطوط بنية محمرة جريئة تشبه الحمار الوحشي وأشواك زعنفية طويلة سامة. فرس البحر سبّاح ضعيف بطيء يرسو بالأعشاب البحرية والشعاب بذيله ويتغذى بامتصاص القشريات الصغيرة عبر خطمه؛ السمكة الأسد مفترس نشط يستخدم زعانفه المروحية لحصر وابتلاع الأسماك الصغيرة، وأشواكه السامة تسبب لسعة مؤلمة. يوجد فرس البحر في مياه ساحلية عشبية دافئة حول العالم، بينما السمكة الأسد، الأصيلة في المحيط الهندي-الهادئ، أصبحت نوعًا غازيًا مدمرًا في الأطلسي والكاريبي.",
      similarities:
        "كلتاهما سمكة بحرية دافئة المياه بأشكال جسدية لافتة غير معتادة طوّرت للتمويه، وكلتاهما توجد أساسًا في شعاب ساحلية ضحلة وأحواض أعشاب بحرية، وكلتاهما مرغوبة في تجارة أحواض الأسماك.",
      body:
        "فرس البحر والسمكة الأسد لا يمكن أن يبدوا أكثر اختلافًا، لكن كلاهما بارع في عالم الشعاب الدافئ الضحل نفسه. فرس البحر من أكثر الأسماك الحية غرابة: يسبح منتصبًا، ويستخدم ذيله الملتف للإمساك بالأعشاب البحرية والشعاب ضد التيارات القوية، ومشهور بالأبوة المعكوسة، إذ يحمل الذكر البيض في جراب تحضين ويلد. السمكة الأسد، بأشواكها السامة الدرامية وخطوطها الجريئة، مفترس عدواني فعال أصيل في شعاب المحيط الهندي-الهادئ، لكنه منذ إطلاق عرضي غزا الأطلسي والكاريبي، حيث لا مفترسات طبيعية له تقريبًا وينتشر بسرعة، مؤذيًا أسماك الشعاب المحلية. كلتاهما مهددتان بطريقتهما: كثير من أنواع فرس البحر معرضة للخطر أو مهددة بالانقراض من الصيد الجائر للطب التقليدي وتجارة الأحواض، بينما السمكة الأسد «أقل خطورة» لكنها مشكلة إدارة كبرى في الأطلسي.",
      seoTitle: "فرس البحر مقابل السمكة الأسد: الأنبوبي اللطيف مقابل الغازي السام",
      seoDescription: "مقارنة واقعية بين فرس البحر والسمكة الأسد: سمكة صغيرة منتصبة أنبوبية الخطم مقابل مفترس مخطّط سام — دون فائز مختلق.",
      keywords: ["فرس البحر مقابل السمكة الأسد", "مقارنة أسماك الشعاب"],
imageAlt: "فرس بحر وسمكة أسد معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "african-elephant-vs-asian-elephant",
    animalASlug: "african-bush-elephant",
    animalBSlug: "asian-elephant",
    imageQueries: ["African elephant and Asian elephant comparison", "Loxodonta africana Elephas maximus", "elephant ear size difference"],
    sources: [
      { title: "IUCN Red List assessments, Loxodonta africana and Elephas maximus", publisher: "IUCN" },
      { title: "Elefantoid species comparison", publisher: "San Diego Zoo Wildlife Alliance" },
    ],
    en: {
      title: "African Elephant vs Asian Elephant", slug: "african-elephant-vs-asian-elephant",
      summary: "The two living branches of the elephant family tree — one the largest land animal on Earth, the other the biggest in Asia — separated by millions of years of evolution and thousands of kilometres, yet far more alike in body and mind than their appearance suggests.",
      keyDifferences:
        "The African bush elephant is the larger: documented shoulder height of 2.5–3.4 m and head-body length to 7.5 m, with ears shaped roughly like the African continent and a gently concave back; the Asian elephant stands 2.0–3.2 m at the shoulder, reaches about 5.5–6.4 m in head-body length, and has smaller, rounded ears and a domed or convex back. African elephants (both sexes) normally carry visible tusks, while among Asian elephants tusks are mostly a male trait and many bulls grow none. The African trunk ends in two finger-like tips, the Asian trunk in one. Socially, African bush elephants form tightly matriarch-led family units in which the oldest female leads, whereas Asian elephant societies are looser, smaller 'fission–fusion' groups that split and reunite. Their ranges do not overlap: the African bush elephant lives across sub-Saharan Africa, the Asian elephant in fragmented pockets of South and Southeast Asia.",
      similarities:
        "Both are warm-blooded 'pachyderm' proboscideans with a prehensile trunk of tens of thousands of muscles, both communicate partly in infrasound below human hearing, both endure the longest gestation of any mammal (about 18–22 months, with the African slightly longer) and a roughly 60–70-year lifespan, both are powerful swimmers, and both are IUCN-listed Endangered — the African savanna (bush) species since the 2021 split, the Asian elephant for decades.",
      body:
        "African and Asian elephants last shared a common ancestor millions of years ago, and the comparison between them is one of the genuinely fascinating in the animal world because the differences are visible at a glance. The African bush elephant holds the title of the largest living land animal, standing higher, longer and heavier than its Asian relative, who is nevertheless Asia's biggest land mammal. The most reliable field marks are the ears — the African's large, continent-shaped ear versus the Asian's smaller, rounded one — the back's line, concave versus domed, and the trunk's tip, which ends in two grasping 'fingers' in the African species and one in the Asian. Behaviourally they echo each other: both form deeply bonded social groups, both learn from their elders, both grieve and both shape the landscape by breaking trails and scattering seeds. What separates them most today is a human story: the Asian elephant lives alongside the densest human populations on Earth and survives on a fraction of its historical range, while the larger African species is hit hardest by the ivory trade, with both classified Endangered.",
      seoTitle: "African vs Asian Elephant: Key Differences Explained",
      seoDescription: "A factual African vs Asian elephant comparison: documented size, ears, trunk, tusks, social structure, range and conservation status.",
      keywords: ["african vs asian elephant", "elephant comparison", "elephant species differences", "asian elephant vs african elephant"],
      imageAlt: "An African bush elephant and an Asian elephant shown side by side",
    },
    ar: {
      title: "الفيل الأفريقي مقابل الفيل الآسيوي", slug: "african-elephant-vs-asian-elephant",
      summary: "فرعان على قيد الحياة من شجرة عائلة الفيلة — أحدهما أكبر حيوان بري على وجه الأرض، والآخر أكبر حيوان في آسيا — يفصل بينهما ملايين السنين وآلاف الكيلومترات، ومع ذلك أكثر تشابهًا في الجسد والعقل مما يوحي به مظهرهما.",
      keyDifferences:
        "الفيل الأفريقي (فيل السافانا) هو الأكبر: ارتفاع موثق 2.5–3.4 م عند الكتف وطول رأس–جسم يصل 7.5 م، بآذان على شكل خريطة أفريقيا تقريبًا وظهر مقعر بلطف؛ أما الفيل الآسيوي فيقف 2.0–3.2 م عند الكتف ويصل طول رأسه–جسمه نحو 5.5–6.4 م، وله آذان أصغر مستديرة وظهر محدب. تمتلك الفيلة الأفريقية (الإناث والذكور) أنيابًا مرئية عادةً، بينما الأنياب عند الآسيويين صفة ذكورية غالبًا، وكثير من الذكور لا ينمو لهم ناب. وينتهي خرطوم الأفريقي بطرفين إصبعيين، والآسيوي بطرف واحد. اجتماعيًا، تشكل الفيلة الأفريقية وحدات عائلية صارمة تقودها الأنثى الأكبر، بينما مجتمعات الآسيويين مجموعات 'انشطار–اندماج' أصغر وأرخى تفترق وتتجمع. ولا يتداخل مداهما: يعيش الأفريقي عبر أفريقيا جنوب الصحراء، والآسيوي في جيوب متجزأة في جنوب وجنوب شرق آسيا.",
      similarities:
        "كلاهما 'كثير المظهر' من رتبة الخرطوميات بخرطوم قابل للإمساك من عشرات آلاف العضلات، ويتواصلان جزئيًا بموجات تحت صوتية دون مجال سمع البشر، ويتحملان أطول حمل عند الثدييات (نحو 18–22 شهرًا، مع ميل الأفريقي للطول)، وعمرًا يبلغ نحو 60–70 عامًا، وكلاهما سبّاح قوي، وكلاهما مدرج «مهددًا بالانقراض» في القائمة الحمراء — النوع الأفريقي (فيل السافانا) منذ تقسيم 2021، والآسيوي منذ عقود.",
      body:
        "تقاسم الفيلان الأفريقي والآسيوي سلفًا مشتركًا قبل ملايين السنين، والمقارنة بينهما من أكثر مقارنات عالم الحيوان إمتاعًا لأن الفروق ظاهرة للعين. يحتفظ الفيل الأفريقي بلقب أكبر حيوان بري على وجه الأرض، أطول وأثقل وأعلى من قريبه الآسيوي، الذي يظل مع ذلك أكبر الثدييات البرية في آسيا. أكثر علامات التمييز موثوقية هي الآذان — الأذن الأفريقية الكبيرة على شكل القارة مقابل الأذن الآسيوية الأصغر المستديرة — وخط الظهر، المقعر مقابِل المحدب، وطرف الخرطوم الذي ينتهي بـ'إصبعين' ملتقطين عند الأفريقي وواحد عند الآسيوي. سلوكيًا يعكس كل منهما الآخر: كلاهما يكوّن مجموعات اجتماعية عميقة الترابط، ويتعلم من الكبار، ويحزن، ويشكل المشهد الطبيعي بكسر الممرات ونثر البذور. وما يفرق بينهما اليوم أشد ما يكون قصة بشرية: يعيش الآسيوي وسط أشد تجمعات بشرية اكتظاظًا على الأرض ويبقى على كسر من نطاقه التاريخي، بينما يُصاب الأفريقي الأكبر بشدة من تجارة العاج، وكلاهما مصنف مهددًا بالانقراض.",
      seoTitle: "الفيل الأفريقي مقابل الفيل الآسيوي: الفروق الأساسية",
      seoDescription: "مقارنة واقعية بين الفيل الأفريقي والآسيوي: الحجم الموثق والآذان والخرطوم والأنياب والبنية الاجتماعية والمدى وحالة الحفظ.",
      keywords: ["الأفريقي مقابل الآسيوي الفيل", "مقارنة الفيلة", "فروق أنواع الفيلة", "الفيل الآسيوي مقابل الأفريقي"],
      imageAlt: "فيل أفريقي وفيل آسيوي معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "ostrich-vs-emu",
    animalASlug: "ostrich",
    animalBSlug: "emu",
    imageQueries: ["ostrich and emu comparison", "Struthio camelus Dromaius novaehollandiae", "large flightless birds ostrich emu"],
    sources: [
      { title: "IUCN Red List assessments, Struthio camelus and Dromaius novaehollandiae", publisher: "IUCN / BirdLife" },
      { title: "Ratite biology comparison", publisher: "Britannica" },
    ],
    en: {
      title: "Ostrich vs Emu", slug: "ostrich-vs-emu",
      summary: "The two tallest birds on Earth, and the only birds with running, kicking legs built to outrun lions and dingoes — one Africa's two-toed giant, the other Australia's three-toed speedster, separated by oceans but shaping very similar lives.",
      keyDifferences:
        "The ostrich is the largest and tallest living bird: up to 2.8 m tall and 45–156 kg, with two toes, a sprint estimated near 70 km/h, and the largest eggs of any living bird (1.3–1.4 kg each). The emu is the second-tallest bird at up to about 1.9 m and 23–58 kg, has three toes, sprints at about 48 km/h, and lays green eggs of up to about 680 g. The ostrich relies on speed in open country and a kick that can kill a lion; the emu adds strong swimming and a two-metre vertical leap. Their ranges do not overlap — the ostrich is native to sub-Saharan Africa, the emu to Australia — and while the ostrich scatters into loose flocks, the emu is usually seen alone or in small family parties.",
      similarities:
        "Both are flightless 'ratite' birds built for running, both defend themselves with powerful kicks, both incubate via the male (the ostrich taking the night shift, the emu the full eight weeks), both feed on plants plus insects, both swallow stones to grind food in the gizzard, and both are IUCN Least Concern with healthy wild populations.",
      body:
        "Ostriches and emus never meet in the wild, yet they evolved the same unconventional answer to a life without flight: become a fast, powerful runner. The ostrich, king of the record books, is the taller and heavier — its two-toed foot is the only one of its kind among living birds and springs it along at roughly 70 km/h when fleeing predators, with a kick strong enough to break a lion's skull. The emu, Australia's tallest native bird, is the lighter, shorter sprinter, reaching about 48 km/h, but it adds talents the ostrich never needed: it swims strongly, leaps two metres straight up, and is the only bird with true calf muscles driving its stride. Family duties echo closely: the male ostrich takes the night incubation in the communal nest and both parents raise the chicks, while the male emu single-handedly incubates the clutch for eight weeks, eating almost nothing and losing up to a third of his body weight. Where their records diverge is conservation — an Australian army famously lost a machine-gun cull against the emu in 1932, and both species remain common today, with the Arabian ostrich the only recent extinction in the group.",
      seoTitle: "Ostrich vs Emu: Size, Speed & Real Differences",
      seoDescription: "A factual ostrich vs emu comparison: the two tallest birds on Earth, documented height, weight, speed, eggs and incubation roles.",
      keywords: ["ostrich vs emu", "flightless bird comparison", "ratite comparison", "largest birds"],
      imageAlt: "An ostrich and an emu shown side by side",
    },
    ar: {
      title: "النعامة مقابل الإيمو", slug: "ostrich-vs-emu",
      summary: "أطول طائرين على وجه الأرض، والطائران الوحيدان بساقين عدوّتين ركلّيتين صُممتا ليتفوقا على الأسود وكلاب الدنغو — عملاق أفريقيا ذو الإصبعين، وحصان أستراليا السريع ذو الأصابع الثلاثة، تفصل بينهما المحيطات لكنهما يصوغان حياتين متشابهتين جدًا.",
      keyDifferences:
        "النعامة أكبر وأطول طائر حي: ارتفاع حتى 2.8 م ووزن 45–156 كجم، بإصبعين، وعدو تقديري قرب 70 كم/س، وأكبر بيض عند أي طائر حي (1.3–1.4 كجم للبيضة). الإيمو ثاني أطول الطيور قدًّ حتى نحو 1.9 م و23–58 كجم، وله ثلاثة أصابع، ويجري بسرعة نحو 48 كم/س، ويضع بيضًا أخضر يصل وزنه نحو 680 جم. تعتمد النعامة على السرعة في الأراضي المفتوحة وركلة تقتل الأسد؛ ويضيف الإيمو سباحة قوية وقفزة عمودية مترين. ولا يتداخل مداهما — النعامة أصيلة في أفريقيا جنوب الصحراء، والإيمو في أستراليا — وبينما تتفرق النعامة في أسراب فضفاضة، يُشاهد الإيمو عادةً منفردًا أو في جماعات عائلية صغيرة.",
      similarities:
        "كلاهما طائر 'لاتعري' لا يطير مبني للعدو، ويدافعان عن نفسيهما بركلات قوية، ويقوم الذكر بالحضانة فيهما (النعامة في الوردية الليلية، والإيمو الأسابيع الثمانية كاملة)، ويتغذيان على النباتات والحشرات معًا، ويبتلعان حصوات لطحن الطعام في القانصة، وكلاهما في القائمة الحمراء ضمن «الأقل خطورة» بجمهرات برية سليمة.",
      body:
        "لا يلتقي النعام والإيمو في البرية أبدًا، لكنهما توصلا إلى الإجابة غير التقليدية نفسها لحياة بلا طيران: كن عدوًا سريعًا قويًا. النعامة ملكة سجلات الأرقام، أطول وأثقل — قدمها ذات الإصبعين هي الوحيدة من نوعها بين الطيور الحية، تطلقها انطلاقًا بنحو 70 كم/س هربًا من المفترسات، بركلة تكسر جمجمة الأسد. الإيمو، أطول طائر أصلي في أستراليا، هو العدّاء الأخف والأقصر قوامًا، يبلغ نحو 48 كم/س، لكنه يضيف مواهب لم تحتجها النعامة يومًا: يسبح بقوة، ويقفز مترين عموديًا، وهو الطائر الوحيد صاحب عضلات ساق حقيقية تقود خطوته. ويتبادلان أدوار العائلة بصدى قريب: يحضن ذكر النعامة البيض في الوردية الليلية في العش الجماعي ويربي الصغار الأبوان معًا، بينما يحضن ذكر الإيمو البيض منفردًا ثمانية أسابيع، شبه صائم، ويفقد حتى ثلث وزنه. وأما أين تختلف سجلاتهما ففي صونه: جيش أسترالي خسر حملة رشاشات ضد الإيمو عام 1932، وكلاهما ما زال شائعًا اليوم، وكانت النعامة العربية الانقراض الحديثة الوحيدة في المجموعة.",
      seoTitle: "النعامة مقابل الإيمو: الحجم والسرعة والفروق الحقيقية",
      seoDescription: "مقارنة واقعية بين النعامة والإيمو: أطول طائرين على الأرض من حيث الارتفاع والوزن والسرعة والبيض وأدوار الحضانة الموثقة.",
      keywords: ["النعامة مقابل الإيمو", "مقارنة الطيور غير الطائرة", "مقارنة الرتيت", "اكبر الطيور"],
      imageAlt: "نعامة وإيمو معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "scorpion-vs-tarantula",
    animalASlug: "fat-tailed-scorpion",
    animalBSlug: "goliath-birdeater",
    imageQueries: ["Androctonus australis fat-tailed scorpion", "Goliath birdeater Theraphosa blondi tarantula", "desert scorpion", "tarantula Theraphosa"],
    sources: [
      { title: "Androctonus australis venom review", publisher: "Toxicon / ScienceDirect" },
      { title: "Theraphosa blondi biology", publisher: "Britannica" },
    ],
    en: {
      title: "Scorpion vs Tarantula", slug: "scorpion-vs-tarantula",
      summary: "Two of the most feared eight-legged predators alive, though the fear is real only from one side: the North African fat-tailed scorpion packs one of the deadliest venoms on Earth, while the Amazon's Goliath birdeater — the biggest spider by weight — is mostly a heavyweight by size.",
      keyDifferences:
        "The fat-tailed scorpion (Androctonus australis) reaches about 8–10 cm, is armed with a thick, arched tail ending in a venomous stinger, and carries a neurotoxic, cardiotoxic venom with a mouse LD50 of about 0.32 mg/kg — among the most potent of any scorpion and responsible for more human deaths in North Africa than any other species. The Goliath birdeater (Theraphosa blondi) is far heavier at up to about 175 g with a 9–13 cm body and a 20–30 cm leg span, but its venom is not dangerous to healthy humans; its real defence is flicked clouds of barbed, itching hairs. The scorpion is an old-line ambush hunter of desert nights; the tarantula is a burrow-based ambusher of the Amazonian forest floor. Their ranges do not overlap at all.",
      similarities:
        "Both are arachnids (Class Arachnida), both are eight-legged venomous invertebrate predators that hunt insects and small vertebrates, both are principally nocturnal ambush hunters, both defend themselves when cornered, and both are wildly over-feared relative to the actual threat they pose to people outside medical settings.",
      body:
        "Scorpions and tarantulas are the two archetypes of the feared 'creepy-crawly', and the honest comparison is bemusing: the scorpion is genuinely one of the most venomous animals alive while the 'giant' spider beside it is medically mild. The fat-tailed scorpion, a stocky North African species, compensates for its modest 10 cm with the enormous muscles of its tail and a sting it can swing over its head in any direction; its venom mixture of neurotoxins, cardiotoxins and myotoxins gives it a reputation as the most deadly scorpion in North Africa. The Goliath birdeater is a physical record-holder instead — the heaviest, longest-bodied spider on Earth, with fangs long enough to bite through a frog's skull, yet its sting-like bite is merely unpleasant to people, and it much prefers flicking irritating hairs at an enemy. Both are small-island predators in ecosystems we never see: scorpions mostly hunt by vibration and touch in the desert dark, tarantulas by the same senses across the rainforest floor. Neither species seeks out humans, and interacting with them safely — or fearing them accurately — depends entirely on knowing which of the two is which.",
      seoTitle: "Scorpion vs Tarantula: Venom, Size & Real Danger",
      seoDescription: "A factual scorpion vs tarantula comparison: the deadly fat-tailed scorpion versus the heavy but mild Goliath birdeater — the real venom gap.",
      keywords: ["scorpion vs tarantula", "scorpion spider comparison", "deadliest scorpion", "goliath birdeater venom"],
      imageAlt: "A fat-tailed scorpion and a Goliath birdeater tarantula shown side by side",
    },
    ar: {
      title: "العقرب مقابل الرتيلاء", slug: "scorpion-vs-tarantula",
      summary: "اثنان من أكثر مفترسات ثماني الأرجل إثارة للرعب على قيد الحياة، وإن كان الرعب حقيقيًا من جانب واحد فقط: عقرب شمال أفريقيا صاحب الذيل السميك يحمل أحد أفتك السموم على الأرض، بينما الرتيلاء العملاقة آكلة الطيور في الأمازون — أثقل عنكبوت وزنًا — معظَم قوتها في الحجم لا السمية.",
      keyDifferences:
        "العقرب صاحب الذيل السميك (Androctonus australis) يصل إلى نحو 8–10 سم، ومسلح بذيل سميك مقوس ينتهي بحمة لاسعة، ويحمل سمًّا عصبيًا وقلبيًا وعضليًا بقيمة LD50 عند الفأر نحو 0.32 ملجم/كجم — من بين أقوى سموم العقارب وأكثرها تسببًا في وفيات بشرية بشمال أفريقيا من أي نوع آخر. الرتيلاء العملاقة آكلة الطيور (Theraphosa blondi) أثقل بكثير حتى نحو 175 جم، بجسم 9–13 سم وامتداد أرجل 20–30 سم، لكن سمّها غير خطير على إنسان سليم؛ ودفاعها الحقيقي قذف غيمٍ من شعيرات شائكة مثيرة للحكة. العقرب صياد كمين عريق في ليالي الصحراء؛ والرتيلاء صائدة كمين في جحرها بأرضية غابات الأمازون. ومداهما لا يتداخل أصلًا.",
      similarities:
        "كلاهما من العنكبوتيات (طائفة Arachnida)، وكلاهما مفترس لا فقاري ثماني الأرجل سام يصطاد الحشرات والفقاريات الصغيرة، وكلاهما صياد كمين ليلي أساسًا، وكلاهما يدافع عن نفسه عند محاصرته، وكلاهما مُفرط في التخويف مقارنة بالتهديد الحقيقي للإنسان خارج السياقات الطبية.",
      body:
        "العقارب والرتيلاوات هما النمطان الأولان للدبيب المخيف، والمقارنة الصادقة بينهما مدهشة: فالعقرب سام بشكل حقيقي من أخطر حيوانات الأرض، بينما 'العنكبوت العملاق' إلى جانبه معتدل طبياً. العقرب صاحب الذيل السميك، النوع الشمال أفريقي الممتلئ، يعوّض عن طوله المتواضع البالغ 10 سم بعضلات ذيله الهائلة ولدغة يستطيع أرجحتها فوق رأسه بأي اتجاه؛ ومزيج سمّه من السموم العصبية والقلبية والعضلية يمنحه سمعة أفتك عقارب شمال أفريقيا. أما الرتيلاء العملاقة آكلة الطيور فصاحبة أرقام فيزيائية: أثقل وأطول عنكبوت جسمًا على الأرض، بأنياب تكفي لاختراق جمجمة ضفدع، غير أن لدغتها الشبيهة باللسعة مزعجة للإنسان فقط، وهي تفضل قذف شعيرات مهيجة على خصمها. كلاهما مفترس في عالم منعزل لا نراه: العقرب يصطاد بالاهتزاز واللمس في ظلمة الصحراء، والرتيلاء بالحواس نفسها عبر أرضية الغابة. لا يبحث أي منهما عن الإنسان، والتعامل معهما بأمان — أو الخوف منهما بدقة — يعتمد كليًا على معرفة أيهما هو أي.",
      seoTitle: "العقرب مقابل الرتيلاء: السم والحجم والخطر الحقيقي",
      seoDescription: "مقارنة واقعية بين العقرب والرتيلاء: العقرب القاتل صاحب الذيل السميك مقابل الرتيلاء العملاقة غير الخطيرة — فجوة السم الحقيقية.",
      keywords: ["العقرب مقابل الرتيلاء", "مقارنة العقرب والعنكبوت", "اخطر عقرب", "سم الرتيلاء العملاقة"],
      imageAlt: "عقرب سميك الذيل ورتيلاء عملاقة آكلة للطيور معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "cheetah-vs-leopard",
    animalASlug: "cheetah",
    animalBSlug: "leopard",
    imageQueries: ["cheetah and leopard comparison", "Acinonyx jubatus Panthera pardus", "cheetah spots leopard rosettes"],
    sources: [
      { title: "IUCN Red List assessments, Acinonyx jubatus and Panthera pardus", publisher: "IUCN" },
      { title: "Wilson, A.M. et al. (2013) — Locomotion dynamics of hunting in wild cheetahs, Nature 498", publisher: "Nature Portfolio" },
    ],
    en: {
      title: "Cheetah vs Leopard", slug: "cheetah-vs-leopard",
      summary: "Africa's two great spotted cats, frequently confused and genuinely opposite in design: the cheetah a slender daylight sprinter built to outrun prey on open savannah, the leopard a stocky, powerful, climbing ambusher built to outwit anything in almost any habitat.",
      keyDifferences:
        "The cheetah is built for speed: a light frame of 21–72 kg (most adults 35–65 kg), a deep chest, a flexible spine and a long tail, semi-retractable claws like sprint spikes, a top sprint of about 104 km/h on a captive straight track — though GPS-collar research on wild hunts shows top speed is rarely reached — and black 'tear lines' running from the eyes. The leopard is built for power: 20–90 kg with stockier, heavier forequarters, fully retractable claws, a top sprint of about 58 km/h, and rosette-shaped spots rather than solid dots. The cheetah hunts by day over open ground and abandons a chase within 20–30 seconds before overheating; the leopard hunts mostly by night, stalks and ambushes, and routinely hauls kills heavier than itself into trees. Their status in the same way: both IUCN Vulnerable, the cheetah with a population in the low thousands, the leopard with a shrinking but far larger range.",
      similarities:
        "Both are large spotted African felids that prey largely on medium-sized antelope, both are threatened by habitat fragmentation and conflict with livestock farmers, both have suffered heavy cub mortality for similar reasons, and both are far faster than a human over a short distance — though for entirely different reasons.",
      body:
        "Cheetah and leopard are Africa's most misidentified pair, so alike at a glance that many guides hedge until the animal covers its ground, yet they are opposites in nearly every measurable way. The cheetah is the racing greyhound of the cat world: light, deep-chested, sprung like a whip, its claws unsheathed as running grips and its hunts GPS-recorded at modest speeds with bursts rarely hitting the famous maximum, because in reality manoeuvrability and braking decide the kill. The leopard is the powerlifter: short-muzzled, heavy-boned and muscular, with broadly retractable claws, rosettes that vanish into shadow at dusk, and a documented habit of dragging prey twice its own weight up into trees. The daily lives are equally distinct — the cheetah patrols open savannah by daylight and loses a large share of kills to lions and hyenas; the leopard is a solitary, mostly nocturnal ambusher found in rainforest, desert and the edges of cities, thanks to a diet of almost anything. Both are IUCN Vulnerable, and the cheetah, with only a few thousand left, is the rarer of the two — while the leopard, far more widespread, still ranges over less than a third of its historical ground.",
      seoTitle: "Cheetah vs Leopard: Speed, Build & Real Differences",
      seoDescription: "A factual cheetah vs leopard comparison: documented size, sprint speed, claws, hunting strategy, range and conservation status.",
      keywords: ["cheetah vs leopard", "cheetah leopard difference", "spotted big cats", "cheetah speed leopard"],
      imageAlt: "A cheetah and a leopard shown side by side",
    },
    ar: {
      title: "الفهد الصياد مقابل النمر المرقط", slug: "cheetah-vs-leopard",
      summary: "أشهر قطّين مفلوقين في أفريقيا، يخلط بينهما كثيرًا وهما في الحقيقة تطبيقان متضادان للتصميم: الفهد الصياد عدّاء نحيل نهاري مبني ليتفوق على فريسته في السافانا المفتوحة، والنمر المرقط كمّين قوي ممتلئ متسلق مبني ليغالب أي شيء في أي موئل تقريبًا.",
      keyDifferences:
        "الفهد الصياد مبني للسرعة: هيكل خفيف 21–72 كجم (معظم البالغين 35–65 كجم)، وصدر عميق وعمود فقري مرن وذيل طويل، ومخالب شبه قابلة للطيّ كمسامير العدو، وعدو أقصى يبلغ نحو 104 كم/س على مسار أسير مستقيم — مع أن أبحاث الياقات المعتمدة على الأقمار الاصطناعية على مطاردات برية تُظهر أن السرعة القصوى نادرًا ما تُبلَغ — وخطوط 'دموع' سوداء تنحدر من العينين. النمر المرقط مبني للقوة: 20–90 كجم بأطراف أمامية ممتلئة أثقل، ومخالب قابلة للطيّ بالكامل، وعدو أقصى نحو 58 كم/س، وعلامات وردية (rosettes) بدل النقط الصماء. يصطاد الفهد نهارًا في الأراضي المفتوحة ويتخلى عن المطاردة خلال 20–30 ثانية قبل أن يسخن؛ والنمر يصطاد ليلًا غالبًا، يتربص ويسدد كمينًا، ويرفع فريسته التي قد تزن ضعف وزنه إلى الأشجار عادةً. ووضعهما محفوظًا متشابه: كلاهما في القائمة الحمراء «معرض للخطر»، الفهد بجمهرة تبلغ بضعة آلاف، والنمر بمدى يتقلص لكنه أكبر بكثير.",
      similarities:
        "كلاهما قطّ أفريقي كبير مرقط يفترس غالبًا الظباء متوسطة الحجم، وكلاهما مهدد بتجزئة الموئل وبالصراع مع مربي الماشية، وكلاهما يعاني نسبة وفيات صغار عالية لأسباب متقاربة، وكلاهما أسرع من أي إنسان بمسافة قصيرة — وإن لأسباب مختلفة كليًا.",
      body:
        "الفهد الصياد والنمر المرقط هما أكثر زوج من الحيوانات الأفريقية يُخطأ في تمييزه، متشابهان للوهلة حتى يتردد المرشدون في الحكم قبل أن يقطع الحيوان أرضه، لكنهما نقيضان في كل قياس تقريبًا. الفهد هو السلوقي المُسابق في عالم القطط: خفيف، عميق الصدر، مطلق كالسوط، مخالبه مكشوفة كمقابض عدو، ومطارداته مسجلة بأشرطة GPS بسرعات معتدلة مع اندفاعات نادرًا ما تبلغ الحديث الشهير الأقصى، لأن المناورة والكبح هما اللذان يقرران القتل في الواقع. النمر هو رافع الأثقال: قصير الخطم، ثقيل العظام، عضلي، بمخالب قابلة للطيّ على نطاق واسع، وعُلوْمات وردية تختفي في الظل عند الغسق، وعادة موثقة لنقل فريسة تزن مثلي وزنه إلى الأشجار. والحياتان اليوميتان متباينتان بنفس الحدة — الفهد يدور في السافانا المفتوحة نهارًا ويخسر حصة كبيرة من فرائسه للأسود والضباع؛ والنمر كمّين منفرد ليلي غالبًا يوجَد في الغابات المطيرة والصحراء وأطراف المدن، بفضل غذاء من كل شيء تقريبًا. كلاهما «معرض للخطر» في القائمة الحمراء، والفهد — الذي لم يبق منه سوى بضعة آلاف — هو الأندر بينهما؛ بينما النمر، الأوسع انتشارًا بكثير، ما زال يمدى على أقل من ثلث أراضيه التاريخية.",
      seoTitle: "الفهد الصياد مقابل النمر المرقط: السرعة والبنية والفروق الحقيقية",
      seoDescription: "مقارنة واقعية بين الفهد الصياد والنمر المرقط: الحجم الموثق، سرعة العدو، المخالب، إستراتيجية الصيد، المدى وحالة الحفظ.",
      keywords: ["الفهد الصياد مقابل النمر المرقط", "الفرق بين الفهد والنمر", "القطط الكبيرة المرقطة", "سرعة الفهد والنمر"],
      imageAlt: "فهد صياد ونمر مرقط معروضان جنبًا إلى جنب",
    },
  },

  // ===========================================================================
  {
    slug: "green-anaconda-vs-burmese-python",
    animalASlug: "green-anaconda",
    animalBSlug: "burmese-python",
    imageQueries: ["green anaconda and Burmese python", "Eunectes murinus Python bivittatus", "giant constrictor comparison"],
    sources: [
      { title: "IUCN Red List assessments, Eunectes murinus and Python bivittatus", publisher: "IUCN" },
      { title: "Boid/Pythonid size and ecology reviews", publisher: "USGS / peer-reviewed summaries" },
    ],
    en: {
      title: "Green Anaconda vs Burmese Python", slug: "green-anaconda-vs-burmese-python",
      summary: "The largest snakes alive — but they set different records: the South American green anaconda is the heaviest snake on Earth, while the Burmese python, a big Asian constrictor, stretches among the longest — and is now a devastating invasive predator in Florida.",
      keyDifferences:
        "The green anaconda (Eunectes murinus) is the heaviest living snake at 30–227 kg documented, with females dramatically larger than males, a 3.0–5.5 m body built thick around a semi-aquatic life in South American rivers and swamps, and live birth. The Burmese python (Python bivittatus) is more slender and climbs and swims a broad wetland niche in Asia, reaching a documented 3–5.8 m with typical adults 3–5 m, lays 10–60 eggs that the female incubates by coiling around them, and is IUCN Vulnerable in its shrinking native range — yet invasive in the Florida Everglades, where escapees have established a huge and ecologically damaging population. The two never meet naturally, separated by an ocean.",
      similarities:
        "Both are among the largest snakes in existence, both are powerful non-venomous constrictors that kill prey — from rodents to deer — by tightening until circulation and breathing stop rather than by crushing, both are strongly semi-aquatic ambush predators with eyes and nostrils placed high on the head for watching while almost submerged, and both are solitary outside breeding.",
      body:
        "Green anaconda and Burmese python are the two heavyweights of the snake world, and each holds a different record. The green anaconda takes the title for mass: heaviest snake alive, with well-documented females of over 100 kg in its flooded South American grassland-river world, where it lies in wait for capybaras and caimans that wander drinkward. The Burmese python's claim is length: a long, heat-pit-sensing constrictor of Asian wetlands whose biggest documented individuals approach 5.8 m, though reports of far longer specimens remain unverified. Both kill by constriction the same verified way — clamping around the chest until blood flow and breathing stop — and both are strikingly good swimmers. Their fates diverge dramatically: the anaconda remains a Least Concern giant of a remote basin, while the Burmese python is Vulnerable in Asia yet runs wild in the Everglades as one of the most damaging invasive vertebrates in North America, able to swallow white-tailed deer and alligators. For sheer size, the anaconda outweighs; in the record book, the python out-lengthens — and no wild encounter ties them, because they live an ocean apart.",
      seoTitle: "Green Anaconda vs Burmese Python: Weight, Length & Range",
      seoDescription: "A factual green anaconda vs Burmese python comparison: documented weight and length records, constriction, live birth versus eggs, and the Florida invasion.",
      keywords: ["green anaconda vs burmese python", "giant snake comparison", "heaviest snake", "python anaconda difference"],
      imageAlt: "A green anaconda and a Burmese python shown side by side",
    },
    ar: {
      title: "الأناكوندا الخضراء مقابل البايثون البورمي", slug: "green-anaconda-vs-burmese-python",
      summary: "أكبر الأفاعي الحية — لكن كلًا منهما يحمل رقمًا مختلفًا: الأناكوندا الخضراء في أمريكا الجنوبية أثقل أفعى على الأرض، بينما البايثون البورمي، الخناق الآسيوي الضخم، من أطولها — وهو اليوم مفترس غازٍ مدمر في فلوريدا.",
      keyDifferences:
        "الأناكوندا الخضراء (Eunectes murinus) أثقل أفعى حية بوزن موثق 30–227 كجم، والإناث أكبر من الذكور بشكل درامي، وجسم 3.0–5.5 م سميك مبني حول حياة شبه مائية في أنهار ومستنقعات أمريكا الجنوبية، وتلد صغارًا حية. البايثون البورمي (Python bivittatus) أرشق ويسبح ويتسلق في موئل أراضٍ رطبة واسع في آسيا، ويبلغ طولًا موثقًا 3–5.8 م بمعدل بالغين 3–5 م، وتضع الأنثى 10–60 بيضة تحضنها بالالتفاف حولها، وهو في القائمة الحمراء «معرض للخطر» في نطاقه الآسيوي المتقلص — غير أنه غازٍ في مستنقعات إيفرغلادز بفلوريدا، حيث أسّس هاربون من تربية الأسْر جمهرة ضخمة مدمرة بيئيًا. لا يلتقي الاثنان طبيعيًا أبدًا، بينهما محيط.",
      similarities:
        "كلاهما من أكبر الأفاعي وجودًا، وكلاهما خانق قوي غير سام يقتل فريسته — من القوارض إلى الأيائل — بالشد حتى يتوقف الدوران والتنفس لا بالسحق، وكلاهما كمّين شبه مائي قوي بعينين ومنخرين أعلى الرأس ليرقب وهو شبه مغمور، وكلاهما منعزل خارج موسم التكاثر.",
      body:
        "الأناكوندا الخضراء والبايثون البورمي هما ثقلا العالم الأفْعُوَاني، وكلاهما يحمل رقمًا مختلفًا. تأخذ الأناكوندا الخضراء لقب الكتلة: أثقل أفعى حية، بإناث موثقة تتجاوز 100 كجم في عالمها العشبي النهري المغمور بأمريكا الجنوبية، حيث تتربص للكابيبارا والكيمنات القاصدة الماء. وادعاء البايثون البورمي هو الطول: خانق طويل حساسٌ للحرارة في الأراضي الرطبة الآسيوية، تقارب أكبر أفراده الموثقة 5.8 م، وإن كانت روايات الأفراد الأطول غير مثبتة. وكلاهما يقتل بالخنق الطريقة الموثقة نفسها — بالتشبث حول الصدر حتى يتوقف جريان الدم والتنفس — وكلاهما سبّاح مذهل. ويتشعب مصيرهما بشدة: تبقى الأناكوندا عملاق «أقل خطورة» في حوض بعيد، بينما البايثون البورمي معرض للخطر في آسيا ويجوب إيفرغلادز بلا ضوابط بوصفه من أخطر الفقاريات الغازية في أمريكا الشمالية، قادرًا على ابتلاع أيل أبيض الذيل وتماسيح. في الكتلة، تتجاوز الأناكوندا؛ وفي سجل الأرقام، يزيد البايثون طولًا — ولا تجمعهما مواجهة برية لأن بحرًا يفصل بين حياتيهما.",
      seoTitle: "الأناكوندا الخضراء مقابل البايثون البورمي: الوزن والطول والمدى",
      seoDescription: "مقارنة واقعية بين الأناكوندا الخضراء والبايثون البورمي: سجلات الوزن والطول الموثقة، الخنق، الولادة الحية مقابل البيض، وغزو فلوريدا.",
      keywords: ["الاناكوندا الخضراء مقابل البايثون البورمي", "مقارنة الافاعي العملاقة", "اثقل افعى", "الفرق بين البايثون والاناكوندا"],
      imageAlt: "أناكوندا خضراء وبايثون بورمي معروضان جنبًا إلى جنب",
    },
  },
];
