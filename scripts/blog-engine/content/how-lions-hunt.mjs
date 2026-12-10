/**
 * How lions hunt.
 *
 * SOURCING NOTE: strong. Schaller's Serengeti work and the Etosha research on
 * cooperative hunting roles established the mechanics; the "lazy male" myth is
 * corrected by studies showing males hunt effectively in cover, just not in the
 * open where they are usually observed.
 */

export default {
  key: "how-lions-hunt",
  publishedAt: "2026-05-01",
  category: "big-cats",
  tags: ["lion", "africa", "tanzania", "predation", "social-structure", "field-research"],
  imageQueries: [
    "lioness hunting stalking Serengeti",
    "Panthera leo lioness stalking prey",
    "lion pride hunting Africa",
  ],

  sources: [
    { title: "Schaller, G.B. (1972) — The Serengeti Lion: A Study of Predator-Prey Relations", publisher: "University of Chicago Press", note: "The foundational quantitative study of lion hunting success rates and technique." },
    { title: "Stander, P.E. (1992) — 'Cooperative hunting in lions: the role of the individual', Behavioral Ecology and Sociobiology 29", publisher: "Springer", note: "Etosha research documenting consistent individual roles ('wings' and 'centres') in cooperative hunts." },
    { title: "Funston, P.J., Mills, M.G.L. & Biggs, H.C. (2001) — 'Factors affecting the hunting success of male and female lions in the Kruger National Park', Journal of Zoology 253", publisher: "Cambridge University Press", note: "Evidence that male lions hunt effectively, particularly in dense cover." },
    { title: "Packer, C. & Pusey, A.E. — Serengeti Lion Project research on group size, foraging and cooperation", publisher: "University of Minnesota Lion Research Center", note: "Context on group hunting economics." },
  ],

  en: {
    title: "How Lions Actually Hunt",
    slug: "how-lions-hunt",
    imageAlt: "A lioness crouched low in grass, stalking prey",
    excerpt:
      "Lions fail far more often than they succeed, cannot run down anything at distance, and the males are not the idle passengers they are usually portrayed as. What decades of counting hunts established.",
    seoTitle: "How Do Lions Hunt? Success Rates, Roles and the Lazy Male Myth",
    seoDescription:
      "Lions are ambush hunters with modest success rates who rely on cover and cooperation. How pride hunting works, and why the idea that males do not hunt is wrong.",
    ogTitle: "How Lions Actually Hunt",
    ogDescription:
      "Mostly failure, always cover, and a male lion myth that comes from watching in the wrong habitat.",
    keywords: ["how do lions hunt", "lion hunting success rate", "do male lions hunt", "lion cooperative hunting", "lioness hunting"],
    keyTakeaways: [
      "Lions are ambush predators reliant on cover and short bursts of speed, not endurance — most hunts fail.",
      "Hunting success improves markedly at night and in cover; open ground in daylight is close to the worst case.",
      "Etosha research documented individuals occupying consistent roles in group hunts, described as 'wings' that flank and 'centres' that wait.",
      "The claim that male lions do not hunt is wrong: Kruger research found males hunt successfully, particularly in dense vegetation.",
      "Males are usually observed in open habitat where their size and mane make stalking harder, which is where the myth came from.",
      "Group hunting does not always raise per-lion food intake — its benefits include defending kills from hyenas and other lions.",
    ],
    faq: [
      {
        question: "What is a lion's hunting success rate?",
        answer:
          "Low. Depending on prey species, habitat, group size and time of day, a substantial majority of hunts fail. Success improves markedly at night, in cover, and when hunting cooperatively against certain prey — but the baseline is that most stalks do not end in a kill.",
      },
      {
        question: "Do male lions hunt?",
        answer:
          "Yes. The popular claim that males rely entirely on lionesses is wrong. Research in Kruger found male lions hunting successfully, particularly in dense vegetation where their size is less of a disadvantage. The misconception arises because males are most often observed in open habitat, where they are conspicuous and hunt less effectively.",
      },
      {
        question: "Why do lions hunt at night?",
        answer:
          "Because their vision is better adapted to low light than that of most of their prey. Lions have a reflective layer behind the retina that improves night vision considerably. Darkness also provides concealment, which matters enormously for an animal that must approach within a short distance before charging.",
      },
      {
        question: "Do lions hunt cooperatively?",
        answer:
          "In some populations, in a genuinely coordinated way. Research at Etosha documented individual lionesses consistently occupying the same roles — some circling to flank prey, others waiting in position for prey to be driven toward them. Elsewhere, group hunts look more like several animals hunting at once than a coordinated plan.",
      },
    ],
    markdown: `The image of a lion hunt is a sprint across open grass ending in a kill. Almost every element of that is wrong.

Lions are not fast over distance. They are not built for pursuit. And most of the time, they fail.

## Built for the last thirty metres {#the-body}

A lion's physiology is specialised for a very short, very violent effort.

Enormous forelimb and shoulder musculature, retractable claws that grip a moving animal, a bite that holds rather than slices, and enough mass to bring down prey several times heavier than any individual lion.

What it does not have is endurance. A lion's heart and lungs are small relative to its bulk. It overheats fast. A charge that continues past a short distance is a charge that fails, because the prey — built for exactly the sustained running the lion cannot do — simply pulls away.

Everything about lion hunting technique follows from that constraint. The entire problem is getting close enough that the sprint is short.

This is the opposite of the endurance strategy used by {{link:lion-hyena-rivalry|spotted hyenas}}, which run prey down over long distances, and of the acceleration-based approach of the cheetah described in {{link:cheetah-speed|how fast a cheetah really is}}.

## Cover, and darkness {#cover}

Two things determine whether a lion gets close enough.

The first is cover — grass, scrub, a drainage line, broken ground. Lions stalk low, freeze when prey looks up, and use whatever the landscape provides. On genuinely open ground against alert prey, they mostly do not succeed.

The second is darkness. Lions see considerably better in low light than most of their prey, helped by a reflective layer behind the retina that gives light a second pass across the photoreceptors. Hunting success rises at night, and rises further on dark nights.

This creates an observation problem that has distorted the popular understanding of the entire species. Tourists and film crews watch in daylight, largely in open habitat, because that is when and where lions are visible. That is also precisely when and where lions hunt least effectively.

## The roles {#roles}

The most interesting finding on lion hunting concerns coordination.

Research in Etosha in Namibia documented lionesses occupying consistent individual roles across many hunts. Some animals reliably acted as "wings" — circling wide to flank the prey and drive it in a particular direction. Others acted as "centres", holding position and waiting for prey to be pushed toward them.

Individuals occupied the same role repeatedly, and hunts in which animals occupied their usual positions were more successful than those in which they did not.

This is genuine role differentiation, not simply several animals converging on the same target. It is worth flagging that it is not universal — in other populations and habitats group hunts look much less structured — but where it occurs it represents cooperation of a fairly sophisticated kind.

## The male lion question {#males}

The most persistent claim about lion hunting is that males do not do it, living instead on kills made by lionesses.

It is wrong, and the reason it spread is the observation bias described above.

Research in Kruger examined hunting by both sexes and found males hunting successfully — particularly in dense vegetation, where they used cover to compensate for their size and conspicuousness. In thick bush, a male's greater mass is an advantage in bringing down large prey such as buffalo, and the habitat conceals the approach.

What is true is that males hunt less in open habitat, which is where they are usually watched. A large male with a dark mane crossing open ground in daylight is not going to catch much.

What is also true is that males eat first at kills they did not make, which looks like idleness and is better understood as division of labour. A male's contribution to the pride is territorial defence — patrolling boundaries, confronting rival males, and holding carcasses against hyena clans, which as {{link:lion-hyena-rivalry|the lion–hyena relationship}} shows often decides whether a kill is retained at all.

A pride without males keeps fewer of its kills and loses more cubs. That is the trade.

## Why hunt in a group at all {#group}

There is a persistent puzzle in the literature: group hunting does not always increase the food each lion gets.

A larger group catches more, but the kill is shared more ways. In many circumstances a solitary lion or a pair would eat as well or better per animal.

Several explanations operate together. Groups can take larger and more dangerous prey — buffalo hunting in particular is close to impossible alone. Groups defend kills far more effectively against hyenas and rival lions. And group living has benefits that are not about hunting at all: communal cub rearing, and defence of cubs against incoming males, which is the central pressure described in {{link:why-lions-kill-cubs|why male lions kill cubs after a takeover}}.

Lion sociality is not primarily a hunting adaptation. It is a territory-and-cub adaptation that hunting has adjusted to.

## What they actually eat {#prey}

Lions take a wide range of prey, and the composition varies by ecosystem.

In the Serengeti, wildebeest and zebra dominate seasonally, tracking the movements of the migration. In southern African systems, buffalo are more prominent. Warthog, impala, giraffe, and — rarely and dangerously — young elephants all appear.

They also scavenge readily. This is worth stating plainly because of the reputational asymmetry: lions are popularly regarded as noble hunters and hyenas as scavengers, and the reality is that both hunt and both steal, with the balance depending on ecosystem rather than on character.

The seasonal availability of prey is what makes events like {{link:wildebeest-migration|the great migration}} so consequential for predator populations — a period of abundance followed by a period of scarcity, repeated annually.

## The realistic picture {#picture}

A lion spends most of its day inactive, conserving energy. It hunts mainly at night, mostly using cover, mostly unsuccessfully. When it succeeds, it may eat an enormous quantity in one sitting and then go days without.

That is a less cinematic animal than the one in the footage, and it is a considerably better-adapted one. The failures are not incompetence. They are the cost structure of a predator that must get within a few dozen metres of an animal that is watching for exactly that.
`,
  },

  ar: {
    title: "كيف تصطاد الأسود فعلًا",
    slug: "how-lions-hunt",
    imageAlt: "لبؤة منبطحة في العشب تتسلل نحو فريسة",
    excerpt:
      "تفشل الأسود أكثر بكثير مما تنجح، ولا تستطيع إدراك شيء على مسافة، والذكور ليست الركاب الخاملين كما تُصوَّر عادةً. ما أثبتته عقود من إحصاء الصيدات.",
    seoTitle: "كيف تصطاد الأسود؟ معدلات النجاح والأدوار وخرافة الذكر الكسول",
    seoDescription:
      "الأسود مفترسات كمين تعتمد على الغطاء والتعاون بمعدلات نجاح متواضعة. كيف يعمل صيد القطيع، ولماذا فكرة أن الذكور لا تصطاد خاطئة.",
    ogTitle: "كيف تصطاد الأسود فعلًا",
    ogDescription: "فشل في الغالب، وغطاء دائمًا، وخرافة عن ذكر الأسد نشأت من المراقبة في الموئل الخطأ.",
    keywords: ["كيف تصطاد الأسود", "معدل نجاح صيد الأسود", "هل تصطاد ذكور الأسود", "الصيد التعاوني عند الأسود", "صيد اللبؤة"],
    keyTakeaways: [
      "الأسود مفترسات كمين تعتمد على الغطاء واندفاعات سرعة قصيرة لا على التحمل — وأغلب الصيدات تفشل.",
      "يتحسن نجاح الصيد تحسنًا ملحوظًا ليلًا وفي الغطاء؛ أما الأرض المكشوفة نهارًا فقريبة من أسوأ الحالات.",
      "وثّقت أبحاث إيتوشا أفرادًا يشغلون أدوارًا ثابتة في الصيد الجماعي، وُصفت بـ«الأجنحة» التي تلتف و«المراكز» التي تنتظر.",
      "الادعاء بأن ذكور الأسود لا تصطاد خاطئ: فقد وجدت أبحاث كروغر أن الذكور تصطاد بنجاح، خصوصًا في النباتات الكثيفة.",
      "تُرصد الذكور عادةً في موئل مكشوف حيث يجعل حجمها ولبدتها التسلل أصعب، ومن هنا جاءت الخرافة.",
      "الصيد الجماعي لا يرفع دائمًا حصة كل أسد من الغذاء — فمن منافعه الدفاع عن الفرائس ضد الضباع والأسود الأخرى.",
    ],
    faq: [
      {
        question: "ما معدل نجاح صيد الأسد؟",
        answer:
          "منخفض. فبحسب نوع الفريسة والموئل وحجم المجموعة ووقت اليوم، تفشل أغلبية كبيرة من الصيدات. ويتحسن النجاح تحسنًا ملحوظًا ليلًا وفي الغطاء وعند الصيد تعاونيًا ضد فرائس بعينها — لكن الأصل أن أغلب عمليات التسلل لا تنتهي بفريسة.",
      },
      {
        question: "هل تصطاد ذكور الأسود؟",
        answer:
          "نعم. والادعاء الشائع بأن الذكور تعتمد كليًا على اللبؤات خاطئ. فقد وجدت أبحاث في كروغر ذكور أسود تصطاد بنجاح، خصوصًا في النباتات الكثيفة حيث يقل ضرر حجمها. وينشأ سوء الفهم لأن الذكور تُرصد غالبًا في موئل مكشوف، حيث تكون بارزة وتصطاد بكفاءة أقل.",
      },
      {
        question: "لماذا تصطاد الأسود ليلًا؟",
        answer:
          "لأن بصرها أفضل تكيّفًا مع الضوء الخافت من بصر أغلب فرائسها. فللأسود طبقة عاكسة خلف الشبكية تحسّن الرؤية الليلية كثيرًا. والظلام يوفر كذلك تخفيًا، وهو بالغ الأهمية لحيوان يجب أن يقترب مسافة قصيرة قبل الاندفاع.",
      },
      {
        question: "هل تصطاد الأسود تعاونيًا؟",
        answer:
          "في بعض المجتمعات، بطريقة منسّقة فعلًا. فقد وثّقت أبحاث في إيتوشا لبؤات بعينها تشغل الأدوار نفسها باستمرار — بعضها يلتف لتطويق الفريسة، وأخرى تنتظر في موضعها لتُساق الفريسة نحوها. وفي مواضع أخرى يبدو الصيد الجماعي أشبه بعدة حيوانات تصطاد في آن منه بخطة منسّقة.",
      },
    ],
    markdown: `صورة صيد الأسد الراسخة في الأذهان هي عدوٌ سريع عبر عشب مكشوف ينتهي بفريسة تسقط تحت وطأة الاندفاع. وكل عنصر في تلك الصورة تقريبًا خاطئ، من التضاريس إلى المسافة إلى النتيجة.

فالأسود ليست سريعة على المسافات الطويلة. وليست مبنية للمطاردة أصلًا. وهي في أغلب محاولاتها تفشل، والفشل هو الحالة المعتادة لا الاستثناء.

## مبني للأمتار الثلاثين الأخيرة {#the-body}

فسيولوجيا الأسد متخصصة لجهد قصير جدًا وعنيف جدًا.

عضلات هائلة في الطرف الأمامي والكتف، ومخالب قابلة للسحب تُمسك حيوانًا متحركًا، وعضة تُطبق لا تقطع، وكتلة تكفي لإسقاط فريسة تفوق أي أسد منفرد وزنًا بأضعاف.

وما لا يملكه هو التحمل. فقلب الأسد ورئتاه صغيران قياسًا بضخامته. وهو يفرط في الحرارة سريعًا. والاندفاعة التي تمتد أبعد من مسافة قصيرة اندفاعة فاشلة، لأن الفريسة — المبنية لذلك الجري المتواصل الذي يعجز عنه الأسد — تبتعد ببساطة.

وكل شيء في تقنية صيد الأسود يتبع ذلك القيد. فالمشكلة كلها هي الاقتراب بما يكفي ليكون العدو قصيرًا.

وهذا نقيض استراتيجية التحمل التي تستخدمها {{link:lion-hyena-rivalry|الضباع المرقطة}}، التي تُنهك الفرائس على مسافات طويلة، ونقيض مقاربة التسارع عند الفهد الصياد الموصوفة في {{link:cheetah-speed|كم يبلغ الفهد الصياد من السرعة فعلًا}}.

## الغطاء، والظلام {#cover}

أمران يحددان هل يقترب الأسد بما يكفي.

الأول الغطاء — عشب، أو شجيرات، أو مجرى ماء، أو أرض متكسرة. فالأسود تتسلل منخفضة، وتتجمد حين ترفع الفريسة رأسها، وتستخدم ما يوفره المشهد. وعلى أرض مكشوفة فعلًا في مواجهة فريسة متيقظة، لا تنجح في الغالب.

والثاني الظلام. فالأسود ترى في الضوء الخافت أفضل بكثير من أغلب فرائسها، بمساعدة طبقة عاكسة خلف الشبكية تمنح الضوء مرورًا ثانيًا على المستقبلات الضوئية. فيرتفع نجاح الصيد ليلًا، ويرتفع أكثر في الليالي المظلمة.

وهذا يخلق مشكلة رصد شوّهت الفهم الشائع لهذا النوع كله. فالسياح وأطقم التصوير يراقبون نهارًا، في موئل مكشوف غالبًا، لأن ذلك هو متى وأين تكون الأسود مرئية. وهو أيضًا بالضبط متى وأين تصطاد الأسود بأقل كفاءة.

## الأدوار {#roles}

أكثر النتائج إثارة للاهتمام في صيد الأسود تتعلق بالتنسيق.

فقد وثّقت أبحاث في إيتوشا بناميبيا لبؤات تشغل أدوارًا فردية ثابتة عبر صيدات كثيرة. فبعض الحيوانات كانت تعمل بموثوقية «أجنحةً» — تلتف بعيدًا لتطويق الفريسة ودفعها في اتجاه بعينه. وأخرى تعمل «مراكز»، فتثبت في موضعها وتنتظر أن تُدفع الفريسة نحوها.

وشغل الأفراد الدور نفسه مرارًا، وكانت الصيدات التي شغلت فيها الحيوانات مواضعها المعتادة أنجح من تلك التي لم تفعل.

وهذا تمايز أدوار حقيقي، لا مجرد عدة حيوانات تتقارب على الهدف نفسه. ويجدر التنبيه إلى أنه ليس عامًا — ففي مجتمعات وموائل أخرى يبدو الصيد الجماعي أقل تنظيمًا بكثير — لكنه حيث يقع يمثل تعاونًا من نوع متطور نسبيًا.

## مسألة ذكر الأسد {#males}

أعند الدعاوى عن صيد الأسود أن الذكور لا تصطاد، بل تعيش على فرائس تقتلها اللبؤات.

وهي خاطئة، وسبب انتشارها هو انحياز الرصد الموصوف أعلاه.

فقد فحصت أبحاث في كروغر الصيد عند الجنسين ووجدت ذكورًا تصطاد بنجاح — خصوصًا في النباتات الكثيفة، حيث استخدمت الغطاء لتعويض حجمها وبروزها. ففي الأدغال الكثيفة تكون كتلة الذكر الأكبر ميزةً في إسقاط فرائس كبيرة كالجاموس، ويخفي الموئل الاقتراب.

والصحيح أن الذكور تصطاد أقل في الموئل المكشوف، وهو حيث تُراقب عادةً. فالذكر الضخم بلبدة داكنة يعبر أرضًا مكشوفة نهارًا لن يصطاد كثيرًا.

والصحيح كذلك أن الذكور تأكل أولًا من فرائس لم تقتلها، وهو ما يبدو خمولًا ويُفهم أفضل بوصفه تقسيم عمل. فإسهام الذكر في القطيع هو الدفاع الإقليمي — تفقّد الحدود، ومواجهة الذكور المنافسة، والاحتفاظ بالجثث في وجه عشائر الضباع، وهو ما يحسم كثيرًا هل يُحتفظ بالفريسة أصلًا، كما تبيّن {{link:lion-hyena-rivalry|العلاقة بين الأسود والضباع}}.

والقطيع بلا ذكور يحتفظ بفرائس أقل ويفقد أشبالًا أكثر. تلك هي المقايضة.

## لماذا الصيد في مجموعة أصلًا {#group}

ثمة لغز عنيد في الأدبيات: أن الصيد الجماعي لا يزيد دائمًا الغذاء الذي يناله كل أسد.

فالمجموعة الأكبر تصطاد أكثر، لكن الفريسة تُقسَّم على عدد أكبر. وفي ظروف كثيرة كان أسد منفرد أو زوج ليأكل بالقدر نفسه أو أفضل لكل حيوان.

وتعمل تفسيرات عدة معًا. فالمجموعات تستطيع أخذ فرائس أكبر وأخطر — وصيد الجاموس خصوصًا يقارب المستحيل منفردًا. والمجموعات تدافع عن الفرائس بكفاءة أعلى بكثير ضد الضباع والأسود المنافسة. وللعيش الجماعي منافع لا تتعلق بالصيد إطلاقًا: تربية الأشبال جماعيًا، والدفاع عنها ضد الذكور الوافدة، وهو الضغط المحوري الموصوف في {{link:why-lions-kill-cubs|لماذا تقتل ذكور الأسود الأشبال بعد الاستيلاء}}.

فاجتماعية الأسود ليست في المقام الأول تكيّفًا للصيد، بل تكيّفًا للأرض والأشبال تكيّف الصيدُ معه.

## ماذا تأكل فعلًا {#prey}

تأخذ الأسود مدى واسعًا من الفرائس، وتتباين التركيبة بحسب المنظومة.

ففي سيرينغيتي تهيمن الحيوانات البرية والحمير الوحشية موسميًا، متتبعةً حركة الهجرة. وفي منظومات جنوب أفريقيا يبرز الجاموس أكثر. ويظهر الخنزير الوحشي والإمبالا والزرافة، ونادرًا وبخطر، صغار الفيلة.

وهي تنبش الجيف بيسر كذلك. ويجدر قول هذا بوضوح بسبب التفاوت في السمعة: فالأسود تُعد شعبيًا صيّادة نبيلة والضباع نبّاشة، والواقع أن كليهما يصطاد وكليهما يسرق، والميزان يتوقف على المنظومة لا على الطبع.

والتوافر الموسمي للفرائس هو ما يجعل أحداثًا مثل {{link:wildebeest-migration|الهجرة العظيمة}} بالغة الأثر على مجتمعات المفترسات — فترة وفرة تليها فترة شح، تتكرران سنويًا.

## الصورة الواقعية {#picture}

يقضي الأسد معظم يومه خاملًا، مقتصدًا في الطاقة. ويصطاد أساسًا ليلًا، مستخدمًا الغطاء في الغالب، وفاشلًا في الغالب. وحين ينجح قد يأكل كمية هائلة في جلسة واحدة ثم يمضي أيامًا بلا طعام.

وهذا حيوان أقل سينمائية من الذي في اللقطات، وأفضل تكيفًا بكثير. فالإخفاقات ليست قصورًا، بل بنية الكلفة لمفترس عليه أن يبلغ بضع عشرات من الأمتار من حيوان يترقب ذلك بالضبط.
`,
  },
};
