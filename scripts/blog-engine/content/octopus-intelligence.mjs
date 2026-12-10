/**
 * Octopus intelligence.
 *
 * SOURCING NOTE: strong on the neuroanatomy and the documented behaviours
 * (coconut-carrying in Amphioctopus marginatus is filmed and published; Inky's
 * escape was reported by the aquarium itself). Deliberately cautious on
 * "octopus consciousness", which is philosophically contested and where most
 * popular writing overreaches.
 */

export default {
  key: "octopus-intelligence",
  publishedAt: "2026-08-02",
  category: "behaviour",
  tags: ["animal-intelligence", "field-research", "communication"],
  imageQueries: [
    "octopus underwater reef",
    "Octopus vulgaris common octopus",
    "octopus tentacles ocean",
  ],

  sources: [
    { title: "Finn, J.K., Tregenza, T. & Norman, M.D. (2009) — 'Defensive tool use in a coconut-carrying octopus', Current Biology 19(23)", publisher: "Cell Press", note: "Filmed and published documentation of Amphioctopus marginatus transporting coconut shells for later use as shelter." },
    { title: "Hochner, B., Shomrat, T. & Fiorito, G. (2006) — 'The octopus: a model for a comparative analysis of the evolution of learning and memory mechanisms', The Biological Bulletin 210", publisher: "Marine Biological Laboratory", note: "Neurobiology of octopus learning and the distributed nervous system." },
    { title: "Albertin, C.B. et al. (2015) — 'The octopus genome and the evolution of cephalopod neural and morphological novelties', Nature 524", publisher: "Nature Portfolio", note: "Genomic basis of cephalopod nervous system complexity." },
    { title: "Godfrey-Smith, P. (2016) — Other Minds: The Octopus and the Evolution of Intelligent Life", publisher: "Farrar, Straus and Giroux", note: "Philosophical treatment of cephalopod cognition; useful for framing what the evidence can and cannot support." },
  ],

  en: {
    title: "The Octopus Mind: Intelligence That Evolved Separately",
    slug: "octopus-intelligence",
    imageAlt: "An octopus on a reef with its arms spread across the rock",
    excerpt:
      "Two-thirds of an octopus's neurons are not in its brain. It solves problems, uses tools and escapes from sealed tanks — using a nervous system that evolved along a completely different path from ours.",
    seoTitle: "Octopus Intelligence: How Smart Are Octopuses Really?",
    seoDescription:
      "Octopuses have distributed nervous systems, use tools, and solve problems. What the evidence actually shows about cephalopod cognition, and where it stops.",
    ogTitle: "The Octopus Mind",
    ogDescription:
      "Two-thirds of its neurons are in its arms. The intelligence evolved separately from ours.",
    keywords: ["octopus intelligence", "how smart are octopuses", "octopus tool use", "cephalopod cognition", "octopus nervous system"],
    keyTakeaways: [
      "An octopus has around 500 million neurons, but roughly two-thirds of them are in its arms rather than its central brain.",
      "Arms retain a degree of independent processing and can execute movements without central direction.",
      "Veined octopuses have been filmed carrying coconut shell halves to reassemble later as shelter — a published case of tool use.",
      "Octopuses solve novel problems including opening containers, and show evidence of learning.",
      "Cephalopod and vertebrate intelligence evolved independently from a common ancestor with a very simple nervous system.",
      "Most octopus species are short-lived and largely asocial, which makes their cognition harder to explain by the usual social-intelligence arguments.",
    ],
    faq: [
      {
        question: "How intelligent are octopuses?",
        answer:
          "They solve novel physical problems, learn from experience, navigate mazes, open containers, and in at least one species carry objects for later use. Comparing that to a specific mammal is not meaningful — the nervous systems are organised too differently. What is clear is that octopuses do things that require flexible problem-solving rather than fixed responses.",
      },
      {
        question: "Is it true that octopuses think with their arms?",
        answer:
          "Partly. Roughly two-thirds of an octopus's neurons are distributed through its arms, and an arm retains significant local processing — a severed arm will still perform coordinated reflexive movements. The central brain appears to set goals while the arms handle much of the execution, which is a genuinely different architecture from the centralised vertebrate model.",
      },
      {
        question: "Do octopuses really use tools?",
        answer:
          "There is at least one well-documented case. Veined octopuses in Indonesia were filmed collecting coconut shell halves, carrying them across the seabed in an awkward 'stilt-walking' gait, and later assembling them into a shelter. Carrying an object at a present cost for future use is a reasonable definition of tool use.",
      },
      {
        question: "How long do octopuses live?",
        answer:
          "Most species live only one to two years. Females typically brood a single clutch of eggs, stop feeding, and die around the time the eggs hatch. This is one of the strangest facts about them: the cognitive capacity develops within a very short lifespan and cannot be passed on by teaching.",
      },
    ],
    markdown: `The last common ancestor of humans and octopuses lived somewhere in the region of six hundred million years ago, and it was a very simple animal — likely a small marine worm with a nervous system amounting to little more than a nerve net.

Everything either lineage subsequently built, it built independently.

That is the fact that makes octopuses worth the attention. They are not a slightly different version of familiar intelligence. They are a second attempt at the problem, run separately, and the answer they arrived at does not look like ours.

## The architecture {#architecture}

An octopus has roughly five hundred million neurons — broadly comparable to a dog.

The distribution is what differs. Around two-thirds of those neurons are not in the central brain. They are in the arms.

Each arm contains a large nerve cord and can process information and generate coordinated movement locally. A severed arm will continue to perform coordinated reflexive actions, reaching and grasping, for a period after separation. In the intact animal, the arms appear to handle much of the detail of movement while the central brain works at the level of intention.

This is not how a vertebrate is built. Our nervous system is strongly centralised: the brain issues instructions, and the periphery executes them. The octopus arrangement is closer to delegation — a central system that sets a goal and a distributed system that works out how to achieve it.

There is a reason for the difference. An octopus has no skeleton, and therefore no fixed joints. A human arm has a limited number of ways it can move. An octopus arm can bend at any point along its length, in any direction, and can also elongate, shorten and twist. Centrally computing every degree of freedom for eight such limbs would be enormously expensive. Delegating it is cheaper.

## The coconut {#tools}

The most-cited behavioural finding involves a small species in Indonesia.

Veined octopuses were filmed collecting discarded coconut shell halves from the seabed, cleaning them, and then carrying them — stacking one inside another and moving across open ground in an awkward, stiff gait that researchers described as stilt-walking. The animal is slower and more exposed while doing this than it would be otherwise.

Later, elsewhere, it assembles the halves into an enclosed shelter and hides inside.

The reason this was published rather than merely noted is the temporal structure. The octopus accepts a present cost — reduced mobility, increased exposure — for a benefit that does not exist yet, in a place it has not reached. That is a stronger claim than using a nearby object opportunistically.

Comparable behaviour appears across quite unrelated lineages: {{link:crow-intelligence|New Caledonian crows manufacture hooked tools}}, and the general question of which animals genuinely use tools is examined in {{link:animal-tool-use|which animals really use tools}}.

## The escapes {#escapes}

Aquarium staff have an extensive informal literature on octopus escapes, and the reported behaviours are consistent enough across facilities to be taken seriously.

Octopuses open jars and containers, including from the inside. They manipulate latches. They leave tanks, cross dry floors, and enter other tanks — often ones containing food. They have been reported to squirt water at lights and at particular staff members.

The best-known individual case is Inky, an octopus at the National Aquarium of New Zealand, who left his enclosure, crossed the floor, and entered a drainpipe leading to the sea. The aquarium reported it publicly.

Two features make these accounts interesting rather than merely amusing. The escapes are frequently novel — the animal has not practised the specific route. And a soft body with no rigid structure other than the beak can pass through any gap the beak fits through, which means an octopus's assessment of what is possible is very different from an observer's intuition.

## Where the evidence stops {#limits}

Octopus writing has a persistent overreach problem, so it is worth marking the boundary.

**Reasonably established:** flexible problem-solving; learning from experience; discrimination between individual humans in captivity; at least one clear case of object transport for future use; a genuinely distributed nervous system; rapid, sophisticated control of skin colour and texture.

**Not established:** that octopuses have experiences comparable to ours; that they possess self-awareness in any technical sense; that skin colour changes constitute a language; that individual arms have anything resembling independent minds.

The last of these gets repeated frequently and is not supported. Distributed processing is not the same as distributed consciousness, and the leap between them is philosophical rather than empirical.

The same discipline applies elsewhere in animal cognition — it is what separates the tested claims in {{link:elephant-mourning|research on elephant responses to death}} from the untested ones, and what made {{link:alex-parrot|Alex the parrot's protocols}} valuable.

## The strangest fact {#lifespan}

The hardest thing to reconcile is how briefly they live.

Most octopus species survive one to two years. Reproduction is typically terminal: a female lays a single clutch, guards it without feeding, and dies around the time it hatches. Males also die shortly after mating.

This creates a real puzzle. In vertebrates, high intelligence is generally associated with long life and extended social learning — a young animal learns from older ones over years, which is the pattern in {{link:orca-culture|orca dialects}} and {{link:echo-elephant|elephant matriarchs}}.

An octopus has none of that. It never meets its mother. It is largely solitary. Whatever it works out, it works out alone, within about eighteen months, and then it dies and takes it with it.

## Why it matters {#significance}

The octopus is the clearest available evidence that complex cognition is not a single evolutionary story.

Intelligence, in the sense of flexible problem-solving, arose at least twice on this planet along completely separate paths — once in a lineage with a centralised brain, long lifespans and social learning, and once in a short-lived, largely solitary mollusc with most of its neurons in its limbs.

That is a substantial result. It means the vertebrate arrangement is one solution rather than the solution, and it means the question "what does intelligence require?" has more than one answer.

Whatever it is like to be an octopus, it is almost certainly not like being a slightly stranger mammal.
`,
  },

  ar: {
    title: "عقل الأخطبوط: ذكاء تطوّر على مسار منفصل",
    slug: "octopus-intelligence",
    imageAlt: "أخطبوط على شعاب مرجانية باسطًا أذرعه على الصخر",
    excerpt:
      "ثلثا خلايا الأخطبوط العصبية ليست في دماغه. وهو يحل المشكلات ويستخدم الأدوات ويهرب من أحواض محكمة — بجهاز عصبي تطوّر على مسار مختلف تمامًا عن مسارنا.",
    seoTitle: "ذكاء الأخطبوط: كم هو ذكي فعلًا؟",
    seoDescription:
      "للأخطبوطات أجهزة عصبية موزعة، وتستخدم الأدوات، وتحل المشكلات. ما تُظهره الأدلة فعلًا عن إدراك رأسيات الأرجل، وأين تتوقف.",
    ogTitle: "عقل الأخطبوط",
    ogDescription: "ثلثا خلاياه العصبية في أذرعه. وذكاؤه تطوّر بمعزل عن ذكائنا.",
    keywords: ["ذكاء الأخطبوط", "كم الأخطبوط ذكي", "استخدام الأخطبوط للأدوات", "إدراك رأسيات الأرجل", "الجهاز العصبي للأخطبوط"],
    keyTakeaways: [
      "للأخطبوط نحو 500 مليون خلية عصبية، لكن ثلثيها تقريبًا في أذرعه لا في دماغه المركزي.",
      "تحتفظ الأذرع بقدر من المعالجة المستقلة وتستطيع تنفيذ حركات دون توجيه مركزي.",
      "صُوّرت أخطبوطات معرَّقة تحمل أنصاف قشور جوز الهند لتجميعها لاحقًا مأوى — وهي حالة منشورة لاستخدام الأدوات.",
      "تحل الأخطبوطات مشكلات جديدة منها فتح الأوعية، وتُظهر أدلة على التعلم.",
      "تطوّر ذكاء رأسيات الأرجل وذكاء الفقاريات باستقلال عن سلف مشترك بجهاز عصبي بالغ البساطة.",
      "أغلب أنواع الأخطبوط قصيرة العمر وغير اجتماعية إلى حد بعيد، ما يصعّب تفسير إدراكها بحجج الذكاء الاجتماعي المعتادة.",
    ],
    faq: [
      {
        question: "كم الأخطبوط ذكي؟",
        answer:
          "يحل مشكلات فيزيائية جديدة، ويتعلم من الخبرة، ويجتاز المتاهات، ويفتح الأوعية، وفي نوع واحد على الأقل يحمل أشياء لاستخدامها لاحقًا. ومقارنة ذلك بثديي بعينه ليست ذات معنى — فالجهازان العصبيان منظّمان على نحوين مختلفين أشد الاختلاف. والواضح أن الأخطبوطات تفعل أشياء تتطلب حل مشكلات مرنًا لا استجابات ثابتة.",
      },
      {
        question: "هل صحيح أن الأخطبوط يفكر بأذرعه؟",
        answer:
          "جزئيًا. فنحو ثلثي خلايا الأخطبوط العصبية موزعة في أذرعه، والذراع تحتفظ بمعالجة محلية كبيرة — إذ تظل الذراع المبتورة تؤدي حركات انعكاسية منسّقة. ويبدو أن الدماغ المركزي يحدد الأهداف بينما تتولى الأذرع كثيرًا من التنفيذ، وهي بنية مختلفة فعلًا عن النموذج الفقاري المركزي.",
      },
      {
        question: "هل تستخدم الأخطبوطات الأدوات فعلًا؟",
        answer:
          "ثمة حالة موثقة جيدًا على الأقل. فقد صُوّرت أخطبوطات معرَّقة في إندونيسيا تجمع أنصاف قشور جوز الهند وتحملها عبر قاع البحر بمشية «على ركائز» غريبة، ثم تركّبها لاحقًا مأوى. وحمل شيء بكلفة حاضرة لاستخدام مستقبلي تعريف معقول لاستخدام الأدوات.",
      },
      {
        question: "كم تعيش الأخطبوطات؟",
        answer:
          "أغلب الأنواع تعيش سنة إلى سنتين فقط. وتحضن الإناث عادةً حضنة بيض واحدة، وتكف عن الأكل، وتموت قرب وقت الفقس. وهذه من أغرب الحقائق عنها: فالقدرة الإدراكية تنمو خلال عمر قصير جدًا ولا يمكن تمريرها بالتعليم.",
      },
    ],
    markdown: `عاش آخر سلف مشترك بين البشر والأخطبوطات قبل نحو ستمئة مليون سنة، وكان حيوانًا بالغ البساطة — على الأرجح دودة بحرية صغيرة بجهاز عصبي لا يزيد كثيرًا عن شبكة عصبية.

وكل ما بناه أي من النسلين بعد ذلك، بناه باستقلال.

وهذه هي الحقيقة التي تجعل الأخطبوطات جديرة بالاهتمام. فهي ليست نسخة مختلفة قليلًا من ذكاء مألوف، بل محاولة ثانية لحل المسألة، جرت منفصلة، والجواب الذي بلغته لا يشبه جوابنا.

## البنية {#architecture}

للأخطبوط نحو خمسمئة مليون خلية عصبية — وهو ما يقارب عمومًا ما لدى الكلب.

والفارق في التوزيع. فنحو ثلثي تلك الخلايا ليست في الدماغ المركزي، بل في الأذرع.

وتحوي كل ذراع حبلًا عصبيًا كبيرًا وتستطيع معالجة المعلومات وتوليد حركة منسّقة محليًا. والذراع المبتورة تواصل أداء أفعال انعكاسية منسّقة، فتمتد وتقبض، مدةً بعد الفصل. وفي الحيوان السليم، يبدو أن الأذرع تتولى كثيرًا من تفاصيل الحركة بينما يعمل الدماغ المركزي على مستوى القصد.

وليست هذه بنية الفقاري. فجهازنا العصبي مركزي بقوة: الدماغ يصدر التعليمات والأطراف تنفذها. أما ترتيب الأخطبوط فأقرب إلى التفويض — نظام مركزي يحدد هدفًا ونظام موزّع يستنبط كيفية بلوغه.

ولهذا الاختلاف سبب. فالأخطبوط بلا هيكل، ومن ثم بلا مفاصل ثابتة. وذراع الإنسان لها عدد محدود من طرق الحركة. أما ذراع الأخطبوط فتنثني عند أي نقطة على طولها، في أي اتجاه، وتستطيع كذلك الاستطالة والقِصر والالتواء. وحساب كل درجة حرية مركزيًا لثمانية أطراف كهذه سيكون باهظًا للغاية. أما تفويضه فأرخص.

## جوزة الهند {#tools}

أكثر النتائج السلوكية استشهادًا تتعلق بنوع صغير في إندونيسيا.

فقد صُوّرت أخطبوطات معرَّقة تجمع أنصاف قشور جوز هند مهملة من قاع البحر، وتنظفها، ثم تحملها — فتكدّس إحداها داخل الأخرى وتتحرك عبر أرض مكشوفة بمشية متيبسة غريبة وصفها الباحثون بالمشي على ركائز. والحيوان أبطأ وأكثر انكشافًا وهو يفعل ذلك مما سيكون عليه لولاه.

ثم لاحقًا، في موضع آخر، يركّب النصفين مأوى مغلقًا ويختبئ داخله.

وسبب نشر هذا لا مجرد تسجيله هو البنية الزمنية. فالأخطبوط يقبل كلفة حاضرة — حركة أقل وانكشافًا أكبر — لمنفعة لم توجد بعد، في مكان لم يبلغه. وهذه دعوى أقوى من استخدام شيء قريب انتهازيًا.

ويظهر سلوك مماثل عبر أنساب غير قريبة إطلاقًا: فـ{{link:crow-intelligence|غربان كاليدونيا الجديدة تصنع أدوات معقوفة}}، والسؤال العام عن أي الحيوانات تستخدم الأدوات فعلًا يفحصه {{link:animal-tool-use|أي الحيوانات تستخدم الأدوات فعلًا}}.

## عمليات الهرب {#escapes}

لدى العاملين في أحواض الأحياء المائية أدبيات غير رسمية واسعة عن هروب الأخطبوطات، والسلوكيات المُبلَّغ عنها متسقة عبر المنشآت بما يكفي لأخذها على محمل الجد.

فالأخطبوطات تفتح البرطمانات والأوعية، بما في ذلك من الداخل. وتتعامل مع المزاليج. وتغادر الأحواض، وتعبر أرضيات جافة، وتدخل أحواضًا أخرى — تحوي طعامًا غالبًا. وأُفيد بأنها ترشّ الماء على المصابيح وعلى موظفين بعينهم.

وأشهر الحالات الفردية إنكي، أخطبوط في المتحف المائي الوطني بنيوزيلندا، غادر حوضه وعبر الأرضية ودخل ماسورة صرف تؤدي إلى البحر. وأعلن المتحف المائي ذلك علنًا.

وثمة سمتان تجعلان هذه الروايات مثيرة للاهتمام لا مجرد طريفة. فعمليات الهرب جديدة كثيرًا — إذ لم يتمرّن الحيوان على المسار بعينه. ثم إن جسدًا رخوًا بلا بنية صلبة سوى المنقار يستطيع المرور من أي فجوة يمر منها المنقار، ما يعني أن تقدير الأخطبوط لما هو ممكن مختلف جدًا عن حدس الراصد.

## أين تتوقف الأدلة {#limits}

للكتابة عن الأخطبوط مشكلة مبالغة عنيدة، فيجدر تعليم الحد.

**ثابت على نحو معقول:** حل المشكلات المرن؛ والتعلم من الخبرة؛ والتمييز بين أفراد البشر في الأسر؛ وحالة واضحة على الأقل لنقل شيء لاستخدام مستقبلي؛ وجهاز عصبي موزّع فعلًا؛ وتحكم سريع متطور بلون الجلد وملمسه.

**غير ثابت:** أن للأخطبوطات خبرات تقارن بخبراتنا؛ وأنها تملك وعيًا ذاتيًا بأي معنى تقني؛ وأن تغيرات لون الجلد لغة؛ وأن للأذرع الفردية ما يشبه عقولًا مستقلة.

وآخر هذه يُكرَّر كثيرًا وهو غير مسنود. فالمعالجة الموزعة ليست الوعي الموزع، والقفزة بينهما فلسفية لا تجريبية.

وينطبق الانضباط نفسه في مواضع أخرى من إدراك الحيوان — فهو ما يفصل الدعاوى المختبَرة في {{link:elephant-mourning|أبحاث استجابات الفيلة للموت}} عن غير المختبَرة، وما منح {{link:alex-parrot|بروتوكولات الببغاء أليكس}} قيمتها.

## أغرب حقيقة {#lifespan}

أصعب ما يمكن التوفيق فيه هو قصر أعمارها.

فأغلب أنواع الأخطبوط تعيش سنة إلى سنتين. والتكاثر نهائي عادةً: تضع الأنثى حضنة واحدة، وتحرسها دون أن تأكل، وتموت قرب وقت الفقس. والذكور تموت بعد التزاوج بقليل كذلك.

وهذا يخلق لغزًا حقيقيًا. ففي الفقاريات، يرتبط الذكاء العالي عمومًا بطول العمر والتعلم الاجتماعي الممتد — إذ يتعلم الحيوان الصغير من الأكبر عبر سنوات، وهو النمط في {{link:orca-culture|لهجات الأوركا}} و{{link:echo-elephant|إناث الفيلة المهيمنة}}.

والأخطبوط لا يملك شيئًا من ذلك. فهو لا يلتقي أمه قط. وهو منفرد إلى حد بعيد. ومهما يستنبط، يستنبطه وحده، خلال نحو ثمانية عشر شهرًا، ثم يموت ويأخذه معه.

## لماذا يهم {#significance}

الأخطبوط أوضح دليل متاح على أن الإدراك المعقد ليس قصة تطورية واحدة.

فالذكاء، بمعنى حل المشكلات المرن، نشأ مرتين على الأقل على هذا الكوكب عبر مسارين منفصلين تمامًا — مرة في نسب بدماغ مركزي وأعمار طويلة وتعلّم اجتماعي، ومرة في رخوي قصير العمر منفرد إلى حد بعيد أغلب خلاياه العصبية في أطرافه.

وتلك نتيجة معتبرة. فهي تعني أن الترتيب الفقاري حلٌّ لا الحل، وتعني أن سؤال «ما الذي يتطلبه الذكاء؟» له أكثر من جواب.

ومهما يكن شعور المرء لو كان أخطبوطًا، فهو شبه المؤكد ليس شعور من هو ثديي أغرب قليلًا.
`,
  },
};
