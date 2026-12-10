/**
 * The wood frog — a vertebrate that freezes solid each winter and thaws alive
 * in spring.
 *
 * SOURCING NOTE: this is vertebrate cryobiology, deliberately distinct from
 * the invertebrate cryptobiosis of the tardigrade piece and the regeneration
 * biology of the axolotl piece. The core claims are anchored to the
 * experimental literature on Lithobates sylvaticus freeze tolerance led by
 * Kenneth Storey and associates at Carleton University (Stewart et al. 2004,
 * Annu. Rev. Physiol. is a canonical review): up to roughly 60% of total body
 * water can freeze as ice, most of it extracellular, while cells remain
 * protected; the accumulation of glucose and urea as cryoprotectants, their
 * seasonal and cold-triggered induction, and the arrest and restart of heart
 * and breathing on thawing are all documented. The very wide northern range
 * (Canada, Alaska, the northern United States to the Appalachians and northeast)
 * follows range maps in herpetology references. The biomedical relevance to
 * organ-preservation research is presented as a potential/investigative link,
 * not an established treatment. Percentages and durations are hedged and given
 * as ranges to reflect natural and methodological variation.
 */

export default {
  key: "wood-frog-freeze",
  publishedAt: "2026-09-20",
  category: "behaviour",
  tags: ["field-research", "north-america"],
  imageQueries: [
    "wood frog",
    "Lithobates sylvaticus",
    "wood frog on forest floor",
  ],

  sources: [
    { title: "Stewart, P.L. et al. (2004) - 'Freeze tolerance in the wood frog, Rana sylvatica' / Storey, K.B. (1990) - 'Life in a frozen state: adaptive strategies for natural freeze tolerance in amphibians and reptiles', Annual Review of Physiology / American Journal of Physiology", publisher: "Annual Reviews / American Physiological Society", note: "The canonical reviews of wood-frog freeze tolerance: the portion of body water that freezes, the glucose and urea cryoprotectant mechanism, and the ischaemic shutdown and restart of the heart and circulation." },
    { title: "Storey, K.B. & Storey, J.M. - 'Natural freeze tolerance in ectothermic vertebrates' (reviews, various years), Annual Review of Physiology / Cryobiology", publisher: "Annual Reviews / Elsevier", note: "Documents the molecular and metabolic basis of cryoprotective glucose accumulation, the role of dehydration protection in the cells, and the arrest and recovery of heartbeat and breathing during thawing." },
    { title: "Sinclair, B.J. et al. (2013) - 'An invitation to measure insect cold tolerance' alongside amphibian freeze-tolerance literature", publisher: "Peer-reviewed comparative physiology literature", note: "Places vertebrate freeze tolerance within the broader context of cold-tolerance biology, distinguishing the wood-frog mechanism from the desiccation-driven cryptobiosis of invertebrates such as tardigrades." },
    { title: "IUCN Red List and Canadian herpetology range references for Lithobates sylvaticus", publisher: "IUCN / provincial herpetological atlases", note: "The basis for the species' description of its very wide northern distribution across Canada, Alaska and the northeastern United States and down the Appalachian highlands." },
    { title: "Peer-reviewed reports on cryopreservation and natural freeze-tolerance research applied to tissue and organ preservation", publisher: "Transplantation and cryobiology journals", note: "Source for the speculative but actively investigated link between studying natural freeze tolerance and improving protocols for preserving organs and tissues for transplant." },
  ],

  en: {
    title: "The Frog That Freezes Solid — and Thaws Back to Life",
    slug: "wood-frog-freeze",
    imageAlt: "A wood frog with a dark eye mask resting on brown leaf litter in a North American forest",
    excerpt:
      "In the coldest weeks of a northern winter, the wood frog's heart stops and close to two-thirds of its body water turns to ice. Come spring it thaws and simply hops away — a trick vertebrate cryobiologists study closely.",
    seoTitle: "Wood Frog: The Frog That Freezes Solid and Thaws Alive",
    seoDescription:
      "The wood frog survives winters that kill almost anything else: its heart stops and much of its body freezes solid. Then it thaws alive.",
    ogTitle: "The Frog That Turns to Ice and Walks Away",
    ogDescription:
      "A vertebrate that freezes into a block each winter — heart stopped, two-thirds of its water turned to ice — then thaws alive in spring. The science of the wood frog's superpower.",
    keywords: ["wood frog freeze tolerance", "wood frog frozen alive", "wood frog cryoprotectant", "Lithobates sylvaticus winter", "wood frog heart stops freezing"],
    keyTakeaways: [
      "The wood frog is a true freeze-tolerant vertebrate: measurements report that in the range of 60% of its total body water freezes as ice each winter, and it survives.",
      "The ice forms mostly outside the cells; glucose and urea accumulate as cryoprotectants that keep the cells themselves from freezing and dying.",
      "During freezing the heart stops beating and breathing stops — the animal is clinically dead by human standards — and both restart during thawing.",
      "It is one of the most widely distributed frogs in North America, reaching deep into Canada and Alaska, precisely because it can survive freezing winters.",
      "Unlike invertebrate cryptobiosis in tardigrades, freeze tolerance here is produced by active cryoprotective chemicals, not by drying into a dormant state.",
      "The natural freeze-tolerance mechanism is an active area of research for improving organ and tissue preservation for transplant.",
    ],
    faq: [
      {
        question: "Does the wood frog really freeze completely solid?",
        answer:
          "Not fully solid, but close enough that it would be dead by almost any ordinary standard. Published measurements report that in the range of 55 to 65 percent of its total body water turns to ice, with the ice forming mainly between the cells rather than inside them. The heart stops, breathing stops, and the frog sits frozen in the leaf litter until spring warms it enough to thaw.",
      },
      {
        question: "How does a frog survive having its heart stopped and most of its body frozen?",
        answer:
          "Through natural cryoprotectants. As temperatures drop and ice begins to form, the liver releases large amounts of glucose into the blood, and urea also accumulates; together they act like biological antifreeze, lowering the freezing point and protecting the cells from the dehydration and ice damage that freezing would otherwise cause. When the ice thaws, the glucose is cleared and the heart and lungs restart.",
      },
      {
        question: "Where does the wood frog live?",
        answer:
          "It has one of the widest ranges of any North American frog, breeding across most of Canada, Alaska and the northern United States, and extending south through the northeastern states and down the Appalachian highlands. It is found as far as the tree line, which is a large part of why it developed freeze tolerance at all.",
      },
      {
        question: "How is this relevant to human medicine?",
        answer:
          "The frog's ability to survive long periods without a heartbeat, blood flow, or normal oxygen supply is directly relevant to the problem of preserving organs and tissues destined for transplant. Researchers studying natural freeze tolerance are investigating how such preservation might be reproduced for medical use — though this remains an active area of research, not an established treatment.",
      },
    ],
    markdown: `On a bright February morning in a northern forest, a small brown frog lies on its back among the leaf litter, stiff, motionless, and apparently dead. Its skin is cold and its body is hard to the touch. Pick it up and it weighs slightly more than it should, because a large share of its water has expanded into ice. There is no movement, no breath, no heartbeat to find. By any normal measure, this animal is frozen solid — and it is not dying. It is waiting.

The wood frog, Lithobates sylvaticus, spends up to half the year in this state across the coldest parts of its enormous range. When a warm spell arrives in spring, it thaws from the inside out, its heart resumes a slow beat, and within hours or days it hops away to the nearest breeding pool. It is one of the few vertebrates on Earth that survives freezing as a routine part of its annual cycle, and the mechanism behind it — a carefully orchestrated biology of natural antifreeze — is a genuinely strange and much-studied chapter of zoology.

## A frog that lives where winter is the enemy {#range}

The most surprising thing about the wood frog is not its freeze tolerance in isolation, but where it lives. It is one of the most widely distributed frogs in North America, found across most of Canada, throughout Alaska, and over the northern United States, and it reaches as far north as the tree line and into the Appalachian highlands in the east. That range is huge for an amphibian, and it is the reason the freeze trick exists at all.

Wood frogs breed in ephemeral pools and woodland ponds, and the adults winter on land, burrowed shallowly into the leaf litter and soil rather than deep below the frost line. They cannot flee the cold by going underground, because the frost penetrates to their level; and they cannot migrate, as fish or birds might. Their answer is not to avoid freezing but to survive it, and the species that push farthest north are the ones whose physiology has been pushed the hardest. In the coldest parts of Canada an individual frog may freeze and thaw many times over a single winter, each cycle shutting its body down and starting it up again.

## The half-frozen heart {#freezing}

What "freezes solid" actually means here has been measured carefully, because the claim is easy to oversell. Published estimates report that in the range of 55 to 65 percent of a wood frog's total body water turns to ice at the frozen peak — close to two-thirds, a genuinely huge fraction. But the crucial detail is where that ice forms. Most of it forms outside the cells, in the spaces between them and in body cavities, while the cells themselves remain unfrozen. The frog does not become a solid block of ice; it becomes a body in which the internal water is largely ice but the living units — the cells — are protected and kept just above the point of freezing.

As the ice forms, the heartbeat slows and then stops, breathing stops, and blood flow through the body effectively ceases. The frog enters a state that would kill a human or almost any other mammal within minutes: no circulation, no respiration, a heart that is not beating. Yet the tissues survive this ischaemic shutdown because the cells do not freeze and because the body has prepared itself for the long pause. At the frozen peak the animal is, by any clinical standard we would normally apply, dead — except that the whole thing is reversible.

## Glucose and urea: the body's own antifreeze {#cryoprotectants}

The survival mechanism is chemical, and it is induced by the freezing itself rather than switched on permanently. As ice begins to form in the body, the wood frog's liver mobilises stored glycogen into a sudden flood of glucose, which is released into the blood in quantities that are enormous by the standards of an ordinary animal's glucose levels. Urea, a nitrogenous waste product that normally accumulates during excretion, also builds up in the tissues. Together these two molecules act as colligative cryoprotectants: they lower the freezing point of the body fluids and, more importantly, they offset the dehydration that freezing would otherwise inflict on the cells.

The reason matters. When water outside a cell turns to ice, the water remaining inside is effectively concentrated, and the cell would normally suffer lethal damage from that concentration and from ice crystals piercing it. The glucose and urea soak up some of that osmotic shock by balancing the concentration gradient, so the cells lose less water, remain stable, and survive. This is a timed, biochemical defence — the animal is actively building antifreeze in response to the cold, not merely tolerating it passively. When the thaw arrives, the glucose is metabolised and cleared, the heartbeat restarts, and the frog returns to a normal physiological state.

## A cold pause, and a careful thaw {#thawing}

Recovery is as striking as the freeze. As the ice melts, the circulation resumes long before the tissues are fully thawed, and the heart begins beating again — often at first with an irregular rhythm that settles as warm water returns to the core. The sequence, documented in laboratory studies that freeze and revive the frogs under controlled conditions, runs from the outside in: the extremities and skin thaw slowly, the body core lasts, and the heart resumes as it becomes possible. A frog can freeze and thaw many times, and each cycle appears to work cleanly provided the conditions are not too extreme or too fast.

The thaw works because the freeze does. The slow, staged approach the frog uses — ice forming gradually at low but survivable temperatures, with cellular protection in place — is exactly the careful process that makes survival possible. Too fast a freeze, too cold a minimum, or too little glucose and the animal dies; the margins are real, and the timing of both freeze and thaw is part of the adaptation itself. Waking up, in a body that has been clinically dead for weeks, is the payoff for a winter of careful chemistry.

## A vertebrate survivor, distinct from the others {#distinct}

It is worth being precise about what kind of survival this is, because the animal sits in a different reference frame from two famous survivors it is often grouped with. The tardigrade, an invertebrate, survives by cryptobiosis — effectively drying itself into a dormant tun and riding out hostile conditions that way. The axolotl survives by regeneration, rebuilding body parts after injury. The wood frog is neither. It is a vertebrate that remains fully hydrated and carries its own chemistry through a state of clinical death, defending itself not by drying out but by flooding its own tissues with antifreeze while its heart stops and its body freezes. Freeze tolerance in a backboned animal, produced actively and reversed cleanly, is a different achievement from either — and a rarer one among animals of wood frogs' size.

Part of what makes it interesting to science is that the same tricks — ischaemic tolerance, controlled cell preservation, slowing a body to a stop and restarting it — are exactly the problems that medical researchers face when they try to preserve organs and tissues destined for transplant. Understanding how a frog spends months without a heartbeat and loses little may inform how human organs could be stored longer and better. That remains an active line of investigation rather than a proven treatment, but it is the reason a small, common brown frog keeps a seat in some of the coldest laboratories on the planet.

For most of us, the wood frog's promise shows up in a single image: a frozen frog, lifted gently from the snow, still as glass in the hand, destined in a few warm days to be breeding in a woodland pond as if the winter never happened.`,
  },

  ar: {
    title: "الضفدع الذي يتجمد صلبًا — ثم يعود إلى الحياة",
    slug: "wood-frog-freeze",
    imageAlt: "ضفدع غابة بقناع داكن حول عينيه جالس على فضلات أوراقٍ بنية في غابة في أمريكا الشمالية",
    excerpt:
      "في أبرد أسابيع شتاءٍ شمالي يتوقف قلب ضفدع الغابة، ويتحول نحو ثلثي ماء جسمه إلى جليد. وعند الربيع يذوب ويقفز في الحال — حيلةٌ تدرسها بيولوجيا التجميد عن كثب.",
    seoTitle: "ضفدع الغابة: يتجمد صلبًا ويذوب حيًّا",
    seoDescription:
      "ينجو ضفدع الغابة من شتاء يقتل أي شيء آخر تقريبًا: يتوقف قلبه ويتجمد قدر كبير من جسمه. كيف يعيده الغلوكوز واليوريا والذوبان البطيء إلى الحياة.",
    ogTitle: "الضفدع الذي يتحول إلى جليد ثم يمشي بعيدًا",
    ogDescription:
      "فقاريات تتجمد إلى كتلة كل شتاء — قلب متوقف، وثلثا مائه جليد — ثم تذوب حية في الربيع. علم قوة ضفدع الغابة الخارقة.",
    keywords: ["تحمل ضفدع الغابة للتجمد", "ضفدع الغابة يتجمد حيًّا", "مادة واقية من التجمد عند الضفدع", "ليثوباتس سيلفاتيكوس الشتاء", "توقف قلب ضفدع الغابة عند التجميد"],
    keyTakeaways: [
      "ضفدع الغابة فقاريات تتحمل التجمد حقًا: تشير القياسات إلى أن نحو 60% من ماء جسمه الكلي يتجمد جليدًا كل شتاء، وهو ينجو.",
      "يتشكل الجليد غالبًا خارج الخلايا؛ ويتراكم الغلوكوز واليوريا مادتين واقيتين تمنعان الخلايا نفسها من التجمد والموت.",
      "أثناء التجميد يتوقف نبض القلب والتنفس — والحيوان ميت سريريًا بمعايير البشر — ويعود كلاهما أثناء الذوبان.",
      "هو من أكثر ضفادع أمريكا الشمالية انتشارًا، إذ يصل إلى عمق كندا وألاسكا، تحديدًا لأنه يقدر على البقاء في شتاء متجمد.",
      "خلافًا لكريبتوبيوزيس اللافقاريات عند بطيئات الخطو، يُنتَج تحمل التجميد هنا بمواد كيميائية واقية نشطة، لا بتجفيف الجسم في حالة سبات.",
      "آلية تحمل التجمد الطبيعية مجال بحثٍ نشط لتحسين حفظ الأعضاء والأنسجة المخصصة للزرع.",
    ],
    faq: [
      {
        question: "هل يتجمد ضفدع الغابة صلبًا فعلًا؟",
        answer:
          "ليس صلبًا تمامًا، لكنه قريب بما يكفي ليعتبر ميتًا بكل المعايير العادية. تشير القياسات المنشورة إلى أن نحو 55 إلى 65 بالمئة من ماء جسمه الكلي يتحول إلى جليد، ويتشكل الجليد أساسًا بين الخلايا لا بداخلها. يتوقف القلب، ويتوقف التنفس، ويجلس الضفدع متجمدًا في فضلات الأوراق حتى يدفئه الربيع بما يكفي ليذوب.",
      },
      {
        question: "كيف ينجو ضفدع من توقف قلبه وتجمد معظم جسمه؟",
        answer:
          "عبر مواد واقية من التجمد طبيعية. ومع هبوط الحرارة وبدء تشكل الجليد، يطلق الكبد كميات كبيرة من الغلوكوز في الدم، ويتراكم اليوريا أيضًا؛ ويعمل الاثنان معًا كمانع تجمد بيولوجي، فيخفضان نقطة التجمد ويحميان الخلايا من الجفاف وتلف الجليد اللذين يسببها التجميد وإلا. وعندما يذوب الجليد يُصفّى الغلوكوز ويعود القلب والرئتان للعمل.",
      },
      {
        question: "أين يعيش ضفدع الغابة؟",
        answer:
          "له واحد من أوسع نطاقات أي ضفدع في أمريكا الشمالية، إذ يتكاثر عبر معظم كندا وألاسكا وشمال الولايات المتحدة، ويمتد جنوبًا عبر الولايات الشمالية الشرقية ونزولًا في مرتفعات الأبلاش. ويوجد حتى حد الأشجار، وهذا جزء كبير من سبب تطور تحمل التجميد لديه أصلًا.",
      },
      {
        question: "كيف يرتبط هذا بالطب البشري؟",
        answer:
          "قدرة الضفدع على البقاء فترات طويلة بلا نبض قلب أو تدفق دم أو إمداد أكسجين طبيعي ذات صلة مباشرة بمشكلة حفظ الأعضاء والأنسجة المخصصة للزرع. ويحقق الباحثون في تحمل التجميد الطبيعي كيف يمكن إعادة إنتاج هذا الحفظ للاستخدام الطبي — مع بقاء ذلك مجال بحثٍ نشط لا علاجًا مثبتًا.",
      },
    ],
    markdown: `في صباحٍ مشرق من شهر فبراير في غابةٍ شمالية، يرقد ضفدع بنيّ صغير على ظهره وسط فضلات الأوراق، قاسيًا ساكنًا، يبدو ميتًا ظاهرًا. جلده بارد، وجسمه صلب عند اللمس. ارفعه يزن أكثر قليلًا مما ينبغي، لأن حصة كبيرة من مائه قد تمددت إلى جليد. لا حركة، لا تنفّس، لا نبض يمكن العثور عليه. بأي مقياس عادي، هذا الحيوان متجمدٌ صلبًا — وهو لا يحتضر. إنه ينتظر.

يقضي ضفدع الغابة، ليثوباتس سيلفاتيكوس، حتى نصف السنة في هذه الحالة عبر أبرد أجزاء نطاقه الشاسع. وعندما تأتي نفحة دافئة في الربيع، يذوب من الداخل إلى الخارج، ويعاود قلبه نبضة بطيئة، وبعد ساعات أو أيام يقفز بعيدًا إلى أقرب بركة توالد. وهو من فقاريات الأرض القليلة التي تنجو من التجميد كجزءٍ روتيني من دورتها السنوية، والآلية خلف ذلك — بيولوجيا منظمة بعناية لمضاد تجمد طبيعي — فصل غريب وقديم في علم الحيوان صار موضوعًا كثير الدرس.

## ضفدع يعيش حيث الشتاء عدوّ {#range}

أكثر ما يدهش في ضفدع الغابة ليس تحمل التجميد بمعزل، بل أين يعيش. فهو من أكثر ضفادع أمريكا الشمالية انتشارًا، يوجد عبر معظم كندا وفي كل ألاسكا وفوق شمال الولايات المتحدة، ويبلغ شمالًا حتى حد الأشجار وصولًا إلى مرتفعات الأبلاش شرقًا. ذلك النطاق ضخم لبرمائي، وهو سبب وجود حيلة التجميد أصلًا.

يتكاثر ضفدع الغابة في برك وبركٍ غابية مؤقتة، ويقضي البالغون الشتاء على اليابسة، محتفرين على ضحالة في فضلات الأوراق والتربة لا في عمق ما تحت خط الصقيع. فلا يستطيع الهروب من البرد بالنزول تحت الأرض، لأن الصقيع يبلغ مستواهم؛ ولا يستطيع الهجرة كما تفعل الأسماك أو الطيور. جوابهم ليس تجنب التجميد بل النجاة منه، والأنواع التي تدفع أبعد نحو الشمال هي التي دُفعت فيزيولوجيتها أشد دفع. في أبرد أجزاء كندا قد يتجمد الفرد الواحد ويذوب مرات عديدة في شتاء واحد، كل دورة تُغلق جسده ثم تُعيد تشغيله.

## القلب نصف المتجمد {#freezing}

ما يعنيه «يتجمد صلبًا» هنا قيس بعناية، لأن الدعوى سهلة المبالغة. تفيد التقديرات المنشورة أن نحو 55 إلى 65 بالمئة من ماء جسم ضفدع الغابة الكلي يتحول إلى جليد عند الذروة المتجمدة — قريب من الثلثين، كسر هائل فعلًا. لكن التفصيلة الحاسمة هي أين يتشكل ذلك الجليد. معظمه يتشكل خارج الخلايا، في الحيّزات بينها وفي التجاويف، بينما تبقى الخلايا نفسها غير متجمدة. فالضفدع لا يصبح كتلة صلبة من الجليد؛ بل يصبح جسمًا ماؤه الداخلي جليدٌ في غالبيته مع بقاء وحداته الحية — الخلايا — محمية ومُبقاة فوق نقطة التجمد بقليل.

ومع تشكل الجليد يتباطأ نبض القلب ثم يتوقف، ويتوقف التنفس، ويتعطل تدفق الدم عبر الجسم فعليًا. يدخل الضفدع حالةً كانت ستقتل إنسانًا أو أي ثديي آخر في دقائق: لا دوران، لا تنفس، قلبٌ لا ينبض. ومع ذلك تصمد الأنسجة أمام هذا التوقف الإقفاري لأن الخلايا لا تتجمد ولأن الجسم هيّأ نفسه للوقفة الطويلة. عند الذروة المتجمدة يكون الحيوان، بأي معيار سريري نطبقه عادة، ميتًا — إلا أن الأمر كله قابل للعكس.

## غلوكوز ويوريا: مضاد التجمد الطبيعي للجسم {#cryoprotectants}

آلية النجاة كيميائية، وتُستحث بالتجميد نفسه لا أنها مشغَّلة دائمًا. ومع بدء تشكل الجليد في الجسم، تعبّئ كبد ضفدع الغابة الغليكوجين المخزَّن في فيض مفاجئ من الغلوكوز يُطلق في الدم بكميات هائلة بمقاييس مستويات الغلوكوز عند أي حيوان عادي. واليوريا، وهي فضلات نيتروجينية تتراكم عادة أثناء الإخراج، تتراكم أيضًا في الأنسجة. يعمل هذان الجزيئان معًا مادتين واقيتين من التجمد تجميعيتين: يخفضان نقطة تجمد سوائل الجسم، والأهم أنهما يعوّضان الجفاف الذي كان التجميد ليوقعه بالخلايا.

والسبب مهم. فعندما يتحول ماء خارج الخلية إلى جليد، يتركز الماء المتبقي داخلها فعليًا، وستصاب الخلية عادة بضرر مميت من ذلك التركيز ومن بلورات الثلج المخترقة لها. يخفّف الغلوكوز واليوريا بعض تلك الصدمة التناضحية بموازنة التدرج التركيزي، فتفقد الخلايا ماءً أقل، وتبقى مستقرة، وتنجو. هذا دفاع كيميائي حيوي مضبوط الوقت — الحيوان يبني مضاد تجمد نشطًا استجابةً للبرد، لا أنه يتحمله سلبًا فحسب. وعندما يأتي الذوبان، يُستقلب الغلوكوز ويُصفّى، ويعود نبض القلب، ويعود الضفدع إلى حالة فيزيولوجية طبيعية.

## وقفة باردة، وذوبان حذر {#thawing}

الاستعادة لافتة كالتجميد. ومع ذوبان الجليد يعود الدوران قبل أن تذوب الأنسجة تمامًا، ويبدأ القلب النبض من جديد — غالبًا أول الأمر بنظمٍ غير منتظم يستقر مع عودة الماء الدافئ إلى القلب. والتسلسل الموثق في دراسات مخبرية تجمد وتوقظ الضفادع في شروط مضبوطة يسير من الخارج إلى الداخل: يذوب الجلد والجلد والأطراف ببطء، ويبقى نواة الجسم أطول، ويعود القلب النبضَ حين يصبح ممكنًا. ويستطيع الضفدع أن يتجمد ويذوب مرات عديدة، وتبدو كل دورة نظيفة العمل شرط ألا تكون الشروط شديدة أو سريعة أكثر من اللازم.

الذوبان ينجح لأن التجميد ينجح. والمقاربة المرحلية البطيئة التي يستخدمها الضفدع — جليد يتشكل تدريجيًا عند درجات منخفضة لكن قابلة للنجاة، مع حماية خلوية قائمة — هي بالضبط العملية الدقيقة التي تجعل النجاة ممكنة. فالتجميد الأسرع من اللازم، أو درجة دنيا أشد برودة، أو غلوكوز أقل، يقتل الحيوان؛ والهوامش حقيقية، وتوقيت التجميد والذوبان معًا جزء من التكيف. الاستيقاظ في جسد كان ميتًا سريريًا أسابيعَ هو الثمرة لشتاءٍ من كيمياءٍ حذرة.

## ناجٍ فقاري، مختلف عن الآخرين {#distinct}

جديرٌ بالدقة أي نوعٍ من النجاة هذا، لأن الحيوان يقف في إطار مرجعي مختلف عن ناجيين شهيرين كثيرًا ما يُجمع معهما. بطيئ الخطو، وهو لافقاري، ينجو بالكريبتوبيوزيس — أي بتجفيف نفسه فعليًا في «تون» سباتي واجتياز الظروف المعادية بهذه الطريقة. أما الأكسولوتل فينجو بالتجدد، بإعادة بناء أجزاء الجسم بعد الإصابة. ضفدع الغابة ليس هذا ولا ذاك. إنه فقاري يبقى مرطبًا بالكامل ويحمل كيمياءه الخاصة عبر حالة موت سريري، مدافعًا عن نفسه لا بالتجفيف بل بإغراق أنسجته بمضاد التجمد بينما يتوقف قلبه ويتجمد جسده. فتحمل التجميد في حيوان ذي عمود فقري، يُنتَج نشطًا ويُلغى نظيفًا، إنجازٌ مختلف عن الاثنين معًا — وأندر بين حيوانات بحجم ضفدع الغابة.

وجزء مما يجعله مثيرًا للعلم أن الحيل نفسها — التحمل الإقفاري، وحفظ الخلايا المضبوط، وإبطاء جسمٍ إلى توقف وإعادة تشغيله — هي بالضبط المشاكل التي يواجهها الباحثون الطبيون حين يحاولون حفظ أعضاءٍ وأنسجةٍ مخصصة للزرع. وقد يُنير فهمُ كيف يقضي ضفدع أشهرًا بلا نبضٍ وكيف يفقد القليلَ كيفيةَ تخزين الأعضاء البشرية أطولَ وأفضلَ. ويبقى ذلك خطَّ بحثٍ نشطًا لا علاجًا مثبتًا، لكنه سبب بقاء مقعدٍ لضفدعٍ بنيٍّ صغير شائع في أبرد مختبرات الكوكب.

ولأغلبنا يظهر وعد ضفدع الغابة في صورة واحدة: ضفدعٌ متجمد، يُرفع بلطف من الثلج، صامتٌ كالزجاج في اليد، مقدرٌ له في بضعة أيام دافئة أن يتكاثر في بركة غابية كما لم يحدث الشتاء قط.`,
  },
};
