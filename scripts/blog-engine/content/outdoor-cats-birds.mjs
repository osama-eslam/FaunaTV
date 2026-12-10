/**
 * Outdoor cats and wild bird mortality — one of the most bitter disputes in
 * urban wildlife ecology.
 *
 * SOURCING NOTE: the headline numbers come from Loss, Will & Marra (2013) in
 * Nature Communications. The paper itself states wide confidence intervals, and
 * those intervals are central to the controversy. Opponents — including some
 * cat-welfare researchers and TNR advocates — challenge the predation-rate
 * extrapolation methodology, while bird-conservation groups cite the same
 * ranges as grounds for indoor-cat policies. We present both readings.
 */

export default {
  key: "outdoor-cats-birds",
  publishedAt: "2026-05-22",
  category: "behaviour",
  tags: ["birds", "predation"],
  imageQueries: [
    "free-ranging cat and bird",
    "outdoor cat hunting",
    "songbird in garden",
  ],

  sources: [
    {
      title: "Loss, S.R., Will, T. & Marra, P.P. (2013) — 'The impact of free-ranging domestic cats on wildlife of the United States', Nature Communications 4",
      publisher: "Nature Portfolio",
      url: "https://www.nature.com/articles/ncomms2380",
      note: "Estimated 1.3–4.0 billion birds killed annually by free-ranging cats in the continental US, with 69% of bird mortality attributed to unowned cats.",
    },
    {
      title: "Kikillus, K.H. et al. (2017) — 'Differences in bias associated with use of areal estimation methods, superimposition, and GPS loggers can alter conclusions about predation by cats', Biological Conservation 215",
      publisher: "Elsevier",
      note: "Demonstrates that predation-rate estimates can vary by an order of magnitude depending on whether survey, diary, or GPS-collar methods are used.",
    },
    {
      title: "Levi, T. et al. (2019) — 'Higher predation risk for cats in the US and implications for management', Conservation Biology 33(5)",
      publisher: "Wiley",
      note: "Argues that outdoor cats receive far less management effort relative to the mortality they cause compared to other human-linked threats.",
    },
  ],

  en: {
    title: "Outdoor Cats and Wild Birds: The Numbers Behind the Fight",
    slug: "outdoor-cats-birds",
    imageAlt: "A free-ranging domestic cat crouching in grass near a small bird",
    excerpt:
      "A 2013 analysis estimated that free-ranging domestic cats in the continental United States kill roughly 1.3 to 4.0 billion birds every year. That range triggered a fight — between bird advocates, cat advocates, ecologists, and policymakers — that has never been settled.",
    seoTitle: "Outdoor Cats Kill How Many Birds? The Data and the Fight",
    seoDescription:
      "Free-ranging cats may kill 1.3–4.0 billion US birds yearly. The debate over those numbers, the methodology, and what to do about it.",
    ogTitle: "Cats vs. Birds: The Data Behind One of Wildlife's Fiercest Fights",
    ogDescription:
      "Predation estimates, methodological disputes, and why this fight never ends.",
    keywords: [
      "outdoor cats birds",
      "domestic cat predation",
      "free-ranging cats bird mortality",
      "cat bird kill estimates",
      "feral cats wildlife",
    ],
    keyTakeaways: [
      "The 2013 Loss, Will & Marra analysis estimated free-ranging cats kill 1.3–4.0 billion birds and 6.3–22.3 billion mammals annually in the continental US.",
      "The study estimated roughly 69% of bird mortality from cats is caused by unowned or feral cats, not owned pets.",
      "Cat-welfare groups and some ecologists challenge the predation-rate extrapolation as inflated, citing methodological differences across studies.",
      "Bird conservationists argue the published ranges are conservative and that keeping cats indoors would prevent hundreds of millions of deaths.",
      "Trap-neuter-return programmes remain the dominant feral-cat management tool in many countries, but their population-level effectiveness is contested.",
      "The debate is as much about ethics and property rights as it is about ecology.",
    ],
    faq: [
      {
        question: "How many birds do outdoor cats kill per year?",
        answer:
          "The most widely cited estimate is 1.3 to 4.0 billion birds annually in the continental United States, from a 2013 study by Loss, Will and Marra published in Nature Communications. The midpoint often quoted is about 2.4 billion, but the confidence intervals are intentionally wide because predation-rate estimates vary sharply across methods.",
      },
      {
        question: "Are feral cats the main problem, or pet cats?",
        answer:
          "The 2013 analysis attributed roughly 69% of cat-caused bird mortality to unowned or feral cats and about 31% to owned cats allowed outdoors. However, some researchers note that owned cats' individual predation rates are hard to measure accurately because many owners under-report what their cats bring home.",
      },
      {
        question: "Does trap-neuter-return work?",
        answer:
          "TNR supporters argue it stabilises and slowly reduces colonies over time while improving individual cat welfare. Critics, including several population-modelling studies, argue that TNR colonies continue to attract new cats and rarely shrink below the thresholds at which significant wildlife predation occurs. The evidence is mixed and hotly debated.",
      },
      {
        question: "Why are the numbers so uncertain?",
        answer:
          "Predation rates are measured through travel surveys, cat diaries, GPS collars, and camera traps — each method produces different numbers. Extrapolating from a sample area to the entire US requires assumptions about cat density, habitat, and prey availability that are inherently imprecise. This is why the 2013 study reported ranges rather than point estimates.",
      },
    ],
    markdown: `On a mild spring morning a domestic cat sitting on a garden wall may look like the least threatening creature in the neighbourhood. It is, however, one of the most studied predators on the planet, and the numbers attached to it are among the most fought-over figures in modern wildlife science.

In 2013 a team led by Scott Loss, Tom Will, and Peter Marra published an analysis in *Nature Communications* that attempted to quantify the total impact of free-ranging domestic cats on wildlife across the continental United States. The headline ranges were enormous: between roughly 1.3 and 4.0 billion birds killed per year, and between about 6.3 and 22.3 billion small mammals. The midpoint for birds — roughly 2.4 billion — became the figure most often quoted in subsequent policy debates, but the intervals themselves are as important as the point estimates, because they reflect genuine uncertainty about how often cats kill, and how many cats there are.

The study named cats as the single largest source of human-associated mortality for US birds and mammals, exceeding collisions with buildings, vehicles, and power lines. That claim landed like a grenade in both the ornithology and cat-welfare communities and has not stopped detonating since.

## Where the numbers came from {#method}

Loss and colleagues did not count dead birds in gutters. They synthesised results from a set of published surveys — travel-route counts, predator-diary studies, and some GPS-collar data — to estimate how many vertebrates a typical free-ranging cat kills per unit time, then multiplied by estimated cat populations across the continental US.

The population denominator itself carries uncertainty. Estimates of the number of free-ranging cats in the US range from about 30 to 80 million unowned individuals, depending on how "feral," "stray," and "community" cats are defined and counted. Owned cats allowed outdoors add tens of millions more. The predation-rate data used in the synthesis came from studies whose methods varied: some relied on owners reporting prey items brought home, which under-counts kills the cat eats or abandons; others used camera traps or GPS loggers, which capture different subsets of behaviour.

The result is a range that is honestly wide, and the authors acknowledged it as such. Their critics argue the range is wide in exactly the wrong direction — that the upper bound is biologically implausible — while their supporters argue the lower bound already represents a conservation crisis.

## The bird side of the argument {#birds}

For bird conservationists the 2013 numbers are not the start of the conversation but its most prominent confirmation. The American Bird Conservancy, the Audubon Society, and numerous state-level organisations had been documenting cat predation for decades. Their argument rests on several pillars: cats are non-native predators operating at population densities far above any wild feline in the same habitats; they hunt by instinct even when well-fed; and their prey — ground-nesting sparrows, fledgling robins, and resident songbirds in general — includes species already under pressure from habitat loss and pesticide use.

Bird advocates also emphasise that the 2013 study likely under-counted certain categories of mortality. Cats typically do not bring home every kill; in some surveys, observed prey items represented less than half of estimated actual kills. Nestlings, eggs, and small reptiles are under-reported because they are consumed entirely or are too small for owners to notice. The logical extension of these critiques is that the real toll is higher, not lower, than the published ranges.

## The cat side of the response {#cats}

Cat-welfare organisations — including the ASPCA, the Humane Society of the United States, and numerous international TNR groups — responded to the 2013 numbers with a three-pronged objection.

First, they challenged the predation-rate estimates as drawn disproportionately from studies in which cats were known to be intensive hunters, creating a sampling bias. Second, they argued that the extrapolation from local studies to national scale involved assumptions about cat density and habitat overlap with prey that were not adequately tested. Third, they pointed out that the bird-side literature frequently conflates feral and owned cats, masking the very different management implications for each group.

Some ecologists have amplified these objections. A 2017 analysis by Kikillus and colleagues demonstrated that predation-rate estimates from cat diaries, GPS loggers, and superimposition methods can differ by an order of magnitude, raising legitimate questions about which number is closest to ecological reality. If the true per-cat kill rate is at the low end of published estimates, the national total shifts downward dramatically.

## TNR, management, and the policy deadlock {#tnr}

Trap-neuter-return — trapping feral cats, neutering or spaying them, and returning them to their colony — has been the dominant management approach in much of North America, the UK, and parts of Australia and Europe since the 1990s. Proponents argue it stabilises colony sizes over time, improves individual cat welfare, and reduces nuisance behaviours like spraying and fighting.

Critics cite population models suggesting that TNR colonies rarely shrink below ecologically meaningful thresholds. New cats — either abandoned pets or unneutered strays drawn by food sources — can replenish colonies faster than attrition reduces them. A 2019 analysis by Levi and colleagues argued that cats receive a fraction of the management investment directed at comparably damaging invasive predators, and that the cultural reluctance to euthanise feral cats — however understandable — distorts evidence-based policy.

The policy landscape is therefore fragmented. Some municipalities mandate indoor-only keeping; others fund large-scale TNR; a few allow or encourage removal of feral colonies from sensitive habitats. There is no national US policy, and the scientific community has not converged on a single recommendation, in part because the answer depends on which end of the predation-rate range you believe.

## A fight that will not resolve {#unresolved}

The outdoor-cats-and-birds dispute is genuinely difficult because both sides can point to real evidence and real values. Bird declines are documented and severe across North America — the 2019 *Science* paper by Rosenberg and colleagues estimated a net loss of roughly 3 billion breeding birds since 1970 — and cats are one measurable contributor. Cat welfare is a legitimate concern, and community cats are embedded in the social fabric of thousands of neighbourhoods.

What makes the debate durable is that the key number — how many birds a given outdoor cat actually kills over its lifetime — depends on habitat, geography, season, and individual cat behaviour, all of which vary far more than any single study can capture. The 2013 ranges are the best available synthesis. They are also, by construction, imprecise enough that either side can find support within them.

A comparable tension exists in other wildlife conflicts — {{link:wind-farms-birds-debate|wind turbines and bird mortality}} claims tens of thousands of birds annually, and the siting of new wind farms generates the same kind of polarised debate: environmental benefit versus wildlife cost, with contested numbers in between. The pattern is not unique to cats, but cats bring it closest to home, because they live in the same houses as the people arguing about them.

There is also a broader legal dimension. Questions about animal liability, wildlife protection, and the obligations of pet owners connect to an expanding field of law — from {{link:monkey-selfie-copyright|an animal in the courts}} to liability suits after dog attacks — in which courts are increasingly asked to define where an animal's autonomy ends and a human's responsibility begins.

The cat-and-bird debate sits at the intersection of ecology, ethics, property rights, and community identity, and none of those dimensions is going away. The numbers will be refined. The fight will not end.`,
  },

  ar: {
    title: "القطط الخارجية والطيور البرية: الأرقام وراء الخلاف",
    slug: "outdoor-cats-birds",
    imageAlt: "قطّة منزلية تتربص في العشب بجوار طائر صغير",
    excerpt:
      "قدّرت دراسة عام 2013 أن قططًا منزلية تجوب البيئة تقتل ما بين 1.3 و4.0 مليار طائر سنويًا في الولايات المتحدة القارية. تلك النطاقات أشعلت صراعًا بين مُحبي الطيور ومُحبي القطط والعلماء وصانعي السياسات لم يُحسم قط.",
    seoTitle: "القطط الخارجية تقتل كم طائرًا؟ الأرقام والخلاف",
    seoDescription:
      "قدّرت دراسة أن قططًا حرة تقتل 1.3–4.0 مليار طائر سنويًا في أمريكا. والنقاش حول الأرقام والمنهجية وما يجب فعله.",
    ogTitle: "القطط ضد الطيور: الأرقام وراء أحد أشد الخلافات البيئية",
    ogDescription:
      "تقديرات الافتراس، والجدل المنهجي، ولماذا هذا الخلاف لا ينتهي أبدًا.",
    keywords: [
      "القطط الخارجية الطيور",
      "افتراس القطط المنزلية",
      "نفوق الطيور بسبب القطط",
      "قتل القطط للطيور أرقام",
      "القطط البرية الحياة البرية",
    ],
    keyTakeaways: [
      "قدّرت دراسة لوس وويل ومرا عام 2013 أن قططًا حرة تقتل 1.3–4.0 مليار طائر و6.3–22.3 مليار ثديي صغير سنويًا في الولايات المتحدة القارية.",
      "أرجعت الدراسة نحو 69% من نفوق الطيور بسبب القطط إلى قطط غير مملوكة أو مستقرة في المستعمرات، لا إلى قطط مملوكة يُسمح لها بالتجول.",
      "تُشكّك منظمات رعاية القطط وبعض الإكولوجيين في تقديرات معدلات الافتراس، مشيرين إلى فوارق منهجية بين الدراسات.",
      "يدعم مدافعو الطيور بأن النطاقات المنشورة محافظة وأن الإبقاء على القطط داخل المنازل سيمنع مئات الملايين من الوفيات.",
      "تبقى برامج التقاط-تعقيم-إطلاق أداة الإدارة المهيمنة للمستعمرات البرية في كثير من الدول، لكن فعاليتها على مستوى السكان محل خلاف.",
      "النقاش يهم الأخلاقيات وحقوق الملكية بقدر ما يهم الإيكولوجيا.",
    ],
    faq: [
      {
        question: "كم طائرًا تقتل القطط الخارجية سنويًا؟",
        answer:
          "أكثر تقدير يُستشهد به هو 1.3 إلى 4.0 مليار طائر سنويًا في الولايات المتحدة القارية، من دراسة عام 2013 للوس وويل ومرا في نيتشر كوميونيكيشنز. النقطة الوسطى المتكررة نحو 2.4 مليار، لكن الفترات الثقة واسعة عمدًا لأن تقديرات معدلات الافتراس تختلف بشكل كبير حسب المنهج.",
      },
      {
        question: "هل المشكلة في القطط البرية أم القطط المرباة؟",
        answer:
          "أرجعت الدراسة نحو 69% من نفوق الطيور بسبب القطط إلى القطط غير المملوكة أو المستقرة في المستعمرات ونحو 31% إلى القطط المملوكة المسموح لها بالتجول. غير أن بعض الباحثين يلفتون إلى أن معدلات الافتراس الفردية للقطط المرباة يصعب قياسها بدقة لأن كثيرًا من المالكين يُنقصون تقارير ما تجلبه قططهم إلى البيت.",
      },
      {
        question: "هل برنامج التقاط-تعقيم-إطلاق فعال؟",
        answer:
          "يؤكد مؤيدو برنامج التقاط-تعقيم-إطلاق أنه يحقق استقرارًا في حجم المستعمرات ويقلصها ببطء مع تحسين رفاه الأفراد. ويعترض منتقدون، من بينهم دراسات نمذجة للسكان، بأن المستعمرات تواصل جذب قطط جديدة ونادرًا ما تنكمش دون عتبات يتسع عندها افتراس الحياة البرية. الأدلة متباينة والنقاش محتدم.",
      },
      {
        question: "لماذا هذه الأرقام غير مؤكدة إلى هذا الحد؟",
        answer:
          "تُقاس معدلات الافتراس بمسافات السير، أو يوميات القطط، أو أقماعات الجي بي إس، أو الكاميرات — كل منهج ينتج أرقامًا مختلفة. والتطويع من منطقة عينة إلى أمريكا كلها يتطلب افتراضات عن كثافة القطط والموائل والفرائس بطبيعتها غير دقيقة. ولهذا أصدرت الدراسة نطاقات لا أرقامًا نقطية.",
      },
    ],
    markdown: `في صباح ربيعي معتدل قد تبدو قطة منزلية جالسة على جدار حديقة أقل كائن مهدد في الحي. لكنها في الحقيقة واحدة من أكثر المفترسات خضوعًا للدراسة على كوكب الأرض، والأرقام المنسوبة إليها من أكثر الأرقام إثارة للخلاف في علم الحياة البرية الحديث.

في عام 2013 نشر فريق بقيادة سكوت لوس وتوم ويل وبيتر مارا تحليلًا في *نيتشر كوميونيكيشنز* حاول من خلاله قياس الأثر الكلي للقطط المنزلية المتنقلة بحرية على الحياة البرية في الولايات المتحدة القارية. وكانت النطاقات الرئيسية هائلة: ما بين نحو 1.3 و4.0 مليار طائر يُقتل سنويًا، وما بين نحو 6.3 و22.3 مليار ثديي صغير. وأصبحت النقطة الوسطى للطيور — نحو 2.4 مليار — الرقم الأكثر ترديدًا في جدالات السياسة اللاحقة، لكن الفواصل نفسها لا تقل أهمية عن النقاط الوسيطة، لأنها تعكس ارتباكًا حقيقيًا حول مدى تكرار افتراس القطط وحول عددها نفسه.

وذكرت الدراسة أن القطط هي أكبر مصدر واحد للنفوق المرتبط بالإنسان للطيور والثدييات في أمريكا، متجاوزة الاصطدام بالمباني والمركبات وخطوط الكهرباء. سقطت تلك الدعوى كقنبلة في أوساط علماء الطيور ومنظات رعاية القطط على السواء، ولم تتوقف عن الانفجار منذ ذلك الحين.

## من أين جاءت الأرقام {#method}

لم يقم لوس وزملاؤه بعدّ الطيور النافقة في الطرقات. فقد لخّصوا نتائج مجموعة دراسات منشورة — إحصاءات على طول مسارات السير، ودراسات يوميات افتراس المفترسات، وبعض بيانات أطواق تحديد المواقع — لتقدير عدد الفقاريات التي يقتلها قطب أحرار نموذجي لكل وحدة زمن، ثم ضربوا الناتج في التقديرات السكانية للقطط في أنحاء الولايات المتحدة القارية.

ويحمل مقام السكان بحد ذاته ارتباكًا. فتتراوح تقديرات عدد القطط الحرة في أمريكا بين نحو 30 و80 مليون فرد غير مملوك، بحسب تعريف كل من «المستقرة» و«الشاردة» و«المجتمعية» وطريقة عدّها. أما القطط المملوكة المصرح لها بالتجول في الخارج فتُضيف عشرات الملايين. وجاءت بيانات معدلات الافتراس المستخدمة في التوليف من دراسات اختلفت منهجياتها: بعضها اعتمد على تقارير المالكين عن الفرائس التي تُحضِرها قططهم وهو ما يُنقص عدد ما تأكله القطة أو تهمله، وبعضها استخدم الكاميرات المصيدة أو أطواق التموضع العالمية الذي يلتقط شريحة مختلفة من السلوك.

والنتيجة نطاق واسع بأمانة، وأقر المؤلفون بذلك. ويجادل منتقدوهم بأن النطاق واسع في الاتجاه الخاطئ — وأن الحد الأعلى مستبعد بيولوجيًا — بينما يرى مؤيدوهم أن الحد الأدنى يمثل أزمة حفاظ فعلية.

## جانب الطيور من الجدال {#birds}

لم تكن أرقام 2013 لدى المحافظين على الطيور بداية الحديث بل أبرز تأكيد له. فقد وثقت جمعية الحفاظ على الطيور الأمريكية وجمعية أودوبون وعديد المنظمات على مستوى الولايات افتراس القطط لعقود. وتقوم حجتهم على أسس عدة: القطط مفترسات غير أصلية تعمل بكثافات سكانية تعلو كثيرًا على أي سنور بري في الموائل ذاتها؛ وهي تصطاد بغريزتها حتى حين تكون آكلة شبعى؛ وفرائسها — عصافير الدوري التي تعشش على الأرض، وفراخ أبو الحناء، وعصافير التغريد المقيمة عمومًا — تشمل أنواعًا تتعرض أصلًا لضغط فقدان الموائل والمبيدات الحشرية.

ويؤكد المدافعون عن الطيور أيضًا أن دراسة 2013 على الأرجح قلّت من عدّ فئات معينة من النفوق. فالقطط لا تحضر كل ما تقتله إلى البيت؛ في بعض الدراسات مثلت الفرائس المرصودة أقل من نصف القتل الفعلي المقدر. والفراخ والبيض والزواحف الصغيرة ناقصة التسجيل لأنها تُستهلك بالكامل أو لتصغر عن أن يلاحظها الملاك. والمحصلة المنطقية لهذه الانتقادات أن الحصيلة الحقيقية أعلى لا أدنى من النطاقات المنشورة.

## جانب القطط من الرد {#cats}

استجابت منظمات رعاية القطط — بما فيها الجمعية الأمريكية لمنع القسوة على الحيوانات، والجمعية الإنسانية للولايات المتحدة، وعديد مجموعات الاستقطاع-الخصي-الإرجاع الدولية — لأرقام 2013 باعتراض من ثلاثة محاور.

أولًا: طعنوا في تقديرات معدلات الافتراس بأنها سُحبت بشكل غير متناسب من دراسات عُرفت قططها باصطياد شديد، بما يخلق تحيزًا في العينة. ثانيًا: جادلوا بأن تعميم دراسات محلية على النطاق الوطني يستلزم افتراضات عن كثافة القطط وتقاطع موائلها مع الفرائس لم تُختبَر بقدر كاف. ثالثًا: أشاروا إلى أن أدبيات جانب الطيور كثيرًا ما تخلط بين القطط المستقرة والمملوكة، فيطمس ذلك ما يختلف بين المجموعتين من اقتضاءات إدارية.

وبلغ بعض الإكولوجيين حدّ تضخيم هذه الاعتراضات. فقد أظهر تحليل عام 2017 لكيكيلوس وزملائه أن تقديرات معدلات الافتراس المأخوذة عن يوميات القطط وأطواق التموضع وطرق التراكب قد تتفاوت رتبةً من حيث الحجم، بما يثير أسئلة مشروعة حول أي رقم هو الأقرب إلى الواقع الإيكولوجي. فلو كان معدل القتل الفعلي للقطة الواحدة عند الطرف الأدنى من التقديرات المنشورة، انحدر المجموع الوطني انحدارًا حادًا.

## الاستقطاع-الخصي-الإرجاع والجمود السياسي {#tnr}

كان الاستقطاع-الخصي-الإرجاع — التقاط القطط المستقرة وخصيها أو تعقيمها ثم إعادتها إلى مستعمراتها — أداة الإدارة المهيمنة في أجزاء كبيرة من أمريكا الشمالية والمملكة المتحدة وأجزاء من أستراليا وأوروبا منذ تسعينيات القرن الماضي. ويجادل مؤيدوه بأنه يحقق استقرارًا في أحجام المستعمرات مع مرور الوقت، ويحسن رفاه القطط الفردية، ويحد من سلوكيات إزعاج كالرش والعراك.

ويستشهد المنتقدون بنماذج سكانية تشير إلى أن مستعمرات الاستقطاع-الخصي-الإرجاع نادرًا ما تنكمش دون عتبات مهمة إيكولوجيًا. فالقطط الجديدة — إما أليفة متروكة أو شاردة غير مخصية يجذبها مورد الطعام — تستطيع تجديد المستعمرات أسرع مما تنقصها الفاقد. وجادل تحليل عام 2019 قاده ليفي وزملاؤه بأن القطط لا تنال إلا كسرًا من الاستثمار الإداري الموجه إلى مفترسات غازية تضر أضرارًا تضاهي ضررها، وأن التردد الثقافي عن إعدام القطط المستقرة — مهما كان مفهومًا — يشوّه السياسات القائمة على الأدلة.

فمشهد السياسات إذن مفتت. بعض البلديات توجب الإبقاء الداخلي حصرًا؛ وأخرى تمول استقطاعًا-خصيًا-إرجاعًا واسع النطاق؛ وقليل يجيز أو يشجع إزالة المستعمرات المستقرة من موائل حساسة. لا توجد سياسة وطنية أمريكية، ولم يتوافق المجتمع العلمي على توصية موحدة، جزئيًا لأن الجواب يتوقف على أي طرف من نطاق معدل الافتراس تصدق.

## خلاف لن يُحسم {#unresolved}

إن الجدال بين القطط الخارجية والطيور يصعب حلّه فعلًا لأن كلا الجانبين يستطيع أن يشير إلى أدلة وقيم صادقة. فالانكماشات السكانية للطيور موثقة وخطيرة عبر أمريكا الشمالية — وقدّرت ورقة عام 2019 في *ساينس* قادها روزنبرغ وزملاؤه خسارة صافية لنحو 3 مليارات طائر متوالد منذ عام 1970 — والقطط مساهم واحد قابل للقياس. أما رفاه القطط فشاغل مشروع، والقطط المجتمعية منسوجة في نسيج الآلاف من الأحياء.

وما يجعل الجدال ديمومة هو أن الرقم المفتاحي — كم طائرًا تقتل قطة خارجية معينة فعلًا خلال حياتها — يتوقف على الموئل والجغرافيا والموسم وسلوك القطة الفردي، وكلها متغيرات تتفاوت أكثر بكثير مما يستطيع أي دراسة واحدة التقاطه. فالنطاقات الصادرة عام 2013 أفضل توليفة متاحة، وهي مع ذلك — بحكم بنائها — فضفاضة بما يكفي لأن يجد كل جانب ما يسنده في داخلها.

ثمة توتر مماثل في نزاعات حياة برية أخرى. ف{{link:wind-farms-birds-debate|عنفات الرياح ونفوق الطيور}} — عشرات الآلاف سنويًا — ويولد اختيار مواقع محطات الرياح الجديدة نفس الجدال المستقطب: منفعة البيئة مقابل كلفة الحياة البرية، وأرقام متنازع عليها في المنتصف. ليس النمط حصيلة لقطط، لكن القطط تقربه إلى البيت أكثر من غيره، لأنها تعيش البيوت نفسها التي يعيش فيها المتجادلون بشأنها.

وثمة بُعد قانوني أوسع أيضًا. فأسئلة مسؤولية الحيوان، وحماية الحياة البرية، والتزامات أصحاب الأليفة تتصل بمجال قانوني يتمدد — من {{link:monkey-selfie-copyright|حيوان في قاعات المحاكم}} إلى دعاوى المسؤولية بعد هجمات كلاب — تتقاضى فيه المحاكم بصورة متزايدة في تحديد المكان الذي تنتهي عنده استقلالية الحيوان ويبدأ فيه واجب الإنسان.

يتقاطع الجدال بين القطط والطيور مع الإيكولوجيا والأخلاق وحقوق الملكية وهويات المجتمعات، ولن يزول أي من تلك الأبعاد. ستُحسَّن الأرقام. ولن ينتهي الخلاف.`,
  },
};
