/**
 * England's badger cull controversy.
 *
 * SOURCING NOTE: The Randomised Badger Culling Trial (RBCT, 1998–2007) is the
 * foundational study; its results were published across multiple papers by
 * Donnelly et al. in Nature and other journals. The post-2013 rollout and the
 * 2019 Down et al. analysis in Scientific Reports are key secondary sources.
 * Both proponents and opponents cite the same underlying data.
 */

export default {
  key: "uk-badger-cull",
  publishedAt: "2026-05-04",
  category: "conservation",
  tags: ["britain", "field-research"],
  imageQueries: [
    "Eurasian badger UK",
    "badger sett woodland",
    "badger at night",
  ],

  sources: [
    { title: "Donnelly, C.A. et al. (2006) — 'Positive and negative effects of widespread badger culling on tuberculosis in cattle', Nature 439", publisher: "Nature Portfolio", url: "https://www.nature.com/articles/nature04454", note: "Key paper from the Randomised Badger Culling Trial showing the perturbation effect and limited benefit of large-area culling." },
    { title: "Down, J. et al. (2019) — 'The impact of badger culling on the prevalence of cattle tuberculosis in high-risk areas of England, 2013–17', Scientific Reports 9", publisher: "Nature Portfolio", url: "https://www.nature.com/articles/s41598-019-38746-w", note: "Peer-reviewed analysis claiming roughly a 20% reduction in confirmed herd TB breakdowns in high-risk culled areas post-2013." },
    { title: "UK Government — Bovine TB strategy and badger culling policy", publisher: "Department for Environment, Food and Rural Affairs (DEFRA)", url: "https://www.gov.uk/government/organisations/department-for-environment-food-rural-affairs", note: "Government policy documents outlining the rollout, licensing, and stated rationale for the cull." },
  ],

  en: {
    title: "England's Badger Cull: Two Sides Reading the Same Evidence and Reaching Opposite Verdicts",
    slug: "uk-badger-cull-controversy",
    imageAlt: "A Eurasian badger emerging from a sett in a British woodland at dusk",
    excerpt:
      "Since 2013, the English government has licensed the shooting of Eurasian badgers to reduce bovine tuberculosis in cattle. The scientific centrepiece — a decade-long randomised trial — found that widespread culling produced no net reduction in cattle TB and made things worse in some areas. Yet governments have continued. The reason is that both supporters and critics cite the same evidence and reach incompatible conclusions.",
    seoTitle: "England's Badger Cull: Science, Politics, and the TB Debate",
    seoDescription:
      "Since 2013, England has licensed badger shooting to control bovine TB. The landmark randomised trial found culling made things worse; a 2019 study disagreed.",
    ogTitle: "England's Badger Cull: The Same Evidence, Two Verdicts",
    ogDescription: "A randomised trial, a political rollout, and a scientific community split down the middle.",
    keywords: ["badger cull england", "bovine tuberculosis badgers", "randomised badger culling trial", "badger culling controversy", "UK wildlife policy"],
    keyTakeaways: [
      "Since 2013, the English government has issued licences for the controlled shooting of Eurasian badgers in areas with high bovine TB (bTB) prevalence in cattle.",
      "The Randomised Badger Culling Trial (1998–2007) found that widespread culling produced no net reduction in cattle TB and caused a 'perturbation effect' where surviving badgers ranged further, spreading the disease.",
      "A 2019 analysis by Down et al. in Scientific Reports claimed roughly a 20% reduction in confirmed herd TB breakdowns in high-risk culled areas, though critics contest the methodology and interpretation.",
      "Free-shooting of badgers at night raised welfare concerns; early audits found that marksmanship was insufficient and many animals were not killed instantly.",
      "Bovine TB costs the UK roughly £100 million or more annually in testing, movement restrictions, and slaughtered cattle, and the issue is politically charged in farming communities.",
      "Both pro- and anti-cull camps cite the same underlying randomised trial data, interpreting its findings in fundamentally different ways.",
    ],
    faq: [
      {
        question: "What was the Randomised Badger Culling Trial?",
        answer:
          "The RBCT, conducted from 1998 to 2007 and led by researchers at Imperial College London, was the world's first large-scale randomised experiment testing whether culling badgers reduces bovine TB in cattle. It involved 30 study areas across England. The results, published in Nature and other journals, found that proactive culling across large areas and repeated over years produced at best a modest reduction in cattle TB inside the cull area, but this was offset by increased TB outside the cull area due to the perturbation effect — surviving badgers ranging further and spreading the disease.",
      },
      {
        question: "What is the perturbation effect?",
        answer:
          "When badgers are selectively killed in an area, the surviving animals' social groups are disrupted. These surviving badgers expand their territories, moving into areas they would not normally range, and in doing so they contact cattle and other badger groups more frequently. This spreads bovine TB over a wider area than before, effectively cancelling out or even reversing the benefit of culling inside the target zone.",
      },
      {
        question: "Why did the government continue culling despite the trial results?",
        answer:
          "Successive governments cited the substantial economic cost of bovine TB to farmers and the taxpayer — estimated at over £100 million annually — and argued that a combined approach of culling, vaccination, and cattle measures could work where culling alone had failed. They also pointed to farming pressure and political commitments. Critics say the government chose political convenience over scientific evidence.",
      },
      {
        question: "What did the 2019 Down et al. study find?",
        answer:
          "Published in Scientific Reports, the study analysed bTB data from high-risk areas of England between 2013 and 2017 and found that confirmed herd TB breakdowns were roughly 20% lower in areas where badgers had been culled compared to similar areas without culling. Critics note the study's design was observational rather than randomised, that the effect size was modest, and that it did not adequately account for the perturbation effect outside cull zones.",
      },
    ],
    markdown: `Since 2013, the government of England has granted licences allowing the controlled shooting of Eurasian badgers (*Meles meles*) in parts of the country where bovine tuberculosis (bTB) is widespread in cattle. The policy has been one of the most contentious wildlife-management decisions in recent British history — not because the underlying science is obscure, but because the science exists and both sides can read it.

The core dispute centres on a single question: does shooting badgers reduce TB in cattle? The answer depends on which part of the evidence you prioritise, and the argument has now persisted for more than a decade.

## The trial that should have settled it {#the-trial}

Between 1998 and 2007, a team led by researchers at Imperial College London conducted what remains the definitive experiment: the Randomised Badger Culling Trial, or RBCT. Thirty areas across England were randomly assigned to one of three regimes — proactive culling (repeated shooting across a large area), reactive culling (targeted shooting in response to cattle outbreaks), or no culling.

The results, published across several papers in *Nature* and other journals, were unambiguous on the headline finding. Proactive culling across large areas, carried out over multiple years, produced at best a modest reduction in cattle TB inside the culled area. That modest reduction was real but small — a net benefit that emerged only after years of sustained effort.

However, there was a catch, and it was significant. During and after culling, cattle TB rates rose in areas immediately outside the culled zones. This was the "perturbation effect": the surviving badgers, freed from competition within their former territories, expanded their ranges, moved into neighbouring areas, and in doing so spread bTB to cattle and other badger populations over a wider area.

The net effect across the trial landscape was roughly zero. The modest reduction inside was cancelled by the increase outside. Reactive culling — shooting only in response to new cattle breakdowns — did no measurable good at all and made things worse in some areas. The trial was stopped early on ethical grounds.

This is the study that governments have cited ever since as both the reason for caution and the reason to proceed differently. Both readings are technically correct, which is part of the problem.

## The post-2013 rollout {#rollout}

In 2013 the government began issuing licences for badger culling in areas of high bTB prevalence, mostly in the west of England. The stated approach was a "package" of measures: culling, cattle vaccination, improved testing, and stricter movement controls, with culling as one element rather than the sole tool.

The rollout was contentious from the start. Marksmen were required to shoot free-ranging badgers at night, a method that raised immediate welfare concerns. Audits conducted in the early years found that kill rates were insufficient — in some cases a significant proportion of badgers were not killed instantly, causing suffering that veterinary advisers flagged as unacceptable. The government responded by tightening marksmanship requirements, but the welfare criticism persisted.

By the early 2020s the cull had been expanded across multiple licence areas in the west and south-west of England, with several thousand badgers shot annually. The government framed the expanding programme as evidence of success; critics framed it as policy inertia — a programme that continued not because the science supported it but because abandoning it would mean admitting the original decision was wrong.

## The 2019 study that reignited the argument {#down-study}

In 2019, a team led by Julia Down published an analysis in *Scientific Reports* that changed the terms of the debate. Using data from high-risk areas of England between 2013 and 2017, the study compared rates of confirmed herd TB breakdowns in areas where badgers had been culled against comparable areas where they had not.

The headline finding was that culled areas experienced roughly a 20% lower rate of confirmed herd breakdowns — a meaningful reduction if confirmed, and one that would suggest culling was having a real, if delayed, effect on cattle TB.

Critics responded quickly. The study was observational, not randomised, and therefore vulnerable to confounding variables that the original RBCT had been designed to eliminate. The 20% figure represented a single snapshot in time and did not account for the perturbation costs outside cull zones — the same effect that had undone the trial's internal benefits. Some statisticians argued the study's methodology overstated the confidence interval, and that the true range of possible effect sizes included negligible or zero benefit.

Supporters countered that the trial was old, the landscape had changed, and that dismissing post-2013 evidence because it did not come from a randomised trial was unreasonable in a policy context where randomised experiments of that scale could never be repeated. Both sides, crucially, were citing the same underlying dataset — the RBCT's own framework — and interpreting it through different lenses.

## The costs and the politics {#costs}

Bovine TB is not a trivial problem. It costs the UK taxpayer and farming industry roughly £100 million or more annually in testing, movement restrictions, and the compulsory slaughter of infected and reactor cattle. For individual farmers, aTB breakdown means herd quarantine, lost income, months of restricted trading, and the emotional cost of watching animals they have raised being taken for slaughter.

This economic reality is what sustains political support for culling despite the contested science. Farming unions have lobbied aggressively for the programme. Successive agriculture ministers have framed culling as one tool among many — never a silver bullet, but part of a broader strategy.

Critics argue that the money would be better spent on cattle-based measures — improved diagnostics, stricter movement controls, better biosecurity on farms — rather than on killing a protected species with dubious efficacy. Cull supporters sometimes invoke{{link:trophy-hunting-conservation|the argument that hunting funds conservation}}, though the comparison is strained, since the English badger cull is a government programme, not a privately funded conservation initiative.

## Both sides, the same evidence {#same-evidence}

The badger cull is unusual in British environmental policy because the central dataset is not in dispute. Both the government and its opponents accept the RBCT's findings. They disagree about what those findings mean in the current context.

The government argues that the original trial reflected a different era, that the landscape has changed, and that the 2019 Down analysis provides real-world evidence of benefit. It frames culling as one component of a wider strategy, tolerable as long as other measures advance alongside it.

Opponents argue that the trial's core finding — the perturbation effect — has not been disproven, that the 2019 study's observational design cannot establish causation, and that the welfare costs of free-shooting at night are unacceptable for a policy whose benefit remains unproven. They point to{{link:denmark-mink-cull|Denmark's mink cull}} as a cautionary tale of government action that outran both the evidence and the law, and to the recovery of{{link:bison-recovery|a species that rebounded}} through conservation rather than killing.

What neither side disputes is that bTB in cattle is a genuine problem costing real money and real animals. The dispute is about the tool — and whether a government can justify continuing with one its own foundational experiment found largely ineffective, in the hope that conditions have changed enough to make it work.
`,
  },

  ar: {
    title: "إعدام الغرير في إنجلترا: قرأتان مختلفتان للدليل نفسه وإصدار حكمين متعارضين",
    slug: "uk-badger-cull-controversy",
    imageAlt: "غرير أوروبي يظهر من جحر في غابة بريطانية عند الغروب",
    excerpt:
      "منذ عام 2013 تمنح الحكومة الإنجليزية تراخيص لذبح الغرير الأوروبي للحد من السل البقري في الأبقار. التجربة المركزية — تجربة عشوائية استمرت عقدًا — وجدت أن الإعدام الواسع لم يُحدث انخفاضًا صافيًا بل جعل الأمور أسوأ في بعض المناطق. لكن الحكومات واصلت. والسبب أن المؤيدين والمعارضين يستشهدون بنفس الدليل ويستنتجون استنتاجات غير متوافقة.",
    seoTitle: "إعدام الغرير في إنجلترا: العلم والسياسة وجدل السل البقري",
    seoDescription:
      "منذ عام 2013 تمنح إنجلترا تراخيص لذبح الغرير للحد من السل البقري. وجدت التجربة العشوائية الأصلية أن الإعدام جعل الأمور أسوأ؛ لكن دراسة 2019 قالت العكس.",
    ogTitle: "إعدام الغرير في إنجلترا: الدليل نفسه، حكمان مختلفان",
    ogDescription: "تجربة عشوائية، وتطبيق سياسي، ومجتمع علمي مقسّم منتصفه.",
    keywords: ["إعدام الغرير إنجلترا", "سل بقري غرير", "تجربة الإعدام العشوائية للغرير", "جدل إعدام الغرير", "سياسة الحياة البرية البريطانية"],
    keyTakeaways: [
      "منذ عام 2013 تمنح الحكومة الإنجليزية تراخيص لذبح الغرير الأوروبي المُنظّم في مناطق انتشار السل البقري في الأبقار.",
      "وجدت تجربة الإعدام العشوائية للغرير (1998–2007) أن الإعدام الواسع لم يُحدث انخفاضًا صافيًا في السل البقري وأنه تسبّبت في \"تأثير إثارة\" يتوسع فيه الغرير الناجي وينتقل المرض.",
      "ادّعت دراسة Down وآخرون عام 2019 في Scientific Reports انخفاضًا بنسبة 20% تقريبًا في حالات الانهيار المؤكدة للقطع في مناطق الإعدام العالية الخطورة، رغم أن المعارضين يتجادلون حول المنهجية والتفسير.",
      "الذبح الليلي الحر للغرير أثار مخاوف رفاهية؛ وأظهرت التدقيق في السنوات الأولى أن مهارة الرماة غير كافية وأن العديد من الحيوانات لم تُقتل فورًا.",
      "يكلّف السل البقري المملكة المتحدة نحو 100 مليون جنيه إسترليني أو أكثر سنويًا في الفحوصات وقيود الحركة والأبقار المذبوحة.",
      "كلا الطرفين يستشهد بنفس التجربة العشوائية الأساسية ويستنتج منها استنتاجات مختلفة جذريًا.",
    ],
    faq: [
      {
        question: "ما هي تجربة الإعدام العشوائية للغرير؟",
        answer:
          "أجرت RBCT من 1998 إلى 2007 باحثون من كلية إمبريال لندن، وكانت أول تجربة عشوائية كبرى تختبر ما إذا كان إعدام الغرير يقلل السل البقري. شملت 30 منطقة دراسة عبر إنجلترا. ووجدت النتائج أن الإعدام الاستباقي عبر مناطق واسعة وأعوام متعددة أنتج في أفضل الأحوال انخفاضًا متواضعًا داخل منطقة الإعدام، لكنه عُكّس بزيادة خارجها بسبب تأثير الإثارة — حيث يتوسع الغرير الناجي وينشر المرض.",
      },
      {
        question: "ما هو تأثير الإثارة؟",
        answer:
          "حين يُقتل الغرير بشكل انتقائي في منطقة، تتعرض مجتمعات الناجين لاضطراب. يوسّع الغرير الناجي أراضيه، وينتقل إلى مناطق لا يصلها عادةً، فيخالط الأبقار ومجموعات غرير أخرى بشكل أكثر تكرارًا، فينشر السل البقري على مساحة أوسع. وهذا يلغي أو حتى يعكس فائدة الإعدام داخل المنطقة المستهدفة.",
      },
      {
        question: "لماذا واصلت الحكومة الإعدام رغم نتائج التجربة؟",
        answer:
          "استشهدت حكومات متتالية بالتكلفة الاقتصادية الكبيرة للسل البقري — المقدرة بأكثر من 100 مليون جنيه إسترليني سنويًا — واحتجت بأن نهجًا مشتركًا من الإعدام والتطعيم وتدابير الأبقار يمكن أن ينجح حيث فشل الإعدام وحده. كما أشارت إلى ضغوط المزارعين والالتزامات السياسية. ويقول المعارضون إن الحكومة اختارت الملاءمة السياسية على الدليل العلمي.",
      },
      {
        question: "ما الذي وجدته دراسة Down عام 2019؟",
        answer:
          "نُشرت في Scientific Reports، وحللت بيانات السل البقري في مناطق عالية الخطورة بين 2013 و2017، ووجدت أن حالات انهيار القطيع المؤكدة كانت أقل بنسبة 20% تقريبًا في مناطق الإعدام مقارنة بمناطق مشابهة بدون إعدام. ويلاحظ المعارضون أن الدراسة ملاحظية لا عشوائية، وأن حجم الأثر متواضع، وأنها لم تُعالج تأثير الإثارة خارج مناطق الإعدام بشكل كافٍ.",
      },
    ],
    markdown: `منذ عام 2013 تمنح حكومة إنجلترا تراخيصًا تسمح بذبح منظّم للغرير الأوروبي (*Meles meles*) في أجزاء من البلاد حيث ينتشر السل البقري (bTB) في الأبقار. كانت السياسة من أشد القرارات إثارة للجدل في تاريخ إدارة الحياة البرية البريطاني الحديث — ليس لأن العلم الأساسي غامض، بل لأن العلم موجود و كلا الطرفين يستطيع قراءته.

الخلاف الرئيسي يدور حول سؤال واحد: هل يُقلل ذبح الغرير من السل في الأبقار؟ الإجابة تعتمد على أي جزء من الدليل تُعطيه الأولوية، والجدل مستمر منذ أكثر من عقد.

## التجربة التي كان يجب أن تحسم الأمر {#the-trial}

بين عامي 1998 و2007 أجرى فريق من باحثي كلية إمبريال لندن التجربة الحاسمة: تجربة الإعدام العشوائية للغرير أو RBCT. خُصصت 30 منطقة عبر إنجلترا عشوائيًا لنظام واحد من ثلاثة — إعدام استباقي (ذبح متكرر عبر مناطق واسعة)، أو إعدام تفاعلي (ذبح مستهدف ردًا على حالات السل في الأبقار)، أو عدم إعدام.

كانت النتائج، المنشورة عبر عدة أوراق في Nature ومجلات أخرى، صريحة في العثور الرئيسي. الإعدام الاستباقي عبر مناطق واسعة، على مدى سنوات متعددة، أنتج في أفضل الأحوال انخفاضًا متواضعًا في السل البقري داخل منطقة الإعدام. ذلك الانخفاض المتواضع كان حقيقيًا لكنه صغير — فائدة صافية ظهرت فقط بعد سنوات من الجهد المستمر.

لكن كانت هناك مفاجأة، وكانت كبيرة. خلال وبعد الإعدام، ارتفعت معدلات السل البقري في المناطق المحيطة بمناطق الإعدام. هذا كان "تأثير الإثارة": الغرير الناجي، المتحرر من المنافسة داخل أراضيه، وسّع نطاقه وانتقل لمناطق جوار، وبذلك نشر السل البقري على مساحة أوسع.

التأثير الصافي عبر مشهد التجربة كان نحو صفر. الانخفاض المتواضع داخل أُلغي بالزيادة خارج. الإعدام التفاعلي — الذبح فقط ردًا على حالات سل جديدة — لم يُظهر فائدة قابلة للقياس بل جعل الأمور أسوأ في بعض المناطق. وتوقفت التجربة مبكرًا لأسباب أخلاقية.

هذه هي الدراسة التي استشهدت بها الحكومات منذ ذلك الحين كسبب للحذر وسبب للمضي بطريقة مختلفة. كلا التفسيرين صحيح تقنيًا، وهو جزء من المشكلة.

## التوسع بعد 2013 {#rollout}

في 2013 بدأت الحكومة بمنح تراخيص لإعدام الغرير في مناطق انتشار bTB العالية، معظمها في غرب إنجلترا. كان النهج المُعلَن "حزمة" من التدابير: الإعدام والتطعيم والفحوصات المحسّنة وقيود الحركة الأشد، مع الإعدام كعنصر واحد لا الأداة الوحيدة.

كان التوسع محل جدال من البداية. طُلب من الرماة إطلاق النار على غرير يتحرك حرًا ليلًا، طريقة أثارت مخاوف رفاهية فورية. أظهرت التدقيق في السنوات الأولى أن معدلات القتل غير كافية — في بعض الحالات كان جزء كبير من الغرير لا يُقتل فورًا، مسببًا معاناة أشار إليها المستشارون البيطريون بأنها غير مقبولة. وردت الحكومة بتشديد متطلبات مهارة الرماة، لكن انتقاد الرفاهية استمر.

بحلول أوائل عقد 2020 امتدَّ الإعدام عبر مناطق تراخيص متعددة في غرب وجنوب غرب إنجلترا، بمئات الغرير المقتول سنويًا. وصفت الحكومة البرنامج الموسّع بأنه دليل على النجاح؛ ووصفه المعارضون بأنها قصور سياسي — برنامج يستمر ليس لأن العلم يدعمه بل لأن التخلي عنه يعني الاعتراف بأن القرار الأصلي كان خطأ.

## الدراسة التي أعادت إشعال الجدل {#down-study}

في 2019 نشرت فريق بقيادة Julia Down تحليلاً في *Scientific Reports* غيّر مصطلحات الجدل. باستخدام بيانات من مناطق عالية الخطورة في إنجلترا بين 2013 و2017، قارنت الدراسة معدلات انهيار القطيع المؤكدة في مناطق أُعدم فيها الغرير مقارنة بمناطق مشابهة لم يُعدم فيها.

العثور الرئيسي أن مناطق الإعدام شهدت انخفاضًا بنسبة 20% تقريبًا في معدل الانهيار المؤكد — انخفاض ذي معنى لو أُكّد، وسيكون دليلًا على أن الإعدام يُحدث تأثيرًا حقيقيًا إن كان متأخرًا.

ردّ المعارضون سريعًا. الدراسة ملاحظية لا عشوائية، وبالتالي عرضة لمتغيرات مربكة كانت التجربة العشوائية مصممة لإزالتها. تمثّل نسبة 20% لقطة في الزمن ولا تُعالج تكاليف الإثارة خارج مناطق الإعدام — التأثير الذي عكّس فوائد التجربة الداخلية. وزعم بعض الإحصائيين أن المنهجية تضخّمت فترات الثقة، وأن نطاق تأثيرات الأثر المحتملة يشمل فائدة ضئيلة أو صفر.

وقف المؤيدون بأن التجربة قديمة والمشهد تغير، ورفض الأدلة بعد 2013 لأنها لا تأتي من تجربة عشوائية أمر غير معقول في سياق السياسة العامة لا يمكن فيه إعادة تجارب عشوائية بهذا الحجم. وكلا الطرفين، والأهم، يستشهدان بنفس البيانات الأساسية — إطار التجربة العشوائية — ويستنتجان منها عبر عدسات مختلفة.

## التكاليف والسياسة {#costs}

السل البقري ليس مشكلة تافهة. يكلّف دافعي الضرائب والصناعة الزراعية في المملكة المتحدة نحو 100 مليون جنيه إسترليني أو أكثر سنويًا في الفحوصات وقيود الحركة والذبح الإلزامي للأبقار المصابة والمتفاعلة إيجابيًا. بالنسبة للمزارع الفردي، تعني حالات السل حجر القطيع وفقدان الدخل وأشهر من القيود التجارية والتكلفة العاطفية لمراقبة حيوانات رباها تؤخذ للذبح.

هذا الواقع الاقتصادي هو ما يُبقي الدعم السياسي للإعدام رغم العلم المتنازع. لجنت المزارعين ضغطت بقوة للبرنامج. ووصف وزراء الزراعة المتتاليون الإعدام بأداة بين أدوات — أبدًا حلاً سحريًا — لكنه جزء من استراتيجية أوسع. كما استثمرت الحكومة في حملات تطعيم الغرير، لكنها فشلت في تحقيق التغطية على المستوى الوطني اللازم لإحداث فرق على مستوى السكان.

يقول المعارضون إن المال يُنفق بشكل أفضل على تدابير تعتمد على الأبقار — تشخيصات محسّنة وقيود حركة أشد ووقاية أفضل — لا على قتل نوع محمي بفائدة مشكوك فيها. ويُستخدم أحيانًا{{link:trophy-hunting-conservation|الحجة القائلة إن الصيد يمول الحفاظ}} من قبل مؤيدي الإعدام، لكن المقارنة ضعيفة لأن إعدام الغرير في إنجلترا حكومي لا مبادرة حفظ ممولة خاصة.

## كلا الطرفين، الدليل نفسه {#same-evidence}

إعدام الغرير قضية فريدة في السياسة البيئية البريطانية لأن البيانات المركزية ليست محل خلاف. كلٌّ من الحكومة ومعارضيها يقبل نتائج RBCT. ويختلفان حول ما تعنيه تلك النتائج في السياق الحالي.

تقول الحكومة إن التجربة الأصلية تعكس حقبة مختلفة والمشهد تغير، وأن تحليل Down 2019 يُعطي أدلة حقيقية من الميدان. وتصف الإعدام بعنصر واحد في استراتيجية أوسع، مقبول ما تقدّمت فيه تدابير أخرى.

يقول المعارضون إن العثور الرئيسي للتجربة — تأثير الإثارة — لم يُدحض، وأن التصميم الملاحظي لدراسة 2019 لا يستطيع إثبات السببية، وأن التكاليف الأخلاقية للذبح الليلي غير مقبولة لسياسة فائدتها لم تُثبت. ويشيرون إلى {{link:denmark-mink-cull|إعدام المنك في الدنمارك}} كقصة تحذيرية لعمل حكومي سبق الدليل والقانون، وإلى {{link:bison-recovery|جنس عاد من حافة الانقراض}} الذي حقق نتائج بالحفظ لا بالقتل.

ما لا ينفيه أحد هو أن السل البقري مشكلة حقيقية تكلّف أموالًا حقيقية وحيوانات حقيقية. الجدل هو حول الأداة — وما إذا كان بوسع حكومة أن تبرر الاستمرار باستخدام أداة وجدت تجربتها الأساسية أنها غير فعّالة إلى حدّ كبير، في الأمل أن المشهد تغير بما يكفي لجعلها تعمل.
`,
  },
};
