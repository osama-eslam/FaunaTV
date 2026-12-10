/**
 * Would cockroaches survive a nuclear blast?
 *
 * SOURCING NOTE: the radiation tolerance is real but must be hedged. Wharton &
 * Wharton (1959, Radiation Research) produced controlled lethal-dose data for
 * the American cockroach; the human acute LD50/60 band (roughly 4-5 Gy without
 * medical care) is standard radiobiology. The "6-15x the human figure" summary
 * and the "tens of thousands of rad in some studies" range deliberately leave
 * room for the spread across species and methods. The cell-division explanation
 * is the widely cited mechanism; efficient repair and small body size are
 * secondary contributors. Comparative insect figures (Drosophila tens of
 * thousands of rad, braconid wasps ~two hundred thousand rad) keep cockroaches
 * in proportion. The myth's origin is presented as casual Cold War-era
 * commentary rather than a documented single source. MythBusters (2003) is a
 * television experiment, cited as popular evidence only.
 */

export default {
  key: "cockroach-nuclear-myth",
  publishedAt: "2026-11-11",
  category: "behaviour",
  tags: ["wildlife-myths", "field-research", "social-structure"],
  imageQueries: [
    "cockroach",
    "Periplaneta americana",
    "cockroach closeup"
  ],

  sources: [
    { title: "Wharton, D.R.A. & Wharton, M.L. (1959) - 'The effect of radiation on the longevity of the cockroach, Periplaneta americana', Radiation Research 11(4)", publisher: "Radiation Research Society / peer-reviewed radiobiology journal", note: "Controlled laboratory measurements of lethal and sublethal radiation doses for the American cockroach - the mid-century data the several-thousands-of-rad range and the 6-15x human comparison draw on." },
    { title: "Hall, E.J. & Giaccia, A.J., 'Radiobiology for the Radiologist'", publisher: "Wolters Kluwer / Lippincott Williams & Wilkins", note: "Standard radiobiology textbook source for the human acute whole-body lethal-dose band (~4-5 Gy, 400-500 rem, without medical care) and for the principle that ionising radiation is most lethal to actively dividing cell populations such as gut lining, bone marrow and immune tissue." },
    { title: "Mid-century comparative studies of insect radiosensitivity (Drosophila genetics and Hymenoptera radiation work)", publisher: "peer-reviewed radiation-biology literature", note: "Source for the comparative perspective that many insects exceed cockroach figures - fruit flies reported at tens of thousands of rad and some parasitic wasps on the order of two hundred thousand rad - which keeps the cockroach in proportion." },
    { title: "MythBusters (Discovery Channel, 2003) - radiation segment on cockroaches", publisher: "Beyond Productions / Discovery Channel", note: "Television experiment exposing cockroach cohorts to escalating acute doses; reached the same conclusion as the laboratory literature - lethal doses for cockroaches clearly exist - cited here as popular evidence, not a formal study." },
    { title: "National Research Council radiation-exposure fact sheets (acute radiation syndrome dose bands)", publisher: "U.S. National Academy of Sciences", note: "Benchmark public-facing figures for human acute radiation exposure thresholds, used to keep the human comparison hedged and consistent with conventional radiobiology." },
  ],

  en: {
    title: "Would Cockroaches Really Survive a Nuclear Blast?",
    slug: "cockroach-nuclear-myth",
    imageAlt: "An American cockroach standing on rubble, antennae raised, in harsh light",
    excerpt:
      "Cockroaches really are more radiation-tolerant than people - measured lethal doses run several times higher. But the nuclear-war legend overshoots the evidence: blast heat, shock and fallout would kill them too, and the science never said otherwise.",
    seoTitle: "Would Cockroaches Survive a Nuclear Blast? The Science",
    seoDescription:
      "Cockroaches tolerate several times the radiation that kills a human, but the nuclear-war legend overshoots the evidence. Measured doses and the biology explained.",
    ogTitle: "The Cockroach Nuclear Myth, Honestly Measured",
    ogDescription:
      "Cockroaches tolerate radiation better than we do - by real, measured margins. The claim that they would survive nuclear war is another matter.",
    keywords: [
      "would cockroaches survive a nuclear blast",
      "cockroach radiation tolerance",
      "roaches survive nuclear war",
      "cockroach lethal radiation dose",
      "insect radiation resistance",
    ],
    keyTakeaways: [
      "Cockroaches are documented as unusually radiation-tolerant: measured lethal doses for them are generally quoted at roughly six to fifteen times the figure that kills an unassisted human.",
      "The leading biological explanation is cell division: ionising radiation is most lethal to actively dividing cells, and cockroach tissues divide slowly, buying time for repair.",
      "The tolerance is real but finite - experimental exposures exist that kill a large share of a cockroach population within weeks.",
      "The 'survive nuclear war' claim was never a research finding; it traces to casual 1950s-60s commentary and was inflated by trivia.",
      "A nuclear blast adds heat, blast pressure and long-lived fallout, which a laboratory dose of radiation does not capture - none of them is resisted by radio-tolerance alone.",
      "Cockroaches are tougher than humans against ionising radiation but not the most resistant organisms, and they are certainly not blast-proof.",
    ],
    faq: [
      {
        question: "Could cockroaches really survive a nuclear blast?",
        answer:
          "Not the way the legend is written. Their radio-tolerance is real and measured - lethal doses for them are typically quoted at several times the human figure - but a blast delivers heat, shock and fallout that no radiation dose summarises, and laboratory exposures that kill most of a cockroach cohort exist. They would do better than most people in a radiation-heavy environment. They would not stroll through ground zero.",
      },
      {
        question: "How much radiation can a cockroach actually take?",
        answer:
          "Hedged figures, because the studies differ. Human acute lethal doses are estimated around four to five gray - four hundred to five hundred rem - without medical care, while cockroach lethal doses from controlled studies are generally quoted in the several-thousands-of-rad band, with individual studies and species stretching far higher. Roughly six to fifteen times the human figure is a defensible summary.",
      },
      {
        question: "Why are cockroaches tougher against radiation than humans?",
        answer:
          "Mostly because of cell division. Ionising radiation is most deadly to cells about to divide, and the tissues that fail first in humans - gut lining, bone marrow, immune cells - divide constantly. Cockroach adult tissues divide slowly and spend long periods resting, which gives DNA repair longer to act before the damage is locked in at division. Efficient repair machinery and a small body also help.",
      },
      {
        question: "Did any scientist ever say cockroaches would survive nuclear war?",
        answer:
          "No. The claim traces to casual Cold War-era commentary in the 1950s and 1960s built on real measurements of insect radio-tolerance, then trivia books inflated it. No radiobiology paper concluded that cockroaches would inherit a post-war Earth, and authors who quote the claim today hedge it heavily.",
      },
    ],
    markdown: `Few animal claims travel as confidently as the one about cockroaches and nuclear war. It appears in trivia books, in pub arguments and on survival forums, usually as a single triumphant sentence: if humanity ever detonated its arsenals, the cockroach would walk out of the ruins. That sentence has a real scientific seed. Cockroaches are genuinely documented as unusually tolerant of ionising radiation - measurably, sometimes by an order of magnitude, more than a human body can accept. The trouble is that almost everything else in the legend has outgrown the evidence. A nuclear blast is not a laboratory radiation source, and the distance from "tougher than we are against radiation" to "sits calmly through the end of the world" is enormous. Below, the two are kept apart: the measured doses and the cell-level reason they cope, then where the claim came from and why a real blast outruns every laboratory number.

## The claim, and where it started {#origin}

The idea is not recent. It hardened during the early Cold War, when radiation biology was a young field, the question of what would survive a major nuclear exchange was genuine, and confident guesses travelled faster than peer review. Mid-century researchers had begun measuring radio-tolerance across insects, and the cockroach's numbers came back high enough to feed a simple conclusion: here is an animal built to outlast our worst weapons.

Nothing in that line of work was about nuclear war. It was radiobiology - dosages, survival curves, species comparisons - and the step from a laboratory curve to a prophecy of the post-war world happened outside the journals, in casual commentary of the nineteen-fifties and sixties. By the time trivia books of later decades picked it up, the claim had shed its qualifiers entirely: "radiation-tolerant in controlled doses" had become "survives anything." No radiobiologist ever published a paper concluding that cockroaches would inherit the Earth. The legend was assembled from genuine measurements and inflated in transit.

## What the measured doses actually say {#doses}

Radiobiology scores tolerance as a lethal dose - the exposure that kills a stated fraction of a population within a stated time. For an unassisted human exposed over the whole body at once, the dose that kills roughly half of those exposed within sixty days is estimated at around four to five gray - four hundred to five hundred rem - depending on the assumptions behind the estimate. The exact number is arguable either way, but the order of magnitude is stable.

Cockroaches sit far above that. Controlled laboratory work from the late 1950s onward placed lethal doses for the American cockroach in the several-thousands-of-rad band, and species, strains and methods push the figure higher in individual studies - some published values reach far up into the tens of thousands of rad. The hedged summary is that measured cockroach lethal doses are usually quoted at roughly six to fifteen times the human figure, with a great deal of spread around that middle. The more dramatic numbers that circulate in the legend's favour come from particular studies, particular stages of the animal, or extrapolation, and they are not what the experiments average out to.

The wider comparison keeps the cockroach in proportion. Among insects it is not the record holder: fruit flies have long been reported to survive in experiments at tens of thousands of rad, and some small parasitic wasps were measured with lethal doses on the order of a couple of hundred thousand rad - doses far closer to the extreme end of the radiation-resistance spectrum. The cockroach is tougher than we are, but the title of the most radiation-proof creature on Earth was never theirs.

## The biology that buys them time {#cell-division}

The mechanism usually quoted is partly right, and it explains both the tolerance and its limits. Ionising radiation breaks DNA inside living cells, and the breakage is most dangerous when a cell is about to divide: a cell that has to share broken chromosomes between two daughters tends to die, or to produce defective descendants. The tissues that replace themselves constantly - the lining of the gut, the bone marrow, the immune system - are therefore the first casualties of acute exposure, and in mammals their failure is what kills. A human runs a rapid cell-division programme through these tissues every day, which is why the human lethal window sits so low.

The cockroach slows that programme to a crawl. Much of its adult tissue spends long periods resting, cell division is comparatively infrequent, and a gut lining that turns over slowly does not present the same lethal target in the first days after exposure. The radiation is still scoring DNA damage throughout the body; it is that the cells have been given longer to repair it before they divide, and the dock where that damage would translate into early death is moving slowly. Efficient repair machinery and a small body, which spreads a dose across less tissue, also help. All of it is real, and none of it is infinite: push the acute dose high enough, or repeat the exposure so that damage outruns repair, and laboratories record lethal effects in cockroaches as they do anywhere else. The tolerance is a delay bought by slow division - a long delay, but a delay.

## Why a blast outguns the laboratory {#blast}

The missing step is the assumption that a nuclear explosion and a radiation source are the same thing. They are not. A detonation releases a flash of gamma and neutron radiation, but it also releases an intense thermal pulse and a shock wave, and the cockroach's laboratory numbers say nothing about either. On open ground, a thimble-sized body experiences the fireball's heat at a scale no radiation dose captures, and blast overpressure crushes by a mechanism that physics, not biology, decides. Barriers matter - soil, rubble, walls, being underground - and the sheltered would fare better than the exposed, but that argument applies to every animal, cockroach or not.

Then there is fallout. The prompt dose is only the first chapter; the long-lived radioactive material that settles after the blast delivers exposure for years, and any organism that must keep foraging, repairing and reproducing inside a contaminated landscape has to tolerate an accumulating dose rather than a single tidy one. Cockroaches carry that burden better than people can. But the legend's overreach is also measurable. Experimental exposures exist - acute laboratory doses in the tens of thousands of rad and beyond - that kill a large share of a cockroach population within weeks, and the deceptively simple conclusion of a 2003 television experiment was the same: escalate the dose far enough, and cockroaches die like anything else, just later and at higher numbers.

## The honest verdict {#verdict}

The honest sentence should say something like this: cockroaches are documented to tolerate ionising radiation at doses several times - often an order of magnitude - above what kills an unassisted human, and their slow cell division and efficient repair go a long way toward explaining it. That is a genuine, measurable biological fact, and it earned the cockroach its place as a Cold War emblem of endurance. What the measurements never supported is the prophecy. The blast of a nuclear weapon delivers heat, pressure and persistent fallout that no radiation dose can summarise; measured lethal doses for cockroaches clearly exist; and a long list of other organisms - many insects, and most soil microbes among them - are more resistant still or better shielded. The cockroach is tougher than most of us. It was never, on the science, indestructible.`,
  },

  ar: {
    title: "هل ينجو الصرصور فعلًا من انفجار نووي؟",
    slug: "cockroach-nuclear-myth",
    imageAlt: "صرصور أمريكي واقف على ركام، قرونا مرفوعة، في ضوء قاسٍ",
    excerpt:
      "الصرصور أكثر احتمالًا للإشعاع من الإنسان فعلًا — جرعاته المميتة المقيسة أعلى بأضعاف. لكن أسطورة النجاة النووية تتجاوز الأدلة: حرارة الانفجار وصدمته ومتساقطه ستقتل الصراصير أيضًا، والعلم لم يقل غير ذلك.",
    seoTitle: "هل ينجو الصرصور من انفجار نووي؟ العلم يقول",
    seoDescription:
      "يتحمل الصرصور أضعاف الإشعاع الذي يقتل الإنسان، لكن أسطورة النجاة النووية تبالغ في الأدلة. الجرعات المقيسة والبيولوجيا موضحتان.",
    ogTitle: "أسطورة الصرصور النووية، بالقياس الصادق",
    ogDescription:
      "يتحمل الصرصور الإشعاع أفضل منا — بهامش حقيقي مقيس. أما مقولة إنه سيبقى بعد حرب نووية فأمر آخر.",
    keywords: [
      "هل ينجو الصرصور من انفجار نووي",
      "تحمل الصرصور للإشعاع",
      "الصراصير والحرب النووية",
      "الجرعة الإشعاعية المميتة للصرصور",
      "مقاومة الحشرات للإشعاع",
    ],
    keyTakeaways: [
      "الصرصور موثّق على أنه متحمل للإشعاع بشكل غير عادي: جرعاته المميتة المقيسة تُذكر عادةً بنحو ستة إلى خمسة عشر ضعفًا للرقم الذي يقتل إنسانًا غير معالَج.",
      "التفسير البيولوجي الأبرز هو انقسام الخلايا: الإشعاع المؤيّن أشد فتكًا بالخلايا المنقسمة بنشاط، وأنسجة الصرصور تنقسم ببطء، فيكسب ذلك وقتًا للإصلاح.",
      "التحمل حقيقي لكنه محدود — توجد تعرضات تجريبية تقتل حصة كبيرة من مجتمع صراصير خلال أسابيع.",
      "مقولة النجاة النووية لم تكن يومًا نتيجة بحث؛ فهي تعود إلى تعليقات عابرة في خمسينيات وستينيات القرن الماضي، ثم تضخمت عبر كتب الطرائف.",
      "الانفجار النووي يضيف حرارة وضغطًا ومتساقطًا طويل العمر لا تلتقطه جرعة إشعاع مخبرية، ولا يقاومها تحمل الإشعاع وحده.",
      "الصرصور أصلب من الإنسان في وجه الإشعاع المؤيّن، لكنه ليس أكثر الكائنات مقاومة، وهو بالتأكيد ليس محصَّنًا ضد الانفجار.",
    ],
    faq: [
      {
        question: "هل يستطيع الصرصور فعلًا النجاة من انفجار نووي؟",
        answer:
          "ليس كما تُكتب الأسطورة. تحمله الإشعاع حقيقي ومقيس — جرعاته المميتة تُذكر عادةً بأضعاف الرقم البشري — لكن الانفجار يوصّل حرارة وصدمة ومتساقطًا لا تلخصها أي جرعة إشعاع، وتوجد تعرضات مخبرية تقضي على معظم مجموعة صراصير. سيكون أفضل حالًا من معظم الناس في بيئة عالية الإشعاع. لكنه لن يتمشّى عند نقطة الصفر.",
      },
      {
        question: "كم مقدار الإشعاع الذي يتحمله الصرصور فعلًا؟",
        answer:
          "أرقام مقيَّدة التحفظ لأن الدراسات مختلفة. الجرعة المميتة الحادة للإنسان تُقدَّر بنحو أربعة إلى خمسة غراي — أربعمئة إلى خمسمئة ريم — بلا علاج، بينما تُذكر جرعات الصرصور المميتة من الدراسات المضبوطة عادةً في حيِّز آلاف الراد، مع دراسات وأنواع فردية ترفعها أعلى بكثير. نحو ستة إلى خمسة عشر ضعفًا للرقم البشري خلاصة قابلة للدفاع.",
      },
      {
        question: "لماذا الصرصور أصلب من الإنسان في وجه الإشعاع؟",
        answer:
          "بشكل رئيس بسبب انقسام الخلايا. الإشعاع المؤيّن أشد فتكًا بالخلايا الموشكة على الانقسام، والأنسجة التي تفشل أولًا عند الإنسان — بطانة الأمعاء ونخاع العظام والخلايا المناعية — تنقسم باستمرار. أما أنسجة الصرصور البالغ فتنقسم ببطء وتقضي مددًا طويلة ساكنة، ما يمنح إصلاح الحمض النووي مهلًا أطول قبل أن يُحتسم الضرر عند الانقسام. وتساعده أيضًا آليات إصلاح كفؤة وجسم صغير.",
      },
      {
        question: "هل قال عالمٌ يومًا إن الصراصير ستنجو من حرب نووية؟",
        answer:
          "لا. تعود المقولة إلى تعليقات عابرة في حقبة الحرب الباردة في خمسينيات وستينيات القرن الماضي، بُنيت على قياسات حقيقية لتحمل الحشرات للإشعاع، ثم ضخّمتها كتب الطرائف. ولم تخلص أي ورقة في علم الإشعاع إلى أن الصراصير سترث الأرض ما بعد الحرب، ومن يقتبس المقولة اليوم يقيّدها بشدة.",
      },
    ],
    markdown: `قليلٌ من المقولات عن الحيوانات تتنقل بثقة كمقولة الصراصير والحرب النووية. تظهر في كتب الطرائف، وفي نقاشات المقاهي ومنتديات النجاة، عادةً بجملة منتصرة واحدة: لو أُطلقت الترسانة النووية يومًا لخرج الصرصور من الأنقاض سالِمًا. ولتلك الجملة بذرة علمية حقيقية. فالصرصور موثّق فعلًا على أنه من الحيوانات المألوفة الأقل حساسية للإشعاع المؤيّن — أكثر احتمالًا منه، بمقدارٍ يُقاس ويبلغ أحيانًا رتبةَ عشرة أضعاف، مما يستطيع جسد الإنسان أن يتحمله. غير أن كل ما تبقّى في الأسطورة قد تجاوز الأدلة. فالانفجار النووي ليس جهازَ أشعةٍ في المختبر، والمسافة بين "أقوى منّا احتمالًا للإشعاع" وبين "يجلس بهدوء في نهاية العالم" شاسعة.

يفصل هذا المقال النسختين. أولًا البيولوجيا الحقيقية: الجرعات المقيسة، والمقارنة بالإنسان، والسبب الخلوي الذي يجعل الصرصور يصمد كما يصمد. ثم الأسطورة: من أين جاءت المقولة فعلًا، ولماذا يتجاوز الانفجار كل ما تستطيع مقاومةُ الإشعاع أن تجيب عنه، ولماذا العنوان الصادق أقل إثارةً وأفضل تثبيتًا.

## المقولة، ومن أين جاءت {#origin}

الفكرة ليست حديثة. تبلورت في الرأي العام خلال سنوات الحرب الباردة الأولى، حين كان علم الإشعاع فتًّيًا، وكان السؤال عن ما سيبقى على قيد الحياة بعد تبادل نووي كبير سؤالًا حقيقيًا، وكانت التخمينات الواثقة تنتقل أسرع من مراجعة النظراء. بدأ باحثو منتصف القرن يقيسون تحمل الإشعاع عبر الحشرات، وعادت أرقام الصرصور مرتفعة بما يكفي لتغذية استنتاج بسيط: هذا حيوان صُنع ليعمر أطول من أسلحتنا الأسوأ.

لا شيء في ذلك المسار كان عن الحرب النووية. كان علمَ إشعاع — جرعات ومنحنيات بقاء ومقارنات أنواع — والانتقال من منحنى مخبري إلى نبوءة عن العالم ما بعد الحرب جرى خارج المجلات، في تعليقات عابرة من خمسينيات وستينيات القرن الماضي. وحين التقطتها كتب الطرائف في العقود التالية، كانت المقولة قد فقدت تحفظاتها كلها. صارت "يتحمل الإشعاع في جرعات مضبوطة" هي "ينجو من أي شيء". ولم ينشر أحدٌ في هذا العلم ورقةً خلصت إلى أن الصراصير سترث الأرض؛ والبحث عن مثل هذه الورقة هو نفسه جزء من القضية: الأسطورة جُمّعت من قياسات حقيقية، ثم تضخّمت في الطريق.

## ماذا تقول الجرعات المقيسة فعلًا {#doses}

يسجّل علم الإشعاع التحملَ بوصفه جرعةً مميتة — التعرض الذي يقتل نسبةً محددة من مجتمع خلال مدة محددة. فالإنسان غير المعالَج المعرّض على كامل جسمه دفعةً واحدة، الجرعة التي تقتل نحو نصف المعرّضين خلال نحو ستين يومًا تُقدَّر بنحو أربعة إلى خمسة غراي، وتُكتب عادةً بأربعمئة إلى خمسمئة ريم، بحسب الافتراضات التي تدخل في التقدير. تستطيع أن تجادل في الرقم الدقيق صعودًا أو هبوطًا، لكن رتبة المقدار مستقرة.

الصرصور يقف بأعلى من ذلك بكثير. العمل المخبري المضبوط العائد إلى أواخر خمسينيات القرن الماضي وضع الجرعات المميتة للصرصور الأمريكي في حيِّز آلاف الراد؛ وترفع الأنواعُ والسلالاتُ والمنهجياتُ هذا الرقم في دراسات فردية — إذ تبلغ بعض القيم المنشورة عشراتَ آلاف الراد. والخلاصة المتيقظة أن جرعات الصرصور المميتة تُذكر عادةً بما يقارب ستة إلى خمسة عشر ضعفًا لجرعة الإنسان، مع تشتت كبير حول هذا الوسط. والأرقام الضخمة المتداولة لصالح الأسطورة تأتي من دراسات بعينها أو أطوارٍ بعينها من الحيوان أو من الاستقراء، وهي ليست ما تتوسطه نصف قرن من تجارب فردية.

والمقارنة الأوسع تُبقي الصرصور في حجمه. فهو ليس صاحب الرقم القياسي بين الحشرات: ذباب الفاكهة موثّق منذ زمن على أنه ينجو في التجارب بعشرات آلاف الراد، وبعض الدبابير الطفيلية الصغيرة قيس لها جرعات مميتة برتبة مئتي ألف راد — جرعات أقرب بكثير إلى أقصى أطراف طيف مقاومة الإشعاع. الصرصور أصلب منّا. لكن لقبَ الكائن الأكثر تحصينًا ضد الإشعاع على الأرض لم يكن يومًا له.

## البيولوجيا التي تشتري له الوقت {#cell-division}

الآلية المذكورة عادةً صحيحة جزئيًا، وتستحق أن تُضبط بدقة، لأنها تفسّر التحمل وحدوده معًا. يكسر الإشعاع المؤيّن الحمضَ النووي داخل الخلايا الحية، ويكون الكسر أخطر ما يكون حين يوشك الخلية أن تنقسم: فالخلية التي تُجبر على اقتسام كروموسوماتِها المكسورة بين ابنتين تميل إلى الموت، أو إلى إنتاج ذرية معيبة. فالأنسجة التي تستبدل نفسها باستمرار — بطانة الأمعاء ونخاع العظام والجهاز المناعي — هي أول ضحايا التعرض الحاد، وفشلها هو ما يقتل لدى الثدييات. فالإنسان يدير برنامجَ انقسامٍ خلويٍّ سريعٍ عبر هذه الأنسجة كل يوم، ولهذا تقع نافذة جرعته المميتة في هذا المستوى المنخفض.

أما الصرصور فيبطئ البرنامجَ نفسه إلى حد الزحف. جزء كبير من أنسجة البالغ يقضي مددًا طويلة في حالة سكون، والانقسام الخلوي غير متواتر نسبيًا، وبطانةُ أمعاءَ تتبدل ببطءٍ لا تعرض الهدفَ المميتَ نفسه في الأيام الأولى بعد التعرض. الإشعاع ما يزال يوقّع ضررًا على الحمض النووي في الجسد كله؛ غير أن الخلايا تمهل أطول للإصلاح قبل أن تنقسم، ورصيفُ الترجم الذي تتحول عنده الإصابةُ إلى موتٍ مبكرٍ يتحرك ببطء. ويعطي الباحثون وزنًا أيضًا لآليات إصلاحٍ كفؤةٍ ولجسمٍ صغيرٍ يوزع الجرعة على أنسجة أقل. كل ذلك حقيقي، ولا شيء منه لا نهائي: ارفع الجرعة الحادة بما يكفي، أو كرر التعرض حتى يسبق الضررُ الإصلاحَ، وتُسجَّل آثارٌ مميتةٌ في الصراصير كما تُسجَّل في كل مكان آخر. فالتحمل تأجيلٌ اشتراه بطءُ الانقسام — تأجيلٌ طويل، لكنه تأجيل.

## لماذا يتجاوز الانفجار المختبر {#blast}

الخطوة الناقصة في الأسطورة هي الافتراض بأن الانفجارَ النووي ومصدرَ الإشعاع شيءٌ واحد. ليسا كذلك. فالتفجير يطلق ومضةَ أشعةِ غاما ونيوترونات، لكنه يطلق أيضًا نبضةً حراريةً شديدةً وموجةَ صدمة، وأرقامُ الصرصور المخبرية لا تقول شيئًا عن أيٍّ منهما. على الأرض المكشوفة، يتلقى جسدٌ بحجم الإبهام حرارةَ كرةِ النار على مقياسٍ لا تلتقطه أيُّ جرعة إشعاع، وتكسر موجةُ الصدمة بآليةٍ يقررها الفيزياء لا البيولوجيا. والحواجز مسألةٌ جدية — التربة والردم والجدران والبقاء تحت الأرض — والأكثرُ احتماءً ينجو أفضلَ من المكشوف، لكن هذا الاحتجاج ينطبق على كل حيوان وكل حشرة، ولا يحتاج أيٌّ منها إلى تحملِ الصرصور لكي يصنع النقطة.

ثم هناك المتساقط النووي. الجرعة اللحظية ليست سوى الفصل الأول؛ فالمادة المشعة طويلةُ العمر التي تستقر بعد الانفجار توزّع تعرضًا لسنوات، وأيُّ كائنٍ يضطر إلى مواصلة الافتراسِ والإصلاحِ والتكاثرِ داخل مشهدٍ ملوثٍ عليه أن يتحمل جرعةً متراكمة لا جرعةً واحدةً مرتبة. يحمل الصرصور ذلك العبء أفضل مما يستطيع الناس، وهذا هو الجزءُ الصادق في الأسطورة. لكن قفزتَها مقيَّسة أيضًا. توجد تعرضات تجريبية — جرعات مخبرية حادة بعشرات آلاف الراد وما بعدها — تقتل حصةً كبيرة من مجتمعِ صراصير خلال أسابيع، والاستنتاجُ البسيطُ الخادعُ لتجربةٍ تلفزيونيةٍ عام 2003 كان هو نفسه: ارفع الجرعة بما يكفي، وتموت الصراصيرُ كغيرها، متأخرةً فقط وعند أرقامٍ أعلى.

## الحكم الصادق {#verdict}

إذن ماذا ينبغي أن تقول الجملةُ فعلًا؟ شيئًا كهذا: الصرصور موثّق على أنه يتحمل الإشعاعَ المؤيّن بجرعاتٍ تبلغ أضغافًا — عادةً رتبةَ عشرة أضعاف — فوق ما يقتل إنسانًا غيرَ معالَج، وبطءُ انقسامِ خلاياه وكفاءةُ إصلاحِه يقطعان شوطًا طويلًا في تفسير ذلك. تلك حقيقةٌ بيولوجيةٌ حقيقيةٌ قابلةٌ للقياس، وربحت الصرصورَ مكانَه شعارًا للحرب الباردة على الصمود. لكن القياساتِ لم تدعم النبوءة يومًا. فتفجير سلاحٍ نوويٍّ يوصّل حرارةً وضغطًا ومتساقطًا دائمًا لا يلخصه أيُّ رقمِ إشعاع، والجرعاتُ المميتةُ المقيسةُ للصراصير واضحةُ الوجود، وقائمةٌ طويلةٌ من الكائنات الأخرى — كثيرٌ من الحشرات ومعظمُ جراثيمِ التربة بينها — أكثرُ مقاومةً بعد أو أفضلُ احتماءً. الصرصور أصلب من معظمنا. ولم يكن قط، على مقياس العلم، غيرَ القابل للكسر.`,
  },
};