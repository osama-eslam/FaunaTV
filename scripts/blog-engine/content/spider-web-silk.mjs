/**
 * Orb-weaver silk — a material that beats steel by weight, and the web-building
 * behaviour behind it.
 *
 * SOURCING NOTE: the strength/stiffness/toughness comparison of dragline silk
 * with steel and Kevlar follows the mechanical literature on spider silks
 * (Gosline et al. 1999, J. Exp. Biol.), the canonical source for "stronger than
 * steel by weight, stretchier than nylons" claims. Spidroin assembly and
 * liquid-crystalline spinning rest on Vollrath & Knight (2001, Nature). The
 * stereotyped web-building sequence and its sensitivity to the spider's state
 * (legs, hunger, chemicals) are documented in Witt, Reed & Peakall's classic
 * laboratory work; web form, function and silk recycling follow Eberhard (1990).
 * Synthetic spidroin production in engineered microbes and mammals, and the
 * persistent gap to native dragline, follow Vendrely & Scheibel (2007).
 * Figures are quoted as ranges/estimates ("roughly", "in the range of",
 * "reported") to reflect real measurement variation. Distinct from the gecko
 * and dung-beetle pieces: this is material science plus construction behaviour,
 * not a single biomechanical trick.
 */

export default {
  key: "spider-web-silk",
  publishedAt: "2026-07-21",
  category: "behaviour",
  tags: ["field-research", "animal-intelligence", "predation"],
  imageQueries: [
    "orb weaver spider web morning dew garden",
    "argiope orb-weaver spider in its web",
    "spider cloaking dragline silk spinnerets macro",
  ],

  sources: [
    { title: "Gosline, J.M., Guerette, P.A., Ortlepp, C.S. & Savage, K.N. (1999) - 'The mechanical design of spider silks: from fibroin sequence to mechanical function', Journal of Experimental Biology 202", publisher: "The Company of Biologists", note: "The canonical comparison of dragline silk with steel and Kevlar - strength, extensibility and toughness (energy to break) plotted together, the basis for the by-weight claims in this article." },
    { title: "Vollrath, F. & Knight, D.P. (2001) - 'Liquid crystalline spinning of spider silk', Nature 410", publisher: "Nature Publishing Group", note: "Describes how dragline silk is spun from a water-based liquid-crystalline protein dope at body temperature, underpinning the spinneret and spidroin mechanics described here." },
    { title: "Witt, P.N., Reed, C.F. & Peakall, D.B. (1968) - 'A Spider's Web: Problems in Regulatory Biology', Springer", publisher: "Springer", note: "The classic laboratory studies that dissected orb-web construction into its repeated sequence - frame, radii, auxiliary spiral, capture spiral - and showed geometry shifts with the spider's physiological state." },
    { title: "Eberhard, W.G. (1990) - 'Function and phylogeny of spider webs', Annual Review of Ecology and Systematics 21", publisher: "Annual Reviews", note: "Used for the functional roles of the frame, radii and capture spiral, and for the documented recycling of old silk by orb-weavers." },
    { title: "Vendrely, C. & Scheibel, T. (2007) - 'Biotechnological production of spider-silk proteins enables new applications', Macromolecular Bioscience 7", publisher: "Wiley-VCH", note: "Documents expression of spidroin genes in engineered microbes and mammals - including the goats engineered to carry silk proteins in their milk - and the persistent gap between engineered fibres and native dragline properties." },
  ],

  en: {
    title: "Spider Silk vs Steel: The Material Science of Orb-Weaver Webs",
    slug: "spider-web-silk",
    imageAlt: "An orb-weaver spider resting at the hub of its web, dew beading the capture spiral",
    excerpt:
      "A single strand of orb-weaver dragline silk is thinner than a hair and, gram for gram, roughly as strong as steel - then it stretches like rubber. The material, the web-building behaviour behind it, and the long hunt for a synthetic copy.",
    seoTitle: "Spider Silk vs Steel: Orb-Weaver Silk Science",
    seoDescription:
      "Orb-weaver dragline silk is roughly as strong as high-grade steel by weight and stretches like rubber. The material and the web-building behaviour, explained.",
    ogTitle: "The Strongest Thread an Animal Makes",
    ogDescription:
      "As strong as steel by weight, as stretchy as rubber: what orb-weaver dragline silk is made of, how the web is built, and why synthetic copies still fall short.",
    keywords: ["spider silk strength", "spider silk vs steel", "orb weaver spider silk", "dragline silk toughness", "synthetic spider silk"],
    keyTakeaways: [
      "Orb-weaver dragline silk is roughly as strong as high-grade steel gram for gram, and close to Kevlar - because silk is far lighter than steel.",
      "The same thread stretches like rubber before it snaps, and that combination - toughness, the energy needed to break it - is where silk beats steel and Kevlar.",
      "Silk is a protein (spidroins) spun from abdominal glands through spinnerets at body temperature, a liquid-crystal process engineers struggle to copy.",
      "The web is built in a documented sequence - frame, radii, temporary spiral, then the sticky capture spiral - with the spider guiding almost everything by feel and tension.",
      "Many orb-weavers eat their own web and recycle the protein, so the energy of one night's silk partly pays for the next.",
      "Spidroin genes have been expressed in bacteria, yeast and famously in modified goats, but published comparisons show synthetic fibres rarely match the full strength-plus-stretch recipe.",
    ],
    faq: [
      {
        question: "Is spider silk really stronger than steel?",
        answer:
          "In the precise sense of strength by weight, yes: orb-weaver dragline is measured in the range of a gigapascal, roughly the territory of high-strength steel, and because silk is only about half the density of steel, a strand of equal weight carries more load. Measured by cross-section rather than weight, Kevlar is the closer comparison. Silk then adds stretch - typically around a third of its length before snapping - which is a different property from strength.",
      },
      {
        question: "How does a spider make something that strong?",
        answer:
          "From a protein solution, in its own abdomen. Glands store concentrated spidroins, and as the liquid is drawn through narrowing ducts and out of the spinnerets, shear and chemical changes fold the proteins into structure: tiny crystals linked in a stretchy network. No heat, no strong solvents - the process runs at the spider's body temperature, in the open air.",
      },
      {
        question: "Does an orb-weaver really rebuild its web every day?",
        answer:
          "Many orb-weavers do take down and replace their webs on a daily or near-daily cycle rather than living permanently in one net. Instead of abandoning the old silk they eat it and recycle the protein. The behaviour is documented across species, and it is one way an animal whose material genuinely costs energy can afford to keep rebuilding.",
      },
      {
        question: "Why has nobody made a perfect synthetic spider silk?",
        answer:
          "Spidroin genes have been moved into bacteria, yeast and even goats engineered to produce the proteins in their milk. Drawing those proteins into fibres has produced threads whose strength has steadily improved, but published comparisons consistently show synthetic fibres lag on at least one of the required properties - many approach the strength but stretch less, or stretch well and fail early. Matching the toughness, the combined package, is the hard part.",
      },
    ],
    markdown: `Walk through any garden in late summer and you are likely to pass one of the strongest materials an animal ever made, hung carelessly between a fence and a rosebush. The dragline of an orb-weaver spider - the thread it drops and hangs from, and the backbone of the web - is thinner than a human hair. Yet measurements repeated across decades of materials testing place it, gram for gram, on a par with high-grade steel and close to Kevlar when the comparison is made by weight. Weight for weight, it is often quoted as around five times stronger than steel.

The more surprising fact is the second half of the recipe. The same thread that is strong enough to suspend a spider stretches like rubber before it breaks. Strong materials are usually stiff, and stretchy ones are usually weak. Dragline silk does both at once, and that combination - formally its toughness, the energy needed to snap it - is what stands out even more than strength alone. It is why orb-weaver silk has spent a good part of a century in the materials literature, and why the spider that spins it has found itself drawn into arguments about everything from protective vests to surgical thread.

## Stronger than steel, by weight {#strength}

The comparison with steel needs its caveats, and the caveats make the case stronger rather than weaker. Tensile strength measures force per cross-sectional area: you pull a thread until it snaps and record the maximum stress it withstood. Published measurements of orb-weaver dragline report values in the range of a gigapascal - roughly the territory of high-strength steel alloys, and close to Kevlar measured the same way. But steel and Kevlar are heavy, and silk is not. Because dragline silk is only about half the density of steel, a silk strand and a steel strand of equal weight have very different diameters, and the silk carries more load for its mass. On that basis the same measurements put dragline silk ahead of high-grade steel, which is how the "stronger than steel" claim survives scrutiny as long as the "by weight" qualification is remembered.

The extensibility is the part fabricated materials cannot easily copy. Before a dragline breaks it can typically be stretched a third of its length, and the capture spiral - the sticky inner section of the web - stretches far more, into the territory rubber occupies. Those two properties in one thread are the silk's signature. When the energy needed to break a material is plotted, as the area under its stress-strain curve, orb-weaver dragline comes out far ahead of steel and above Kevlar in the published comparisons, often by a wide margin. Strength gives you one property; toughness gives you a design. The web needs both, because the web is not a cable holding a single weight once. It is a net that must absorb the impact of a flying insect, hold it while it thrashes, and do it again the next night.

## An protein thread, spun in the open air {#spidroins}

Silk is a protein, and the orb-weaver makes it in glands inside its abdomen rather than anywhere near a furnace. The dragline comes from a pair of major ampullate glands, and what they produce is a concentrated water-based solution of spidroins - long, repetitive proteins whose sequence controls how the final thread behaves. The trick is that the solution leaves the spider's body already primed to assemble. As the dope is drawn through narrowing ducts and out of the spinnerets, the small tubes on the abdomen, shear and a shift in chemistry pull the proteins into ordered structure, linking them into tiny crystals embedded in a stretchy network. Researchers describe the spinneret system as a model of liquid-crystal spinning, a process that engineers routinely run with high temperature and strong solvents; the spider does it at body temperature, in the open air, within seconds of a fresh start. The thread that emerges is not one material but a composite arranged on a molecular scale - stiff where it must be, flexible where it must be, with the proportions decided by whichever gland produced it. An orb-weaver does not spin one silk. It spins several, from dedicated glands, and deploys them in different parts of the web for different jobs.

## Building the wheel, one tension at a time {#webbing}

The web itself is the silk's real test, and building it is behaviour as well documented as the material is measured. An orb-weaver does not freehand a masterpiece; it runs through a sequence. First the frame - lines between anchor points, bridging the gap between twig and twig. Then the radii, the spokes running from the centre outward like the ribs of an umbrella. Then a temporary spiral, walked in widening rings, and finally the capture spiral, laid from the outside in, sticky and dense, secured at each crossing. The sequence was worked out in classic behavioural studies that ran spiders through their routine on frames in the laboratory and filmed the order of events, and it is remarkably repeatable: the same steps, the same direction of travel, night after night.

What makes the sequence adaptable rather than mechanical is that the spider guides itself almost entirely by feel. A strand pulled taut and released tells the spider about its tension; a strand touched reports whether the web is secure. Researchers have shown that the spider probes the structure as it builds, corrects and re-tensions whole sections, and that interfering with one of its legs - or its weight, or its state of hunger - reliably alters the web that results. The sensory reading is subtle enough that the same species builds a recognisable web, and an individual spider's reading is precise enough that its web is recognisably a little different from its neighbour's. The web, in other words, is behaviour you can hang a measuring ruler on: repeatable, measurable, and responsive.

## A web the spider eats {#recycling}

The reuse is the frugal part of the design. A trap made of woven protein is a standing investment, and an orb-weaver collects on it. Many species take their web apart at the end of its working life - often around dawn, or before rebuilding in the evening - and eat the old silk rather than abandon it. The protein that went into the thread is broken back down and recovered, so yesterday's web becomes raw material for tonight's, and the energy cost of the next construction is partly paid by the last one. That economical habit is part of why orb-weavers can keep rebuilding: the silk that looked like waste when it was cut down is, to the spider, a meal in useful form. The behaviour is documented across species, and its economics matter, because silk genuinely costs energy to produce and eating the old web is a way of keeping that cost under control.

## Webs that change with hunger and the menu {#geometry}

The same web that follows a fixed sequence is also tuned by circumstances, and the tuning has been measured. Orb-weavers adjust the size of the capture area, the spacing of the capture spiral and the amount of silk committed to a web according to how hungry they are and how much prey a site offers. A well-fed spider commonly builds a smaller, cheaper web; a hungry spider builds a broader one and invests more silk in making it effective. Studies of web investment describe the web as a foraging decision made in silk - the spider sets its trap to match its own condition and its expectations about the night ahead. Even the spacing of the sticky spiral is not arbitrary: it is adjusted to the size of the insects a site tends to produce, a detail that shows up most clearly in measured webs rather than in the general impression.

## The long hunt for a synthetic match {#synthetic}

Given those numbers, it is no surprise that laboratories have spent decades trying to copy the material away from the spider. The results are a lesson in how far engineering still has to go. Spidroin genes have been moved into bacteria, into yeast - and famously, in the early 2000s, into goats engineered to produce the silk proteins in their milk, a project that made headlines before the fibres it produced ever competed with the real thing. What the engineered hosts have reliably delivered, in documented reports, is spider-silk-like protein, and synthetic fibres whose strength has steadily improved. What they have rarely matched is the combination. A synthetic thread may approach dragline silk's strength and fall short on stretch; another may stretch well and give way too early. The gap is the toughness - the pairing of the two - which remains hard to reproduce outside a spider. That an orb-weaver does it at body temperature, out of water and protein, with glands about the size of a rice grain, is the quiet part of the achievement.

For an animal barely heavier than a coin, the orb-weaver runs one of the most advanced materials operations in nature and one of the most precise building programmes in behaviour. The web is both at once: a physical object you can test in a laboratory, and a behavioural record you can measure. It takes the strongest thread an animal makes, and spends it on a trap it will eat and throw away - a design philosophy that says as much about the spider as any material measurement ever could.`,
  },

  ar: {
    title: "خيط العنكبوت مقابل الفولاذ: علم شبكات النسّاج المدوّر",
    slug: "spider-web-silk",
    imageAlt: "عنكبوت النسّاج المدوّر في مركز شبكته، وقطرات الندى على حلزون الاصطياد",
    excerpt:
      "خيط سحب نسّاج المدوّر أدقّ من شعرة، وهو غرامًا بغرام بقوة الفولاذ تقريبًا — ثم يتمدد كالمطاط. المادة، وسلوك بناء الشبكة خلفها، والبحث الطويل عن نسخة مخبرية.",
    seoTitle: "خيط العنكبوت أقوى من الفولاذ؟ علم الحرير",
    seoDescription:
      "حرير خيط السحب عند النسّاج المدوّر بقوة الفولاذ عالي الجودة بالوزن تقريبًا، ويتمدد كالمطاط. علم المادة وسلوك بناء الشبكة، موضحان بالتفصيل.",
    ogTitle: "أقوى خيط يصنعه أي حيوان",
    ogDescription:
      "قوي كالفولاذ بالوزن، متمطط كالمطاط: ممَّ يُصنع حرير خيط السحب، وكيف تُبنى الشبكة، ولماذا ما تزال النسخ المخبرية عاجزة عنه.",
    keywords: ["قوة حرير العنكبوت", "حرير العنكبوت مقابل الفولاذ", "شبكة العنكبوت المدوّر", "متانة خيط السحب", "حرير العنكبوت الاصطناعي"],
    keyTakeaways: [
      "خيط سحب النسّاج المدوّر بقوة الفولاذ عالي الجودة غرامًا بغرام تقريبًا، وقريب من الكيفلار — لأن الحرير أخف بكثير من الفولاذ.",
      "الخيط نفسه يتمدد كالمطاط قبل أن ينقطع، وهذه التركيبة — المتانة، الطاقة اللازمة لكسره — هي حيث يتفوق الحرير على الفولاذ والكيفلار.",
      "الحرير بروتين (سبايدرواينات) يُغزل من غدد بطنية عبر مغازل مقذوفة في حرارة الجسم، بعملية بلورية سائلة يصعب على المهندسين تقليدها.",
      "تُبنى الشبكة بتسلسل موثق — الإطار، ثم الأقطار، ثم الحلزون المؤقت، ثم حلزون الاصطياد اللاصق — والعنكبوت يهدي نفسه إلى حد كبير بالشعور والتوتر.",
      "كثير من النسّاجين الدائريين يأكلون شبكتهم ويعيدون تدوير البروتين، فتكلفة حرير ليلة تُسدد جزئيًا من طاقة الليلة السابقة.",
      "نُقلت جينات السبيدرواينات إلى بكتيريا وخميرة، وبشكل شهير إلى ماعز معدَّل جينيًا، لكن المقارنات المنشورة تظهر أليافًا اصطناعية نادرًا ما تطابق وصفة القوة مع التمدد كاملة.",
    ],
    faq: [
      {
        question: "هل حرير العنكبوت أقوى من الفولاذ فعلًا؟",
        answer:
          "بالمعنى الدقيق للقوة بالوزن، نعم: يتقاس خيط سحب النسّاج المدوّر في نطاق الجيغاباسكال، في منطقة الفولاذ عالي المقاومة تقريبًا، ولأن الحرير يُقرَّر بنحو نصف كثافة الفولاذ، فإن خيطًا متساويًا مع الفولاذ في الوزن يحمل حمولة أكبر. أما حين يُقاس بالمقطع العرضي لا بالوزن، فالكيفلار هو المقاربة الأدق. ثم يضيف الحرير التمدد — نحو ثلث طوله قبل الانقطاع — وهي خاصية مختلفة عن القوة.",
      },
      {
        question: "كيف يصنع العنكبوت شيئًا بهذه القوة؟",
        answer:
          "من محلول بروتيني، داخل بطنه. تخزّن الغدد سبايدرواينات مركزة، وبينما يُسحب السائل عبر قنوات متضيقة خارج المغازل المقذوفة، تطوي قصُّ الكيمياء وانعطافُها البروتيناتِ في بنية منتظمة: بلورات صغيرة مرتبطة بشبكة متمططة. لا حرارة ولا مذيبات قوية — العملية تجري في حرارة جسم العنكبوت، في الهواء الطلق.",
      },
      {
        question: "هل يبني النسّاج المدوّر شبكته من جديد كل يوم فعلًا؟",
        answer:
          "كثير من النسّاجين الدائريين يفكّون شبكاتهم ويبدلونها على دورة يومية أو شبه يومية، ولا يعيشون دائمًا في شبكة واحدة. وبدلًا من أن يتركوا الحرير القديم يأكلونه ويعيدون تدوير البروتين. السلوك موثّق عبر الأنواع، وهو أحد السبل التي يستطيع بها حيوانٌ مادتُه مكلفة فعلًا أن يواصل إعادة البناء.",
      },
      {
        question: "لماذا لم يصنع أحد حرير عنكبوت اصطناعيًا مثاليًا؟",
        answer:
          "نُقلت جينات السبيدرواينات إلى بكتيريا وخميرة وحتى ماعز مُعدَّل جينيًا لإنتاج البروتينات في حليبها. وسحب تلك البروتينات إلى ألياف أنتج خيوطًا تحسنت قوتها بالتدريج، لكن المقارنات المنشورة تظهر باستمرار أن الألياف الاصطناعية تتخلف في واحدة على الأقل من الخاصيتين المطلوبتين — كثير منها يقترب من القوة لكنه يتمدد أقل، أو يتمدد جيدًا وينقطع باكرًا. مطابقة المتانة، أي الحزمة المجتمعة، هي الجزء الصعب.",
      },
    ],
    markdown: `امشِ في أي حديقة في أواخر الصيف، وستمر غالبًا بأحد أقوى المواد التي صنعها أي حيوان على الإطلاق، معلقًا على نحو عابر بين سياج وشجيرة ورد. خيط سحب عنكبوت النسّاج المدوّر — الخيط الذي ينسدل منه ويعلق به، والعمود الفقري للشبكة — أدقّ من شعرة إنسان. ومع ذلك تضع قياساتٌ تكررت عبر عقود في مهنة اختبار المواد هذا الخيط، غرامًا بغرام، في مستوى الفولاذ عالي الجودة، وقريبًا من الكيفلار حين تُقارَن الأوزان. فعند المساواة في الوزن، يُستشهد غالبًا بأنه أقوى من الفولاذ بنحو خمس مرات.

والأكثر إدهاشًا هو النصف الثاني من الوصفة. فالخيط نفسه الذي يكفي لأن يحمل وزن عنكبوت يتمدد مثل المطاط قبل أن ينقطع. المواد القوية عادة صلبة جامدة، والمواد المتمططة عادة ضعيفة. لكن خيط السحب يفعل الأمرين معًا، وهذه التركيبة — المتانة رسميًا، أي الطاقة اللازمة لكسرِه — هي ما يبرز حتى على القوة وحدها. ولهذا قضى حرير النسّاج المدوّر قسما كبيرا من قرن في أدبيات المواد، ولهذا وجد العنكبوت الذي يغزله نفسه طرفًا في نقاشات تمتد من السترات الواقية إلى خيوط الجراحة.

## أقوى من الفولاذ بالوزن {#strength}

المقارنة بالفولاذ تحتاج إلى تحفظاتها، والتحفظات تجعل الدليل أقوى لا أضعف. فمقاومة الشد مقياس للقوة على وحدة مساحة المقطع: اسحب خيطًا حتى ينقطع وسجّل أقصى إجهاد احتمله. تقع القياسات المنشورة لخيط سحب النسّاج المدوّر في نطاق الجيغاباسكال — في المنطقة نفسها تقريبًا لسبائك الفولاذ عالية المقاومة، وقريبة من الكيفلار حين تُقاس بالطريقة نفسها. لكن الفولاذ والكيفلار ثقيلان، والحرير ليس كذلك. ولأن كثافة خيط السحب تبلغ نحو نصف كثافة الفولاذ، فإن خيط حرير وخيط فولاذ متساويين في الوزن يختلفان كثيرًا في السمك، والحرير يحمل حمولة أكبر بالنسبة لكتلته. وعلى هذا الأساس تضع القياسات نفسها خيط السحب متقدمًا على الفولاذ عالي الجودة، وهو السبيل الذي يعبر منه القول "أقوى من الفولاذ" تدقيقَ النظر، شرط أن يظل قيد "بالوزن" حاضرًا.

أما قابلية التمدد فجزء لا تستطيع المواد المصنَّعة تقليده بسهولة. قبل أن ينقطع خيط السحب يمكن تمديده عادةً بمقدار ثلث طوله، وشبكة الاصطياد — الجزء الداخلي اللاصق من الشبكة — تتمدد أكثر بكثير، فتدخل المنطقة التي يشغلها المطاط. هاتان الخاصيتان في خيط واحد هما توقيع الحرير. حين تُرسم الطاقة اللازمة لكسر مادة، أي المساحة تحت منحنى الإجهاد-الاستطالة، يخرج خيط سحب النسّاج المدوّر متقدمًا بفارق كبير على الفولاذ وفوق الكيفلار في المقارنات المنشورة. القوة وحدها تعطيك خاصية واحدة؛ المتانة تعطيك تصميمًا. والشبكة تحتاج الأمرين معًا، لأن الشبكة ليست حبلًا يعلّق وزنًا واحدًا مرة واحدة. إنها مصيدة يجب أن تمتص اصطدام حشرة طائرة، وأن تمسكها وهي تنتفض، وأن تفعل ذلك مرة أخرى في الليلة التالية.

## خيط بروتيني يُغزل في الهواء الطلق {#spidroins}

الحرير بروتين، والنسّاج المدوّر يصنعه في غدد داخل بطنه، بعيدًا عن أي فرن. يأتي خيط السحب من زوج من الغدد الأمبولية الكبرى، وما تنتجه محلول مائي مركّز من السبيدرواينات — بروتينات طويلة متكررة يحدد تسلسلها سلوكَ الخيط النهائي. الخدعة أن المحلول يغادر جسم العنكبوت وهو مهيأ أصلًا للتجميع. فبينما يُسحب السائل عبر قنوات متضيقة خارج المغازل المقذوفة، تلك الأنابيب الصغيرة على البطن، فإن القصّ وتحولًا في الكيمياء يجذبان البروتينات إلى بنية منتظمة، ويربطانها في بلورات دقيقة مغموسة في شبكة قابلة للتمدد. يصف الباحثون نظام المغازل المقذوفة نموذجًا للغزل البلوري السائل، وهي عملية تتطلب في الهندسة عادةً حرارة عالية ومذيبات قوية؛ والسبيدر يقوم بها في حرارة جسمه، في الهواء الطلق، خلال ثوانٍ من بداية جديدة. الخيط الذي يخرج ليس مادة واحدة بل مركبًا مرتبًا على مقياس جزيئي — صلبًا حيث يجب أن يكون صلبًا، ومرنًا حيث يجب أن يكون مرنًا، بنِسَب يقررها الغدُّ الذي أنتجه. فالنسّاج المدوّر لا يغزل حريرًا واحدًا. إنه يغزل أنواعًا عدة، من غدد مخصصة، ويوزعها في أجزاء مختلفة من الشبكة لمهام مختلفة.

## بناء العجلة، شدًّا تلو الآخر {#webbing}

الشبكة نفسها هي الاختبار الحقيقي للحرير، وبناؤها سلوك موثّق مثلما أن المادة مقيسة. النسّاج المدوّر لا يرسم تحفة مرتجلة؛ إنه يمر بسلسلة خطوات. أولًا الإطار — خيوط بين نقاط ارتكاز، تعبر المسافة بين غصن وغصن. ثم الأقطار، الأضلاع الممتدة من المركز إلى الخارج كأضلاع المظلة. ثم حلزون مؤقت، يمشي به حلقات متسعة، وأخيرًا حلزون الاصطياد، يوضع من الخارج إلى الداخل، لاصقًا وكثيفًا، مثبتًا عند كل تقاطع. استُخلصت هذه السلسلة في دراسات سلوكية كلاسيكية أُجريت فيها العنكبوتاتُ روتينَها على إطارات في المختبر وصُوّرت ترتيبات الأحداث، وهي متكررة بشكل لافت: الخطوات نفسها، واتجاه السير نفسه، ليلة بعد ليلة.

وما يجعل السلسلة قابلة للتكيف لا آلية عمياء هو أن العنكبوت يهدي نفسه بالشعور إلى حد كبير. فالخيط المشدود ثم المرسَل يخبر العنكبوت بشدّه، والخيط الملموس يخبره هل الشبكة ثابتة. أظهر الباحثون أن العنكبوت يفحص البنية أثناء البناء، ويصحّح ويعيد شدّ أقسام كاملة، وأن التدخل في إحدى قوائمه — أو في وزنه، أو في حالته من الجوع — يغيّر الشبكة الناتجة تغييرًا موثقًا. القراءة الحسية دقيقة بما يكفي ليبني النوع نفسه شبكة يمكن التعرف عليها، وقراءة الفرد الواحد دقيقة بما يكفي لتكون شبكته مختلفة قليلًا بشكل يمكن تمييزه عن شبكة جاره. الشبكة، بعبارة أخرى، سلوك يمكن أن تعلّق عليه مسطرة: متكرر، وقابل للقياس، وقابل للاستجابة.

## شبكة يأكلها العنكبوت {#recycling}

إعادة الاستخدام هي الجانب المقتصد في التصميم. مصيدة منسوجة من بروتين استثمار دائم، والنسّاج المدوّر يحصّل عليه. كثير من الأنواع تفكك شبكتها في نهاية عمرها العملي — غالبًا مع الفجر، أو قبل إعادة البناء مساءً — وتأكل الحرير القديم بدلًا من أن تتركه. البروتين الذي دخل في الخيط يتحلل ويُستعاد، فيصبح شبكة الأمس مادة خام لليلة اليوم، وتسدد طاقة البناء التالي جزئيًا من طاقة البناء السابق. وهذه العادة المقتصدة جزء من سبب قدرة النسّاج على إعادة البناء مرارًا: فما بدا نفاية حين قُصّ هو عند العنكبوت وجبة في صيغة مفيدة. السلوك موثّق عبر الأنواع، واقتصادياته مهمة، لأن الحرير يتطلب طاقة حقيقية لإنتاجه، وأكل الشبكة القديمة وسيلة لإبقاء تلك الكلفة تحت السيطرة.

## شبكات تتغير مع الجوع وقائمة الطعام {#geometry}

الشبكة التي تتبع تسلسلًا ثابتًا مضبوطة أيضًا بالظروف، وهذا الضبط قيس. يضبط النسّاج المدوّر حجم منطقة الاصطياد، والمسافة بين لفّات حلزون الاصطياد، وكمية الحرير المخصصة للشبكة بحسب جوعه وما يعرضه الموقع من فريسة. العنكبوت الشبعان يبني عادة شبكة أصغر وأرخص؛ والجائع يبني شبكة أوسع، ويستثمر حريرًا أكثر لجعلها فعالة. وتصف دراسات استثمار الشبكة الويب بأنه قرار صيد يُتخذ بالحرير — ينصب العنكبوت مصيدته لتلائم حالته وتوقعاته عن ليلته القادمة. وحتى تباعد لفّات الحلزون اللاصق ليس عشوائيًا: إنه مضبوط على حجم الحشرات التي يميل الموقع إلى إنتاجها، وهي تفصيلة تظهر أوضح في الشبكات المقيسة لا في الانطباع العام.

## البحث الطويل عن نسخة مخبرية مطابقة {#synthetic}

بالنظر إلى هذه الأرقام، لا عجب أن المختبرات قضت عقودًا تحاول نسخ المادة بعيدًا عن العنكبوت. النتائج درس في المدى الذي ما يزال أمام الهندسة. فجينات السبيدرواينات نُقلت إلى بكتيريا، وإلى خميرة — وبشكل شهير، في أوائل الألفينيات، إلى ماعز مُعدَّل جينيًا لإنتاج بروتينات الحرير في حليبها، وهو مشروع صنع عناوين الصحف قبل أن تزاحم أليافه الحريرَ الحقيقي. ما سلَّمته الكائنات المعدَّلة جينيًا بثبات، في تقارير موثقة، بروتين شبيه بحرير العنكبوت، وألياف اصطناعية تحسنت قوتها تدريجيًا. وما نادرًا ما طابقته هو التركيبة. فالخيط الاصطناعي قد يقترب من قوة خيط السحب ويقصّر في التمدد؛ وآخر قد يتمدد جيدًا وينقطع مبكرًا. الفجوة هي المتانة — الاقتران بين الخاصيتين — التي ما تزال صعبة التكرار خارج العنكبوت. وأن يقوم بها النسّاج المدوّر في حرارة جسمه، من ماء وبروتين، بغدد في حجم حبة أرز تقريبًا، هو الجزء الهادئ من الإنجاز.

حيوان لا يكاد يزيد وزنه على قطعة نقد يملك أحد أكثر عمليات المواد تقدمًا في الطبيعة، وأحد أدق برامج البناء في السلوك. الشبكة هي الاثنان معًا: جسم مادي يمكن اختباره في المختبر، وسجل سلوكي يمكن قياسه. يملك أقوى خيط يصنعه أي حيوان، وينفقه على مصيدة سيلتهمها ويرميها — فلسفة تصميم تقول عن العنكبوت ما لا يقوله أي قياس للمادة.`,
  },
};