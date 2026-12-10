/**
 * Leopards in Mumbai.
 *
 * SOURCING NOTE: strong, and unusual in that the key finding is a policy
 * failure that was measured. Athreya et al. showed translocation increased
 * attacks rather than reducing them — a rare case of a conservation
 * intervention being tested and found actively harmful.
 */

export default {
  key: "leopards-of-mumbai",
  publishedAt: "2026-03-21",
  category: "big-cats",
  tags: ["leopard", "india", "human-wildlife-conflict", "field-research", "predation"],
  imageQueries: [
    "Indian leopard Panthera pardus fusca",
    "leopard India forest",
    "leopard camera trap India",
  ],

  sources: [
    { title: "Athreya, V. et al. (2011) — 'Translocation as a tool for mitigating conflict with leopards in human-dominated landscapes of India', Conservation Biology 25(1)", publisher: "Society for Conservation Biology", note: "Found that translocating leopards increased attacks on people rather than reducing them." },
    { title: "Athreya, V. et al. (2013) — 'Big cats in our backyards: persistence of large carnivores in a human dominated landscape in India', PLOS ONE", publisher: "PLOS", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0057872", note: "Density estimates for leopards living amid dense human populations." },
    { title: "Braczkowski, A. et al. (2018) — 'Leopards provide public health benefits in Mumbai, India', Frontiers in Ecology and the Environment 16(3)", publisher: "Ecological Society of America", note: "Modelled effect of leopard predation on feral dog numbers and associated bite/rabies burden." },
    { title: "Sanjay Gandhi National Park camera-trap monitoring programme", publisher: "Maharashtra Forest Department / SGNP", note: "Population estimates for leopards within the park boundary." },
  ],

  en: {
    title: "The Leopards Living Inside Mumbai",
    slug: "leopards-of-mumbai",
    imageAlt: "An Indian leopard standing among dry vegetation, looking toward the camera",
    excerpt:
      "A population of large predators lives inside one of the world's densest cities, surrounded by twenty million people. The remarkable part is not that attacks happened. It is what happened when authorities tried to fix it — and what happened when they stopped.",
    seoTitle: "Mumbai's Leopards: How Big Cats Live in a City of 20 Million",
    seoDescription:
      "Around 40–50 leopards live in Sanjay Gandhi National Park inside Mumbai. Why attacks spiked, why translocation made it worse, and why they then stopped.",
    ogTitle: "The Leopards Living Inside Mumbai",
    ogDescription:
      "Forty leopards, twenty million people, and a conservation intervention that backfired measurably.",
    keywords: ["mumbai leopards", "sanjay gandhi national park leopard", "leopard attacks india", "urban leopards", "leopard translocation"],
    keyTakeaways: [
      "Sanjay Gandhi National Park sits inside Mumbai and holds roughly 40–50 leopards, one of the highest urban large-carnivore densities anywhere.",
      "Attacks on people rose sharply in the early 2000s, peaking around 2002–2004.",
      "The main official response — capturing leopards elsewhere and releasing them near the park — was studied and found to have increased attacks.",
      "Translocated animals are displaced into unfamiliar territory, stressed and disoriented, and behave far more dangerously than resident animals.",
      "After translocation was curtailed and other measures introduced, attacks fell dramatically and have remained low.",
      "Mumbai's leopards feed heavily on feral dogs; modelling suggests this suppresses dog numbers enough to reduce dog-bite and rabies burden.",
    ],
    faq: [
      {
        question: "How many leopards live in Mumbai?",
        answer:
          "Camera-trap studies in Sanjay Gandhi National Park have estimated roughly 40 to 50 adult leopards within and around the park. The park covers around 100 square kilometres and lies within the boundaries of a metropolitan area of about 20 million people.",
      },
      {
        question: "Why did leopard attacks in Mumbai increase and then fall?",
        answer:
          "Attacks peaked in the early 2000s, coinciding with a policy of capturing leopards from surrounding areas and releasing them in and near the park. Research found translocated leopards were disproportionately involved in attacks. When translocation was reduced and replaced with other measures — waste management, better lighting, public awareness — attacks fell sharply.",
      },
      {
        question: "What do Mumbai's leopards eat?",
        answer:
          "Predominantly domestic and feral dogs, along with pigs, poultry and wild prey such as chital and langur where available. Feral dogs are abundant around the park's edge and are an accessible, energy-rich prey source.",
      },
      {
        question: "Are leopards actually beneficial to the city?",
        answer:
          "A 2018 study modelled the effect of leopard predation on Mumbai's feral dog population and estimated that by suppressing dog numbers, leopards reduce the number of dog bites and the associated rabies risk. The finding is a model rather than a direct measurement, but the mechanism is straightforward.",
      },
    ],
    markdown: `Sanjay Gandhi National Park occupies about a hundred square kilometres of forested hills. On three sides it is bounded not by countryside but by Mumbai — apartment blocks, informal settlements, roads, and something in the region of twenty million people.

Inside the park live roughly forty to fifty leopards.

They are not confined. Leopards move across the boundary routinely, hunting in the settlements at the park's edge and returning before dawn. This has been going on for decades, and for most of that time almost nobody outside the immediate area knew.

## The prey is dogs {#the-prey}

The first thing that makes this possible is that Mumbai's leopards are not struggling to find food. They are eating extremely well.

Scat analysis and camera-trap work established that domestic and feral dogs make up the bulk of their diet, supplemented by pigs, poultry, and wild prey where it exists. The park's edge supports a large feral dog population, sustained by the food waste of a dense city.

From a leopard's perspective this is close to ideal. Dogs are abundant, predictable in their movements, active at night, and — compared with the wild ungulates leopards hunt elsewhere — small, weak and easy to kill. A leopard that would otherwise need a large territory to support itself can live on a fraction of the space.

This is why the density is so high. It is not that the leopards are tolerating the city. They are exploiting it.

Leopards are unusually good at this generally — the most adaptable of the big cats, the one with the widest surviving range, and the one whose habit of {{link:leopard-vs-lion|hauling kills into trees}} lets it hold onto food in places thick with competitors and scavengers.

## The years it went wrong {#the-attacks}

Through the early 2000s, attacks on people around the park rose sharply. In the worst period, around 2002 to 2004, the annual toll reached a level that made national news, with deaths concentrated in the settlements pressed against the park boundary.

The official response was the obvious one: remove the leopards. Animals captured in conflict situations across the wider region were brought to the park area and released.

It seemed reasonable. It made things worse, and the reason it made things worse is the most valuable thing in this entire case.

## Why translocation backfired {#translocation}

A study published in 2011 examined leopard translocation across sites in India and found that moving leopards was associated with *increased* attacks on people, not decreased.

The mechanism is not mysterious once stated.

A resident leopard knows its territory. It knows where people are, when they move, which routes to avoid, where it can rest undisturbed. It has spent its life learning to be invisible in a landscape full of humans, and it is extremely good at it — which is precisely why a city of twenty million had a leopard population it barely noticed.

A translocated leopard has none of that. It is released into unfamiliar ground, often already stressed by capture and confinement. It does not know where the settlements are, where the dogs are, where the safe daytime cover is. It moves erratically, frequently attempts to return toward its original range, and blunders through areas a resident would avoid.

It is also, often, being released into territory that already belongs to another leopard, which creates conflict of a different kind.

The result is an animal behaving unpredictably in a human-dominated landscape — the exact conditions under which encounters escalate. The policy intended to reduce risk was manufacturing the animals most likely to create it.

## What actually worked {#what-worked}

Translocation into the area was curtailed. Other measures were introduced: better management of waste that concentrated dogs and pigs near homes, improved lighting along paths, public information about behaviour that reduces risk — not walking alone in the dark near the boundary, keeping children indoors at dusk, using a torch.

None of it is dramatic. It is the same category of unglamorous, preventative intervention that turns out to work in conflict situations generally: the beehive fences in {{link:human-elephant-conflict|what actually stops elephants raiding farms}}, and the livestock-enclosure reinforcement and lost-cattle recovery in {{link:maasai-lion-guardians|the Lion Guardians programme}}.

Attacks fell substantially and have remained low, in a park whose leopard population did not decline. The leopards did not become safer. The interaction did.

## The temporal separation {#temporal}

Underlying all of it is something the leopards do without any help from us.

Camera-trap data show that leopards in and around the park are strongly nocturnal, with activity peaking in the hours when human movement is at its lowest. In areas of high human presence, this separation becomes even sharper.

Predators and people are sharing the same physical space and largely avoiding each other in time rather than in place. It is a form of coexistence that is invisible by design — you do not notice a leopard that has arranged its entire day around not being noticed.

This is worth stating clearly because it inverts the usual framing. The question is not how leopards can be kept away from a city. They are already in it, and have been for generations, and the overwhelming majority of encounters end with nothing happening at all.

## The public health argument {#public-health}

In 2018, researchers modelled a consequence that had not been considered.

Mumbai has a very large feral dog population, and feral dogs are the primary vector for rabies transmission to humans in India, as well as the cause of enormous numbers of bites. Leopards eat a great many dogs.

The study estimated that leopard predation suppresses dog numbers around the park sufficiently to prevent a meaningful number of bites and a number of rabies cases each year.

The appropriate caution is that this is a model, built on estimates of predation rates and dog population dynamics, not a direct measurement of prevented deaths. But the mechanism is not speculative — the leopards demonstrably eat the dogs, and fewer dogs means fewer bites.

## What Mumbai demonstrates {#what-it-shows}

The case is often told as a curiosity: big cats in a megacity, an oddity of Indian urban life.

It is more useful as a test case for a claim that gets made constantly and rarely examined — that large predators and dense human populations cannot coexist.

Mumbai is close to the hardest version of that test. Extreme human density, a small protected area, no buffer zone, informal settlements pressed directly against the boundary, and a predator fully capable of killing people. If coexistence fails anywhere, it should fail here.

It did not fail. It went badly wrong for a period, for a specific and identifiable reason, and improved when that reason was addressed.

The lesson is not that leopards are harmless. It is that the outcome depended far more on human decisions — waste management, lighting, and above all whether to move animals around — than on anything about the leopards themselves.
`,
  },

  ar: {
    title: "النمور التي تعيش داخل مومباي",
    slug: "leopards-of-mumbai",
    imageAlt: "نمر هندي يقف بين نباتات جافة وينظر باتجاه الكاميرا",
    excerpt:
      "يعيش مجتمع من المفترسات الكبيرة داخل واحدة من أكثف مدن العالم، محاطًا بعشرين مليون إنسان. والمدهش ليس وقوع الهجمات، بل ما حدث حين حاولت السلطات إصلاح الأمر — وما حدث حين توقفت.",
    seoTitle: "نمور مومباي: كيف تعيش القطط الكبرى في مدينة من عشرين مليونًا",
    seoDescription:
      "يعيش نحو 40–50 نمرًا في منتزه سانجاي غاندي الوطني داخل مومباي. لماذا ارتفعت الهجمات، ولماذا زاد النقل الأمر سوءًا، ولماذا انتهى الصراع بعدها إلى حد بعيد.",
    ogTitle: "النمور التي تعيش داخل مومباي",
    ogDescription: "أربعون نمرًا، وعشرون مليون إنسان، وتدخل حفظٍ ارتد على نفسه بصورة قابلة للقياس.",
    keywords: ["نمور مومباي", "منتزه سانجاي غاندي النمور", "هجمات النمور الهند", "النمور الحضرية", "نقل النمور"],
    keyTakeaways: [
      "يقع منتزه سانجاي غاندي الوطني داخل مومباي ويضم نحو 40–50 نمرًا، وهي من أعلى كثافات المفترسات الكبيرة الحضرية في العالم.",
      "ارتفعت الهجمات على الناس بحدة في مطلع الألفينيات، وبلغت ذروتها نحو 2002–2004.",
      "الاستجابة الرسمية الرئيسية — أسر النمور من أماكن أخرى وإطلاقها قرب المنتزه — دُرست فتبيّن أنها زادت الهجمات.",
      "الحيوانات المنقولة تُزاح إلى أرض غير مألوفة، مجهدة ومشوشة، وتسلك سلوكًا أخطر بكثير من الحيوانات المقيمة.",
      "بعد تقليص النقل وإدخال تدابير أخرى، انخفضت الهجمات انخفاضًا حادًا وظلت منخفضة.",
      "تتغذى نمور مومباي بكثافة على الكلاب الضالة؛ وتشير النمذجة إلى أن ذلك يكبح أعدادها بما يقلل عبء العض وداء الكلب.",
    ],
    faq: [
      {
        question: "كم نمرًا يعيش في مومباي؟",
        answer:
          "قدّرت دراسات المصائد الكاميرية في منتزه سانجاي غاندي الوطني نحو 40 إلى 50 نمرًا بالغًا داخل المنتزه وحوله. ويغطي المنتزه نحو مئة كيلومتر مربع، ويقع داخل حدود منطقة حضرية يقطنها نحو عشرين مليون نسمة.",
      },
      {
        question: "لماذا ازدادت هجمات النمور في مومباي ثم انخفضت؟",
        answer:
          "بلغت الهجمات ذروتها في مطلع الألفينيات، متزامنةً مع سياسة أسر النمور من المناطق المحيطة وإطلاقها في المنتزه وقربه. ووجدت الأبحاث أن النمور المنقولة كانت متورطة في الهجمات بنسبة تفوق حصتها. وحين قُلّص النقل واستُبدلت به تدابير أخرى — إدارة النفايات، وتحسين الإنارة، والتوعية العامة — انخفضت الهجمات بحدة.",
      },
      {
        question: "ماذا تأكل نمور مومباي؟",
        answer:
          "الكلاب الأليفة والضالة في المقام الأول، إلى جانب الخنازير والدواجن وفرائس برية كالأيل المرقط واللنغور حيث تتوفر. والكلاب الضالة وفيرة حول أطراف المنتزه، وهي مصدر فرائس متاح وغني بالطاقة.",
      },
      {
        question: "هل النمور مفيدة للمدينة فعلًا؟",
        answer:
          "نمذجت دراسة عام 2018 أثر افتراس النمور على مجتمع الكلاب الضالة في مومباي، وقدّرت أن كبح أعداد الكلاب يقلل عدد حالات العض وخطر داء الكلب المصاحب. والنتيجة نموذج لا قياس مباشر، لكن الآلية بسيطة ومباشرة.",
      },
    ],
    markdown: `يشغل منتزه سانجاي غاندي الوطني نحو مئة كيلومتر مربع من تلال مشجّرة. ومن ثلاث جهات لا يحدّه ريف بل تحدّه مومباي: عمارات سكنية، ومستوطنات عشوائية، وطرق، وما يقارب عشرين مليون إنسان.

وداخل المنتزه يعيش نحو أربعين إلى خمسين نمرًا.

وهي ليست محبوسة. فالنمور تعبر الحد بصورة معتادة، فتصطاد في المستوطنات عند طرف المنتزه وتعود قبل الفجر. ويجري هذا منذ عقود، ولم يكن يعرفه طوال معظم تلك المدة أحد تقريبًا خارج المنطقة المباشرة.

## الفريسة هي الكلاب {#the-prey}

أول ما يجعل هذا ممكنًا أن نمور مومباي لا تكافح لإيجاد الغذاء، بل تأكل جيدًا للغاية.

فقد أثبت تحليل الفضلات وأعمال المصائد الكاميرية أن الكلاب الأليفة والضالة تشكل معظم غذائها، مكمَّلة بالخنازير والدواجن وفرائس برية حيث توجد. ويعيل طرف المنتزه مجتمعًا كبيرًا من الكلاب الضالة، تسنده مخلفات الطعام في مدينة كثيفة.

ومن منظور النمر، هذا قريب من المثالي. فالكلاب وفيرة، ومتوقعة الحركة، ونشطة ليلًا، وهي — مقارنةً بالعواشب البرية التي تصطادها النمور في أماكن أخرى — صغيرة وضعيفة وسهلة القتل. فالنمر الذي كان سيحتاج أرضًا واسعة ليعيل نفسه يستطيع العيش على جزء يسير من تلك المساحة.

ولهذا كانت الكثافة بهذا الارتفاع. فليست النمور تتحمل المدينة، بل تستثمرها.

والنمور بارعة في هذا عمومًا على نحو غير معتاد — فهي أكثر القطط الكبرى تكيّفًا، وأوسعها مدى باقيًا، والتي تتيح لها عادتها في {{link:leopard-vs-lion|جرّ الفرائس إلى الأشجار}} الاحتفاظ بالطعام في أماكن تعجّ بالمنافسين والنابشين.

## السنوات التي ساء فيها الأمر {#the-attacks}

خلال مطلع الألفينيات ارتفعت الهجمات على الناس حول المنتزه بحدة. وفي أسوأ الفترات، نحو 2002 إلى 2004، بلغت الحصيلة السنوية مستوى صار خبرًا وطنيًا، وتركزت الوفيات في المستوطنات الملتصقة بحد المنتزه.

وكانت الاستجابة الرسمية هي البديهية: أزيلوا النمور. فجُلبت حيوانات أُسرت في مواقف صراع عبر الإقليم الأوسع إلى منطقة المنتزه وأُطلقت فيها.

وبدا ذلك معقولًا. لكنه زاد الأمر سوءًا، وسبب زيادته سوءًا هو أثمن ما في هذه القضية كلها.

## لماذا ارتدّ النقل على نفسه {#translocation}

فحصت دراسة نُشرت عام 2011 نقل النمور عبر مواقع في الهند، فوجدت أن نقلها يرتبط بـ«زيادة» الهجمات على الناس لا بنقصانها.

والآلية ليست غامضة متى صيغت.

فالنمر المقيم يعرف أرضه. يعرف أين الناس، ومتى يتحركون، وأي المسارات يتجنب، وأين يستريح دون إزعاج. وقد أمضى حياته يتعلم أن يكون خفيًّا في مشهد يعجّ بالبشر، وهو بارع في ذلك للغاية — وهذا بالضبط سبب امتلاك مدينة من عشرين مليونًا مجتمعَ نمور بالكاد لاحظته.

أما النمر المنقول فلا يملك شيئًا من ذلك. يُطلق في أرض غير مألوفة، وغالبًا وهو مجهد أصلًا من الأسر والحبس. لا يعرف أين المستوطنات، ولا أين الكلاب، ولا أين الغطاء النهاري الآمن. فيتحرك بلا انتظام، ويحاول مرارًا العودة نحو مداه الأصلي، ويتخبط في مناطق كان المقيم ليتجنبها.

وهو كذلك يُطلق كثيرًا في أرض تخص نمرًا آخر أصلًا، مما يخلق صراعًا من نوع مختلف.

والنتيجة حيوان يسلك سلوكًا لا يمكن التنبؤ به في مشهد يهيمن عليه البشر — وهي بالضبط الظروف التي تتصاعد فيها المواجهات. فالسياسة التي قُصد بها تقليل الخطر كانت تصنع الحيوانات الأرجح لخلقه.

## ما الذي نجح فعلًا {#what-worked}

قُلّص النقل إلى المنطقة. وأُدخلت تدابير أخرى: إدارة أفضل للنفايات التي كانت تركّز الكلاب والخنازير قرب البيوت، وإنارة محسّنة على الممرات، ومعلومات عامة عن السلوكيات التي تقلل الخطر — كعدم المشي منفردًا في الظلام قرب الحد، وإبقاء الأطفال داخل البيوت عند الغسق، واستخدام مصباح يدوي.

ولا شيء من ذلك درامي. بل هو الصنف نفسه من التدخلات الوقائية غير البرّاقة التي تنجح في مواقف الصراع عمومًا: أسيجة خلايا النحل في {{link:human-elephant-conflict|ما الذي يوقف إغارة الفيلة على المزارع فعلًا}}، وتحصين حظائر الماشية واستعادة الماشية الضائعة في {{link:maasai-lion-guardians|برنامج حرّاس الأسود}}.

وانخفضت الهجمات انخفاضًا كبيرًا وظلت منخفضة، في منتزه لم ينقص عدد نموره. فلم تصر النمور أكثر أمانًا، بل صار التفاعل كذلك.

## الفصل الزمني {#temporal}

وتحت كل ذلك شيء تفعله النمور دون أي عون منا.

فبيانات المصائد الكاميرية تُظهر أن نمور المنتزه ومحيطه ليلية بقوة، وأن نشاطها يبلغ ذروته في الساعات التي تكون فيها حركة البشر في أدنى مستوياتها. وفي المناطق كثيفة الحضور البشري يزداد هذا الفصل حدة.

فالمفترسات والناس يتشاركون الحيز المادي نفسه ويتجنب بعضهم بعضًا في الزمن لا في المكان إلى حد بعيد. وهو شكل من التعايش خفيّ بحكم تصميمه — فأنت لا تلاحظ نمرًا رتّب يومه كله حول ألا يُلاحَظ.

ويجدر قول هذا بوضوح لأنه يقلب التأطير المعتاد. فالسؤال ليس كيف تُبعَد النمور عن مدينة. إنها فيها أصلًا، ومنذ أجيال، والغالبية الساحقة من المواجهات تنتهي دون أن يحدث شيء إطلاقًا.

## حجة الصحة العامة {#public-health}

في 2018 نمذج باحثون نتيجة لم تكن قد أُخذت في الحسبان.

فلمومباي مجتمع ضخم من الكلاب الضالة، والكلاب الضالة هي الناقل الأساسي لداء الكلب إلى البشر في الهند، وسبب أعداد هائلة من حالات العض. والنمور تأكل كثيرًا جدًا من الكلاب.

وقدّرت الدراسة أن افتراس النمور يكبح أعداد الكلاب حول المنتزه بما يكفي لمنع عدد معتبر من حالات العض وعدد من إصابات داء الكلب سنويًا.

والتحفظ الواجب أن هذا نموذج، مبني على تقديرات لمعدلات الافتراس وديناميات أعداد الكلاب، لا قياس مباشر لوفيات مُنعت. لكن الآلية ليست تخمينية — فالنمور تأكل الكلاب على نحو ظاهر، وكلاب أقل تعني عضًّا أقل.

## ما الذي تبرهن عليه مومباي {#what-it-shows}

تُروى الحالة كثيرًا بوصفها طرفة: قطط كبرى في مدينة عملاقة، غرابة من غرائب الحياة الحضرية الهندية.

وهي أنفع بوصفها حالة اختبار لدعوى تُطلق باستمرار ونادرًا ما تُفحص: أن المفترسات الكبيرة والتجمعات البشرية الكثيفة لا يمكن أن تتعايش.

ومومباي قريبة من أصعب صيغة لذلك الاختبار. كثافة بشرية قصوى، ومنطقة محمية صغيرة، وبلا نطاق عازل، ومستوطنات عشوائية ملتصقة مباشرة بالحد، ومفترس قادر تمامًا على قتل الناس. فلو كان التعايش سيفشل في مكان، لوجب أن يفشل هنا.

لكنه لم يفشل. بل ساء سوءًا شديدًا مدةً، لسبب محدد قابل للتعيين، ثم تحسّن حين عولج ذلك السبب.

والدرس ليس أن النمور غير مؤذية، بل أن النتيجة توقفت على القرارات البشرية — إدارة النفايات، والإنارة، وقبل كل شيء هل تُنقل الحيوانات أم لا — أكثر بكثير مما توقفت على أي شيء في النمور نفسها.
`,
  },
};
