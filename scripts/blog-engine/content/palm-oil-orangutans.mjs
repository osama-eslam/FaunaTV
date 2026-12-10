/**
 * The palm oil and orangutan debate — boycott, certification or regulation.
 *
 * SOURCING NOTE: a well-documented but contested public controversy. The 2009
 * Nantha & Tisdell analysis of the "orangutan-oil palm interface" is the
 * anchor academic source; the IUCN Critically Endangered status of both
 * Bornean and Sumatran orangutans is sourced to the Red List assessments; the
 * boycott, certification and regulation positions are attributed to the named
 * campaigns, the RSPO and the 2023 EU Deforestation Regulation respectively.
 * Population figures are heavily disputed between surveys and are hedged
 * throughout.
 */

export default {
  key: "palm-oil-orangutans",
  publishedAt: "2026-11-03",
  category: "conservation",
  tags: ["primates", "indonesia"],
  imageQueries: [
    "orangutan oil palm plantation",
    "Bornean orangutan in tree",
    "deforestation orangutan habitat",
  ],

  sources: [
    { title: "Nantha, H.S. & Tisdell, C. (2009) — 'The orangutan–oil palm interface: Asia's largest terrestrial species at the cross-roads of conservation and fantasy?'", publisher: "Biodiversity and Conservation", note: "The classic political-economy analysis: documents how plantations directly replace orangutan habitat while conceding that oil palm buys land and returns income, and that fire and logging also destroy habitat." },
    { title: "IUCN Red List — Pongo pygmaeus (Bornean Orangutan) and Pongo abelii (Sumatran Orangutan)", publisher: "International Union for Conservation of Nature", url: "https://www.iucnredlist.org/", note: "Both species assessed as Critically Endangered; population estimates for the Bornean orangutan in particular range widely between surveys and assessments." },
    { title: "Roundtable on Sustainable Palm Oil (RSPO)", publisher: "RSPO Secretariat", note: "Represents the certification counter-case to boycotts, arguing that certification and zero-deforestation commitments are more effective than banning a commodity." },
    { title: "Regulation (EU) 2023/1115 — the EU Deforestation Regulation", publisher: "Official Journal of the European Union", note: "Requires origin traceability for palm oil and other commodities entering the EU market, with an explicit and contested compliance burden for smallholder producers." },
  ],

  en: {
    title: "Palm Oil and Orangutans: Boycott, Certify, or Regulate?",
    slug: "palm-oil-orangutan-debate",
    imageAlt: "An orangutan moving through the canopy of a tall forest tree in Borneo",
    excerpt:
      "The causal line between palm oil and orangutan decline is among the best documented in conservation. The fix is not. The boycott, the certification scheme and the new EU regulation each claim to be the real solution — and each has a plausible objection against it.",
    seoTitle: "Palm Oil and Orangutans: The Boycott Debate",
    seoDescription:
      "Indonesia and Malaysia supply most of the world's palm oil, and orangutans keep losing forest. Does the fix lie in boycotts, certification, or regulation?",
    ogTitle: "Palm Oil and Orangutans: Which Fix Actually Works?",
    ogDescription:
      "Boycott the commodity, certify the supply, or regulate the market — the three strategies, with their evidence and their objections.",
    keywords: ["palm oil orangutans", "orangutan palm oil boycott", "Bornean orangutan endangered", "RSPO certification palm oil", "EU deforestation regulation"],
    keyTakeaways: [
      "Indonesia and Malaysia produce the large majority of the world's palm oil, and palm expansion is a leading driver of tropical deforestation there, replacing orangutan habitat.",
      "Both the Bornean and the Sumatran orangutan are assessed as Critically Endangered, though population estimates are heavily disputed — Bornean figures in particular range widely between assessments.",
      "The 2009 Nantha & Tisdell analysis documented the habitat replacement while acknowledging that oil palm buys land and returns income, and that fire and logging also destroy forest.",
      "Boycott campaigns argue that banning palm oil starves demand; the counter-case is that a boycott shifts demand to cheaper, less certified producers and hurts smallholder farmers.",
      "Certification, zero-deforestation commitments and the 2023 EU Deforestation Regulation are offered as effective levers, with the regulation's traceability requirement itself contested over its burden on smallholders.",
      "Global analyses place soy, beef and other commodities ahead of palm oil in total deforestation area, which fuels the 'why single out palm oil?' objection.",
    ],
    faq: [
      {
        question: "Is palm oil the main cause of orangutan decline?",
        answer:
          "It is a leading cause in the sense that plantation conversion is a major documented driver of habitat loss in the orangutan's Indonesian and Malaysian range, but it is not the only one. Fire and logging also destroy habitat, and farming of other crops takes forest too. The 2009 Nantha & Tisdell analysis documents plantations directly replacing habitat while noting the wider picture — which is exactly why the debate about the single clean fix never settles.",
      },
      {
        question: "Does boycotting palm oil help orangutans?",
        answer:
          "It depends on who argues. Boycott supporters say banning the commodity starves demand and protects forest. The counter-case, advanced by the RSPO and by economists, is that a boycott without a replacement simply shifts demand to cheaper, more opaque producers, can push deforestation into non-certified markets, and penalises smallholders who also earn from the crop. Neither position lacks evidence; they disagree about what the market does next.",
      },
      {
        question: "What is the EU Deforestation Regulation?",
        answer:
          "Regulation (EU) 2023/1115 requires operators selling palm oil and other listed commodities into the EU to prove the products do not come from land deforested after the regulation's reference date, which means demonstrating origin traceability. Environmental groups treat it as a structural fix; critics, including many smallholder advocates, argue the compliance burden falls hardest on the small farmers least equipped to meet it.",
      },
      {
        question: "How many orangutans are left?",
        answer:
          "The honest answer is that the numbers are disputed. Both the Bornean and Sumatran species are assessed as Critically Endangered, with the Sumatran population estimated at roughly 14,000 individuals, but Bornean estimates range widely — between dafter assessments the figure has been put anywhere from several tens of thousands to above one hundred thousand. The disagreement is real and reflects different survey methods and uncertain forest densities; what is not disputed is the direction of travel.",
      },
    ],
    markdown: `Indonesia and Malaysia produce the large majority of the world's palm oil, palm expansion is a leading driver of tropical deforestation in both countries, and the Critically Endangered Bornean and Sumatran orangutans keep losing forest as it converts to plantation. That sentence is about as well documented as anything in tropical conservation, and it has powered boycotts, supermarket bans, certification schemes and, most recently, an entire regulation in Brussels.

The sentence is easy to write. Everything after it splits. The disagreement is not about whether the connection is real; it is about what the right response is — and the three answers on offer, boycott, certify, regulate, each carry their own documented consequences and their own documented objections.

## The documented link {#the-link}

The starting point is the commodity's sheer weight. Indonesia and Malaysia together account for the overwhelming majority of global palm oil output, and plantation expansion has driven the conversion of vast areas of lowland tropical forest — precisely the habitat orangutans depend on most, because it is the first to be cleared for its fertile soil. The causal line runs straight: forest becomes plantation, plantation has no orangutans, and the apes that survive do so in fragments around it.

The population picture on the animal side is heavy with dispute. Both the Bornean orangutan and the Sumatran orangutan are assessed as Critically Endangered on the IUCN Red List — a status neither species has escaped for years. But the actual numbers are fought over: Sumatran estimates cluster around roughly 14,000, while Bornean estimates range so widely between assessments and survey methods that citing a single figure would be a choice, not a fact. Some analyses put the Bornean population at several tens of thousands, others well above one hundred thousand. What the assessments agree on is the trend, and the trend is down.

## The honest 2009 analysis {#the-2009-analysis}

The classic study of this whole terrain is Nantha & Tisdell (2009), a political economy of what its authors called the "orangutan–oil palm interface". It does something the public debate rarely does: it holds both halves of the story in view at once. The paper documents that oil palm plantations directly replace orangutan habitat, and it documents the scale at which that has happened across the Indonesian and Malaysian lowlands.

It then does the unfashionable second step. Oil palm, the authors note, buys land — legally, profitably, and at a scale that makes it attractive precisely because it out-competes the alternatives — and the income it returns to growers, including smallholders, is real. It also notes that orangutans lose forest to other drivers too: fire, often land-clearing fire, and commercial and illegal logging, which degrade the same forests plantations eventually occupy. None of that dilutes the harm the interface does; it complicates the naive single-cause version of the story — and that complication is the origin of the argument about what to do.

## The boycott case {#the-boycott}

The consumer fight erupted around the boycotts and supermarket campaigns of the 2010s. The case for the ban is simple in structure: if demand for palm oil falls, production falls, and if production falls, forest is spared. Campaign groups pressed brands over their supply chains, and several high-profile retailers pulled the commodity from branded products.

The boycott case has real blood on its side of the ledger. Palm oil producers feel consumer campaigns; companies that want the European or North American shopper change what they buy, and some plantations have adopted zero-deforestation commitments behind that pressure. Whether forest has actually been spared because of all this is precisely where the counter-case begins.

## The counter-case {#the-counter-case}

The counter-case, advanced by the Roundtable on Sustainable Palm Oil and by market economists, is that a boycott without a replacement does not remove demand; it relocates it. Palm oil is cheaper and more versatile than most substitutes, so consumers who stop buying certified product shift demand toward producers with less oversight, and the net deforestation effect is blunted. Add the smallholder: half the world's palm area is farmed by people for whom the crop is the best legal income on offer, and a boycott lands on them hardest.

That is why the alternative levers are not bans but conditions: certification schemes like the RSPO that reward deforestation-free production, corporate zero-deforestation commitments, and the most structural instrument yet, Regulation (EU) 2023/1115, the EU Deforestation Regulation, which requires origin traceability for palm oil entering the European market. Environmental groups call it the first true fix because it makes deforestation a legal liability. Its critics — including smallholder advocates — call it a paperwork wall that the least-resourced farmers will be the first to fail, and the fight over that burden is ongoing.

## The proportion argument {#the-proportion}

Underneath the combat sits a quieter argument that annoys both sides. Global analyses of deforestation consistently rank soy, beef and other commodities ahead of palm oil in terms of total tropical forest area converted. Palm oil concentrated so much outrage partly because it is visible, packaged and substitutable in the consumer's imagination — and partly because, unlike soy in the Cerrado or cattle in the Amazon, it overlaps the range of a beloved great ape almost exactly.

That overlap is real, and it changes the moral arithmetic. Deforestation is deforestation whether it grows soy or oil palms, but a hectare of plantation in Kalimantan directly encloses a Critically Endangered ape's last habitat in a way a hectare of soybean in Brazil does not. The "why single out palm oil?" question therefore has a genuine answer: because the orangutan is where the palm grows. It also has a genuine objection: the answer is about optics as much as hectares.

## What the debate actually turns on {#the-real-question}

Strip the shouting away and the three positions are finally simple. The boycott bet that constraining demand saves forest. Certification bet that pricing conscience into the supply chain gets more forest saved per forced choice. The EU regulation bets that law, rather than either, is what companies and governments actually obey. Each bet is supported by an institution with a dataset and opposed by an argument with a dataset, and neither side can show the counterfactual — the world where the other strategy was followed instead.

For anyone reading about {{link:sumatran-orangutan|the Sumatran orangutan}} and asking which course is right, the honest answer is the debate itself. The species survive on fragments of the very forests the commodity converts, the numbers hang between surveys, and the tools proposed for saving them are moral, commercial and legal — each with a cost, each with a constituency, none of them yet shown to be sufficient alone. That is uncomfortable, and it is the truth of the case.
`,
  },

  ar: {
    title: "زيت النخيل وأورانجوتان: مقاطعة أم شهادة أم تنظيم؟",
    slug: "palm-oil-orangutan-debate",
    imageAlt: "أورانجوتان يتحرك عبر تاج شجرة غابية طويلة في بورنيو",
    excerpt:
      "العلاقة السببية بين زيت النخيل وتراجع الأورانجوتان من الأفضل توثيقًا في الحفاظ. أما العلاج فليس كذلك. فالمقاطعة والشهادة ولائحة الاتحاد الأوروبي الجديدة — كلٌ يدّعي أنه الحل الحقيقي، وكلٌ يواجه اعتراضًا مقنعًا.",
    seoTitle: "زيت النخيل وأورانجوتان: جدل المقاطعة",
    seoDescription:
      "تنتج إندونيسيا وماليزيا معظم زيت النخيل في العالم، والغابات تختفي من حياة الأورانجوتان. الحل في المقاطعة أو الشهادة أو التنظيم؟",
    ogTitle: "زيت النخيل وأورانجوتان: أي علاج ينجح فعلًا؟",
    ogDescription: "مقاطعة السلعة، أم شهادة السلسلة، أم تنظيم السوق — ثلاث استراتيجيات بأدلتها واعتراضاتها.",
    keywords: ["زيت النخيل أورانجوتان", "مقاطعة زيت النخيل", "أورانجوتان بورنيو مهدد", "شهادة زراعة زيت النخيل المستدامة", "لائحة إزالة الغابات الأوروبية"],
    keyTakeaways: [
      "تنتج إندونيسيا وماليزيا الغالبية العظمى من زيت النخيل العالمي، وتوسع الزراعة محرك رئيسي لإزالة الغابات الاستوائية هناك، يستبدل موائل الأورانجوتان.",
      "يُصنَّف أورانجوتان بورنيو وسومطرة على أنهما مهددان بشكل حرج، لكن تقديرات الأعداد محل خلاف شديد — أرقام بورنيو خاصة تتباين كثيرًا بين التقييمات.",
      "وثّق تحليل نانتا وتيزديل (2009) استبدال المزارع للموائل، معترفًا في الوقت نفسه بأن زيت النخيل يشتري الأرض ويعيد دخلًا، وأن الحرائق وقطع الأشجار تدمر الغابة أيضًا.",
      "يرى أنصار المقاطعة أن منع زيت النخيل يجوّع الطلب؛ والقراءة المقابلة أن المقاطعة تنقل الطلب إلى منتجين أرخص وأقل شفافية وتضر بصغار المزارعين.",
      "تُطرح الشهادة وتعهدات صفر إزالة ولائحة الاتحاد الأوروبي لعام 2023 كأدوات فاعلة، ويُطعن في اشتراط التتبع فيها بوصفه عبئًا على صغار المزارعين.",
      "تضع التحليلات العالمية فول الصويا ولحوم البقر ومواد أخرى أمام زيت النخيل في إجمالي مساحة إزالة الغابات، وهو ما يغذي سؤال «لماذا النخيل وحدَه؟».",
    ],
    faq: [
      {
        question: "هل زيت النخيل السبب الرئيسي لتراجع الأورانجوتان؟",
        answer:
          "هو سبب رئيسي بمعنى أن تحويل المزارع محرك موثق رئيسي لفقدان الموائل في نطاق الأورانجوتان في إندونيسيا وماليزيا، لكنه ليس الوحيد. فحرائق إزالة الأرض وقطع الأشجار تدمر الموائل أيضًا، وزراعة محاصيل أخرى تأخذ غابات. تحليل نانتا وتيزديل (2009) يوثق استبدال المزارع للموائل مباشرة مع الانتباه للصورة الأوسع — ولهذا لا ينقضي الجدل حول علاج واحد نظيف.",
      },
      {
        question: "هل مقاطعة زيت النخيل تساعد الأورانجوتان؟",
        answer:
          "حسب من يجيب. يرى أنصار المقاطعة أن منع السلعة يجوّع الطلب ويحمي الغابة. والقراءة المقابلة، التي يقدمها مجلس زراعة النخيل المستدامة والاقتصاديون، أن المقاطعة بلا بديل تنقل الطلب إلى منتجين أرخص وأقل شفافية، وقد تدفع إزالة الغابات إلى أسواق غير معتمدة، وتضر بصغار المزارعين الذين يكسبون من المحصول أيضًا. لكل موقف دليل؛ وهما يختلفان حول ما يفعله السوق بعد ذلك.",
      },
      {
        question: "ما هي لائحة الاتحاد الأوروبي لإزالة الغابات؟",
        answer:
          "تشترط اللائحة (الاتحاد الأوروبي) 2023/1115 على من يبيعون زيت النخيل وسلعًا أخرى مشمولة في السوق الأوروبية إثبات أن المنتجات لم تأتِ من أرض أُزيلت غاباتها بعد تاريخ مرجعي محدد في اللائحة، ما يعني عمليًا إثبات تتبع الأصل. تعتبرها الجماعات البيئية علاجًا بنيويًا؛ بينما يرى ناقدوها، ومنهم كثير من مناصري صغار المزارعين، أن عبء الامتثال يقع أثقل ما يقع على أصغر المزارعين الأقل استعدادًا له.",
      },
      {
        question: "كم يتبقى من الأورانجوتان؟",
        answer:
          "الإجابة الأمينة أن الأرقام محل خلاف. كل من نوعي بورنيو وسومطرة مصنف مهددًا بشكل حرج، ويقدر تعداد سومطرة بنحو 14,000 فرد، لكن تقديرات بورنيو تتباين كثيرًا: بين التقييمات اختلف الرقم بين عشرات الآلاف وأكثر من مئة ألف. الخلاف حقيقي ويعكس اختلاف مناهج المسح وكثافات غابية غير مؤكدة؛ أما اتجاه الاتجاه فلا خلاف عليه.",
      },
    ],
    markdown: `تنتج إندونيسيا وماليزيا الغالبية العظمى من زيت النخيل في العالم، وتوسع النخيل محرك رئيسي لإزالة الغابات الاستوائية في البلدين، ويواصل أورانجوتان بورنيو وسومطرة، المصنَّفان مهددَين بشكل حرج، فقدان الغابة مع تحولها إلى مزارع. هذه الجملة تقارب أفضل ما وُثق في الحفاظ الاستوائي، وقد غذّت مقاطعات وحظرًا في المتاجر وشهادات، وآخرها لائحة كاملة صدرت في بروكسل.

كتابة الجملة سهلة. وكل ما بعدها ينقسم. فالخلاف ليس حول كون الصلة حقيقية، بل حول ما هو الرد الصحيح — والردود الثلاثة المطروحة، مقاطعة وشهادة وتنظيمًا، يحمل كلٌّ منها عواقبه الموثقة واعتراضاته الموثقة. هذا هو الجدل الجدير بالتفكيك، لأن كل طرف فيه يستطيع الإشارة إلى رقم حقيقي في صفه.

## الصلة الموثقة {#the-link}

نقطة البداية هي وزن السلعة ذاته. تنتج إندونيسيا وماليزيا معًا الغالبية الساحقة من زيت النخيل العالمي، وقد قاد توسع المزارع تحويل مساحات شاسعة من غابات المنخفضات الاستوائية — وهي تحديدًا الموائل التي يعتمد عليها الأورانجوتان أكثر من غيرها، لأنها أول ما يُزال لتربتها الخصبة. فالمسار السببي مستقيم: غابة تتحول مزرعة، والمزرعة لا أورانجوتان فيها، والقردة الناجية تعيش في شظايا حولها.

أما صورة الأعداد على الجانب الحيواني فمحملة بالخلاف. كل من أورانجوتان بورنيو وأورانجوتان سومطرة مصنف مهددًا بشكل حرج في القائمة الحمراء للاتحاد الدولي — وضع لم يفلت منه أي من النوعين منذ سنوات. لكن الأرقام الفعلية متنازع عليها: تقديرات سومطرة تتجمع حول نحو 14,000، بينما تتباين تقديرات بورنيو بين التقييمات ومناهج المسح تباينًا يجعل الاستشهاد برقم واحد خيارًا لا حقيقة. فبعض التحليلات يضع عدد بورنيو بعشرات الآلاف، وبعضها فوق مئة ألف بكثير. وما لا تتنازع عليه التقييمات هو الاتجاه، والاتجاه هبوطي.

## التحليل الأمين لعام 2009 {#the-2009-analysis}

الدراسة الكلاسيكية في هذا الميدان كله هي نانتا وتيزديل (2009)، اقتصاد سياسي لما سمّاه مؤلفاها «واجهة الأورانجوتان وزيت النخيل». وهي تفعل ما نادرًا ما يفعله الجدل العام: تمسك بنصي القصة معًا في نظر واحدة. يوثق البحث أن مزارع زيت النخيل تستبدل موائل الأورانجوتان مباشرة، ويوثق المقياس الذي حدث به ذلك عبر منخفضات إندونيسيا وماليزيا.

ثم تأتي الخطوة الثانية غير الرائجة. فزيت النخيل، كما يلاحظ المؤلفان، يشتري الأرض — قانونيًا ومربحًا وعلى مقياس يجعله جذابًا تحديدًا لأنه يتفوق في المنافسة على البدائل — والدخل الذي يعيده إلى المزارعين، بمن فيهم صغارهم، حقيقي. ويشير البحث أيضًا إلى أن الأورانجوتان يفقد الغابة بدوافع أخرى: النار، نار إزالة الأرض غالبًا، وقطع الأشجار التجاري وغير القانوني، الذي يدهور الغابات نفسها التي تشغلها المزارع لاحقًا. لا شيء من هذا يخفف الضرر الذي تفعله الواجهة. إنه يعقد النسخة الساذجة أحادية السبب من القصة، وهذا التعقيد هو أصل الجدل كله حول ماذا نفعل.

## قضية المقاطعة {#the-boycott}

اندلع الصدام الاستهلاكي مع حملات المقاطعة وحظر المتاجر في العقد العشري الماضي. قضية المنع بسيطة البناء: إذا انخفض الطلب على زيت النخيل انخفض الإنتاج، وإذا انخفض الإنتاج سُلّمت غابة. ضغطت حركات على العلامات التجارية بشأن سلاسل توريدها، وسحبت عدة أسماء تجارية رفيعة السلعة من منتجاتها، ووصلت الرسالة إلى ملايين المتسوقين — فظهر زيت النخيل في بطاقات المكونات كما ظهر السكر يومًا.

ولقضية المقاطعة دم حقيقي في صفحتها من السجل. فمنتجو زيت النخيل يتأثرون بحملات المستهلكين؛ والشركات التي تريد متسوق أوروبا أو أميركا الشمالية تغير ما تشتريه، وقد التزمت بعض المزارع بالفعل بالتزامات صفر إزالة خلف ذلك الضغط. أما هل انخفض الطلب الإجمالي فعلًا، وهل سُلّمت غابة بسبب ذلك فعلًا، فمن هنا تبدأ القراءة المقابلة تمامًا.

## القراءة المقابلة {#the-counter-case}

القراءة المقابلة، التي يقدمها مجلس زراعة النخيل المستدامة واقتصاديو السوق، هي أن المقاطعة بلا بديل لا تزيل الطلب بل تنقله. فزيت النخيل أرخص وأكثر مرونة من معظم البدائل، فالمستهلك الذي يتوقف عن شراء المنتج المعتمد يحوّل الطلب نحو منتجين أقل رقابة، ويُعتق أثر المقاطعة على إزالة الغابات — أو في أسوأ الحالات ينعكس. ثم أضف صغار المزارعين: نصف مساحة النخيل في العالم يزرعها أناس المحصول عندهم أفضل دخل قانوني متاح، والمقاطعة تصيبهم أشد إصابة.

ولهذا فالأدوات البديلة ليست حظرًا بل شروطًا: شهادات من نوع رSPO تكافئ إنتاجًا بلا إزالة غابات، وتعهدات شركات بصفر إزالة، والأداة الأكثر بنيوية حتى اليوم، اللائحة (الاتحاد الأوروبي) 2023/1115، لائحة الاتحاد الأوروبي لإزالة الغابات، التي تشترط تتبع الأصل لزيت النخيل الداخل إلى السوق الأوروبية. تعتبرها الجماعات البيئية أول علاج حقيقي لأنها تجعل إزالة الغابات التزامًا قانونيًا. أما ناقدوها — ومنهم مناصرو صغار المزارعين — فيسمونها جدارًا ورقيًا سيتعثر أمامه أولًا المزارعون الأقل موارد، والصراع حول ذلك العبء مستمر.

## حجة التناسب {#the-proportion}

وتحت القتال يجلس جدل أهدأ يزعج الطرفين. فتحليلات إزالة الغابات العالمية تصنف باستمرار فول الصويا ولحوم البقر ومواد أخرى أمام زيت النخيل من حيث إجمالي مساحة الغابات الاستوائية المحولة. وتركز الغضب على النخيل لأن أهميته مرئية ومعبأة وقابلة للاستبدال في ذهنية المستهلك — ولأنه، على خلاف فول الصويا في سيرادو أو الماشية في الأمازون، يطابق نطاق قردٍ عظيم محبوب مطابقة شبه كاملة.

وهذا التطابق حقيقي ويغيّر الحساب الأخلاقي. فإزالة الغابات إزالة سواء أنبتت فول صويا أم زيت نخيل، لكن هكتار مزرعة في كاليمانتان يطوّق مباشرة آخر موائل قرد مهدد بشكل حرج، على نحو لا يفعله هكتار فول الصويا في البرازيل. فسؤال «لماذا النخيل وحدَه؟» إذن له إجابة حقيقية: لأن الأورانجوتان حيث ينمو النخيل. وله أيضًا اعتراض حقيقي: الإجابة تتعلق بالمشهد البصري بقدر تعلقها بالهكتارات.

## ما يدور عليه الجدل فعلًا {#the-real-question}

اجرد الصراخ وستكون المواقف الثلاثة بسيطة أخيرًا. تراهن المقاطعة على أن تقييد الطلب ينقذ الغابة. وتراهن الشهادة على أن تسعير الضمير في سلسلة التوريد ينقذ غابة أكثر لكل خيار مضغوط. وتراهن اللائحة الأوروبية على أن القانون، لا هذا ولا ذاك، هو ما يطيعه الشركات والحكومات فعلًا. كل رهان يسنده كيان ببيانات ويعارضه حجة ببيانات، ولا يستطيع أي طرف إظهار الاحتمال المضاد — عالم سُلِك فيه بالاستراتيجية الأخرى.

ولمن يقرأ عن {{link:sumatran-orangutan|أورانجوتان سومطرة}} ويسأل أي مسار أصوب، الإجابة الأمينة هي الجدل نفسه. فالنوعان يبقوان على شظايا من الغابات بعينها التي تحوّلها السلعة، والأرقام معلقة بين المسوح، والأدوات المقترحة لإنقاذهما أخلاقية وتجارية وقانونية — لكل منها ثمن ولكل منها أنصار، ولم يُثبت أحد منها بعد أنه كافٍ وحده. هذا غير مريح، وهو حقيقة القضية.
`,
  },
};