/**
 * Shark finning and the global fin trade: the numbers, the CITES timeline,
 * and the unresolved policy fight between banning the trade and banning the
 * practice.
 *
 * SOURCING NOTE: rests on four primary sources — the 2006 Clarke et al.
 * reconstruction of fin-trade catches from market records (Ecology Letters),
 * the 2013 Worm et al. global shark-mortality estimate (Marine Policy), the
 * CITES CoP19 outcome for requiem sharks and makos (Shark Trust), and
 * Regulation (EU) No 605/2013, the EU's fins-attached landing rule. Figures
 * for the trade kill are estimates with wide ranges, and are hedged as such
 * in the body.
 */

export default {
  key: "shark-finning-crisis",
  publishedAt: "2026-08-29",
  category: "marine",
  tags: ["shark", "extinction"],
  imageQueries: [
    "shark fins drying on rack",
    "shark finning at sea",
    "great white shark fin",
  ],

  sources: [
    { title: "Clarke, S.C., McAllister, M.K., Milner-Gulland, E.J., et al. (2006) — 'Global estimates of shark catches using trade records from commercial markets', Ecology Letters 9(10): 1115–1126", publisher: "Ecology Letters (Wiley)", url: "https://onlinelibrary.wiley.com/doi/10.1111/j.1461-0248.2006.00968.x", note: "Trade-based reconstruction of the fin-trade kill; produced the 26–73 million annual range with a median of about 38 million." },
    { title: "Worm, B., Davis, B., Kettemer, L., et al. (2013) — 'Global catches, exploitation rates, and rebuilding options for sharks', Marine Policy 40: 194–204", publisher: "Marine Policy (Elsevier)", url: "https://doi.org/10.1016/j.marpol.2012.12.034", note: "Global shark mortality estimate including bycatch and domestic catches, around 100 million sharks a year with a wide uncertainty band." },
    { title: "Shark Trust — 'Historic Shark & Ray Listings at CITES CoP19'", publisher: "The Shark Trust", url: "https://www.sharktrust.org/news/historic-shark-ray-listings-at-cites-cop19", note: "Summarises the 2022 Appendix II listings of requiem sharks, hammerheads, guitarfish and freshwater rays, and their share of the fin trade." },
    { title: "Regulation (EU) No 605/2013 of 12 June 2013 amending Council Regulation (EC) No 1185/2003 on the removal of fins of sharks on board vessels", publisher: "Official Journal of the European Union (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32013R0605", note: "The EU's fins-naturally-attached landing rule, adopted in 2013." },
  ],

  en: {
    title: "Shark Finning: The Trade That Killed Tens of Millions a Year",
    slug: "shark-finning-trade",
    imageAlt: "Rows of shark fins drying on a rack in an Asian market",
    excerpt:
      "Shark finning — keep the fins, discard the living body — feeds a trade that the landmark 2006 estimate put at 26 to 73 million sharks a year. Two decades of CITES listings later, the enforcement gap is still so wide that conservationists and regulators disagree on the most basic question in the field: ban the fins outright, or keep them attached to the shark?",
    seoTitle: "Shark Finning: 26–73 Million Sharks a Year and the Trade Fight",
    seoDescription:
      "Shark finning kills an estimated 26 to 73 million sharks a year. CITES listings and fins-attached rules have not closed the gap, and two camps still disagree on the fix.",
    ogTitle: "Shark Finning: The Trade Behind the 73 Million",
    ogDescription:
      "Fin-to-body ratios, CITES, and the fight between banning the trade and banning the practice.",
    keywords: ["shark finning", "shark fin trade", "shark fin soup", "CITES sharks", "fins attached rule", "requiem sharks", "mako shark", "shark extinction"],
    keyTakeaways: [
      "Finning keeps a shark's fins and discards the living body; the fins feed a market historically centred on Hong Kong and mainland China.",
      "The 2006 Clarke et al. study reconstructed catches from trade records and estimated 26 to 73 million sharks killed a year for fins at that time; the median was about 38 million.",
      "Enforcement uses fin-to-body weight ratios and fins-attached landing rules, notably the EU's 2013 Regulation 605/2013.",
      "CITES listed oceanic whitetip, hammerheads and porbeagle in 2013, silky and thresher sharks in 2016, and most requiem sharks plus both makos in 2022.",
      "Much of the catch is domestic, mislabelled or unobserved, which is why verifiable 'sustainability' findings remain contested.",
      "Conservation bodies argue for banning the fin trade; the management camp argues for fins naturally attached and well-regulated fisheries.",
    ],
    faq: [
      {
        question: "What exactly is shark finning?",
        answer:
          "Finning is catching a shark, slicing off its dorsal, pectoral and tail fins, and returning the still-living body to the sea, where it cannot swim effectively and usually drowns or is eaten. The fins are the valuable part, because they are traded for shark fin soup; the carcass is discarded as worthless.",
      },
      {
        question: "How many sharks are killed for their fins each year?",
        answer:
          "The benchmark estimate, from Clarke et al. in 2006, is 26 to 73 million sharks a year for the fin trade, with a median of about 38 million. A 2013 study covering all shark mortality put the wider total near 100 million a year. Both are estimates with wide uncertainty, because the trade is largely unrecorded.",
      },
      {
        question: "What does a CITES Appendix II listing do?",
        answer:
          "It does not ban trade. It requires exporting countries to prove, through non-detriment findings, that their fisheries are sustainable enough not to harm wild populations. Most requiem sharks and the makos were added in 2022; oceanic whitetips, hammerheads, porbeagle, silky and thresher sharks were listed in earlier years.",
      },
      {
        question: "Why do fins-attached rules not end the debate?",
        answer:
          "Fins-attached rules stop the wasteful act of finning on vessels where they are enforced, but they do not reduce fishing pressure itself, and a large share of the catch is domestic, mislabelled or entirely unobserved. That is why one camp pushes for an outright trade ban while the other defends the fins-attached approach.",
      },
    ],
    markdown: `Shark finning is about as blunt as wildlife crime gets: a shark is hauled aboard, its dorsal, pectoral and tail fins sliced away with a blade, and the still-living body thrown back over the side to sink, drown or be eaten. The fins are the only part that matters commercially — light, easily dried, worth far more per kilo than the meat around them — and they feed the shark-fin-soup market historically centred on Hong Kong and mainland China. For decades that market was so vast, and so unrecorded, that the only reliable way to count the kill was backwards, through the trade itself.

## What finning actually is {#finning}

Aboard a longline vessel the operation can take less than a minute: fins come off at the rail, the carcass goes overboard. A finless shark cannot swim properly, so a released animal almost invariably dies. Conservationists call this the wasteful core of the trade, and the economics explain why: the fins carry a fraction of the animal's weight but the bulk of its value.

The product is not valued for taste but for status: a bowl of shark fin soup was historically a marker of hospitality at weddings and banquets across East and Southeast Asia. Because dried fins tolerate long shipping, they became the export crop of far-flung fleets, converging on a single auction floor in Hong Kong.

## The number everything quotes {#the-count}

Finning leaves almost no trace in the catch books: a fin in a warehouse is not obviously a shark in the sea, and national catch figures badly undercount a trade that is partly informal and partly illegal. So the benchmark figure comes from the ledgers of the markets themselves.

**Roughly 26 to 73 million sharks a year.** That is the range published by Shelley Clarke and colleagues in *Ecology Letters* in 2006. The team traced fins through Hong Kong and other trade hubs, converted fin sizes back into whole sharks, and produced the first fisheries-independent estimate of the fin trade's kill. The median was about 38 million sharks a year — three to four times what the FAO database reported.

A 2013 analysis in *Marine Policy* led by Boris Worm, covering all shark mortality including bycatch, put the global kill near 100 million sharks a year. The fin trade is only part of that total, and the gap between the two studies is why the argument has never closed: nobody sees the whole ocean.

## How enforcement works, and where it leaks {#enforcement}

Regulating the trade means catching a crime that by design leaves little evidence. The first instrument is the fin-to-body ratio: a landed shark must carry fins under a set percentage — commonly around 5% — of its dressed body weight, so an abnormally fin-heavy landing counts as proof of finning. The second is the fins-attached rule: fins stay naturally attached to the carcass until landing, so the vessel's hold carries the evidence itself. The EU adopted a strict version in 2013 through Regulation 605/2013, and other fleets and nations have followed.

Both tools leak. Ratio limits are set from averages and are hard to verify once carcasses become frozen fillets. Fins-attached rules are harder to dodge at sea but impose costs small coastal fleets say they cannot absorb. Neither reaches the parts of the fishery that never cross a border, never file a logbook, or land their catch under another name.

## Twenty years of CITES tightening {#cites}

International trade was the natural handle, because a fin is a border-crossing commodity. At the 2013 meeting of the CITES parties (CoP16), the oceanic whitetip, three hammerhead species and the porbeagle were listed on Appendix II; in 2016 (CoP17), the silky shark and all three thresher species joined them.

The 2022 meeting (CoP19) in Panama produced the largest expansion of shark protection in the treaty's history: most species of requiem shark — the family Carcharhinidae that includes tiger, bull and blue sharks — plus the shortfin and longfin mako went onto Appendix II, largely on a family basis, because their fins are so hard to tell apart in trade. Conservation groups estimated the decision brought roughly 85% of the international fin trade under some form of regulation.

An Appendix II listing does not ban trade: it obliges exporting countries to demonstrate, through what CITES calls non-detriment findings, that their fisheries are sustainable enough to tolerate the harvest. In principle the reasonable middle ground; in practice, critics say, the world's hardest policing problem becomes paperwork.

## Ban the trade, or ban the practice? {#the-dispute}

Here the controversy that actually matters begins: the camps do not disagree about a detail of regulation but about the diagnosis, and each side names its evidence.

The trade-ban camp — the position of most large conservation NGOs — argues that the problem is the commodity itself. Shark fins are a luxury good, wild sharks cannot be farmed at scale, and "sustainable" shark fisheries, they say, are unverifiable in practice: the markets, cold chains and fleets that laundered fins yesterday are merely asked to self-certify today. The clean, enforceable answer, on this view, is to end the trade — to stop consuming fins and reject "sustainable" shark fishing as a fiction too expensive to police. Ask an enforcement officer to distinguish a sustainable landing from a laundered one, they add, and the silence is the answer.

The practice camp argues the opposite: that the problem is finning, not fins. Their exhibit is the waste: a whole carcass overboard for every fin. A well-regulated fishery that lands sharks whole with fins attached uses every part of the animal and reports every kill, and is on this reading defensible and even preferable, because demand stays visible. The EU's 2013 fins-attached rule is their reference point, and they point to {{link:shark-nets-australia|Australia's shark nets}} as a lesson in how clumsy a blunt instrument becomes when it tries to balance predators against public safety.

Each side has a strong objection. The prohibition camp calls the "sustainable fishery" position an elegant fiction that keeps the trade comfortable while the animals disappear. The management camp calls an outright trade ban unenforceable wishfulness that drives the market underground: demand does not vanish because a law is passed, and a ban that is not policed saves no sharks. The refusal to treat a deeply rooted cultural commodity as a conservation problem echoes elsewhere, as in {{link:taiji-dolphin-hunt|the Taiji dolphin drive}}, where a centuries-old hunt faces the same legal wall.

## Where the debate stands {#unresolved}

Neither camp can settle the argument with data, because both argue about a market that nobody fully observes. What is not seriously disputed is the scale: tens of millions of slow-growing, late-maturing sharks killed every year, a pressure their populations cannot absorb indefinitely. The IUCN assesses roughly a third of shark and ray species as threatened, and most species prominent in the fin trade are among them.

The practical question for the next decade is which mechanism can bear the weight of proof: twenty years of listings and rules have not closed the enforcement gap, and neither approach has been tested at the scale of the fleets that actually do the killing.
`,
  },

  ar: {
    title: "قطع زعانف القرش: تجارة تقتل ما بين 26 و73 مليون قرش سنويًا",
    slug: "shark-finning-trade",
    imageAlt: "صفوف من زعانف القرش تجفف على رفوف في سوق آسيوي",
    excerpt:
      "قطع الزعانف — خذ الزعانف وتخلَّ عن الجسد الحي — يغذي تجارة قدّرت أبرز دراسة عام 2006 قتلاها بما بين 26 و73 مليون قرش سنويًا. وبعد عقدين من قوائم «سايتس»، ما تزال فجوة الإنفاذ واسعة إلى حد يختلف فيه المحافظون والمنظمون على السؤال الأساسي: أنُحظر الزعانف كلها، أم نُبقيها ملتصقة بالقرش؟",
    seoTitle: "قطع زعانف القرش: 26 إلى 73 مليون قرش سنويًا ومعركة التجارة",
    seoDescription:
      "يقتل قطع الزعانف ما يقدر بنحو 26 إلى 73 مليون قرش سنويًا. ولم تسد قوائم «سايتس» وقواعد الزعانف الملتصقة الفجوة؛ فمعسكران يختلفان: حظر التجارة أم تنظيمها؟",
    ogTitle: "قطع زعانف القرش: تجارة تقتل عشرات الملايين",
    ogDescription: "تقدير 2006، وخط «سايتس» الزمني، والجدل بين حظر التجارة والزعانف الملتصقة.",
    keywords: ["قطع زعانف القرش", "تجارة زعانف القرش", "حساء زعانف القرش", "سايتس والقروش", "الزعانف الملتصقة", "قرش الماكو", "انقراض القروش"],
    keyTakeaways: [
      "قطع الزعانف يعني حفظ زعانف القرش والتخلي عن جسده الحي، وتغذي زعانفه سوقًا تمركز تاريخيًا في هونغ كونغ وبر الصين الرئيسي.",
      "أعادت دراسة كلارك وآخرين عام 2006 بناء الصيد من سجلات التجارة، وقدّرت أن 26 إلى 73 مليون قرش تُقتل سنويًا للزعانف حينذاك، بمتوسط نحو 38 مليونًا.",
      "يعتمد الإنفاذ على نسب وزن الزعانف إلى الجسد وقواعد الزعانف الملتصقة، وأبرزها لائحة الاتحاد الأوروبي 605/2013 لعام 2013.",
      "أدرجت «سايتس» القرش أبيض الطرف المحيطي والمطارق والبوربيجل عام 2013، والحريري ومكسورة الذيل عام 2016، ومعظم الرثمية بالإضافة إلى نوعي الماكو عام 2022.",
      "كثير من الصيد محلي أو مسجل بغير اسمه الصحيح أو غير مراقب، ولهذا تظل «الاستدامة» القابلة للتحقق موضع خلاف.",
      "تدفع منظمات الحفاظ نحو حظر تجارة الزعانف، بينما يدفع معسكر الإدارة نحو زعانف ملتصقة طبيعيًا ومصايد منظمة بإحكام.",
    ],
    faq: [
      {
        question: "ما هو قطع زعانف القرش تحديدًا؟",
        answer:
          "قطع الزعانف هو صيد قرش، ثم بتر زعانفه الظهرية والصدرية والذيلية، ثم إعادة الجسد الحي إلى البحر، حيث يعجز عن السباحة كما ينبغي فيغرق غالبًا أو يلتهمه غيره. الزعانف هي الجزء الثمين لأنها تُتاجر لحساء زعانف القرش، أما الجسد فيُتخلص منه بوصفه بلا قيمة.",
      },
      {
        question: "كم قرشًا يُقتل سنويًا من أجل زعانفه؟",
        answer:
          "التقدير المرجعي، من كلارك وآخرين عام 2006، هو ما بين 26 و73 مليون قرش سنويًا لتجارة الزعانف، بمتوسط نحو 38 مليونًا. ودراسة عام 2013 التي تشمل كل موت القروش وضعت المجموع الأوسع قرب 100 مليون سنويًا. وهما تقديران بنطاق شك واسع، لأن التجارة غير موثقة إلى حد كبير.",
      },
      {
        question: "ماذا يفعل الإدراج في الملحق الثاني من «سايتس»؟",
        answer:
          "لا يحظر التجارة، بل يُلزم الدول المصدّرة بأن تُثبت عبر «نتائج عدم الإضرار» أن مصايدها مستدامة بما يكفي لئلا تلحق الضرر بالجماعات البرية. وقد أُدرجت معظم القروش الرثمية وقرشا الماكو عام 2022، بينما أُدرج أبيض الطرف والمطارق والبوربيجل والحريري ومكسورة الذيل في سنوات سابقة.",
      },
      {
        question: "لماذا لا تنهي قواعد الزعانف الملتصقة الجدل؟",
        answer:
          "قواعد الزعانف الملتصقة توقف الفعل المهدر للقطع على السفن حيث تُطبَّق، لكنها لا تخفض ضغط الصيد نفسه، وكثير من الصيد محلي أو مسجل بغير اسمه أو غير مراقب بالكلية. ولهذا يدفع معسكر نحو حظر التجارة كليًا بينما يدافع الآخر عن نهج الزعانف الملتصقة.",
      },
    ],
    markdown: `قطع زعانف القرش من أبسط جرائم الحياة البرية وأقساها: يُسحب القرش على قارب الصيد، وتُبتر زعانفه الظهرية والصدرية والذيلية بشفرة، ثم يُرمى الجسد الحيّ في البحر فيغوص ويغرق أو يفترسه غيره. والزعانف هي الجزء الوحيد المهم تجاريًا — خفيفة، سهلة التجفيف، وأغلى بكثير من اللحم حولها — وتغذي سوق حساء زعانف القرش الذي تمركز تاريخيًا في هونغ كونغ وبر الصين الرئيسي. ولعقود ظل ذلك السوق شاسعًا وغير موثق إلى حد أن الطريقة الوحيدة الموثوقة لعدّ القتلى كانت بالعكس، عبر سجلات التجارة ذاتها.

## ما هو القطع فعلاً {#finning}

على متن سفينة صيد الخيوط الطويلة لا تستغرق العملية دقيقة: تُبتر الزعانف عند الحاجز ويرمى الجسد في البحر. والقرش بلا زعانف لا يستطيع السباحة كما ينبغي، فمحكوم على المطلَق أن يموت غالبًا. وأهل الحفاظ يسمون هذا القلب المسرف للتجارة، وللاقتصاد تفسيره: الزعانف جزء صغير من وزن الحيوان لكنها معظم قيمته.

والمنتج لا يُقدَّر لطعمه بل لمكانته: كان حساء زعانف القرش تاريخيًا علامة كرم ضيافة في الأعراس والموائد في شرق وجنوب شرق آسيا. ولأن الزعانف المجففة تحتمل الشحن الطويل، صارت المحصول التصديري لأساطيل بعيدة، تلتقي به في قاعة مزاد واحدة في هونغ كونغ.

## الرقم الذي يستشهد به الجميع {#the-count}

لا يترك القطع أثرًا في سجلات الصيد: فزعنفة في مستودع ليست قرشًا ظاهرًا في البحر، والأرقام الوطنية تنقص كثيرًا تجارة شبه رسمية وشبه قانونية. ولذا يأتي الرقم المرجعي من دفاتر الأسواق نفسها.

**نحو 26 إلى 73 مليون قرش سنويًا.** هذا هو النطاق الذي نشرته شيلي كلارك وزملاؤها في مجلة *Ecology Letters* عام 2006. فقد تتبع الفريق الزعانف عبر هونغ كونغ ومراكز تجارية أخرى، وحوّل أحجام الزعانف إلى أعداد من القروش الكاملة، وأنتج أول تقدير مستقل عن إحصاءات المصايد لقتل تجارة الزعانف. وكان المتوسط نحو 38 مليون قرش سنويًا — ثلاثة إلى أربعة أمثال ما كانت قاعدة بيانات «الفاو» تسجله.

وتحليل عام 2013 في مجلة *Marine Policy* بقيادة بوريس وورم، ويشمل كل موت القروش بما فيه الصيد العرضي، قدّر القتل العالمي قرب 100 مليون قرش سنويًا. وتجارة الزعانف جزء من المجموع، والفجوة بين الدراستين هي التي تُبقي النقاش مفتوحًا: فلا أحد يرى المحيط كله.

## كيف يعمل الإنفاذ، وأين يتسرب {#enforcement}

تنظيم التجارة يعني اللحاق بجريمة لا تترك دليلًا بحكم طبيعتها. الأداة الأولى نسبة الزعانف إلى الجسد: يجب أن يبقى وزن الزعانف ضمن نسبة ثابتة، شائعة حول 5%، من وزن الجسد، فتُعد الشحنة المثقلة بالزعانف دليلًا على القطع. والثانية قاعدة الزعانف الملتصقة: تبقى الزعانف ملتصقة بالجسم حتى الإنزال، فيكون عنبر السفينة هو الدليل. واعتمد الاتحاد الأوروبي نسخة صارمة عام 2013 عبر لائحة 605/2013، وتبعه أساطيل ودول أخرى.

وثغرتان معروفتان: الحدود النسبية محسوبة من متوسطات يصعب التحقق منها بعد تحول الجثث إلى شرائح مجمدة، وقواعد الزعانف الملتصقة أصعب مراوغة في البحر لكنها تفرض كلفة يرفضها أساطيل ساحلية صغيرة. ولا تبلغ أي من الأداتين أجزاء من المصايد لا تعبر حدودًا ولا تفتح دفاتر ولا تُنزل صيدها باسم آخر.

## عشرون عامًا من تشديد «سايتس» {#cites}

كانت التجارة الدولية المقبض الطبيعي، لأن الزعنفة سلعة تعبر الحدود. في مؤتمر أطراف «سايتس» عام 2013 (كوب 16) أُدرج القرش أبيض الطرف المحيطي وثلاثة أنواع من القروش المطرقة والقرش البوربيجل في الملحق الثاني؛ وفي 2016 (كوب 17) التحق بها القرش الحريري وأنواع المكسورة الذيل الثلاثة.

وأنجب اجتماع 2022 (كوب 19) في بنما أكبر توسع لحماية القروش في تاريخ الاتفاقية: أُدرجت معظم القروش الرثمية — عائلة Carcharhinidae التي تضم قرش النمر والقرش الثور والقرش الأزرق — مع قرش الماكو قصير الزعنفة وشقيقه الطويل، غالبًا على أساس عائلي لأن زعانفها يصعب تمييزها في التجارة. وقدّرت منظمات الحفاظ أن القرار جلب نحو 85% من تجارة الزعانف الدولية تحت شكل من أشكال التنظيم.

والإدراج في الملحق الثاني لا يعني حظر التجارة: يُلزم الدول المصدّرة بإثبات، عبر ما تسميه «سايتس» نتائج عدم الإضرار، أن مصايدها مستدامة بما يكفي للاحتمال. فالمبدئي حل وسط معقول؛ لكن النقاد يقولون إن أصعب مشكلة شرطة في العالم تتحول في الممارسة إلى أوراق.

## حظر التجارة أم حظر الممارسة؟ {#the-dispute}

هنا يبدأ الخلاف الذي يستحق الاهتمام فعلًا: لا يختلف المعسكران على تفصيل تنظيمي بل على التشخيص، ولكل جانب دليله.

معسكر حظر التجارة — وهو موقف معظم منظمات الحفاظ الكبرى — يرى أن المشكلة هي السلعة نفسها. فزعانف القرش سلعة كمالية، والقرش البري لا يمكن تربيته على نطاق كبير، و«مصايد القروش المستدامة» كما يقولون غير قابلة للتحقق عمليًا: فالأعيان التي مررت زعانف بالأمس تُطلب منها أن تزكي نفسها اليوم. والجواب النظيف القابل للتنفيذ، على هذا الرأي، هو إيقاف التجارة — التوقف عن استهلاك الزعانف ورفض «صيد القروش المستدام» بوصفه خيالًا مكلفًا. واسأل موظف إنفاذ أن يميز بين إنزال مستدام وآخر مهرب، فيكون الصمت هو الجواب.

أما معسكر الممارسة فيرى العكس: أن المشكلة قطع الزعانف لا الزعانف نفسها. ودليله الهدر: جسد كامل يُلقى في البحر مقابل كل زعنفة. فمصيدة منظمة تُنزل القرش كاملًا بزعانف ملتصقة، تستخدم كل جزء من الحيوان وتُبلغ عن كل قتيل، وهي على هذه القراءة مشروعة بل ومفضلة، لأن الطلب يبقى مكشوفًا. ولائحة الاتحاد الأوروبي لعام 2013 مرجعهم، ويستشهدون بـ{{link:shark-nets-australia|شباك القرش الأسترالية}} درسًا في كم يصبح الصريع أداة غليظة حين يحاول موازنة أنواع مفترسة مع سلامة العامة.

ولكل جانب اعتراض قوي. فمعسكر الحظر يسمي موقف «المصيدة المستدامة» خيالًا أنيقًا يُبقي التجارة مرتاحة بينما تختفي الحيوانات. ومعسكر الممارسة يسمي حظر التجارة كله أمنية لا يمكن تطبيقها تدفع السوق إلى السرية: فالطلب لا يزول لأن قانونًا صدر، والحظر الذي لا يُراقب لا ينقذ قرشًا. والرفض لمعاملة سلعة ثقافية راسخة بوصفها مشكلة حفاظ له صدى في أماكن أخرى، مثل {{link:taiji-dolphin-hunt|مطاردة دلافين تايجي}} حيث يواجه صيد عمره قرون الجدار القانوني نفسه.

## أين يقف النقاش {#unresolved}

لا يمكن لأي معسكر أن يحسم الجدل بالبيانات، لأن الاثنين يتجادلان حول سوق لا يراه أحد كاملًا. وما ليس موضع نزاع جدي هو الحجم: عشرات الملايين من القروش البطيئة النمو المتأخرة التكاثر تُقتل كل عام، وهو ضغط لا تستطيع جماعاتها احتماله إلى ما لا نهاية. ويصنف الاتحاد الدولي لحفظ الطبيعة نحو ثلث أنواع القروش والشفنينيات بأنها مهددة، ومعظم الأنواع البارزة في تجارة الزعانف بينها.

والسؤال العملي للعقد المقبل أي آلية تستطيع تحمل عبء الإثبات: فعشرون عامًا من القوائم والقواعد لم تسد فجوة الإنفاذ، ولا النهجان اختُبرا بعد على نطاق الأساطيل التي تقتل فعلًا.
`,
  },
};