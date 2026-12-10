/**
 * The Emperor Penguin's Antarctic Winter.
 *
 * SOURCING NOTE: strong. The physics of reduced heat loss in the emperor
 * penguin huddle rest on modelling work (Ancel et al. and associated
 * publications) and on direct field observation of the colony's slow rotational
 * drift. The fasting of males through incubation is well established from
 * colony studies at Pointe Géologie and elsewhere. Model-derived figures are
 * hedged because real huddle geometry and wind conditions vary.
 */

export default {
  key: "emperor-penguin-huddle",
  publishedAt: "2026-11-20",
  category: "behaviour",
  tags: ["birds", "arctic", "social-structure", "field-research"],
  imageQueries: [
    "Aptenodytes forsteri colony",
    "emperor penguin"
  ],

  sources: [
    { title: "Ancel, A., Visser, H., Handrich, Y., Masman, D. & Le Maho, Y. (1997) — 'Energy saving in huddling penguins', Nature 385", publisher: "Nature", note: "Key quantitative work showing how huddling dramatically reduces the metabolic cost of thermoregulation." },
    { title: "Le Maho, Y. — Long-term Emperor Penguin studies at Pointe Géologie, Adélie Land", publisher: "CNRS / French Polar Institute (IPEV)", note: "Decades of colony observation documenting winter breeding, male fasting and huddle dynamics." },
    { title: "Kooyman, G.L. (1993) — 'Breeding behaviors of emperor penguins', The Auk 110", publisher: "American Ornithological Society", note: "Accounts of the rotation of penguins from the warm centre of the huddle toward the exposed periphery." },
    { title: "Williams, T.D. (1995) — The Penguins", publisher: "Oxford University Press", note: "Reference synthesis on penguin physiology, insulation and breeding biology." },
  ],

  en: {
    title: "The Emperor Penguin's Antarctic Winter: How a Bird Survives −60°C",
    slug: "emperor-penguin-huddle",
    imageAlt: "Emperor penguins packed tightly together on Antarctic sea ice, feathers pressed against each other against the cold",
    excerpt:
      "The emperor penguin is the only animal that breeds on the open Antarctic sea ice in the depths of winter. It survives because it huddles — and the physics of that tight crowd is the whole story.",
    seoTitle: "How Emperor Penguins Survive −60°C: The Huddle Explained",
    seoDescription:
      "Emperor penguins breed on sea ice in the Antarctic winter. How the huddle cuts heat loss, how birds rotate from centre to edge, and the physiology behind the feat.",
    ogTitle: "The Emperor Penguin's Antarctic Winter",
    ogDescription:
      "The only bird that breeds on open sea ice in the Antarctic winter, kept alive by a physics lesson called a huddle.",
    keywords: [
      "emperor penguin huddle",
      "how emperor penguins survive winter",
      "emperor penguin breeding sea ice",
      "heat loss penguin huddle",
      "male emperor penguin fasting",
    ],
    keyTakeaways: [
      "Emperor penguins breed on open sea ice in the dark Antarctic winter, the only bird to do so — a timing that trades harsh conditions for safety from predators.",
      "Huddling behind another bird roughly halves the heat a penguin would otherwise lose; model-derived savings range around 50 percent depending on wind and geometry.",
      "Penguins at the warm centre of the huddle gradually rotate outward toward the exposed edge, so no bird monopolises the warmth for long.",
      "Males fast through the entire incubation period, surviving on stored fat alone — in the worst cases around 115 days — before the female returns with food.",
      "Insulation pairs layered, interlocking feathers and dense waterproof down with a thick subcutaneous fat layer, though feather loss or wetting is lethal.",
      "The huddle is energetically critical: without it, the metabolic cost of staying warm at −60°C far exceeds what a fasting bird can afford.",
    ],
    faq: [
      {
        question: "How much heat does huddling save an emperor penguin?",
        answer:
          "A lot. Modelling work has estimated that a penguin packing into the huddle can reduce its rate of heat loss by up to roughly half — the exact figure varies with wind speed, the number of birds and position in the group, so it is best given as a range rather than a single number. Cutting heat loss by that much is the difference between coping on stored fat and burning it dangerously fast.",
      },
      {
        question: "Why do emperor penguins breed in winter at all?",
        answer:
          "Timing is the safety strategy. Breeding on late-winter sea ice means the chick develops, fledges and learns to swim in the spring and summer, when food is most available. The huge seasonal growth in the ice also keeps incubating adults well away from the open water where leopard seals hunt.",
      },
      {
        question: "How long do male emperor penguins fast?",
        answer:
          "The male fasts through the whole incubation shift while the female is away at sea feeding — in most colonies roughly 64 days, but the total fast, counting the period before breeding begins, can stretch to around 115 days. He loses a large fraction of his body mass and lives entirely off stored fat.",
      },
      {
        question: "Do all the penguins in a huddle stay in the warm middle?",
        answer:
          "No, and the constantly rotating structure is what makes it fair. Penguins on the warm, sheltered interior gradually move outward across the huddle to the colder exposed edge, which then loosens and re-forms. No single bird stays at the core indefinitely, and the whole colony slowly drifts in this way.",
      },
    ],
    markdown: `The coldest place on Earth, in the darkest month of its year, is occupied. Not tolerated and endured at the margins, but actively chosen and occupied: a breeding colony of over a hundred thousand emperor penguins standing on the frozen surface of the sea, each male balanced on a single egg.

Few facts in biology resist belief as hard as this one. The emperor is the only animal — bird or mammal — that regularly breeds on the open Antarctic sea ice during the winter. And the trick that makes it possible is not heroic endurance but crowd dynamics: the physics of a huddle.

## Why breed in the worst month of the year {#winter-breeding}

The choice of timing looks insane until you see the payoff.

Emperor penguins breed in winter because their entire annual cycle is built around a brief summer at the south. Laying late in the Antarctic autumn means the egg hatches as the cold eases, and the chick grows, fledges and learns to swim through the spring and summer, when the sea nearest the colony teems with food.

Winter breeding is also a predator strategy. Leopard seals patrol open water and hunt near the ice edge, and they take penguins readily. By breeding far out on the late-winter pack ice — ice that barely existed a few months earlier — the colony places itself at the maximum possible distance from those hunters.

The cost is that the adults must endure a winter that reaches far below −50°C, with the wind driving that lower still and darkness that lasts for months. That is where the huddle comes in.

## The physics of a crowd {#huddle-physics}

A penguin standing alone in the Antarctic night loses heat from its entire body surface. Heat transfer by radiation, convection and conduction is enormous, and replacing it demands staggering amounts of energy.

Huddling works by a simple geometry. Packed shoulder to shoulder, each bird reduces the surface area it exposes to the cold air, because every bird it touches is a neighbour as warm as it is. Only the birds on the outer edge of the mass face the full blast of the wind and sky.

Modelling work on huddling emperor penguins estimates the saving as large but variable. Depending on wind speed, the density of packing and a bird's position, a huddled penguin is calculated to cut its heat loss by roughly half — figures in the published models cluster in a range around a 50 percent reduction, moving up or down with conditions. It is impossible to name one exact number, because a real huddle is a shifting, irregular thing; what is beyond dispute is that the saving is the margin between survival and metabolic collapse.

Cutting heat loss in half is not a comfort issue. It decides whether a fasting bird can balance its energy budget at all.

## The rotation {#rotation}

If the centre of the huddle is substantially warmer than the outside, the obvious question follows: why does anyone ever leave?

The answer is that they do not choose to — the structure itself is in constant, slow motion.

Penguins on the warm, sheltered interior gradually become the huddle's engine. As birds at the periphery drift or lose their grip, the dense core loosens, and the colony slowly reorganises. Described in colony observations and in modelling, the pattern is a gradual rotational drift: birds work their way inward through the group and outward again from the warmth to the exposed edge, each eventually taking a turn on the frigid perimeter before the crowd swallows them back in.

Documented observation of colonies shows the whole mass moving slowly across the ice as it breaks and re-forms, individuals alternately buried in the warm heart and exposed at the rim. It is rotation by thermodynamics rather than fairness, but the result is fair anyway — no single penguin monopolises the shelter, and all share the burden of the cold edge.

## A fasting father {#fasting}

The male emperor penguin's job is the least enviable in the bird world.

After the female lays her single egg, she transfers it to the male, who balances it on his feet under a fold of feathered skin called a brood pouch, where it stays warm against his body. Then she leaves, walking back across the ice to the sea to feed.

He does not eat for the duration. He does not drink. He stands in the huddle, shuffling rather than walking to keep the egg off the ice, and burns his own body for fuel. In most colonies the incubation shift lasts around 64 days; counting the period of fasting before breeding begins, the male may go about 115 days without food.

The loss of mass is considerable — a male can shed a large fraction of his starting weight. If the female is delayed returning, or fails to return at all, he reaches a hard limit beyond which he cannot go on, and the egg, however fiercely it was protected, is lost. It is a reminder that every chick that survives owes its existence to a narrowly balanced physiology as much as to parental devotion.

## Insulation: feathers and fat {#insulation}

The emperor's survival also rests on the best insulation in the bird world.

Its plumage is extraordinary: a dense layer of down beneath, and on top a set of long, stiff, overlapping feathers that interlock into something close to a windproof suit. Once the feather coat is fully grown, the emperor's back can be cooler by less than a degree for every degree the surrounding air drops — efficiency that few materials can match without mechanical help.

Beneath the skin sits a thick layer of subcutaneous fat, a fuel store and an insulator at once, which is exactly what makes the long fast possible. The same fat that keeps the male warm is the reserve he burns down while the egg incubates.

The system has one catastrophic weakness, which is why the whole huddle matters: it fails if the feathers are lost or soaked. An emperor penguin that becomes wet loses its insulating envelope almost entirely and chills with terrifying speed. The huddle concentrates the birds' warmth so that no one must rely purely on their own suit for the whole winter.

## The huddle as survival budget {#energetics}

Put together, the pieces form a single economy.

A fasting male must meet his energy bill from stored fat alone. Standing alone, that bill is impossibly high — the metabolic cost of holding body temperature near 37°C while the air sits at −60°C would drain the reserve far too quickly. The huddle is what cuts the bill to a level the fat can cover.

It is, in that sense, not a nicety of social life but the central energetic adaptation of the species. Emperor penguins without the huddle would not be emperor penguins; they would be a bird that never made it through its first winter. The crowd on the frozen sea is not an oddity to admire and move past — it is the mechanism, blow by blow, reflection by calorie, that lets a warm-blooded animal claim the coldest ground on the planet.

## Standing still, at the bottom of the world {#winter}

The colony does not move on. It cannot walk to anything warmer.

For the months of darkness the emperor penguin's entire existence is reduced to standing: balanced on an egg, surrounded by the bodies of its neighbours, occasionally shuffling across the ice in the colony's slow eternal rotation. The wind blows across a continent that holds the record for the lowest temperature ever recorded on Earth's surface, and millions of warm-blooded birds are stationed there, deliberately.

When the sun finally returns, the egg hatches, the female arrives with her stomach full of food, and the whole enormous mechanism — the physics, the rotation, the fasting — pays out into a single small chick. That is the point of it all: one more warm body, produced in the coldest place in the world, on purpose.
`,
  },

  ar: {
    title: "شتاء البطريق الإمبراطور في القطب الجنوبي: كيف ينجو طائر في درجة −60",
    slug: "emperor-penguin-huddle",
    imageAlt: "طيور البطريق الإمبراطور متلاصقة على جليد البحر في القطب الجنوبي، ريشها متلاصق في مواجهة البرد",
    excerpt:
      "البطريق الإمبراطور هو الكائن الوحيد الذي يتكاثر على جليد البحر المكشوف في عمق الشتاء القطبي. وينجو لأنه يتكتّل — وفيزياء ذلك الزحام المكتظ هي القصة كلها.",
    seoTitle: "كيف ينجو البطريق الإمبراطور في −60 درجة؟ التكتّل موضحًا",
    seoDescription:
      "يتكاثر البطريق الإمبراطور على جليد البحر في شتاء القطب الجنوبي. كيف يقلّص التكتّل فقدانَ الحرارة، وكيف تدور الطيور من المركز إلى الحافة، وفسيولوجيا هذا الإنجاز.",
    ogTitle: "شتاء البطريق الإمبراطور في القطب الجنوبي",
    ogDescription:
      "الطائر الوحيد الذي يتكاثر على جليد البحر المكشوف في شتاء القطب الجنوبي، يُبقيه حيًّا درسٌ في الفيزياء اسمه التكتّل.",
    keywords: ["تكتل البطريق الإمبراطور", "كيف ينجو البطريق الإمبراطور في الشتاء", "تكاثر البطريق الإمبراطور", "فقدان الحرارة عند البطريق", "صيام ذكر البطريق الإمبراطور"],
    keyTakeaways: [
      "يتكاثر البطريق الإمبراطور على جليد البحر المكشوف في شتاء قطبي حالك، فهو الطائر الوحيد الذي يفعل ذلك — توقيت يبادل الظروف القاسية بأمان من المفترسات.",
      "التكتل خلف طائر آخر يخفض تقريبًا نحو نصف الحرارة التي كان سيفقدها البطريق لولا ذلك؛ وتتراوح الوفورات المشتقة من النماذج نحو 50 بالمئة بحسب الرياح والهندسة.",
      "تخرج طيور المركز الدافئ من التكتل تدريجيًا نحو الحافة المكشوفة، فلا يحتكر أي طائر الدفء طويلًا.",
      "يصوم الذكر طيلة فترة الحضن، عايشًا على الشحم المخزون وحده — في أسوأ الحالات نحو 115 يومًا — قبل أن تعود الأنثى بالغذاء.",
      "يوازن العزل طبقات الريش المتشابكة والزغب الكثيف مع طبقة شحم سميكة، رغم أن فقدان الريش أو تبلّله قاتل.",
      "التكتل أمر محوري في الطاقة: فمن دونه تتجاوز كلفة استبقاء الدفء في −60 درجة بكثير ما يستطيع طائر صائم تحمله.",
    ],
    faq: [
      {
        question: "كم يوفر التكتل من الحرارة للبطريق الإمبراطور؟",
        answer:
          "كثيرًا. قدّر العمل النمذجي أن البطريق المتكتل بجوار الآخرين يقلّص معدل فقدانه للحرارة بنحو النصف تقريبًا — ويتباين الرقم الدقيق مع سرعة الريح وعدد الطيور والموضع في المجموعة، لذا فمن الأفضل إعطاؤه نطاقًا لا رقمًا واحدًا. فخفض فقدان الحرارة بهذا المقدار هو الفرق بين التعايش على الشحم المخزون وحرقه بسرعة خطيرة.",
      },
      {
        question: "لماذا يتكاثر البطريق الإمبراطور في الشتاء أصلًا؟",
        answer:
          "التوقيت هو استراتيجية الأمان. فالتكاثر على جليد بحر أواخر الشتاء يعني أن الفرخ ينمو ويطير أول مرة ويتعلم السباحة في الربيع والصيف، حين يكون الغذاء أوفر ما يكون. كما أن الامتداد الموسمي الضخم للجليد يبقي الطيور الحاضنة بعيدًا عن المياه المكشوفة حيث تصطاد فقمة النمر.",
      },
      {
        question: "كم يصوم ذكر البطريق الإمبراطور؟",
        answer:
          "يصوم الذكر طوال نوبة الحضن بينما تغيب الأنثى في البحر تتغذى — في معظم المستعمرات نحو 64 يومًا، لكن إجمالي الصيام، بإضافة الفترة السابقة لبدء التكاثر، قد يصل إلى نحو 115 يومًا. ويفقد جزءًا كبيرًا من كتلة جسمه، ويعيش كليًا على الشحم المخزون.",
      },
      {
        question: "هل تبقى كل طيور التكتل في الوسط الدافئ؟",
        answer:
          "لا، والتركيب الدوّار المستمر هو ما يجعل الأمر منصفًا. فالطيور في الداخل الدافئ المحمي تتحرك تدريجيًا إلى الخارج عبر التكتل نحو الحافة الباردة المكشوفة، ثم يرتخي التكتل ويعيد تشكيل نفسه. فلا يبقى أي طائر في القلب مدة غير محدودة، وتنجرف المستعمرة كلها بهذه الطريقة البطيئة.",
      },
    ],
    markdown: `أبرد مكان على وجه الأرض، في أكثر شهوره ظلمة، مأهول. لا يُحتمل ويُعاش على أطرافه بصبر، بل يُختار ويُحتَل: مستعمرة تكاثر تضم أكثر من مئة ألف بطريق إمبراطور واقفة على سطح البحر المتجمد، كل ذكر يحمل بيضة واحدة متوازنة على قدميه.

قليل من الحقائق في علم الأحياء تقاوم التصديق كما تفعل هذه. فالبطريق الإمبراطور هو الكائن الوحيد — طائرًا كان أو ثدييًا — الذي يتكاثر بانتظام على جليد البحر المكشوف إبان الشتاء القطبي. والحيلة التي تجعل ذلك ممكنًا ليست تحملًا بطوليًا بل ديناميكية جمهور: فيزياء التكتل.

## لماذا التكاثر في أشد شهور السنة سوءًا {#winter-breeding}

يبدو اختيار التوقيت جنونًا حتى تتبيّن المكسب.

يتكاثر البطريق الإمبراطور في الشتاء لأن دورته السنوية كلها مبنية على صيف قصير في الجنوب. فالوضع متأخرًا في خريف القطب يعني أن البيضة تفقس مع انحسار البرد، وأن الفرخ ينمو ويطير أول مرة ويتعلم السباحة عبر الربيع والصيف، حين يزخر البحر الأقرب إلى المستعمرة بالغذاء.

والتكاثر الشتوي استراتيجية ضد المفترسات أيضًا. ففقمة النمر تجوب المياه المكشوفة وتصطاد قرب حافة الجليد، ولا تتردد في اصطياد البطاريق. وبالتكاثر بعيدًا على جليد الشتاء المتأخر — جليد لم يكن موجودًا قبل أشهر قليلة — تضع المستعمرة نفسها في أقصى مسافة ممكنة عن تلك الصيادات.

والكلفة أن البالغين عليهم أن يتحملوا شتاءً ينحدر إلى ما دون −50 درجة بكثير، تدفعه الرياح إلى الهبوط أبعد، مع ظلام يدوم شهورًا. وهنا يأتي دور التكتل.

## فيزياء الزحام {#huddle-physics}

بطريق يقف وحيدًا في ليلة قطبية يفقد الحرارة من كامل سطح جسمه. فالانتقال الحراري بالإشعاع والحمل والتوصيل هائل، وتعويضه يتطلب كميات مذهلة من الطاقة.

ويعمل التكتل بهندسة بسيطة. فمع التصاق الكتف بالكتف، يقلّص كل طائر مساحة السطح التي يعرضها للهواء البارد، لأن كل جار يلامسه جارٌ دافئ مثله. فلا يواجه الهواء الكامل للريح والسماء إلا طيور الحافة الخارجية للكتلة.

ويقدّر العمل النمذجي على تكتل البطاريق الإمبراطورية الوفورَ بالكبير والمتباين. فبحسب سرعة الرياح وكثافة التصاق الطيور وموضع الطائر، يُحسب أن البطريق المتكتل يقلّص فقدانه للحرارة بنحو النصف تقريبًا — وتتجمّع الأرقام في النماذج المنشورة في نطاق حول خفض بنسبة 50 بالمئة، يرتفع أو ينخفض مع الظروف. ويستحيل تسمية رقم واحد دقيق، لأن التكتل الفعلي شيء متحرك غير منتظم؛ وما لا يرقى إليه الشك هو أن الوفور هو الهامش بين النجاة والانهيار الأيضي.

فخفض فقدان الحرارة إلى النصف ليس مسألة راحة. إنه ما يقرر هل يستطيع طائر صائم موازنة ميزانيته من الطاقة أصلًا.

## الدوران {#rotation}

إذا كان مركز التكتل أدفأ بكثير من خارجه، فإن السؤال البديهي يتبع: لماذا يغادر أحدٌ المركز أصلًا؟

الجواب أنه لا أحد يختار ذلك — فالتركيب نفسه في حركة بطيئة متواصلة.

فالبطاريق في الداخل الدافئ المحمي تصبح تدريجيًا محرك التكتل. ومع انجراف طيور المحيط أو فقدانها تماسكها، يرتخي القلب الكثيف، وتعيد المستعمرة تنظيم نفسها ببطء. والنمط الموصوف في أرصاد المستعمرات وفي النمذجة هو دوران تدريجي: تعمل الطيور طريقها إلى الداخل عبر المجموعة ثم إلى الخارج من الدفء نحو الحافة المكشوفة، ويتناوب كل منها على المحيط المتجمد قبل أن يبتلعه الزحام مجددًا.

ويُظهر الرصد الموثق للمستعمرات الكتلةَ كلها تتحرك ببطء عبر الجليد بينما تتفكك وتتكوّن من جديد، والطيور تتعاقب بين القلب الدافئ والحافة المكشوفة. إنه دوران بالديناميكا الحرارية لا بالإنصاف، لكن النتيجة منصفة على أي حال — فليس ثمة بطريق واحد يحتكر المأوى، ويتحمل الجميع عبء الحافة الباردة.

## أب يصوم {#fasting}

وظيفة ذكر البطريق الإمبراطور هي الأقل حسدًا في عالم الطيور.

فبعد أن تضع الأنثى بيضتها الوحيدة، تنقلها إلى الذكر، الذي يوازنها على قدميه تحت طيّة من الجلد الريشي تسمى جيب الحضن، حيث تظل دافئة قبالة جسمه. ثم ترحل هي، عائدةً عبر الجليد إلى البحر لتتغذى.

ولا يأكل هو طوال المدة. ولا يشرب. يقف في التكتل، يتنقل بحركات تهادٍ لا مشيًا لئلا تلامس البيضة الجليد، ويحرق جسمه وقودًا. وتدوم نوبة الحضن في معظم المستعمرات نحو 64 يومًا؛ وبإضافة فترة الصيام السابقة لبدء التكاثر، قد يمضي الذكر نحو 115 يومًا بلا طعام.

وفقدان الكتلة كبير — فقد يفقد الذكر جزءًا كبيرًا من وزنه الأول. وإذا تأخرت الأنثى عن العودة، أو لم تعد أصلًا، بلغ حدًا صلبًا لا يستطيع تجاوزه، فتُفقد البيضة مهما دُفعت عنها حمايةً شرسة. وهو تذكير بأن كل فرخ ينجو يدين بوجوده إلى فسيولوجيا متوازنة على الحافة بقدر ما يدين لعاطفة أبوية.

## العزل: الريش والشحم {#insulation}

يرتكز نجاة الإمبراطور أيضًا على أفضل عزل في عالم الطيور.

فريشه استثنائي: طبقة زغب كثيفة من الأسفل، وفوقها مجموعة ريشات طويلة صلبة متداخلة تتشابك في ثوب يقارب البدلة الصامدة للريح. وبعد اكتمال المعطف الريشي، قد يبلغ الفرق بين الحرارة خلف ظهر الإمبراطور وهبوط الهواء المحيط أقل من درجة مقابل درجة — كفاءة لا تقاربها مواد كثيرة دون مساعدة ميكانيكية.

وتحت الجلد طبقة سميكة من الشحم تحت الجلدي، مخزون وقود وعازل في آن، وهي بالضبط ما يجعل الصيام الطويل ممكنًا. فالشحم نفسه الذي يبقي الذكر دافئًا هو الاحتياطي الذي يحرقه بينما تحتضن البيضة.

وللنظام نقطة ضعف كارثية واحدة، وهي سبب أهمية التكتل كله: إنه يفشل إذا فُقد الريش أو تبلل. فالطائر الذي يتبلل يفقد غلافه العازل كليًا تقريبًا، ويبرد بسرعة مرعبة. والواقع أن التكتل يركز دفء الطيور فلا يضطر أحد إلى الاعتماد على بدلته وحدها طوال الشتاء.

## التكتل بوصفه ميزانية نجاة {#energetics}

مجتمعةً، تشكّل الأجزاء اقتصادًا واحدًا.

على الذكر الصائم أن يغطي فاتورة طاقته من شحم مخزون وحده. ووقوفًا منفردًا، فإن تلك الفاتورة مرتفعة بعدم إمكان — فكلفة إبقاء حرارة الجسم قرب 37 درجة بينما الهواء عند −60 ستستنزف الاحتياطي أسرع بكثير. والتكتل هو ما يخفض الفاتورة إلى مستوى يستطيع الشحم تغطيته.

وهو، بهذا المعنى، ليس ترفًا من الحياة الاجتماعية بل التكيف الطاقي المحوري لهذا النوع. فبطاريق إمبراطورية بلا تكتل لم تكن بطاريق إمبراطورية؛ لكانت طائرًا لم يعبر شتاءه الأول قط. فالزحام على البحر المتجمد ليس غرابة تحسب وتتجاوز، بل هو الآلية ذاتها، ضربةً بالضربة وسعرةً حراريًا وسعرةً حراريًا، التي تتيح لحيوان ذي دم دافئ أن يدّعي أبرد أرض على الكوكب.

## وقوف ثابت في أسفل العالم {#winter}

المستعمرة لا تتحرك إلى مكان أدنى. فهي لا تستطيع المشي إلى ما هو أدفأ.

فشهور الظلام كلها يُختزل وجود البطريق الإمبراطور فيها إلى الوقوف: موازنًا بيضته، محاطًا بأجساد جيرانه، يتهادى أحيانًا عبر الجليد في دوران المستعمرة البطيء الأبدي. والريح تهب عبر قارة تحمل الرقم القياسي لأدنى حرارة سُجّلت على سطح الأرض، وملايين الطيور ذات الدم الدافئ متمركزة هناك، عمدًا وحسبانًا.

وحين يعود أخيرًا قرص الشمس، تفقس البيضة، وتصل الأنثى ومعدتها ممتلئة غذاءً، وتفيض الآلية الضخمة كلها — الفيزياء والدوران والصيام — إلى فرخ صغير واحد. فهذا هو مغزى الأمر كله: جسد دافئ إضافي واحد، أُنتج في أبرد مكان في العالم، بقصد وتدبير.
`,
  },
};
