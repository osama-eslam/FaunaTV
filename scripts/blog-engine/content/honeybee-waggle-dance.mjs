/**
 * The honeybee waggle dance.
 *
 * SOURCING NOTE: strong. Karl von Frisch's decoding (1940s work, Nobel 1973,
 * synthesis in "The Dance Language and Orientation of Bees") is foundational;
 * the 2005 harmonic-radar paper (Riley et al., Nature, Rothamsted + Freie
 * Universitaet Berlin) ended the long-standing odour-vs-code controversy by
 * tracking individual recruits; the mechanical/robotic dance models (Michelsen
 * et al. 1989/1992; later RoboBee work in Berlin) tested the code by speaking
 * it to live colonies. Claims about how followers decode in darkness are kept
 * qualitative — that question remains genuinely open.
 */

export default {
  key: "honeybee-waggle-dance",
  publishedAt: "2026-03-10",
  category: "behaviour",
  tags: ["communication", "field-research", "animal-intelligence"],
  imageQueries: [
    "honey bee waggle dance diagram",
    "honey bees on honeycomb",
    "foraging honey bee Apis mellifera on flower",
  ],

  sources: [
    { title: "von Frisch, K. (1967) — The Dance Language and Orientation of Bees", publisher: "Harvard University Press", note: "The book-length synthesis of the decoding: waggle-run angle codes direction relative to the sun, waggle-run duration codes distance, sustained by a time-compensated sun compass. The work behind his share of the 1973 Nobel Prize." },
    { title: "Riley, J.R., Greggers, U., Smith, A.D., Reynolds, D.R. & Menzel, R. (2005) — 'The flight paths of honeybees recruited by the waggle dance', Nature 435", publisher: "Nature Portfolio", note: "Harmonic-radar tracking of individual recruits (Rothamsted Research and Freie Universitaet Berlin) showing they fly the advertised vector and correct for wind drift — settling the odour-vs-code controversy." },
    { title: "Michelsen, A., Andersen, B.B., Kirchner, W.H. & Lindauer, M. — 'Honeybees can be recruited by a mechanical model of a dancing bee' (Naturwissenschaften, 1989), with follow-ups in Behavioral Ecology and Sociobiology", publisher: "Springer", note: "The first robotic dancer: a mechanical model bee performed the figure-of-eight and recruited live foragers, at lower rates than real dancers. Later robot-bee work at Freie Universitaet Berlin refined the technique." },
    { title: "Seeley, T.D. (1995) — The Wisdom of the Hive", publisher: "Harvard University Press", note: "Colony-level reading of dance economics: accuracy and error sampling by followers, profitability coded into dance intensity, and swarm decision-making by competing dances." },
  ],

  en: {
    title: "The Waggle Dance: How a Bee Tells Her Sisters Where the Flowers Are",
    slug: "honeybee-waggle-dance",
    imageAlt: "Honey bees crowded around a dancer on the surface of the honeycomb",
    excerpt:
      "Inside its dark hive a bee tells her sisters where the flowers are, in direction and distance. How Karl von Frisch decoded the dance, and how radar, robots and video finally proved the bees read it.",
    seoTitle: "The Honeybee Waggle Dance: Code, Sun Compass and Proof",
    seoDescription:
      "A bee tells her sisters where the flowers are, in direction and distance. How von Frisch decoded the dance, and how radar proved the bees read it.",
    ogTitle: "The Waggle Dance: Directions in the Dark",
    ogDescription:
      "The only animal language we know that gives directions — and the machines that finally eavesdropped on it.",
    keywords: ["honeybee waggle dance", "how do bees communicate", "waggle dance meaning", "bee dance language", "how bees find flowers"],
    keyTakeaways: [
      "The waggle dance is the only non-human system known to transmit direction and distance — a genuine symbolic code for a location.",
      "On the vertical comb, the waggle run's angle against gravity codes the angle to the sun, and its duration codes distance.",
      "Bees measure distance by optic flow on the outward flight, and re-code the solar angle around the clock with an internal time-compensated sun compass.",
      "A long-running challenge claimed recruits only followed smell; 2005 harmonic-radar tracking showed individual bees fly the advertised vector.",
      "Mechanical and robotic dancers have spoken the language back to living colonies, while automatic decoding now maps where real bees forage.",
      "Dance precision declines with distance and dancers signal profitability, which keeps the signal largely honest — a wasted flight costs the dancer too.",
    ],
    faq: [
      {
        question: "What is the honeybee waggle dance?",
        answer:
          "A figure-of-eight movement a returning forager performs on the vertical face of the comb after finding food. The straight middle segment — the waggle run — is the message: its angle against vertical codes the direction of the food relative to the sun, and its duration codes distance. It is run in the almost total darkness of the hive, so followers read it through touch, sound and vibration.",
      },
      {
        question: "How does a bee know how far the food is?",
        answer:
          "She does not pace it out. Bees gauge the length of the outward flight from optic flow — the apparent motion of the ground streaming beneath them. The brain converts that into a waggle-run duration. In a famous laboratory test, bees flown down a narrow, heavily patterned tunnel returned dancing for a distance far longer than the tunnel actually was.",
      },
      {
        question: "Do all bees perform the waggle dance?",
        answer:
          "Only honey bees do. And not even all honey bees do it the same way: the dwarf and giant honey bees nest on open combs and dance on a horizontal surface with a direct view of the sun, so they need no gravity translation at all. The vertical version von Frisch decoded is a specialisation of the cavity-nesting species that moved the dance into darkness.",
      },
      {
        question: "Is the waggle dance proven, or still a theory?",
        answer:
          "The core claim is established. Karl von Frisch decoded the code and won the 1973 Nobel Prize for it. In 2005, harmonic-radar tracking of individual recruits at Rothamsted showed that bees leaving after a dance flew straight to the advertised site, and even corrected for wind drift — and displaced bees flew the coded vector. Mechanical dancers that 'spoke' the dance to real colonies and got recruitment confirm the mechanism from the other end.",
      },
    ],
    markdown: `Inside the hive it is dark, hot and crowded, and light barely reaches the surface of the comb. On that near-black wax, a returning forager does something strange: she pushes through the crowd, runs a short straight line while shaking her abdomen hard enough to blur, then loops back and runs the same short line again. The bees packed around her lean in, touching her with their antennae where there is nothing to see. Every one of them is reading a message — a patch of flowers exists, in a stated direction, at a stated distance. No other non-human animal is known to transmit information of that kind. This is the waggle dance, and it earned Karl von Frisch a share of the Nobel Prize in Physiology or Medicine.

## A discovery that arrived in small steps {#the-discovery}

The natural first answer was scent.

In the 1940s von Frisch trained bees to dishes of scented sugar water, then watched what the returning foragers did on the comb. Because every dish carried an odour, he initially concluded that the hive shared one piece of information — "this flower smells rich, go find it" — and that the dance was little more than a way to wake up the crowd.

Then he ran the experiment that broke the idea. He set the same scented solution at two separate locations, trained foragers to one of them, and watched the dancers. Bees that attended the dance flew to the place the dancer's movements indicated, not merely to the place that smelt right. Smell could stir an audience; it could not say where. He then moved the dancers from a horizontal surface, where a pointing bee could gesture toward the food directly, to the vertical face of the natural comb — where the same message had to survive being translated into a new frame of reference. It survived. Something systematic was passing between the bees, something that did not depend on smell.

Von Frisch wrote candidly that he had begun assuming the bees only exchanged the scent of flowers, and that the evidence had driven him, step by step, to a conclusion he would once have refused: the dance reports direction and distance. The lesson rhymes with a later discovery — {{link:elephant-infrasound|elephants communicate below the range of human hearing}}. In both cases the signal had been running the whole time, and the observer's senses were simply not built for the channel.

## What the dance actually says {#the-code}

On the vertical comb the dance is a figure of eight, and the message is the straight middle segment — the waggle run — where the bee moves forward while waggling her abdomen side to side.

Direction is the angle of that waggle run against straight up. Up on the comb means "toward the sun" in the field — or, to be precise, the sun's current bearing as seen from the hive. Run the waggle 45 degrees to the right of vertical, and you have said: "fly at 45 degrees to the right of the sun, as it stands right now."

Distance is the duration of the waggle run. The longer the run, the longer the flight. The scale is not universal — different colonies calibrate their own alphabet, and members of a single hive agree with one another. In the jargon of linguistics, it is a dialect.

Bees do not measure out a mileage figure and report it. They gauge the length of the outward flight through optic flow — the apparent motion of the ground streaming beneath them as they fly. Send a forager down a narrow, heavily patterned tunnel and she comes home dancing for a distance far longer than the few metres she actually travelled, because the visual stream reported "long way." One small laboratory trick, and the inner machinery of the distance code sits exposed.

And for food very close to the hive the whole apparatus folds: bees run a round dance with no straight segment and no direction at all. It says "nearby, go look." Precision is expensive, and bees spend it only when the flight justifies it.

## A sun compass that tells the time {#the-sun-compass}

There is an awkward clause buried in the code: the sun moves.

A forager who found her flowers at nine in the morning and dances at noon is reporting a different bearing with each passing hour, because the angle of the food relative to the sun shifts relentlessly across the day. To broadcast without replaying the memory of her own flight, she has to keep re-coding: converting an old memory into the sun's current position. Bees manage this with an internal biological clock — a time-compensated sun compass.

Researchers pushed the point further. With the sun itself hidden, bees still oriented accurately whenever a patch of blue sky showed its polarisation pattern, which they read through ultraviolet receptors in the membrane-like dorsal rim of the eye. Only beneath complete cloud cover did the compass fail.

The important transfer happens first. A bee cannot run a compass bearing across a vertical wall in the dark — so she converts the solar angle into an angle against gravity, which she can feel with her own body and which her followers can feel too. An aerial co-ordinate, in other words, becomes a physical reference that works in pitch darkness. It is an act of translation performed by an insect whose whole brain fits behind a sesame seed.

## Reading the followers {#evidence}

For a long time the secure part of the story stopped at the dancer. No one had watched the dark interior of the hive and shown that followers convert the wiggle into a flight plan. Adrian Wenner and his colleagues argued for years that the recruits read no code whatever — they picked up the flower's odour from the dancer, left the hive, and hunted by smell, which would have collapsed the "language" into taste-and-search. This was the same difficulty that has dogged every talking-animal claim and shaped the rigid protocols behind {{link:alex-parrot|Alex the grey parrot}}: is the listener truly extracting meaning, or is a cheaper, accidental, olfactory explanation doing the work?

The answer came from tracking hardware. In 2005, researchers followed individual recruits with harmonic radar — tiny transponders glued to real bees heading out after watching a dance. The bees flew almost straight to the advertised site, then spent time casting about, which dissolved the old puzzle of why recruits were slow to arrive. When recruits were deliberately displaced up to 250 metres from the hive, they flew in the direction that would have taken them to the food if they had departed from home — not toward the food from where they stood. They were flying the coded vector, not chasing a scent plume and not trailing a dancer.

Then the language was spoken back to the bees. Michelsen and his colleagues built a mechanical dancer — a model bee performing the figure of eight with vibrating wings — and real colonies accepted it as a recruiter, following its instructions into the field. Recruitment was weaker than the genuine article, but it happened. Later robot bees in Berlin refined the trick until dance-followers left the hive and set off along a vector a machine had danced. And in recent years researchers reversed the direction of the eavesdropping: they decode dances from video to map the landscapes real colonies forage over — an ecological survey transmitted by the bees themselves.

## Precision, error and an honest signal {#accuracy}

The dance is not a GPS fix. It is deliberately approximate, and the scatter grows with distance — one reason a follower in the darkness samples run after run before committing, averaging her way toward a usable heading. The earliest studies found that the discrepancy between the advertised and the actual bearing and distance widened steadily as foraging trips lengthened.

Rough, but honest. A wrong instruction sends a sister on a wasted flight, and the colony pays for it. So the same dance that reports direction and distance also reports value — how briskly the bee runs it, how many times she repeats it, how quickly she stops — and as a flower patch drains dry, the dances slow and fade. In swarm decision-making the identical machinery chooses a nest site: scouts dance the merits of competing cavities, followers compare, and the colony reaches a consensus the way a market does. It works because every dancer is fined in flight-time for her own mistakes.

## Not every bee in the world dances this way {#variation}

The waggle dance is a honey-bee invention, and honey bees are not all alike. The dwarf honey bee lives on a single exposed comb in the open air and dances on its horizontal top, where there is light and a direct line to the sun — she aims the whole performance at the sun's position and needs no gravity translation. The giant honey bee, on its great open combs, dances in the open as well. It was the cavity-nesting lineages, the ones that carried the dance into darkness, that evolved the vertical code von Frisch decoded. Colonies also carry dialect differences, and the code flexes with season and local conditions.

What still defeats researchers is the decoding itself: the follower reads the message in darkness, and nobody has pinned down which signals actually carry it — the wing buzz, the air currents playing on the antennal receptors, the vibrations passing through the comb, or sheer physical contact. Nor is it clear whether the follower holds an abstract angle in her mind and then flies it, or replays, as a kind of memory, the vector of a flight she has not yet taken. Von Frisch called the dance a language, and decades of follow-up have made the word defensible — it has grammar and pragmatics, not merely pointing. Whether it is truly symbolic inside a bee's head is one of the field's oldest open questions, and it runs on a path opposite to the individual cleverness of {{link:crow-intelligence|crows}}: the intelligence here is distributed, pooled across a colony the size of a fist, and written into the nervous system by selection rather than by learning.
`,
  },

  ar: {
    title: "رقصة النحل الاهتزازية: كيف تخبر نحلةٌ أخواتها أين توجد الأزهار",
    slug: "honeybee-waggle-dance",
    imageAlt: "نحلات عسل محتشدة حول راقصة على سطح قرص الشمع",
    excerpt:
      "داخل الخلية المظلمة تُخبر نحلةٌ أخواتها أين توجد الأزهار: في الاتجاه وعلى المسافة. كيف فكّ كارل فون فريش شفرة الرقصة، وكيف أثبت الرادار والروبوتات والفيديو أن النحل يقرأها فعلًا.",
    seoTitle: "رقصة النحل الاهتزازية: الشفرة والبوصلة الشمسية والبرهان",
    seoDescription:
      "تُخبر نحلةٌ أخواتها أين توجد الأزهار، في الاتجاه وعلى المسافة. كيف فكّ فون فريش الرقصة، وكيف أثبت الرادار أن النحل يقرأها فعلًا.",
    ogTitle: "رقصة الاهتزاز: توجيهات في العتمة",
    ogDescription:
      "لغة الحيوان الوحيدة المعروفة التي تعطي توجيهات — والآلات التي تلقفت أخيرًا ما يدور فيها.",
    keywords: ["رقصة النحل الاهتزازية", "كيف يتواصل النحل", "معنى رقصة الاهتزاز", "لغة رقص النحل", "كيف يجد النحل الأزهار"],
    keyTakeaways: [
      "رقصة الاهتزاز هي النظام الوحيد المعروف خارج الإنسان الذي ينقل الاتجاه والمسافة — شفرة رمزية حقيقية للمكان.",
      "على القرص الشاقولي، ترمّز زاوية مسار الاهتزاز مقابل الجاذبية الزاويةَ إلى الشمس، وترمّز مدته المسافةَ.",
      "يقيس النحل المسافة بالتدفق البصري أثناء الرحلة نحو الخارج، ويعيد ترميز الزاوية الشمسية عبر النهار بساعةِ بوصلةٍ داخلية.",
      "زعمت نظريةٌ طويلة الأمد أن المجندات تتبع الشمّ فقط؛ وأظهر تتبع عام 2005 بالرادار التوافقي أن النحل يطير المتجه المُعلَن.",
      "رقّصت نحلٌ ميكانيكية وروبوتية اللغةَ أمام مستعمرات حية من جديد، بينما يرسُم الفكّ الآلي اليوم خريطةَ رحلات النحل الفعلية.",
      "تنخفض دقة الرقصة كلما بعُد الغذاء، وترمّز الراقصة كذلك ربحية المصدر، فيبقى الإعلان صادقًا إلى حدٍّ كبير — فالرحلة الضائعة تكلف الراقصة نفسها.",
    ],
    faq: [
      {
        question: "ما رقصة النحل الاهتزازية؟",
        answer:
          "حركة على شكل الرقم ثمانية تؤديها نحلةٌ عائدة على الوجه الشاقولي للقرص بعد أن تجد الغذاء. والقطعة المستقيمة الوسطى — مسار الاهتزاز — هي الرسالة: زاويتُه مقابل العمودي ترمّز اتجاهَ الغذاء نسبةً إلى الشمس، ومدتُه ترمّز المسافة. تُؤدى في عتمة الخلية شبه الكاملة، لذا يقرؤها التابعون عبر اللمس والصوت والاهتزاز.",
      },
      {
        question: "كيف تعرف النحلة مدى بُعد الغذاء؟",
        answer:
          "لا تقيسه مشيًا ولا عدًّا. فالنحل يقدّر طول الرحلة من التدفق البصري — الحركة الظاهرية للأرض وهي تتقاذف تحته أثناء الطيران، ويحوّلها الدماغ إلى مدة مسار اهتزاز. وفي اختبار مخبري شهير، حلّقت نحلات في نفق ضيق ذي جدران منقوشة بكثافة، فعدن ترقصن لمسافة أطول بكثير من طول النفق الحقيقي.",
      },
      {
        question: "هل تؤدي كل النحلات رقصة الاهتزاز؟",
        answer:
          "نحل العسل وحده يفعل ذلك، وليس كل نحل العسل على الطريقة نفسها: فالنحلة القزمية والعملاقة تبنيان أقراصًا مكشوفة وترقصان على سطح أفقي بنظر مباشر إلى الشمس، فلا تحتاجان أية ترجمة جاذبية. أما النسخة الشاقولية التي فكّها فون فريش فاختصاصٌ من الأنواع التي تعيش في التجاويف والتي نقلت الرقصة إلى الظلام.",
      },
      {
        question: "هل رقصة الاهتزاز مُثبَتة أم ما تزال نظرية؟",
        answer:
          "النواة الأساسية مُثبَتة. ففكّ فون فريش الشفرة ونال على ذلك جائزة نوبل في الطب عام 1973. وفي عام 2005 أظهر التتبع بالرادار التوافقي لمجنداتٍ فردياتٍ أن النحل الذي يغادر بعد الرقصة يطير مباشرة إلى الموقع المُعلَن ويصحح حتى انحراف الريح، وأن النحل المنقول إلى موقع آخر يطير المتجه المرمَّز. أما الراقصات الميكانيكية التي «تحدثت» اللغة إلى مستعمرات حية وحققت تجنيدًا، فتؤكد الآلية من الطرف الآخر.",
      },
    ],
    markdown: `داخل الخلية ظلامٌ وحرارةٌ وازدحام، وبالكاد يبلغ الضوء سطح قرص الشمع. وعلى ذلك الشمع شبه المظلم تفعل نحلةٌ عائدة شيئًا غريبًا: تشقُّ طريقها في الزحام، وتجري خطًا قصيرًا مستقيمًا تهتز خلاله بطنُها بعنف حتى تكاد لا تُرى، ثم تلتف لتعود وتكرر الخط القصير نفسه. والنحلات المحتشدة حولها تنحني لتنالها بقرون استشعارها حيث لا وجود لأي شيء يُرى. كل واحدة منهن تقرأ رسالة: توجد بقعةُ أزهار، في اتجاهٍ محدد، وعلى مسافةٍ محددة. لا يُعرف عن أي حيوان غير الإنسان أنه يُرسل هذا النوع من المعلومات. تلك هي رقصة الاهتزاز، وهي التي منحت كارل فون فريش نصيبه من جائزة نوبل في الطب وعلم وظائف الأعضاء.

## اكتشاف وصل على مراحل صغيرة {#the-discovery}

الإجابة الطبيعية الأولى كانت الرائحة.

في أربعينيات القرن الماضي درَّب فون فريش نحلًا على أطباق ماء سكر معطَّر، ثم راقب ما تفعله النحلات العائدة على القرص. ولأن كل طبق حمل رائحة، خلص في البداية إلى أن الخلية تتبادل معلومةً واحدة فقط — «هذه الزهرة غنية، ابحثن عنها» — وأن الرقصة لا تتجاوز كونها وسيلة لإيقاظ الجمهور.

ثم أجرى التجربة التي كسرت الفكرة. وضع المحلول المعطر نفسه في موقعين منفصلين، ودرَّب النحلات على أحدهما، وراقب الراقصات. فالنحلات التي تابعت الرقصة طارت إلى الموضع الذي أشارت إليه حركة الراقصة، لا إلى الموضع الذي يفوح بالرائحة فحسب. الرائحة قادرة على إشعال الحماس؛ لا على الإشارة إلى المكان. ثم نقل الراقصات من سطحٍ أفقي، حيث يمكن لنحلة أن تُشير بجسدها نحو الطعام مباشرة، إلى الوجه الشاقولي للقرص الطبيعي — حيث كان على الرسالة نفسها أن تصمد أمام إعادة الترميز في نظام إحداثياتٍ جديد. فصمدت. شيءٌ منهجي كان ينتقل بين النحلات، شيءٌ لا يعتمد على الرائحة إطلاقًا.

وكتب فون فريش بصراحة أنه بدأ بافتراض أن النحل لا يتبادل سوى رائحة الأزهار، وأن الأدلة ساقته خطوةً خطوة نحو نتيجة كان ليرفضها يومًا: الرقصة تُخبر بالاتجاه والمسافة. والدرس هنا يشبه اكتشافًا لاحقًا — أن {{link:elephant-infrasound|الفيلة تتخاطب بترددات تحت مستوى سمع الإنسان}}. في الحالتين كانت الإشارة تجري طوال الوقت، وصُنعت حواس المراقب ببساطة لغير تلك القناة.

## ماذا تقول الرقصة فعلًا {#the-code}

على القرص الشاقولي تبدو الرقصة كالرقم ثمانية، والرسالة في القطعة المستقيمة الوسطى — مسار الاهتزاز — حيث تتقدم النحلة إلى الأمام وهي تهز بطنها يمينًا ويسارًا.

الاتجاه هو زاوية هذا المسار بالنسبة إلى العمودي الصاعد. فالصعود على القرص يعني «نحو الشمس» في الحقل، أو بدقة أكبر، «نحو سمت الشمس الحالي كما يُرى من الخلية». أجرِ المسار مائلًا 45 درجةً يمين العمود، وستكون قد قلت: «طيروا بزاوية 45 درجةً يمين الشمس كما هي واقفة الآن».

المسافة هي مدة مسار الاهتزاز. كلما طال المسار طالت الرحلة. والمقياس ليس موحدًا — فالمستعمرات المختلفة تعاير أبجديتها الخاصة، وأفراد الخلية الواحدة يتفقون فيما بينهم. بلغة علم اللغة، هذا ما يُسمى لهجة.

والنحلة لا تقيس مسافةً بالميل ثم تُسرِّب الرقم. إنها تقدّر طول الرحلة عبر التدفق البصري — الحركة الظاهرية للأرض وهي تتقاذف تحتها أثناء الطيران. أرسل نحلةً عائدة عبر نفقٍ ضيق جدًا ذي جدران منقوشة بكثافة، وستعود ترقص لمسافةٍ أطول بكثير من الأمتار القليلة التي قطعتها فعلًا، لأن تيار الرؤية أبلغها «طريقٌ طويل». خدعة مختبرية صغيرة، وينكشف الغشاء الذي تقوم عليه شفرة المسافة.

وعند الطعام القريب جدًا من الخلية تنطوي الآلة كلها: تجري النحلة رقصةً دائرية بلا قطعة مستقيمة ولا اتجاهٍ أصلًا. إنها تقول: «في الجوار، ابحثن». الدقة مكلفة، ولا ينفقها النحل إلا حين تبررها الرحلة.

## بوصلة شمسية تعرف الساعة {#the-sun-compass}

في الشفرة فقرة محرجة: الشمس تتحرك.

نحلةٌ وجدت أزهارها في التاسعة صباحًا وترقص ظهرًا تُبلغ سماً مختلفًا مع كل ساعة، لأن زاوية الطعام بالنسبة إلى الشمس تتبدل بلا توقف عبر النهار. ولكي تُرسل دون إعادة تشغيل ذاكرة رحلتها، عليها أن تواصل إعادة الترميز: تحويل ذاكرة معلمٍ قديم إلى موضع الشمس الحالي. والنحل يفعل هذا بساعةٍ بيولوجية داخلية — بوصلةٌ شمسية معوَّضة الزمن.

ودفع الباحثون الفكرة أبعد. فمع إخفاء الشمس نفسها، ما تزال النحلات تتوجه بدقةٍ ما دامت قطعةٌ من السماء الزرقاء كشفت نمط استقطابها، الذي يقرأنه عبر مستقبلات الضوء فوق البنفسجي في الحافة الظهرية للعين. ولم تفشل البوصلة إلا تحت سماءٍ غائمة تمامًا.

والنقل الأهم يقع في البداية. لا تستطيع نحلةٌ رسمَ اتجاهٍ بالبوصلة على جدارٍ عمودي في العتمة؛ لذا تحوِّل الزاوية الشمسية إلى زاويةٍ مقابل الجاذبية، يستشعرها جسدُها هي ويستطيع التابعون استشعارها كذلك. إحداثيٌّ جوي، بعبارة أخرى، يتحول إلى مرجعٍ فيزيائي يعمل في ظلامٍ مطبق. إنه فعل ترجمة، يؤديه حيوانٌ دماغه كله أصغر من حبة السمسم.

## كيف تُقرأ الرقصة وتُثبت {#evidence}

لعقودٍ انتهى الجزء الآمن من القصة عند الراقصة. لم يرَ أحدٌ يومًا داخل الخلية المظلمة ويثبت أن التابعين يحولون الاهتزاز إلى خطة طيران. وظل أدريان وينر وزملاؤه يجادلون سنواتٍ بأن المجندات لا يقرأن أي كود إطلاقًا — إنهن يلتقطن رائحة الزهرة من الراقصة، ويغادرن الخلية، ويصِدْنَها بالشم، وهو ما كان يعني انهيار «اللغة» كلها إلى تذوقٍ وفتش. وهذه هي ذات المشكلة التي طاردت كل ادعاءٍ عن حيوانٍ متكلم، والتي صُنعت لأجلها البروتوكولات الصارمة وراء {{link:alex-parrot|ببغاء أليكس الرمادي}}: هل يستخرج المستمع المعنى فعلًا، أم تفسيرٌ أرخص، عَرَضي وشمّي، هو الذي يعمل؟

جاء الجواب من أدوات التتبع. ففي عام 2005 تتبّع باحثون مجنداتٍ فردياتٍ بالرادار التوافقي — أجهزة إرسال صغيرة تُلصق بنحلاتٍ حقيقية تغادر الخلية بعد مشاهدة الرقصة. طارت النحلات شبه مستقيمٍ إلى الموضع المُعلَن، ثم قضت وقتًا تبحث مبتورةً هنا وهناك، وهو ما حلَّ لغز تأخر المجندات القديم. وحين نُقلت مجنداتٌ عمدًا إلى مسافةٍ تصل إلى 250 مترًا من الخلية، طرن في الاتجاه الذي كان ليبلغ بهن الطعام لو انطلقن من منزلهن — لا نحو الطعام من موقعهن الجديد. كنّ يطرن متجهًا مرمَّزًا، لا يطاردن عمودَ رائحةٍ ولا يتبعن راقصة.

ثم أُعيدت اللغة إلى النحل متحدثةً من آلة. بنى ميكلسن وزملاؤه راقصةً ميكانيكية — نحلةً نموذجية تؤدي الرقم ثمانية بأجنحةٍ تهتز — فتقبلتها مستعمراتٌ حقيقية بوصفها مجندةً، وتبعن تعليماتها إلى الحقل. كان التجنيد أضعف من الأصل، لكنه حدث. ثم حسّنت نحلٌ روبوتية لاحقة في برلين الحيلة حتى غادرت متابعاتُ الرقصة الخلية وانطلقت على متجهٍ رقصته آلة. وفي السنوات الأخيرة قلب الباحثون جهة التنصت: إذ يفكّون الرقصات من الفيديو ليرسموا خريطة المناظر التي تترعى عليها المستعمرات فعلًا — مسحٌ بيئي تبعثه النحلات نفسها مجانًا.

## دقة، وخطأ، وإشارة صادقة {#accuracy}

الرقصة ليست إحداثيات نظام تحديد المواقع. إنها تقريبيةٌ متعمدة، ويزداد تبعثرُها مع المسافة — وهو أحد أسباب أن التابع في العتمة يقتطع مسارًا بعد مسارٍ قبل أن يلتزم، مؤلفًا من ذلك وسطًا عمليًا لاتجاهه. ووجدت الدراسات المبكرة أن التباين بين الموضع المُعلَن والموضع الحقيقي، في الاتجاه والمسافة، يتسع باطرادٍ كلما طالت رحلة البحث.

تقريبيةٌ لكن صادقة. فالإعلان الخاطئ يُرسل أختًا في رحلةٍ ضائعة، وتدفع المستعمرة الثمن. لذلك فالرقصة التي تُخبر بالاتجاه والمسافة تُخبر بالجودة أيضًا — سرعةُ أدائها، وعددُ مرات تكرارها، وسرعةُ توقفها — وحين تجف بقعة الأزهار تبطئ الرقصات وتخفت. وفي اتخاذ القرار عند التطريد تعمل الآلية نفسها على اختيار العش: ترقص كاشفاتُ المواقع مميزات التجاويف المتنافسة، ويرنُّ التابعون بينها، فتبلغ المستعمرة توافقًا كما يبلغه سوق. وهذا ينجح لأن كل راقصة تدفع غرامة أيام طيرانها عن أخطائها.

## ليس كل نحل العالم يرقص هكذا {#variation}

رقصة الاهتزاز اختراعٌ من اختراعات نحل العسل، ونحل العسل ليس واحدًا. فالنحلة القزمية تعيش على قرصٍ واحد مكشوف في الهواء الطلق وترقص على سطحه الأفقي حيث الضوء والخط المستقيم إلى الشمس — إنها توجّه العرض كله إلى موضع الشمس ولا تحتاج أية ترجمة جاذبية أصلًا. والنحلة العملاقة، على أقراصها الهائلة المكشوفة، ترقص في العراء كذلك. ولم يكن التحويل الشاقولي الذي فكَّه فون فريش إلا ابتكارَ السلالات التي تعشش في التجاويف وتلك التي نقلت الرقصة إلى الظلام. وتحمل المستعمرات أيضًا لهجاتٍ مختلفة، ويلين الكود مع الفصول والظروف المحلية.

وما يزال يهزم الباحثين هو الفكُّ نفسه: التابع يقرأ الرسالة في الظلام، ولا أحد عيَّن بعد ما هي الإشارات التي تحملها فعلًا — أهي طنين الأجنحة، أم تيارات الهواء على قرون الاستشعار، أم اهتزازاتٌ تمر في القرص، أم مجرد التماس الجسدي المتكرر؟ ولا يزال غير واضح إن كان التابع يحمل في ذهنه زاويةً مجردةً ثم يطير بها، أم يعيد تشغيلَ، كنوعٍ من الذاكرة، متجهَ رحلةٍ لم يطِرْها بعد. سمَّى فون فريش الرقصة لغةً، وعقودٌ من العمل اللاحق جعلت الكلمة قابلةً للدفاع — فيها نحوٌ وتداولٌ، لا مجرد إشارةٍ بالإصبع. وهل هي رمزية فعلًا داخل رأس النحلة، فذلك من أقدم الأسئلة المفتوحة في تواصل الحيوانات، وهو يسير في دربٍ معاكسٍ لذكاء الأفراد عند طيورٍ مثل {{link:crow-intelligence|الغربان}}: الذكاء هنا موزَّع، تجمعه مستعمرةٌ بحجم قبضة اليد، وتكتبه الانتخابات الطبيعية في الجهاز العصبي لا التعلم.
`,
  },
};