/**
 * The White Shark Café and transoceanic migration.
 *
 * SOURCING NOTE: strong. Satellite tagging produced the original discovery
 * (TOPP / Block lab), a 2018 research cruise investigated the site directly,
 * and Nicole's Africa–Australia track was published in Science (Bonfil et al.
 * 2005). Everything load-bearing here comes from tag data, not observation.
 */

export default {
  key: "great-white-migration",
  publishedAt: "2026-05-11",
  category: "marine",
  tags: ["shark", "migration", "field-research", "south-africa", "north-america"],
  imageQueries: [
    "great white shark swimming ocean",
    "Carcharodon carcharias underwater",
    "white shark surface Pacific",
  ],

  sources: [
    { title: "Bonfil, R. et al. (2005) — 'Transoceanic migration, spatial dynamics, and population linkages of white sharks', Science 310", publisher: "AAAS", note: "Documented Nicole's ~11,000 km migration from South Africa to Australia and her return." },
    { title: "Block, B.A. et al. — Tagging of Pacific Predators (TOPP) satellite tracking of white sharks", publisher: "Stanford University / Monterey Bay Aquarium", note: "Original identification of the mid-Pacific offshore aggregation area." },
    { title: "Schmidt Ocean Institute / R/V Falkor White Shark Café expedition, 2018", publisher: "Schmidt Ocean Institute", url: "https://schmidtocean.org/", note: "Direct oceanographic survey finding a productive deep scattering layer rather than an open-ocean desert." },
    { title: "Jorgensen, S.J. et al. — philopatry and migratory behaviour in northeastern Pacific white sharks", publisher: "Proceedings of the Royal Society B", note: "Return fidelity to coastal sites between offshore migrations." },
  ],

  en: {
    title: "The White Shark Café: Where Great Whites Disappear To",
    slug: "white-shark-cafe-migration",
    imageAlt: "A great white shark swimming through open blue water near the surface",
    excerpt:
      "Every winter, great white sharks leave the California coast and swim into the middle of the Pacific — to a place researchers assumed was an empty desert. Satellite tags found it. A research ship went to look. What they found rewrote the assumption.",
    seoTitle: "The White Shark Café: Great White Shark Migration Explained",
    seoDescription:
      "Satellite tags revealed great white sharks migrate to a remote mid-Pacific site each year. What the 2018 expedition found, and the shark that crossed an ocean.",
    ogTitle: "The White Shark Café: Where Great Whites Vanish To",
    ogDescription:
      "A remote patch of open Pacific, hundreds of dives a day, and an 11,000-kilometre round trip.",
    keywords: ["white shark cafe", "great white shark migration", "shark satellite tagging", "nicole shark", "shark diving behaviour"],
    keyTakeaways: [
      "Great white sharks from the California coast migrate each year to a remote area of open Pacific roughly halfway to Hawaii, nicknamed the White Shark Café.",
      "The site was discovered through satellite tagging, not observation — nobody would have found it by looking.",
      "A 2018 research expedition found the area is not a biological desert: it holds a rich deep scattering layer of small fish and squid.",
      "Tagged males performed repeated rapid dives, in some cases well over a hundred per day, to depths of several hundred metres.",
      "A shark named Nicole was tracked from South Africa to Australia and back — roughly 11,000 km each way — in under nine months.",
      "Sharks return with high fidelity to the same coastal sites between migrations, meaning these are round trips, not dispersals.",
    ],
    faq: [
      {
        question: "What is the White Shark Café?",
        answer:
          "An area of the open Pacific roughly midway between Baja California and Hawaii where great white sharks from the North American coast congregate for months each year. The name is informal, coined by the researchers who found the aggregation in satellite tracking data.",
      },
      {
        question: "Why do great white sharks go there?",
        answer:
          "The most likely answer is a combination of feeding and mating. The 2018 expedition found abundant mesopelagic life — small fish and squid in a deep layer — which contradicts the earlier assumption that the region was barren. The intense repeated diving behaviour of males also suggests a possible courtship or display function, though that is not settled.",
      },
      {
        question: "How far do great white sharks migrate?",
        answer:
          "Thousands of kilometres routinely. The most extreme documented case is a female known as Nicole, tracked from South Africa to Western Australia and back, covering roughly 11,000 km in each direction and completing the round trip in under nine months.",
      },
      {
        question: "How do researchers track sharks across an ocean?",
        answer:
          "With two kinds of tag. Pop-up archival tags record depth, temperature and light, then detach on a set date, float to the surface and transmit their data by satellite. Fin-mounted satellite tags transmit position directly whenever the fin breaks the surface. Acoustic tags, detected by fixed receivers, cover coastal movements in finer detail.",
      },
    ],
    markdown: `For most of the twentieth century, the great white shark was a coastal animal. That was not a finding. It was an artefact of where people could see them.

Sharks were observed near seal colonies, near shorelines, near the places boats go. When they left those places, they simply stopped being data. The reasonable assumption was that they moved along the coast.

Satellite tags broke that assumption completely, and what they revealed was stranger than anyone had proposed.

## The tag changes the question {#tags}

The technology matters here, so it is worth being specific about it.

A pop-up archival tag is attached to the shark and records depth, water temperature and light levels continuously. On a pre-programmed date it releases, floats to the surface, and uploads its stored data to a satellite. The light readings allow an approximate position to be reconstructed for each day. The animal does not need to be seen again.

Fin-mounted satellite tags work differently: when the dorsal fin breaks the surface, the tag transmits a position directly, giving much higher accuracy but only when the shark surfaces.

Together these turned the white shark from an animal glimpsed at feeding sites into an animal whose year could be reconstructed. And the reconstruction showed that white sharks off California were not staying near the coast at all. Each winter they headed out into open ocean, travelled for weeks, and stopped — in a specific area, roughly halfway to Hawaii, where they stayed for months.

Multiple sharks. The same region. Every year.

## An empty place that was not empty {#the-cafe}

The researchers called it the White Shark Café, half-jokingly, and the joke carried an assumption.

The region sits in what oceanographers classify as an ocean gyre — the mid-ocean areas long characterised as biological deserts, low in nutrients and low in surface productivity. On the face of it, a large predator choosing to spend months there made no sense at all. It looked like driving into the Sahara for lunch.

In 2018 an expedition went to find out, working from a research vessel with the specific goal of characterising the water column where the sharks were spending their time.

The surface was indeed unproductive. But beneath it lay a substantial deep scattering layer — the band of small fish, squid and crustaceans that occupies the mesopelagic zone and rises toward the surface at night. Far from empty, it was a concentrated, if deep, food resource.

That single finding resolved the paradox. The sharks were not crossing an ocean to sit in a void. They were going to a place where food is abundant but requires diving several hundred metres to reach — which is exactly what the tag data showed them doing.

## The diving {#diving}

The dive records are the part that remains genuinely puzzling.

Sharks at the site dived repeatedly and deeply. Males in particular performed rapid, sustained diving — descending and ascending in a pattern that, in some individuals, occurred over a hundred times in a single day, reaching depths of several hundred metres.

Feeding explains some of this. Following a vertically migrating prey layer means moving up and down with it, and the intensity increases when the layer is deep.

But the sheer rate of the male diving, and the fact that it differs from what females do, has led researchers to suggest it may also serve a display or courtship function — a physical demonstration performed in an area where sharks aggregate. That remains a hypothesis. It has not been observed directly, and the honest position is that the behaviour is well documented and not yet fully explained.

## Nicole {#nicole}

The single most remarkable tracking result did not come from the Pacific.

In 2003 a female white shark was tagged off South Africa. She was named Nicole. Her tag data showed her leaving the African coast and swimming east, across the entire Indian Ocean, arriving in Western Australian waters — a journey of roughly 11,000 kilometres, completed in under 100 days, in close to a straight line.

Then she came back. Photographic identification confirmed her return to South African waters, completing a round trip in under nine months.

Two things about this were unprecedented. The first is the distance and directness: this was not wandering, it was navigation, over an ocean basin with no landmarks. How white sharks achieve that is not resolved, though it likely draws on the same toolkit — geomagnetic sensing, celestial cues, olfactory gradients — used by other long-distance migrants, discussed in {{link:animal-migration-navigation|how migrating animals find their way}}.

The second is what it implied about populations. If individual sharks routinely cross ocean basins, then white shark populations that had been treated as separate management units may exchange individuals. That has direct consequences for how the species is protected, since protection in one country is undermined if the same animals are unprotected in another.

## Fidelity, not wandering {#fidelity}

The counterpart to all this long-distance movement is how precisely the sharks come back.

Tagged individuals in the northeastern Pacific return to the same coastal aggregation sites year after year, timed to the seasonal availability of seals and sea lions. The offshore migration is not dispersal; it is one leg of a repeating annual circuit, with the coastal phase serving feeding and the offshore phase serving whatever the Café serves.

That fidelity is what makes them vulnerable and what makes them studiable. An animal that returns predictably can be found, tagged, photographed and identified — which is how the population-level picture was assembled at all.

It is also why the disappearance of white sharks from South African sites, driven by orca predation and covered in {{link:orca-vs-great-white|orcas hunting great white sharks}}, was so immediately obvious. When an animal has shown up at the same place every year for two decades, its absence is a measurement.

## What this changes about the animal {#reframing}

The white shark of popular imagination is a coastal ambush predator defined by its relationship with seals and, in fiction, with people. The tagging record describes something else: a highly migratory, deep-diving, ocean-basin-scale animal that spends a substantial part of its year hundreds of metres down in open water, thousands of kilometres from any coast.

That reframing has practical weight. Conservation measures built around coastal protection address only part of the animal's life. And the popular framing of the species as a danger to humans is, as the record in {{link:shark-attack-statistics|what the shark attack file actually shows}} makes clear, a poor guide to what these animals do with their time.

Most of a great white's year, it turns out, is spent somewhere no human has ever seen it.
`,
  },

  ar: {
    title: "مقهى القرش الأبيض: إلى أين تختفي القروش البيضاء الكبيرة",
    slug: "white-shark-cafe-migration",
    imageAlt: "قرش أبيض كبير يسبح في مياه زرقاء مفتوحة قرب السطح",
    excerpt:
      "في كل شتاء تغادر أسماك القرش الأبيض الكبير ساحل كاليفورنيا وتسبح إلى وسط المحيط الهادئ، إلى موضع افترض الباحثون أنه صحراء خاوية. عثرت عليه أجهزة التتبع بالأقمار الصناعية، ثم ذهبت سفينة بحثية لترى. وما وجدته قلب الافتراض.",
    seoTitle: "مقهى القرش الأبيض: شرح هجرة القرش الأبيض الكبير",
    seoDescription:
      "كشف التتبع بالأقمار الصناعية هجرة القروش البيضاء سنويًا إلى موضع ناءٍ وسط المحيط الهادئ. ما الذي وجدته بعثة 2018، والقرش الذي عبر محيطًا.",
    ogTitle: "مقهى القرش الأبيض: إلى أين تختفي القروش البيضاء",
    ogDescription: "رقعة نائية من المحيط المفتوح، ومئات الغطسات يوميًا، ورحلة ذهاب وإياب طولها أحد عشر ألف كيلومتر.",
    keywords: ["مقهى القرش الأبيض", "هجرة القرش الأبيض", "تتبع القروش بالأقمار الصناعية", "القرش نيكول", "سلوك غطس القروش"],
    keyTakeaways: [
      "تهاجر القروش البيضاء الكبيرة من ساحل كاليفورنيا سنويًا إلى منطقة نائية من المحيط الهادئ المفتوح في منتصف الطريق إلى هاواي تقريبًا، تُلقّب بمقهى القرش الأبيض.",
      "اكتُشف الموقع عبر التتبع بالأقمار الصناعية لا بالرصد؛ فما كان أحد ليجده بالنظر.",
      "وجدت بعثة بحثية عام 2018 أن المنطقة ليست صحراء بيولوجية: إذ تحوي طبقة تشتت عميقة غنية بالأسماك الصغيرة والحبار.",
      "أدّت الذكور المطوّقة غطسات سريعة متكررة، تجاوزت في بعض الحالات مئة غطسة يوميًا، إلى أعماق تبلغ مئات الأمتار.",
      "تُوبع قرش يُدعى نيكول من جنوب أفريقيا إلى أستراليا وبالعكس — نحو أحد عشر ألف كيلومتر في كل اتجاه — في أقل من تسعة أشهر.",
      "تعود القروش بوفاء عالٍ إلى المواقع الساحلية نفسها بين الهجرات، فهذه رحلات ذهاب وإياب لا تفرّق.",
    ],
    faq: [
      {
        question: "ما هو مقهى القرش الأبيض؟",
        answer:
          "منطقة من المحيط الهادئ المفتوح تقع تقريبًا في منتصف المسافة بين باها كاليفورنيا وهاواي، تتجمع فيها القروش البيضاء الكبيرة القادمة من الساحل الأمريكي الشمالي أشهرًا كل عام. والاسم غير رسمي، صاغه الباحثون الذين اكتشفوا التجمع في بيانات التتبع.",
      },
      {
        question: "لماذا تذهب القروش البيضاء إلى هناك؟",
        answer:
          "الجواب الأرجح مزيج من التغذي والتزاوج. فقد وجدت بعثة 2018 حياة وسطى-عميقة وافرة — أسماكًا صغيرة وحبارًا في طبقة عميقة — وهو ما يناقض الافتراض السابق بأن المنطقة قاحلة. كما يشير سلوك الغطس المكثف المتكرر عند الذكور إلى وظيفة محتملة في المغازلة أو الاستعراض، وإن لم يُحسم ذلك.",
      },
      {
        question: "كم تهاجر القروش البيضاء الكبيرة؟",
        answer:
          "آلاف الكيلومترات بصورة معتادة. وأشد الحالات الموثقة أنثى تُعرف بنيكول، تُوبعت من جنوب أفريقيا إلى غرب أستراليا وبالعكس، قاطعةً نحو أحد عشر ألف كيلومتر في كل اتجاه، ومنجزةً الرحلة كاملة في أقل من تسعة أشهر.",
      },
      {
        question: "كيف يتتبع الباحثون قرشًا عبر محيط؟",
        answer:
          "بنوعين من الأجهزة. الأجهزة الأرشيفية المنفصلة تسجل العمق والحرارة والضوء، ثم تنفصل في تاريخ محدد وتطفو وترسل بياناتها عبر القمر الصناعي. وأجهزة الأقمار الصناعية المثبتة على الزعنفة ترسل الموقع مباشرة كلما شقت الزعنفة السطح. أما الأجهزة الصوتية، التي ترصدها مستقبلات ثابتة، فتغطي التحركات الساحلية بتفصيل أدق.",
      },
    ],
    markdown: `طوال معظم القرن العشرين، كان القرش الأبيض الكبير حيوانًا ساحليًا. ولم تكن تلك نتيجة بحثية، بل أثرًا جانبيًا لأماكن قدرة الناس على رؤيته.

فقد كانت القروش تُرصد قرب مستعمرات الفقمات، وقرب الشواطئ، وقرب المواضع التي تذهب إليها القوارب. وحين تغادر تلك المواضع، تكفّ ببساطة عن كونها بيانات. وكان الافتراض المعقول أنها تتحرك على امتداد الساحل.

فحطّمت أجهزة التتبع بالأقمار الصناعية ذلك الافتراض تمامًا، وكان ما كشفته أغرب مما اقترحه أحد.

## الجهاز يغيّر السؤال {#tags}

التقنية مهمة هنا، فيجدر التحديد فيها.

فالجهاز الأرشيفي المنفصل يُثبَّت على القرش ويسجل العمق وحرارة الماء ومستويات الضوء باستمرار. وفي تاريخ مبرمج مسبقًا ينفصل ويطفو ويرفع بياناته المخزنة إلى قمر صناعي. وقراءات الضوء تتيح إعادة بناء موقع تقريبي لكل يوم. ولا حاجة إلى رؤية الحيوان ثانية.

أما أجهزة الأقمار الصناعية المثبتة على الزعنفة فتعمل بطريقة مختلفة: فحين تشق الزعنفة الظهرية السطح، يرسل الجهاز موقعًا مباشرة، بدقة أعلى بكثير لكن فقط حين يطفو القرش.

وقد حوّل هذان معًا القرش الأبيض من حيوان يُلمح عند مواقع التغذي إلى حيوان يمكن إعادة بناء سنته كاملة. وأظهرت إعادة البناء أن القروش البيضاء قبالة كاليفورنيا لم تكن تبقى قرب الساحل إطلاقًا. ففي كل شتاء كانت تتجه إلى المحيط المفتوح، وتسافر أسابيع، ثم تتوقف — في منطقة بعينها، في منتصف الطريق إلى هاواي تقريبًا، حيث تمكث أشهرًا.

قروش متعددة. والمنطقة نفسها. كل عام.

## مكان خاوٍ لم يكن خاويًا {#the-cafe}

سمّاه الباحثون «مقهى القرش الأبيض»، نصف مازحين، وحملت المزحة افتراضًا.

فالمنطقة تقع فيما يصنفه علماء المحيطات دوّامة محيطية — وهي مناطق وسط المحيط التي طالما وُصفت بأنها صحارى بيولوجية، فقيرة المغذيات ضعيفة الإنتاجية السطحية. وظاهريًا، لم يكن لاختيار مفترس كبير قضاء أشهر هناك أي معنى. بدا الأمر كقيادة سيارة إلى الصحراء الكبرى طلبًا للغداء.

وفي 2018 ذهبت بعثة لتعرف، عاملةً من سفينة أبحاث بهدف محدد هو توصيف عمود الماء حيث تقضي القروش وقتها.

وكان السطح غير منتج فعلًا. لكن تحته امتدت طبقة تشتت عميقة معتبرة — وهي نطاق الأسماك الصغيرة والحبار والقشريات الذي يشغل المنطقة الوسطى-العميقة ويرتفع نحو السطح ليلًا. فلم تكن خاوية أبدًا، بل كانت موردًا غذائيًا مركّزًا وإن كان عميقًا.

وقد حلّت تلك النتيجة وحدها المفارقة. فالقروش لم تكن تعبر محيطًا لتجلس في فراغ، بل كانت تقصد مكانًا يفيض بالغذاء لكنه يتطلب الغطس مئات الأمتار للوصول إليه — وهو بالضبط ما أظهرت بيانات الأجهزة أنها تفعله.

## الغطس {#diving}

سجلات الغطس هي الجزء الذي يظل محيّرًا فعلًا.

فالقروش في الموقع غطست مرارًا وعميقًا. والذكور خصوصًا أدّت غطسًا سريعًا متواصلًا — نزولًا وصعودًا في نمط تكرر عند بعض الأفراد أكثر من مئة مرة في يوم واحد، بالغًا أعماقًا تبلغ مئات الأمتار.

والتغذي يفسر بعض ذلك. فتتبع طبقة فرائس تهاجر رأسيًا يعني الصعود والنزول معها، وتزداد الشدة حين تكون الطبقة عميقة.

لكن مجرد معدل غطس الذكور، وكونه يختلف عما تفعله الإناث، دفع باحثين إلى اقتراح أنه قد يؤدي كذلك وظيفة استعراض أو مغازلة — برهانًا بدنيًا يُؤدى في منطقة تتجمع فيها القروش. ويظل هذا فرضية. فلم يُرصد مباشرة، والموقف الأمين أن السلوك موثّق جيدًا ولم يُفسَّر تفسيرًا كاملًا بعد.

## نيكول {#nicole}

أكثر نتائج التتبع إثارة للدهشة لم تأتِ من المحيط الهادئ.

ففي 2003 طُوّقت أنثى قرش أبيض قبالة جنوب أفريقيا، وسُمّيت نيكول. وأظهرت بيانات جهازها مغادرتها الساحل الأفريقي وسباحتها شرقًا عبر المحيط الهندي بأكمله، ووصولها إلى مياه غرب أستراليا — رحلة تبلغ نحو أحد عشر ألف كيلومتر، أُنجزت في أقل من مئة يوم، في خط يكاد يكون مستقيمًا.

ثم عادت. وأكد التعريف الفوتوغرافي عودتها إلى المياه الجنوب أفريقية، مكملةً رحلة ذهاب وإياب في أقل من تسعة أشهر.

وكان في هذا أمران غير مسبوقين. الأول المسافة والاستقامة: فلم يكن هذا تجوالًا بل ملاحة، فوق حوض محيطي بلا معالم. وكيف تحقق القروش البيضاء ذلك أمر غير محسوم، وإن كان يستند على الأرجح إلى العدّة نفسها — الاستشعار المغناطيسي الأرضي، والإشارات السماوية، والتدرجات الشمّية — التي يستخدمها مهاجرون آخرون لمسافات طويلة، ويناقشها {{link:animal-migration-navigation|كيف تهتدي الحيوانات المهاجرة إلى طريقها}}.

والثاني ما دلّ عليه بشأن المجتمعات. فإذا كانت قروش بعينها تعبر أحواضًا محيطية بصورة معتادة، فقد تتبادل الأفرادَ مجتمعاتُ قروش بيضاء عوملت وحدات إدارية منفصلة. ولهذا عواقب مباشرة على كيفية حماية النوع، إذ تُقوَّض الحماية في بلد إن كانت الحيوانات نفسها غير محمية في بلد آخر.

## وفاء لا تجوال {#fidelity}

يقابل كل هذا التنقل الطويل دقةُ عودة القروش.

فالأفراد المطوّقة في شمال شرق المحيط الهادئ تعود إلى مواقع التجمع الساحلية نفسها عامًا بعد عام، متزامنةً مع التوافر الموسمي للفقمات وأسود البحر. والهجرة إلى عرض البحر ليست تفرّقًا، بل ساقًا واحدة من دورة سنوية متكررة، تخدم مرحلتها الساحلية التغذي وتخدم مرحلتها البحرية ما يخدمه المقهى.

وهذا الوفاء هو ما يجعلها هشة وما يجعلها قابلة للدراسة. فالحيوان الذي يعود على نحو متوقع يمكن العثور عليه وتطويقه وتصويره وتعريفه — وهكذا جُمعت الصورة على مستوى المجتمع أصلًا.

وهو كذلك سبب الوضوح الفوري لاختفاء القروش البيضاء من مواقع جنوب أفريقيا، مدفوعًا بافتراس الأوركا كما يتناوله {{link:orca-vs-great-white|الأوركا تصطاد القرش الأبيض الكبير}}. فحين يظهر حيوان في الموضع نفسه كل عام طوال عقدين، يصير غيابه قياسًا.

## ما الذي يغيّره هذا في الحيوان {#reframing}

القرش الأبيض في المخيلة الشعبية مفترس ساحلي كمين، تحدده علاقته بالفقمات، وفي الخيال بالبشر. أما سجل التتبع فيصف شيئًا آخر: حيوانًا شديد الهجرة، عميق الغطس، على مقياس حوض محيطي، يقضي جزءًا كبيرًا من سنته على عمق مئات الأمتار في مياه مفتوحة، على بعد آلاف الكيلومترات من أي ساحل.

ولهذه الإعادة تأطير وزن عملي. فتدابير الحفظ المبنية على الحماية الساحلية تعالج جزءًا فقط من حياة الحيوان. أما التأطير الشعبي للنوع بوصفه خطرًا على البشر فهو، كما يوضح السجل في {{link:shark-attack-statistics|ما الذي يظهره سجل هجمات القرش فعلًا}}، دليل رديء على ما تفعله هذه الحيوانات بوقتها.

فمعظم سنة القرش الأبيض، كما تبيّن، تُقضى في مكان لم يره فيه إنسان قط.
`,
  },
};
