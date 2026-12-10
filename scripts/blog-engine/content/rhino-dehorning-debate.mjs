/**
 * The debate over dehorning rhinos as an anti-poaching measure.
 *
 * SOURCING NOTE: the two poles are well documented. Namibia's environment
 * ministry and South Africa's Ezemvelo KZN Wildlife report sharp poaching
 * declines after their dehorning operations, while a University of Brighton
 * PhD (Penny, 2019) and the papers built on it argue that, compared
 * statistically across populations, dehorning shows no demonstrable
 * association with lower poaching. The behavioural research is thin; horn
 * regrowth, stump killings, anaesthesia and cost are the standard objections.
 * Most contested figures are hedged and attributed.
 */

export default {
  key: "rhino-dehorning-debate",
  publishedAt: "2026-03-23",
  category: "conservation",
  tags: ["poaching", "africa", "field-research"],
  imageQueries: [
    "dehorned white rhino savanna",
    "rhino dehorning field operation",
    "white rhino horn sawing conservation",
  ],

  sources: [
    { title: "Penny, S.G. (2019) — Doctoral thesis: the impact of dehorning on the white rhinoceros", publisher: "University of Brighton", url: "https://cris.brighton.ac.uk/ws/portalfiles/portal/21323059/Penny_2019_doctoral_thesis.pdf", note: "Statistical comparison of poaching outcomes across dehorned and non-dehorned populations; the researchers argue dehorning showed no statistically significant association with reduced poaching." },
    { title: "Penny, S.G. et al. — 'A simplified approach to horn trimming the white rhinoceros'", publisher: "Animal Biology (Brill)", url: "https://cris.brighton.ac.uk/ws/portalfiles/portal/23195223/Penny_et_al_Animal_Biology_accepted_author_manuscript.pdf", note: "Published description of the standard field procedure, which leaves a stump of roughly five centimetres that then regrows." },
    { title: "Ezemvelo KZN Wildlife dehorning operations and poaching statistics, Hluhluwe-iMfolozi Park", publisher: "Ezemvelo KZN Wildlife (South Africa)", note: "Reports decades of park dehorning and associated poaching declines, presented as evidence that the measure works on the ground." },
    { title: "Namibia Ministry of Environment, Forestry and Tourism — dehorning and rhino poaching reports", publisher: "Ministry of Environment, Forestry and Tourism, Government of Namibia", note: "Annual reporting citing the dehorning programme and a steep fall in poaching after its 2014-15 expansion." },
  ],

  en: {
    title: "Rhino Dehorning: A Measure That Ignores the Evidence — Or the Only Thing That Works?",
    slug: "rhino-dehorning-effectiveness",
    imageAlt: "A dehorned white rhino grazing in open savanna",
    excerpt:
      "Namibia and South Africa are sawing the horns off live rhinos to make poaching pointless. Rangers cite plunging losses. A statistical review of the same events says dehorning shows no measurable effect. Both sides are reading the same record differently.",
    seoTitle: "Rhino Dehorning: Does Sawing Off the Horn Stop Poaching?",
    seoDescription:
      "Namibia and South Africa dehorn rhinos to deter poachers. Field data praise the results; a statistical review questions them. The debate, both sides.",
    ogTitle: "Rhino Dehorning: Saving Lives, or a Costly Ritual?",
    ogDescription:
      "Two continents of rhino managers, one saw, and a research dispute that will not close.",
    keywords: ["rhino dehorning", "dehorning effectiveness", "rhino poaching south africa", "white rhino conservation", "namibia rhino dehorning", "rhino horn trade"],
    keyTakeaways: [
      "Dehorning removes most of a rhino's horn, leaving a stump of about five centimetres that regrows roughly six centimetres a year, so the operation has to be repeated every year or two.",
      "Namibia and South Africa's Ezemvelo parks report steep poaching declines after large dehorning operations, especially after 2014-15.",
      "A University of Brighton analysis argues that once poaching is compared statistically across dehorned and non-dehorned populations, the association with reduced poaching is not statistically demonstrable.",
      "Poachers have still killed dehorned rhinos for their stumps, horn regrowth, or simply to clear future risk, which complicates the deterrence story.",
      "The standard objections are regrowth and repeat operations, anaesthesia risk, cost, and the loss of trophy value that can undercut the economics of keeping rhinos on private land.",
      "Rapid diagnostic testing of horn residue in the wand, spot-checks at airports, and horn-matching databases are alternatives some experts prefer to mass dehorning.",
    ],
    faq: [
      {
        question: "How is a rhino dehorned, and does the horn grow back?",
        answer:
          "A veterinary team immobilises the animal and saws most of the horn off, leaving a stump of roughly five centimetres. Rhino horn is keratin, like fingernail, and regrows at about six to seven centimetres a year, which is why the procedure must be repeated every one to two years.",
      },
      {
        question: "Does dehorning actually reduce poaching?",
        answer:
          "It depends who is counting. Namibia's environment ministry and South Africa's Ezemvelo KZN Wildlife report sharp poaching declines after large-scale dehorning, and say the evidence is overwhelming. A University of Brighton statistical analysis argues that, compared across populations, dehorning shows no statistically demonstrable association with lower poaching. The on-the-ground and the statistical readings genuinely disagree.",
      },
      {
        question: "Why do poachers still kill dehorned rhinos?",
        answer:
          "Some poachers take the remaining stump, which still has value on the black market. Others kill dehorned animals to eliminate a future horn supply from a known herd, or because the effort of tracking a rhino has already been spent. Cases of dehorned rhinos being poached have been reported in both Namibia and South Africa.",
      },
      {
        question: "What are the main arguments against dehorning?",
        answer:
          "The horns regrow, requiring repeat operations and repeated anaesthesia of wild animals, which carries risk. The work is expensive. And because a dehorned rhino has no trophy value, critics argue dehorning erodes the legal hunting revenue that keeps rhino habitat viable on private land. Some researchers also question whether the deterrence actually survives statistical scrutiny.",
      },
    ],
    markdown: `Dawn, somewhere in a South African reserve, and a white rhino lies unconscious under a veterinary team. The animal is two tonnes of muscle; what the team is sawing off is a horn that, on the black market's rockier estimates, could be worth tens of thousands of dollars. Within minutes the horn is a heap of shavings and the rhino is up again, apparently unbothered, the great cone reduced to a five-centimetre stump.

The argument over whether that scene is the best available defence against poaching, or a costly ritual that simply sanitises a losing battle, has become one of the sharpest in African conservation. Both sides marshal real data — and the data point in genuinely different directions.

## A horn worth more than gold {#the-deterrent}

The southern white rhino is the quiet success story of African wildlife: roughly twenty thousand animals, the overwhelming majority in South Africa, rebuilt from a remnant of a few hundred after a century of shooting. It is also the species most relentlessly targeted for its horn, which at the height of the trade was being reported at prices per kilogram that exceeded gold before the market's later collapse.

Dehorning treats the poaching problem as an inventory problem. Almost all rhino poaching exists because a horn is worth killing for, the logic runs, so remove the horn and you remove the reason. The procedure itself is quick: the animal is darted and immobilised, the horn sawn off close to the base, the remaining stump filed smooth, the rhino revived. Repeat every year or two, because the horn regrows about six or seven centimetres a year.

Namibia and South Africa are the two great laboratories of the idea. Namibia expanded its dehorning programme after its worst poaching years of 2014 and 2015, and its environment ministry now points to a steep fall in rhino losses, including years with almost no animals killed. In South Africa, the province of KwaZulu-Natal began dehorning the rhinos of Hluhluwe-iMfolozi in force in 2015 under an operation the province itself billed as Rhino Zero, and Ezemvelo KZN Wildlife reported park poaching dropping by roughly four-fifths within a year.

## What the field reports claim {#the-field-record}

For the park managers who wield the saw, the case is close to closed. Their argument runs like this: poachers are rational actors who weigh reward against risk; a rhino worth nothing alive is not worth darted-and-awake risk for; and the provinces and countries that dehorned most aggressively saw the steepest declines. Both Namibia and Ezemvelo present their post-2015 numbers as the proof, and they are hard to wave away.

There is a secondary effect they value just as much. A dehorned population is a low-value population, which they argue takes the pressure off entire reserves rather than single animals, letting rangers concentrate on fewer, still-horned stragglers and on the real problem of the smuggling chains beyond the fence.

## What the statistics found {#the-statistical-pushback}

It is at this point that the research literature declines to cooperate. A University of Brighton doctoral analysis by Sam Penny, developed with colleagues into published papers, compared poaching outcomes across dehorned and non-dehorned populations and argued that the association between dehorning and lower poaching did not survive statistical testing — that once the numbers were examined properly, dehorning showed no demonstrable link to reduced losses.

The two readings rest on the same events but different scales. The park reports are about one place before and after; the statistical work is about many places at once. Penny's team argues that what looks like a victory inside a dehorned park often turns out to be poaching displaced elsewhere, or a decline that began before the saw arrived. The field managers reply that the statisticians never stood next to the animal. Both are, in a real sense, describing what they can measure.

There is also the uncomfortable detail the deterrence model cannot fully explain: poachers have still killed dehorned rhinos. Some take the regrown stump, still tradable on the black market. Others appear to kill simply to remove a future horn supply from a known herd, or to reclaim the status of the kill. The cases are documented in both Namibia and South Africa, and they are the strongest single empirical counter to the clean version of the argument.

## The costs hidden in the trade-off {#the-costs}

No serious advocate denies that dehorning has a price; the disagreement is over whether that price is worth paying.

The first cost is repetition. A horn regrows, so the operation has to be repeated every year or two, and every repetition means darting and chemically immobilising a wild animal — a procedure with its own risk, however small, and a significant stress event. The hormonal evidence here is genuinely more reassuring than critics expected: work by the same Brighton group found no sustained elevation in the stress-hormone measures of dehorned animals after the procedure. But the practical burden remains: it takes veterinarians, helicopters, infrastructure and money — hundreds of dollars per animal, before the logistics of reaching the herds are counted.

The second cost is economic, and it is the one that splits the conservation community hardest. A dehorned rhino has no trophy value, and trophy hunting is one of the main income streams that keep private and communal land as rhino habitat rather than cattle pasture. To some wildlife economists, dehorning quietly destroys the very incentive that pays for the animal's survival — the same fault line runs through the broader {{link:trophy-hunting-conservation|the trophy hunting debate}}, where the question of whether shooting a rhino saves more rhinos than it kills divides the field.

## A debate about more than horns {#beyond-the-horn}

Part of the difficulty is that the two camps are arguing about different rhinos. In a functioning population of twenty thousand, dehorning is a management choice with measurable costs. In a population of two, nothing a saw can do matters — which is the dark backdrop the story of {{link:sudan-white-rhino|Sudan, the last male northern white rhino}} supplies, a rhino guarded until his death in 2018 by a detail of armed rangers, his own horns removed as a precaution against the obvious.

Nobody in the argument wants the dehorned rhino to be the template for a species in permanent siege. The question is whether the saw buys time — what Namibia and Ezemvelo say it does — or whether it quietly teaches poachers and markets that a rhino without a horn is still a rhino worth encountering, as the statistical reading implies. The honest position is that both sides are partly right: dehorning probably does reduce poaching in the reserves that do it well and for long enough, and it demonstrably does not end the trade, the trafficking chains, or the demand. The counterfactual — what those reserves would have lost without the saw — cannot be run, and so the argument remains, for now, a choice of evidence rather than a settled science.
`,
  },

  ar: {
    title: "نزع قرون وحيد القرن: سلاح نجاة أم طقس مكلف؟",
    slug: "rhino-dehorning-effectiveness",
    imageAlt: "وحيد قرن أبيض بقرون منزوعة يرعى في سهول الأعشاب المفتوحة",
    excerpt:
      "ناميبيا وجنوب أفريقيا ينشران قرون وحيد القرن الحي ليجعلا الصيد بلا معنى. حُراس المحميات يروون انهيار الخسائر؛ ومراجعة إحصائية للأحداث نفسها تقول إن نزع القرون لا أثر له قياسًا. الطرفان يقرآن السجل ذاته على نحو مختلف.",
    seoTitle: "نزع قرون وحيد القرن: هل يوقف الصيد بعد السقوط؟",
    seoDescription:
      "ناميبيا وجنوب أفريقيا تنزعان قرون وحيد القرن لردع الصيادين. أرقام الميدان تمدح النتيجة، ومراجعة إحصائية ترتاب فيها. الخلاف بجانبيه.",
    ogTitle: "نزع القرون: إنقاذ أم طقس مكلف؟",
    ogDescription: "قرنان، ومنشار، وخلاف بحثي لا يريد أن يُغلق.",
    keywords: ["نزع قرون وحيد القرن", "فعالية نزع القرون", "صيد وحيد القرن جنوب أفريقيا", "حفظ وحيد القرن الأبيض", "ناميبيا نزع القرون", "تجارة قرن وحيد القرن"],
    keyTakeaways: [
      "يزيل نزع القرون معظم قرن وحيد القرن تاركًا جذمورًا نحو خمسة سنتيمترات ينمو بسرعة نحو ستة سنتيمترات سنويًا، فتتكرر العملية كل عام أو عامين.",
      "تروي هيئات ناميبيا ومحميات إيزيمفيلو في جنوب أفريقيا انخفاضًا حادًا في الصيد بعد عمليات نزع واسعة، ولا سيما بعد عامي 2014 و2015.",
      "يجادل تحليل صادر عن جامعة برايتون بأنه حين تُقارَن نتائج الصيد إحصائيًا بين جمهرات منزوعة القرون وأخرى غير منزوعة، لا يبقى للنزع أثر يمكن إثباته إحصائيًا.",
      "صيادون ما زالوا يقتلون حيوانات منزوعة القرون لأجل جذمورها النامي أو للقضاء على إمداد مستقبلي، وهو ما يعقد رواية الردع.",
      "الاعتراضات المعتادة هي إعادة النمو وتكرار العمليات، وخطر التخدير، والتكلفة، وفقدان قيمة صيد الجوائز التي تدعم اقتصاد تربية وحيد القرن في الأراضي الخاصة.",
      "بدائل يفضّلها بعض الخبراء على النزع الجماعي تشمل وسائل كشف مؤكدة لبقايا القرن، وفحص مكثف في المطارات، وقواعد بيانات لمطابقة القرون.",
    ],
    faq: [
      {
        question: "كيف يُنزع قرن وحيد القرن، وهل يعود للنمو؟",
        answer:
          "يُثبَّت الحيوان بالتخدير ويُنشر معظم القرن تاركًا جذمورًا نحو خمسة سنتيمترات. قرن وحيد القرن كيراتين كالظفر، وينمو بسرعة نحو ستة إلى سبعة سنتيمترات سنويًا، ولهذا يجب تكرار العملية كل عام أو عامين.",
      },
      {
        question: "هل يقلل نزع القرون الصيد فعلًا؟",
        answer:
          "يتوقف ذلك على من يحصي. تروي وزارة البيئة في ناميبيا وهيئة إيزيمفيلو في جنوب أفريقيا انخفاضًا حادًا في الصيد بعد عمليات نزع واسعة وتعتبر الأدلة ساحقة. أما تحليل جامعة برايتون الإحصائي فيرى أنه بمقارنة الجمهرات لا يظهر للنزع أثر يمكن إثباته إحصائيًا. القراءة الميدانية والقراءة الإحصائية تختلفان فعلًا.",
      },
      {
        question: "لماذا يقتل الصيادون حيوانات منزوعة القرون؟",
        answer:
          "بعضهم يأخذ الجذمور النامي الذي ما يزال له قيمة في السوق السوداء. وآخرون يقتلون لاستبعاد إمداد قرون مستقبلي من قطيع معروف، أو لأن جهد تعقب الحيوان صرفه الصياد بالفعل. وقد وُثقت حالات قتل حيوانات منزوعة القرون في ناميبيا وجنوب أفريقيا.",
      },
      {
        question: "ما أبرز الاعتراضات على نزع القرون؟",
        answer:
          "القرن يعود للنمو، فتتكرر عمليات التخدير المتكررة للحيوانات البرية وما يرافقها من خطر. والعمل مكلف. وبما أن الحيوان منزوع القرون لا قيمة جوائزية له، يرى منتقدون أن النزع يهدم العائد المشروع الذي يبقي أرض وحيد القرن مأهولة. كما أن بعض الباحثين يرتابون في أن الردع يصمد أمام التدقيق الإحصائي.",
      },
    ],
    markdown: `فجر، في محمية من محميات جنوب أفريقيا، ووحيد قرن أبيض راقد فاقد الوعي تحت فريق بيطري. فالحيوان طنان من العضل؛ أما ما ينشره الفريق فهو قرن يُقدَّر، في أرقى تقديرات السوق السوداء، بعشرات الآلاف من الدولارات. وفي دقائق يصير القرن كومة نشارة، ويقوم الحيوان مسلّمًا غير منزعج، وقد انكمش المخروط العظيم إلى جذمور طوله خمسة سنتيمترات.

والنقاش حول ما إذا كان هذا المشهد أفضل دفاع متاح ضد الصيد، أم طقسًا مكلفًا يجمّل معركة خاسرة، صار من أشد النقاشات حدة في حفظ الطبيعة في إفريقيا. كلا الطرفين يزحف بأرقام حقيقية — والأرقام تشير حقًا إلى اتجاهات مختلفة.

## قرن يفوق الذهب {#the-deterrent}

وحيد القرن الأبيض الجنوبي هو قصة النجاح الهادئة في الحياة البرية الإفريقية: نحو عشرين ألف حيوان، غالبيتهم الساحقة في جنوب أفريقيا، أُعيد بناؤها من فلول بلغت بضع مئات بعد قرن من الاصطياد. وهو أيضًا الأنواع الأكثر استهدافًا دوريًا لأجل قرنها، الذي وُصف في ذروة التجارة بأسعار للكيلوغرام فاقت الذهب قبل انهيار السوق لاحقًا.

يعالج نزع القرون مشكلة الصيد بوصفها مشكلة مخزون. فكل صيد وحيد القرن تقريبًا قائم لأن القرن يستحق أن يُقتل لأجله، هكذا يجرى المنطق؛ فانزع القرن تنزع السبب. والإجراء نفسه سريع: يُحقن الحيوان فيستسلم للتخدير، ويُنشر القرن قرب القاعدة، ويُصقل الجذمور المتبقي، ثم يفيق الحيوان. ويتكرر هذا كل عام أو عامين، إذ ينمو القرن نحو ستة أو سبعة سنتيمترات سنويًا.

ناميبيا وجنوب أفريقيا هما معملان كبيران للفكرة. وسعت ناميبيا برنامجها بعد أسوأ سنوات صيد عرفتها في 2014 و2015، وتشير وزارة بيئتها اليوم إلى انخفاض حاد في خسائر وحيد القرن، بما فيها سنوات لم يُقتل فيه حيوان تقريبًا. وفي جنوب أفريقيا شرعت ولاية كوازولو-ناتال في نزع قرون حيوانات هلوهلوي-إيمفولوزي على نطاق واسع في 2015 في عملية سمتها الولاية «راينو زيرو»، وروت هيئة إيزيمفيلو انخفاض صيد المحمية بأربعة أخماس تقريبًا خلال عام.

## ماذا تحكي أرقام الميدان {#the-field-record}

بالنسبة لمدراء المحميات الذين يمسكون المنشار، تكاد القضية أن تكون مغلقة. حجتهم هكذا: الصياد كائن عقلاني يزن المكسب بالمخاطرة؛ ووحيد القرن الذي لا يساوي شيئًا حيًا لا يستحق مخاطرة المُحقَّن الذي يستيقظ بغضب؛ والولايات والدول التي نزعت بقوة أكبر هي رأت الانحدار الأعمق. وتقدم ناميبيا وهيئة إيزيمفيلو أرقام ما بعد 2015 دليلًا، وهو دليل يصعب صرفه.

وثمة أثر ثانٍ يقدرونه بنفس القدر. فالجمهرة منزوعة القرون جمهرة منخفضة القيمة، وهذا في نظرهم يرفع الضغط عن محميات بأكملها لا عن حيوان منفرد، ويمكّن الحُرّاس من التركيز على بقايا لا تزال تحمل قرونًا وعلى المشكلة الحقيقية: سلاسل التهريب خارج السياج.

## ما وجده التدقيق الإحصائي {#the-statistical-pushback}

وهنا حيث يرفض الأدب البحثي التعاون. فتحليل دكتوراه أجراه سام بيني في جامعة برايتون، وطوّره مع زملائه في أوراق منشورة، قارن نتائج الصيد بين جمهرات منزوعة القرون وأخرى لا، وخلص إلى أن الارتباط بين النزع وانخفاض الصيد لم يصمد أمام الفحص الإحصائي — أي أنه حين فُحصت الأرقام فحصًا صحيحًا، لم يظهر للنزع أثر يمكن إثباته على الخسائر.

القراءتان تقومان على الأحداث نفسها لكن بمقاييس مختلفة. تقارير المحميات عن مكان واحد قبل وبعد؛ والأعمال الإحصائية عن أماكن كثيرة في آن واحد. ويقول فريق بيني إن ما يبدو انتصارًا داخل محمية منزوعة القرون يتبين غالبًا صيدًا نُقل إلى مكان آخر، أو انحدارًا بدأ قبل وصول المنشار. ويرد مدراء الميدان أن الإحصائيين لم يقفوا قط إلى جانب الحيوان. وكلاهما، بمعنى حقيقي، يصف ما يستطيع قياسه.

كما توجد التفاصيل المزعجة التي لا يفسرها نموذج الردع تمامًا: فالصيادون ما زالوا يقتلون حيوانات منزوعة القرون. بعضهم يأخذ الجذمور النامي الذي ما يزال قابلاً للاتجار في السوق السوداء. وآخرون يبدو أنهم يقتلون ببساطة لاستبعاد إمداد قرون مستقبلي من قطيع معروف، أو لاستعادة هيبة القتل. الحالات موثقة في ناميبيا وجنوب أفريقيا، وهي أقوى اعتراض تجريبي منفرد على النسخة النظيفة من الحجة.

## التكاليف المختفية في صفقة الخلاص {#the-costs}

لا ينكر أي مؤيد جاد أن للنزع ثمنًا؛ فالخلاف على ما إذا كان هذا الثمن يستحق.

التكلفة الأولى التكرار. فالقرن يعود للنمو، فتتكرر العملية كل عام أو عامين، وكل تكرار يعني حقن حيوان بري بالتخدير الكيميائي وإجباره عليه — وهو إجراء يحمل مخاطره الخاصة وإن صغرت، وتوترًا يقاس أثره. والأدلة الهرمونية هنا مطمئنة فعلًا أكثر مما توقع النقاد: فلم تجد أعمال مجموعة برايتون نفسها ارتفاعًا مستدامًا في مقاييس هرمونات التوتر لدى الحيوانات المنزوعة قرونها بعد العملية. لكن العبء العملي يبقى: بيطريون ومروحيات وبنية تحتية وأموال — مئات من الدولارات للحيوان الواحد، قبل احتساب لوجستيات الوصول إلى القطعان.

والتكلفة الثانية اقتصادية، وهي التي تقسم مجتمع الحفظ أكثر من غيرها. فوحيد القرن منزوع القرون لا قيمة جوائزية له، وصيد الجوائز من أهم مصادر العائد التي تُبقي الأراضي الخاصة والجماعية مسكنًا لوحيد القرن لا مرعى للماشية. وبعض خبراء اقتصاديات الحياة البرية يرون أن النزع يهدم بصمت الحافز الذي يدفع ثمن بقاء الحيوان ذاته — وخط الصدع نفسه يمتد في {{link:trophy-hunting-conservation|جدل صيد الجوائز}} الأوسع، حيث سؤال ما إذا كان الرماية تنقذ من وحيد القرن أكثر مما تقتل يقسم الميدان.

## نقاش يتجاوز القرون {#beyond-the-horn}

جزء من الصعوبة أن المعسكرين يتنازعان حول وحيد قرن مختلف. ففي جمهرة مؤهلة من عشرين ألفًا، النزع خيار إداري بتكاليف قابلة للقياس. أما في جمهرة من اثنين، فلا شيء يصنعه منشار يستطيع نفعًا — وهو الخلفية القاتمة التي تقدمها قصة {{link:sudan-white-rhino|سودان، آخر ذكر من وحيد القرن الأبيض الشمالي}}، وحيد القرن الذي حرسه حتى موته في 2018 خفير من حُرّاس مسلحين، نُزعت قرناه احتياطًا من الطمع.

لا أحد في هذا الخلاف يريد أن يكون وحيد القرن منزوع القرون شعارًا لأنواع تحت حصار دائم. السؤال هو ما إذا كان المنشار يشتري وقتًا — كما تقول ناميبيا وإيزيمفيلو — أم يعلّم الصيادين والأسواق بهدوء أن وحيد القرن بلا قرن ما يزال يستحق اللقاء، كما يوحي الفحص الإحصائي. الموقف الأمين أن الطرفين محقان جزئيًا: النزع يرجَّح أنه يقلل الصيد في المحميات التي تحسنه وتدوّمه بما يكفي، وهو لا ينهي التجارة ولا سلاسل التهريب ولا الطلب بشكل قاطع. والافتراض المعاكس — ما كانت المحميات لتفقده لولا المنشار — لا يمكن اختباره، لذا يبقى الخلاف، حتى الآن، خلافًا في اختيار الأدلة لا علمًا مستقرًا.
`,
  },
};