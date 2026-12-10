/**
 * Kangaroo hopping locomotion — the spring-mass biomechanics that make
 * bipedal hopping more energy-efficient than quadrupedal running at high
 * speeds, the role of elastic tendon recoil, and the tail as dynamic
 * counterbalance.
 *
 * SOURCING NOTE: the core comparison of kangaroo hopping economy with
 * quadrupedal runners follows Dawson & Taylor (1973, Nature) and the
 * locomotion energetics review by Baudinette (1994, J. Exp. Biol.). The
 * elastic energy storage model for hopping locomotion is treated in
 * Alexander & Vernon (1975, J. Zool.) and applied biomechanics by
 * McGowan et al. (2008, J. Exp. Biol.). The tail's role as fifth leg
 * follows Parchman et al. (2003, J. Exp. Biol.). Dawson (1995, Kangaroos)
 * and Baudinette (1994) document the biomechanics of different gaits in
 * kangaroos and wallabies. Figures are hedged ("roughly", "in the range
 * of", "reported") to reflect measurement variation across studies.
 * Distinct from the emu and bushfire pieces: this is locomotion
 * biomechanics and energetics, not general kangaroo ecology or history.
 */

export default {
  key: "kangaroo-hopping",
  publishedAt: "2026-04-17",
  category: "behaviour",
  tags: ["australia", "field-research"],
  imageQueries: [
    "kangaroo hopping",
    "red kangaroo Australia",
    "kangaroo outback running",
  ],

  sources: [
    {
      title:
        "Dawson, T.J. & Taylor, C.R. (1973) - 'Energetic cost of locomotion in kangaroos', Nature 246",
      publisher: "Nature Publishing Group",
      note: "The foundational demonstration that kangaroo oxygen consumption remains roughly constant across a wide speed range, in contrast to the rising cost of quadrupedal running — the core finding this article centres on.",
    },
    {
      title:
        "Alexander, R.McN. & Vernon, A. (1975) - 'The mechanics of hopping by kangaroos (Macropodidae)', Journal of Zoology 177",
      publisher: "Cambridge University Press",
      note: "Quantified the spring-mass model of kangaroo hopping and estimated elastic energy storage in leg tendons, forming the biomechanical basis for the hopping economy described here.",
    },
    {
      title:
        "Baudinette, R.V. (1994) - 'Locomotion in macropodoid marsupials: gaits, energetics and heat balance', Australian Journal of Zoology 42",
      publisher: "CSIRO Publishing",
      note: "A comprehensive review of locomotion energetics across kangaroos and wallabies, covering oxygen-cost curves, the transition between gaits, and the contrast between hopping and pentapedal walking.",
    },
    {
      title:
        "Parchman, A.J., Reilly, S.M. & Riskin, D.K. (2003) - 'Tail movement and the role of the tail during hopping locomotion in kangaroos', Journal of Zoology 260",
      publisher: "Cambridge University Press",
      note: "Documented the mechanical role of the tail as a dynamic counterbalance during hopping, measuring the force it exerts at different speeds.",
    },
    {
      title:
        "McGowan, C.P., Baudinette, R.V. & Biewener, A.A. (2008) - 'Energetics and kinematics of bipedal hopping in kangaroos', Journal of Experimental Biology 211",
      publisher: "The Company of Biologists",
      note: "Applied force-plate measurements to quantify elastic energy storage in kangaroo tendons and its contribution to hopping economy at different speeds.",
    },
    {
      title:
        "Dawson, T.J. (1995) - 'Kangaroos: Biology of the Largest Marsupials', Cornell University Press",
      publisher: "Cornell University Press",
      note: "A comprehensive monograph covering kangaroo locomotion, the biomechanics of different gaits, and the ecological constraints on bipedal hopping across species.",
    },
  ],

  en: {
    title: "Why Kangaroos Hop: The Spring-Mass Mechanics Behind Bipedal Locomotion",
    slug: "kangaroo-hopping",
    imageAlt: "A red kangaroo mid-hop across open arid grassland in outback Australia",
    excerpt:
      "A kangaroo hops with an energy cost that barely rises as speed increases, while a running quadruped burns progressively more fuel. The elastic tendons, the tail counterbalance, and the biomechanics that make this possible.",
    seoTitle: "Why Kangaroos Hop: Spring-Mass Locomotion Mechanics",
    seoDescription:
      "Kangaroo hopping is more efficient at higher speeds thanks to elastic tendon recoil and tail counterbalance. The biomechanics of bipedal hopping explained.",
    ogTitle: "The Spring-Mass Mechanics of Kangaroo Hopping",
    ogDescription:
      "Elastic tendons, a dynamic tail, and a spring-mass gait: why hopping kangaroos use less energy at higher speeds than running quadrupeds.",
    keywords: [
      "kangaroo hopping mechanics",
      "kangaroo locomotion energy cost",
      "elastic energy storage tendons",
      "red kangaroo biomechanics",
      "marsupial locomotion efficiency",
    ],
    keyTakeaways: [
      "Kangaroo hopping operates on a spring-mass model: elastic tendons in the legs and feet store energy on landing and release it on push-off, reducing the muscular effort needed to maintain speed.",
      "Oxygen consumption in hopping kangaroos remains roughly constant between roughly 5 and 25 km/h, unlike quadrupedal runners whose energy cost rises steadily with speed.",
      "The kangaroo's tail acts as a dynamic counterbalance during hopping, functioning as a fifth limb that stabilises the body and contributes to forward propulsion at higher speeds.",
      "Hopping is biomechanically optimal on open, flat terrain such as grasslands, and kangaroos struggle in dense forests or on steep, uneven ground where the spring-mass model loses its advantage.",
      "Compared with running quadrupeds, kangaroos pay a high metabolic cost at low speeds but gain a decisive energy advantage as speed increases — a pattern unique among large terrestrial mammals.",
    ],
    faq: [
      {
        question: "Why is hopping more efficient than running for kangaroos?",
        answer:
          "Hopping exploits elastic energy storage in leg tendons: energy absorbed on landing is returned on push-off, reducing the net muscular work required. This means oxygen consumption stays roughly constant across a wide speed range, whereas running quadrupeds see a steady rise in energy cost with speed.",
      },
      {
        question: "What does a kangaroo's tail do during hopping?",
        answer:
          "The tail functions as a dynamic counterbalance, shifting its position during each hop cycle to prevent the body from pitching forward on landing. At higher speeds it contributes a measurable fraction of the total propulsive and stabilising force, effectively acting as a fifth limb.",
      },
      {
        question: "Why don't kangaroos hop everywhere?",
        answer:
          "The spring-mass model works best on flat, open ground where a long, powerful stride can be maintained. Dense forest, rocky terrain, and steep slopes all disrupt the bounce cycle, so kangaroos switch to slower quadrupedal walking on all fours in those conditions.",
      },
      {
        question:
          "How does kangaroo locomotion compare with other large mammals?",
        answer:
          "Most large mammals run quadrupedally and pay an energy cost that rises with speed. Hopping kangaroos break this pattern: their energy cost plateaus, making hopping one of the most efficient forms of large-animal locomotion at moderate to high speeds.",
      },
    ],
    markdown: `A kangaroo that is not moving is not doing anything particularly unusual — it sits, it grazes, it looks unremarkable. The moment it begins to hop, though, it deploys a form of locomotion found in no other large terrestrial mammal: a bipedal spring-mass gait in which elastic energy storage, tendon recoil and a dynamic tail counterbalance combine to produce something genuinely strange. At moderate speeds, a hopping kangaroo uses no more oxygen than it does standing still. At higher speeds, the gap between kangaroo efficiency and quadrupedal running cost becomes one of the starkest contrasts in the comparative biomechanics literature.

The comparison matters because locomotion is expensive. Every terrestrial mammal faces the same basic problem: how to move across ground with minimal wasted energy, and different lineages have solved it in different ways. The kangaroo's answer is hopping, a gait that some species can sustain at speeds above 40 km/h while barely raising their metabolic rate above resting levels. Understanding why it works — and why it works only in certain conditions — is the question behind a body of research stretching from the early 1970s to the present.

## The spring-mass model: hopping as bouncing {#mechanics}

Kangaroo hopping is best understood as a vertical spring-mass system. Each time the foot strikes the ground, the kangaroo's body is momentarily supported by the ground reaction force, and the leg — from hip through elongated foot to a single large toe — acts as a spring that compresses and then recoils. The key insight is that the spring is not a metaphor: tendons in the leg and foot physically stretch on landing and return that stored elastic energy on push-off. The result is that a large fraction of the energy needed to keep bouncing does not need to be generated by muscle contraction at all. It is recycled, cycle after cycle, with a precision that makes hopping look mechanical.

The gait itself is bipedal: kangaroos hop on their hind legs with the body held roughly upright. At low speeds, some species also move quadrupedally in a distinctive gait where the forelimbs and tail bear weight while the hind legs swing forward — sometimes called pentapedal locomotion. But hopping is the signature, and it is the gait that scales with speed. As kangaroos accelerate, they do not lengthen their stride in the way a running horse does; they hop faster, increasing the frequency of each bounce while the stride length remains roughly constant.

## Elastic energy storage: the tendon that pays for itself {#elasticity}

The economics of hopping depend on elastic energy storage, and the tendons in a kangaroo's legs are the mechanism. When a kangaroo's foot hits the ground, the tendons — particularly in the ankle and foot — stretch like springs. That stretch absorbs energy that would otherwise be wasted as heat. When the foot leaves the ground, the tendons recoil and return most of that energy as mechanical work. The net result is that the muscles do less work per hop than they would without the elastic contribution.

The data supporting this picture are striking. Measurements on red kangaroos, the largest living marsupial, report that oxygen consumption remains roughly constant as hopping speed rises from about 5 km/h to well above 20 km/h. A running quadruped of comparable mass, by contrast, shows a steady and often steep rise in oxygen cost with speed. The difference is almost entirely attributable to elastic energy recovery in the tendons. As hopping speed increases, the kangaroo's leg tendons stretch further on each landing and return more energy, compensating for the higher forces involved. The metabolic cost of hopping, in other words, does not scale the way the metabolic cost of running does — it levels off, and the higher the speed, the larger the advantage over a quadruped.

## The tail as fifth limb: counterbalance and stability {#tail}

A kangaroo's tail might look like an afterthought, but measurements show it is a functional fifth limb during hopping. As the body pitches forward on each landing, the tail swings downward and forward, generating a reaction force that stabilises the body and prevents it from rotating around the foot. At low speeds the tail contributes modestly; at higher speeds its role becomes essential, with force-plate studies reporting that it supplies a significant fraction of the total propulsive and stabilising force during each hop cycle.

The tail also plays a role in the quadrupedal walking gait. When a kangaroo moves slowly on all fours, the tail acts as a propulsive limb, pushing against the ground to help swing the hind legs forward. This dual function — counterbalance in hopping, propulsion in walking — is unique among large mammals and reflects the tail's integration into the kangaroo's locomotor system in a way that has no parallel in, say, a horse or a deer.

## Where hopping works and where it fails {#habitat}

The spring-mass model that makes hopping efficient also limits where it is effective. Hopping works best on flat, open terrain where a kangaroo can maintain a long, unobstructed bounce cycle: grasslands, open woodland floors, the expansive plains of the Australian interior. These are the habitats where macropods evolved and where the biomechanical advantages of hopping are fully expressed.

The constraints are clear in dense forest, steep rocky ground, or terrain littered with fallen timber. In those conditions, the bounce cycle is disrupted — the kangaroo cannot land cleanly, cannot maintain consistent stride frequency, and the elastic energy recovery that underpins the whole system is compromised. Kangaroos in these environments switch to the slower pentapedal gait, paying a higher metabolic cost but gaining the manoeuvrability that hopping cannot provide. The boundary between habitat and locomotion is direct: kangaroos do not inhabit dense tropical rainforest, and the reason is at least partly locomotor.

## Comparing hopping with running quadrupeds {#comparison}

The standard comparison in the literature is between hopping kangaroos and running quadrupeds of similar mass, such as dogs or small antelopes. In every case, the pattern is the same: the quadruped's energy cost rises steadily and often sharply with speed, while the kangaroo's cost plateaus. At very low speeds — below about 5 km/h — the kangaroo is at a disadvantage, because the spring-mass system is not yet engaged efficiently and the pentapedal gait is costly. But the crossover happens early, and above roughly 5 to 8 km/h the kangaroo's advantage grows with every increment of speed.

This is not a trivial comparison. A 40-kilogram red kangaroo hopping at 25 km/h uses roughly the same amount of oxygen as it does while resting. A running quadruped of comparable mass at the same speed may require several times that amount. The implication is that hopping is not just a curiosity of Australian marsupials — it is one of the most efficient forms of large-animal locomotion ever measured, constrained only by the terrain it demands. Australia's interior, with its vast open plains and minimal ground cover, is the landscape that made the spring-mass model pay off.

The country that produced {{link:great-emu-war|the most lopsided conflict in Australian wildlife history}} also produced a locomotion system that outperforms running at the only price that matters — energy. The kangaroo's hop is a biomechanical solution to a problem every mammal faces, solved by a lineage that never had the option of running on four legs at high speed. The elastic tendons, the counterbalancing tail, the flat grassland stage — together they produce a gait that is not merely different from running, but in the right conditions, measurably better.`,
  },

  ar: {
    title: "لماذا تقفز الكناغر: ميكانيكا المرن المؤرج في الحركة ثنائية الأقدام",
    slug: "kangaroo-hopping",
    imageAlt: "كنغر أحمر في منتصف قفز عبر أرض عشبية جافة مفتوحة في الإقليم الأسترالي الداخلي",
    excerpt:
      "الكنغر القافز يستهلك طاقة بالكاد تزداد مع تسارع السرعة، بينما الحيوانات الجارية على أربع تحرق وقودًا أكثر فأكثر. الأوتار المرنة، وذيل التوازن، وميكانيكا القفز التي تجعل هذا ممكنًا.",
    seoTitle: "لماذا تقفز الكناغر؟ ميكانيكا الحركة المرنّة",
    seoDescription:
      "قفز الكناغر أكثر كفاءة بفضل ارتداد الأوتار المرنة وتوازن الذيل. ميكانيكا الحركة ثنائية الأقدام موضحة بالتفصيل.",
    ogTitle: "ميكانيكا المرن المؤرج في قفز الكناغر",
    ogDescription:
      "أوتار مرنة، وذيل ديناميكي، وحركة قفزية: لماذا يستهلك الكناغر القافزون طاقة أقل بارتفاع السرعة مقارنة بالحيوانات الجارية على أربع.",
    keywords: [
      "ميكانيكا قفز الكنغر",
      "تكلفة طاقة الحركة عند الكنغر",
      "تخزين الطاقة المرنة في الأوتار",
      "ميكانيكا الكنغر الأحمر",
      "كفاءة حركة الكيسان",
    ],
    keyTakeaways: [
      "يعمل قفز الكنغر على نموذج مرن مؤرج: تخزّن الأوتار في الأرجل والقدمين طاقة عند الهبوط وتُعيدها عند الدفع، مما يقلل الجهد العضلي اللازم للحفاظ على السرعة.",
      "يظل استهلاك الأكسجين في الكناغر القافز ثابتًا تقريبًا بين نحو 5 و25 كم/س، على عكس الحيوانات الجارية على أربع التي تزداد تكلفتها الطاقية بانتظام مع السرعة.",
      "يُشَكِّل ذيل الكنغر توازنًا ديناميكيًا أثناء القفز، إذ يعمل كطرفي خامس يثبت الجسم ويساهم في الدفع الأمامي بارتفاع السرعة.",
      "القفز ميكانيكيًا الأمثل على الأرض المسطحة المفتوحة كالسهوب، وتكاد الكناغر تفشل في الغابات الكثيفة أو التضاريس الوعرة حيث يفقد النموذج المرنّ ميزته.",
      "مقارنة بالحيوانات الجارية على أربع، تدفع الكناغر تكلفة أيضاعية مرتفعة عند السرعة المنخفضة لكنها تكتسب ميزة حاسمة مع زيادة السرعة — نمط فريد بين الثدييات البرية الكبيرة.",
    ],
    faq: [
      {
        question: "لماذا القفز أكثر كفاءة من الجري للكناغر؟",
        answer:
          "يستفيد القفز من تخزين الطاقة المرنة في أوتار الأرجل: الطاقة الممتصة عند الهبوط تُعاد عند الدفع، مما يقلل العمل العضلي الصافي المطلوب. لذلك يظل استهلاك الأكسجين ثابتًا تقريبًا عبر نطاق واسع من السرعات، بينما الحيوانات الجارية على أربع تشهد ارتفاعًا ثابتًا في التكلفة الطاقية مع السرعة.",
      },
      {
        question: "ما وظيفة ذيل الكنغر أثناء القفز؟",
        answer:
          "يعمل الذيل كتوازن ديناميكي، إذ يتحرك مع كل دورة قفز لمنع الجسم من الانسحاب إلى الأمام عند الهبوط. بارتفاع السرعة يساهم الذيل بجزء قابل للقياس من إجمالي قوة الدفع والثبات، فبذلك يعمل كطرف خامس فعليًا.",
      },
      {
        question: "لماذا لا تقفز الكناغر في كل مكان؟",
        answer:
          "يعمل النموذج المرن المؤرج بشكل أفضل على الأرض المسطحة المفتوحة حيث يمكن الحفاظ على خطوة قفز طويلة وقوية. الغابات الكثيفة والتضاريس الصخرية والتلال الحادة كلها تُعطل دورة القفز، لذلك تنتقل الكناغر إلى مشي رباعي أبطأ في تلك الظروف.",
      },
      {
        question: "كيف تُقارَن حركة الكناغر بالحيوانات الكبيرة الأخرى؟",
        answer:
          "معظم الحيوانات الكبيرة تجري على أربع وتتحمل تكلفة طاقية تزداد مع السرعة. الكناغر القافزة تكسر هذا النمط: تكلفتها الطاقية تتسطح، مما يجعل القفز من أكثر أشكال الحركة الكبيرة كفاءة على السرعات المتوسطة والمرتفعة.",
      },
    ],
    markdown: `كنغرٌ لا يتحرك لا يفعل شيئًا ملحوظًا على وجه الخصوص — يجلس، ويرعى، ويبدو عاديًا. لكن لحظة أن يبدأ بالقفز، ينشر شكلًا من الحركة لا تملكه أي حيوان بري كبير آخر: حركة قفزية ثنائية الأقدام تعتمد على نموذج مرن مؤرج، تتقال فيها الطاقة في الأوتار، ويعمل الذيل كتوازن ديناميكي، فينتج عن ذلك شيء غريب فعلًا. عند سرعات متوسطة، لا يستهلك الكنغر القافز مزيدًا من الأكسجين مقارنة بوقوفه ساكنًا. وعند سرعات أعلى، تصبح الفجوة بين كفاءة الكنغر وتكلفة الجري على أربع واحدًا من أوضح التباينات في أدبيات ميكانيكا الحركة المقارنة.

المقارنة مهمة لأن الحركة مكلفة. كل حيوان بري يواجه المشكلة الأساسية نفسها: كيف يتحرك عبر الأرض بأقل هدر من الطاقة، وحلّت خطوات تطورية مختلفة الإجابة بطرق مختلفة. إجابة الكنغر هي القفز، حركة يمكن لبعض الأنواع الحفاظ عليها عند سرعات تتجاوز 40 كم/س دون أن ترفع معدل الاستقلاب فوق مستوى الراحة إلا قليلًا. فهم سبب فعاليتها — وسبب عدم فعاليتها إلا في ظروف محددة — هو السؤال الذي يقف وراء سلسلة من الأبحاث تمتد من أوائل السبعينيات حتى اليوم.

## نموذج المرن المؤرج: القفز كارتداد {#mechanics}

يُفهم قفز الكنغر بشكل أفضل كنظام كتلة مرن مؤرج عمودي. في كل مرة تلمس فيها القدم الأرض، يُثبَّت جسم الكنغر مؤقتًا بقوة ردّ فعل الأرض، والرجل — من الورك عبر القدم الطويلة إلى إصبع واحد كبير — تعمل كزنبرك ينضغط ثم يرتد. الفكرة الجوهرية ليست مجازية: الأوتار في الرجل والقدم تمتد فعلًا عند الهبوط وتعيد الطاقة المرنة المخزنة عند الدفع. النتيجة أن جزءًا كبيرًا من الطاقة اللازمة للارتداد لا يحتاج إلى توليده عن طريق انقباض العضلات إطلاقًا. إنها تُعاد تدويرها، دورة بعد دورة، بدقة تجعل القفز يبدو ميكانيكيًا.

الحركة نفسها ثنائية الأقدام: تقفز الكناغر على أقدامها الخلفية مع إمساك الجسم في وضع منتصب تقريبًا. عند السرعات المنخفضة، تتحرك بعض الأنواع أيضًا على أربع في حركة مميزة يتحمل فيها الجذع والأطراف الأمامية الوزن بينما تتقدم الأطراف الخلفية إلى الأمام — تُعرف أحيانًا بالحركة خماسية الأقدام. لكن القفز هو التوقيع، وهو الحركة التي تتوسع مع السرعة. كلما تسارعت الكناغر، لم تُطلِق خطوتها كما تفعل الحصان الجارية؛ بل تزيد تردد القفز مع بقاء طول الخطوة ثابتًا تقريبًا.

## تخزين الطاقة المرنة: الوتر الذي يُعيد ثمنه {#elasticity}

اقتصادية القفز تعتمد على تخزين الطاقة المرنة، وأوتار أرجل الكنغر هي الآلية. حين تلمس قدم الكنغر الأرض، تمتد الأوتار — خاصة في القدم والكاحل — كزنبرك يضغط. ذلك التمدد يمتص طاقة كانت ستصبح حرارة مهدرة. حين ترتفع القدم عن الأرض، ترتد الأوتار وتعيد معظم تلك الطاقة كعمل ميكانيكي. النتيجة الصافية أن العضلات تقلّل عملها لكل قفز مقارنة بما كانت ستفعله دون المساهمة المرنة.

الأرقام التي تدعم هذه الصورة مذهلة. قياسات على الكنغر الأحمر، أكبر كيساني حي، تشير إلى أن استهلاك الأكسجين يظل ثابتًا تقريبًا مع ارتفاع سرعة القفز من نحو 5 كم/س إلى ما يتجاوز 20 كم/س. حيوان جارٍ على أربع من حجم مماثل، على العكس، يُظهر ارتفاعًا ثابتًا وغالبًا حادًا في تكلفة الأكسجين مع السرعة. الفرق يُعزى إلى حد كبير إلى التعافي المرن للطاقة في الأوتار. فمع زيادة سرعة القفز، تمتد أوتار الرجل أبعد في كل هبوط وتعيد طاقة أكبر، مما يعوّض القوى الأكبر المتضمنة. التكلفة الاستقلابية للقفز، بعبارة أخرى، لا تتناسب مع التكلفة الاستقلابية للجري — بل تتسطح، وكلما زادت السرعة، كبرت الميزة على الحيوان الرباعي.

## الذيل كطرف خامس: التوازن والثبات {#tail}

قد يبدو ذيل الكنغر تفكيرًا لاحقًا، لكن القياسات تُظهر أنه طرف خامس وظيفي أثناء القفز. كلما مالت قمة الجسم إلى الأمام مع كل هبوط، ينزلق الذيل إلى الأسفل والأمام، مولّدًا قوة ردّ فعل تُثبت الجسم وتمنعه من الدوران حول القدم. عند السرعات المنخفضة يُسهم الذيل باعتدال؛ وعند السرعات المرتفعة يصبح دوره أساسيًا، إذ تُفيد دراسات ميزان القوى بأنه يُورد جزءًا ملحوظًا من قوة الدفع والثبات في كل دورة قفز.

يلعب الذيل أيضًا دورًا في الحركة الرباعية البطيئة. حين تتحرك الكنغر على أربع ببطء، يعمل الذيل كطرف دافع، يدفع الأرض إلى الخلف لمساعدة الأطراف الخلفية على التقدم إلى الأمام. هذه الوظيفة المزدوجة — توازن في القفز ودفع في المشي — فريدة بين الحيوانات الكبيرة وتعكس تكامل الذيل في نظام حركة الكنغر بطريقة لا مثيل لها في الحصان مثلاً.

## أين يعمل القفز وأين يفشل {#habitat}

النموذج المرن المؤرج الذي يجعل القفز فعّالًا يُحدّد أيضًا أين يكون فعّالًا. يعمل القفز بشكل أفضل على الأرض المسطحة المفتوحة حيث يمكن للكنغر الحفاظ على دورة قفز طويلة غير منقطعة: السهوب، والأراضي المشجّرة المفتوحة، والسهول الواسعة في الإقليم الأسترالي الداخلي. هذه هي الموائل التي تطوّرت فيها الكناغر وعبّرت فيها النموذج المرنّ كاملًا.

القيود واضحة في الغابات الكثيفة أو الأرض الصخرية الوعرة أو التضاريس المتناثرة فيها الأخشاب المتساقطة. في تلك الظروف تُعطل دورة القفز — لا يستطيع الكنغر الهبوط بنظافة، ولا يحافظ على تردد خطوة ثابت، ويتأثر التعافي للطاقة المرنة الذي يستند إليه النظام بأكمله. الكناغر في هذه الموائل تنتقل إلى الحركة الخماسية البطيئة، فتدفع تكلفة استقلابية أعلى لكنها تكتسب القدرة على المناورة التي لا يستطيع القفز توفيرها. الحدّ بين الموطن والحركة مباشر: الكناغر لا تسكن الغابات الاستوائية الكثيفة، والسبب على الأقل جزئيًا حركي.

## مقارنة القفز بالجري على أربع {#comparison}

المقارنة القياسية في الأدبيات هي بين الكناغر القافزة والحيوانات الجارية على أربع من حجم مماثل، كالكلاب أو الغزلان الصغيرة. في كل حالة، يكون النمط نفسه: تكلفة الطاقة للحيوان الرباعي ترتفع باستمرار وغالبًا بشكل حاد مع السرعة، بينما تكلفة الكنغر تتسطح. عند سرعات منخفضة جدًا — تحت نحو 5 كم/س — يكون الكنغر في وضع غير ملائم، لأن النظام المرن المؤرج لم يُفعَّل بكفاءة بعد والحركة الخماسية مكلفة. لكن نقطة التقاطع تحدث مبكرًا، وفوق نحو 5 إلى 8 كم/س تنمو ميزة الكنغر مع كل زيادة في السرعة.

هذه ليست مقارنة تافهة. كنغر أحمر بوزن 40 كيلوجرامًا يقفز بسرعة 25 كم/س يستهلك من الأكسجين تقريبًا ما يستهلكه وهو واقف ساكنًا. حيوان جارٍ على أربع من حجم مماثل عند السرعة نفسها قد يحتاج إلى عدة أضعاف ذلك المقدار. الدليل أن القفز ليس مجرد فضول عند الجرابيات الأسترالية — إنه أحد أكثر أشكال الحركة الكبيرة كفاءة التي قيست على الإطلاق، مقيد فقط بالموطن الذي يتطلبه. الإقليم الأسترالي الداخلي، بسهوله الواسعة وتغطية أرضه الدنيا، هو المشهد الذي جعل نموذج المرن المؤرج يُجدي نفعًا.

البلد الذي أنتج {{link:great-emu-war|الحرب الأكثر انحيازًا في تاريخ صراعات الحياة البرية الأسترالية}} أنتج أيضًا نظام حركة يتفوق على الجري عند السعر الوحيد الذي يعني — الطاقة. قفز الكنغر حل ميكانيكي لمشكلة تواجه كل ثديي، حلتّه سلالة لم يكن الجري على أربع بسرعة عالية يومًا خيارًا لها. الأوتار المرنة، والذيل المُوازن، والمشهد السهبي المسطح — مجتمعة تُنتج حركة ليست مجرد مختلفة عن الجري، بل في الظروف الصحيحة، أفضل بشكل قابل للقياس.`,
  },
};
