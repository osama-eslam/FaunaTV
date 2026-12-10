/**
 * Elephant infrasonic and seismic communication.
 *
 * SOURCING NOTE: strong. Katy Payne's discovery of elephant infrasound and
 * O'Connell-Rodwell's seismic work are both peer-reviewed, and the playback
 * experiments at Amboseli tested recognition directly rather than inferring it.
 */

export default {
  key: "elephant-infrasound",
  publishedAt: "2026-08-01",
  category: "elephants",
  tags: ["elephant", "communication", "africa", "kenya", "field-research", "animal-intelligence"],
  imageQueries: [
    "African elephant close up trunk",
    "Loxodonta africana elephant head",
    "African elephant herd communication",
  ],

  sources: [
    { title: "Payne, K.B., Langbauer, W.R. & Thomas, E.M. (1986) — 'Infrasonic calls of the Asian elephant', Behavioral Ecology and Sociobiology 18", publisher: "Springer", note: "The discovery that elephants produce calls below the range of human hearing." },
    { title: "O'Connell-Rodwell, C.E. et al. — research on seismic communication in African elephants", publisher: "Stanford University / Journal of the Acoustical Society of America", note: "Evidence that elephants detect ground-borne vibration and respond to seismic playbacks." },
    { title: "McComb, K. et al. (2000) — 'Unusually extensive networks of vocal recognition in African elephants', Animal Behaviour 59", publisher: "Elsevier", note: "Playback experiments showing recognition of large numbers of individuals by call." },
    { title: "Poole, J. — ElephantVoices research on elephant vocal repertoire and social communication", publisher: "ElephantVoices", url: "https://www.elephantvoices.org/", note: "Catalogue of elephant calls and their social functions." },
  ],

  en: {
    title: "Elephants Talk Below Human Hearing — and Listen With Their Feet",
    slug: "elephant-infrasound-communication",
    imageAlt: "Close view of an African elephant's head and trunk",
    excerpt:
      "For most of the twentieth century, researchers watching elephants noticed the herd doing things together for no visible reason. The explanation was that they had been talking the entire time, in a register no human ear can detect.",
    seoTitle: "Elephant Infrasound: How Elephants Communicate Over Kilometres",
    seoDescription:
      "Elephants call below human hearing and detect vibration through their feet. How infrasound was discovered, how far it travels, and what elephants say with it.",
    ogTitle: "Elephants Talk Below Human Hearing",
    ogDescription:
      "A researcher felt a throbbing in the air she could not hear. That was the discovery.",
    keywords: ["elephant infrasound", "elephant communication", "how do elephants communicate", "elephant rumble", "seismic communication"],
    keyTakeaways: [
      "Elephants produce calls with fundamental frequencies below about 20 Hz — beneath the lower limit of human hearing.",
      "Low-frequency sound travels much further than high-frequency sound, allowing communication over kilometres.",
      "The discovery came in the 1980s when a researcher noticed a throbbing sensation near captive elephants that she could feel but not hear.",
      "Elephants also detect ground-borne vibration, apparently through the feet and trunk, and respond to seismic playbacks.",
      "Playback experiments at Amboseli showed females recognise the calls of a large number of individuals, distinguishing family from strangers.",
      "Older matriarchs are better at this discrimination, which is one measurable reason experienced leaders matter to group survival.",
    ],
    faq: [
      {
        question: "What is elephant infrasound?",
        answer:
          "Vocal calls whose fundamental frequency lies below roughly 20 Hz, the lower limit of human hearing. Humans standing near a calling elephant may feel a vibration or pressure but hear nothing, or only the audible upper harmonics of the call.",
      },
      {
        question: "How far can elephants communicate?",
        answer:
          "Over kilometres. Low-frequency sound loses energy more slowly than high-frequency sound and bends around obstacles rather than being blocked by them. The exact range depends heavily on conditions — it is greatest in the calm, cool air just after sunset, when a temperature inversion channels sound along the ground.",
      },
      {
        question: "Do elephants really listen through their feet?",
        answer:
          "They detect ground-borne vibration, and the evidence points to reception through the feet and trunk, involving pressure-sensitive receptors and possibly bone conduction to the inner ear. Experiments playing seismic-only signals into the ground produced responses from elephants, including alert postures and shifts in position.",
      },
      {
        question: "What do elephants say to each other?",
        answer:
          "Researchers have catalogued a substantial repertoire tied to specific contexts: coordinating group movement, contact calls between separated animals, greeting sequences on reunion, calls associated with females in oestrus, and alarm calls that differ depending on the threat. Elephants also recognise which individual is calling.",
      },
    ],
    markdown: `For decades, field researchers watching elephants recorded something they could not explain.

Groups separated by hundreds of metres of bush, out of sight of each other, would begin moving in the same direction at the same time. Scattered animals would converge on a point with no visible signal passing between them. A herd would stop, all at once, and stand still.

The obvious inference was that the elephants were communicating. The obstacle was that nobody could detect anything being communicated.

## The discovery {#discovery}

The explanation arrived in the 1980s, and the initial observation was physical rather than acoustic.

A researcher working near captive elephants noticed a throbbing sensation in the air — something felt in the chest rather than heard. It resembled the sensation of standing near a very large organ pipe, where the note is below the range the ear registers but the body still detects the pressure.

The hypothesis was that elephants were producing sound below the threshold of human hearing. Recording equipment capable of capturing very low frequencies confirmed it: elephants generate calls with fundamental frequencies below about 20 Hz, beneath the lower limit of human perception, often with audible harmonics above them — which is why people had heard rumbles without realising the rumble was the top of something much larger.

That single insight reorganised the field. Behaviour that had looked like coordination without communication turned out to be coordination *by* communication, on a channel nobody had been recording.

## Why low frequency is the right choice {#physics}

The advantage is physical and considerable.

Low-frequency sound attenuates more slowly with distance than high-frequency sound. It also diffracts around obstacles rather than being absorbed or reflected by them, which matters enormously in woodland and scrub where a high-frequency call would be blocked within a few hundred metres.

The result is that an elephant call can remain detectable across kilometres of terrain that would stop most animal signals.

Conditions matter a great deal. Range is greatest in the calm, cool hours after sunset, when a temperature inversion forms — cool air near the ground beneath warmer air above — which refracts sound downward and channels it along the surface instead of letting it disperse upward. Elephants are notably vocal at exactly those times.

## Listening with the feet {#seismic}

The second channel is stranger, and it took longer to establish.

A powerful low-frequency call does not only travel through air. It also couples into the ground, producing a seismic wave that propagates through the substrate — and ground-borne waves can travel further than airborne ones under some conditions.

Research on African elephants found evidence that they detect these vibrations. The reception route appears to involve the feet and trunk, using pressure-sensitive receptors in the skin, with the possibility of conduction through bone to the inner ear.

The behavioural evidence came from playback experiments delivering signals into the ground rather than the air. Elephants responded — freezing, adopting alert postures, leaning forward, and repositioning in ways consistent with attending to something detected underfoot.

The practical implication is that an elephant standing still, apparently doing nothing, may be listening in a modality we have no direct experience of.

## Recognising individuals {#recognition}

The most socially significant finding came from playback work at Amboseli.

Researchers played recorded contact calls to elephant families and recorded their responses. The animals responded differently depending on whose call it was — reacting calmly to calls from familiar animals and defensively to calls from strangers.

The scale of the recognition was the striking part. The results indicated that a female could distinguish the calls of a large number of individuals, far beyond her immediate family group.

That capability is not decorative. Elephant society is fission–fusion: family groups split and rejoin across a landscape, encountering other families constantly. Knowing by voice whether an approaching group is familiar or unknown determines whether to relax, join, or move away — and getting that wrong wastes energy or invites conflict.

Older matriarchs performed better at this discrimination than younger females. That is one of the clearest measurable demonstrations of why an experienced leader is valuable to a group, and it connects directly to the ecological knowledge described in {{link:echo-elephant|the forty-year Amboseli record}}.

## What the calls are for {#repertoire}

Researchers have catalogued a substantial vocal repertoire tied to specific contexts.

There are calls that coordinate group movement — a "let's go" rumble that precedes departure. Contact calls between separated animals, and the answering calls that locate them. Elaborate greeting sequences when family groups reunite after separation, involving vocalisation, touching and physical excitement. Calls associated with females in oestrus, which carry over long distances and attract distant males. Alarm calls that differ according to the threat.

The last of those is worth noting: elephants have been shown to respond differently to sounds associated with different human groups and to the sounds of bees — the finding that produced the practical mitigation described in {{link:human-elephant-conflict|what actually stops elephants raiding farms}}.

## Why it took so long {#why-late}

There is a general lesson here about the limits of observation.

Elephants are enormous, conspicuous, studied for centuries, and kept in captivity worldwide. They are among the least mysterious animals on earth. And their primary communication channel went undetected until the 1980s, for one reason: it lies outside human sensory range.

Everything researchers had recorded before then was the audible fraction of a much larger signal. The animals had been talking continuously in front of people who could not hear them.

That should induce some humility about other species. Whatever is happening in an animal's world that our senses do not reach is, by definition, not in the data — which is worth remembering when reading confident claims about what animals do and do not do, whether about {{link:elephant-mourning|elephant responses to death}} or {{link:orca-culture|orca dialects}}.
`,
  },

  ar: {
    title: "الفيلة تتحدث تحت حدود السمع البشري — وتصغي بأقدامها",
    slug: "elephant-infrasound-communication",
    imageAlt: "لقطة قريبة لرأس فيل أفريقي وخرطومه",
    excerpt:
      "طوال معظم القرن العشرين، لاحظ الباحثون أن قطعان الفيلة تفعل أشياء متزامنة بلا سبب ظاهر. وكان التفسير أنها كانت تتحدث طوال الوقت، في نطاق لا تلتقطه أي أذن بشرية.",
    seoTitle: "الموجات تحت الصوتية عند الفيلة: كيف تتواصل عبر الكيلومترات",
    seoDescription:
      "تُصدر الفيلة نداءات تحت حدود السمع البشري وتلتقط الاهتزاز عبر أقدامها. كيف اكتُشفت، وإلى أي مدى تصل، وماذا تقول الفيلة بها.",
    ogTitle: "الفيلة تتحدث تحت حدود السمع البشري",
    ogDescription: "شعرت باحثة بنبض في الهواء لم تستطع سماعه. ذلك كان الاكتشاف.",
    keywords: ["الموجات تحت الصوتية الفيلة", "تواصل الفيلة", "كيف تتواصل الفيلة", "هدير الفيل", "التواصل الاهتزازي"],
    keyTakeaways: [
      "تُصدر الفيلة نداءات تردداتها الأساسية دون نحو 20 هرتز — أي تحت الحد الأدنى للسمع البشري.",
      "الصوت منخفض التردد يسافر أبعد بكثير من مرتفع التردد، مما يتيح التواصل عبر كيلومترات.",
      "جاء الاكتشاف في ثمانينيات القرن الماضي حين لاحظت باحثة إحساسًا بالنبض قرب فيلة أسيرة تشعر به ولا تسمعه.",
      "تلتقط الفيلة كذلك اهتزازات الأرض، عبر الأقدام والخرطوم فيما يبدو، وتستجيب لبثّ اهتزازي.",
      "أظهرت تجارب البث في أمبوسيلي أن الإناث تتعرف على نداءات عدد كبير من الأفراد، وتميّز العائلة من الغرباء.",
      "الإناث المهيمنة الأكبر سنًا أقدر على هذا التمييز، وهو سبب قابل للقياس لأهمية القائدات الخبيرات لبقاء المجموعة.",
    ],
    faq: [
      {
        question: "ما هي الموجات تحت الصوتية عند الفيلة؟",
        answer:
          "نداءات صوتية يقع ترددها الأساسي دون نحو 20 هرتز، وهو الحد الأدنى للسمع البشري. والبشر الواقفون قرب فيل ينادي قد يشعرون باهتزاز أو ضغط لكنهم لا يسمعون شيئًا، أو يسمعون فقط التوافقيات العليا المسموعة من النداء.",
      },
      {
        question: "إلى أي مدى تستطيع الفيلة التواصل؟",
        answer:
          "عبر كيلومترات. فالصوت منخفض التردد يفقد طاقته أبطأ من مرتفع التردد وينحني حول العوائق بدل أن تحجبه. والمدى الدقيق يتوقف كثيرًا على الظروف — وهو أقصى ما يكون في الهواء الهادئ البارد بُعيد الغروب، حين يوجّه انقلابٌ حراري الصوتَ على امتداد الأرض.",
      },
      {
        question: "هل تصغي الفيلة بأقدامها فعلًا؟",
        answer:
          "تلتقط اهتزازات الأرض، وتشير الأدلة إلى استقبال عبر الأقدام والخرطوم، يشمل مستقبلات حساسة للضغط وربما توصيلًا عظميًا إلى الأذن الداخلية. وقد أنتجت تجارب بثّ إشارات اهتزازية فقط في الأرض استجاباتٍ من الفيلة، شملت أوضاع تيقّظ وتحولات في الموضع.",
      },
      {
        question: "ماذا تقول الفيلة بعضها لبعض؟",
        answer:
          "صنّف الباحثون ذخيرة كبيرة مرتبطة بسياقات محددة: تنسيق حركة المجموعة، ونداءات تواصل بين حيوانات متفرقة، وتسلسلات تحية عند اللقاء، ونداءات مرتبطة بالإناث في الشبق، ونداءات إنذار تختلف باختلاف التهديد. كما تتعرف الفيلة على هوية المنادي.",
      },
    ],
    markdown: `طوال عقود، سجّل الباحثون الميدانيون الذين يراقبون الفيلة شيئًا عجزوا عن تفسيره.

فمجموعات تفصلها مئات الأمتار من الأدغال، لا ترى إحداها الأخرى، كانت تبدأ التحرك في الاتجاه نفسه في الوقت نفسه. وحيوانات متناثرة كانت تتقارب على نقطة بلا إشارة مرئية تمر بينها. وقطيع كان يتوقف، كله دفعة واحدة، فيقف ساكنًا.

وكان الاستنتاج البديهي أن الفيلة تتواصل. والعقبة أن لا أحد استطاع رصد أي شيء يُنقل.

## الاكتشاف {#discovery}

جاء التفسير في ثمانينيات القرن الماضي، وكانت الملاحظة الأولى بدنية لا صوتية.

فقد لاحظت باحثة تعمل قرب فيلة أسيرة إحساسًا بالنبض في الهواء — شيئًا يُشعر به في الصدر لا يُسمع. وأشبه ذلك إحساس الوقوف قرب أنبوب أرغن ضخم جدًا، حيث تكون النغمة دون نطاق تسجيل الأذن بينما يظل الجسد يلتقط الضغط.

وكانت الفرضية أن الفيلة تُصدر صوتًا دون عتبة السمع البشري. وأكدت ذلك أجهزة تسجيل قادرة على التقاط الترددات شديدة الانخفاض: فالفيلة تولّد نداءات تردداتها الأساسية دون نحو 20 هرتز، تحت الحد الأدنى للإدراك البشري، وفوقها توافقيات مسموعة غالبًا — ولهذا كان الناس يسمعون هديرًا دون أن يدركوا أن الهدير هو قمة شيء أكبر بكثير.

وأعادت تلك البصيرة الواحدة تنظيم الحقل. فالسلوك الذي بدا تنسيقًا بلا تواصل تبيّن أنه تنسيق *بواسطة* تواصل، على قناة لم يكن أحد يسجلها.

## لماذا التردد المنخفض هو الخيار الصحيح {#physics}

الميزة فيزيائية ومعتبرة.

فالصوت منخفض التردد يخفت مع المسافة أبطأ من مرتفع التردد. وهو ينعطف حول العوائق بدل أن تمتصه أو تعكسه، وهذا بالغ الأهمية في الغابات والشجيرات حيث يُحجب نداء مرتفع التردد خلال بضع مئات من الأمتار.

والنتيجة أن نداء الفيل يظل قابلًا للرصد عبر كيلومترات من تضاريس كانت لتوقف أغلب إشارات الحيوانات.

والظروف تهم كثيرًا. فالمدى أقصى ما يكون في الساعات الهادئة الباردة بعد الغروب، حين يتكوّن انقلاب حراري — هواء بارد قرب الأرض تحت هواء أدفأ فوقه — فينكسر الصوت نزولًا ويُوجَّه على امتداد السطح بدل أن يتبدد صعودًا. والفيلة كثيرة النداء في تلك الأوقات بالذات.

## الإصغاء بالأقدام {#seismic}

القناة الثانية أغرب، واستغرق إثباتها وقتًا أطول.

فالنداء القوي منخفض التردد لا يسافر عبر الهواء فحسب، بل يقترن كذلك بالأرض، منتجًا موجة اهتزازية تنتشر عبر الطبقة السطحية — والموجات الأرضية قد تسافر أبعد من الهوائية في بعض الظروف.

ووجدت الأبحاث على الفيلة الأفريقية أدلة على أنها تلتقط تلك الاهتزازات. ويبدو أن مسار الاستقبال يشمل الأقدام والخرطوم، باستخدام مستقبلات حساسة للضغط في الجلد، مع احتمال التوصيل عبر العظم إلى الأذن الداخلية.

وجاء الدليل السلوكي من تجارب بثّ أوصلت إشارات إلى الأرض بدل الهواء. فاستجابت الفيلة — بالتجمد، واتخاذ أوضاع تيقّظ، والميل إلى الأمام، وإعادة التموضع بطرق تتسق مع الانتباه إلى شيء يُلتقط تحت الأقدام.

والدلالة العملية أن الفيل الواقف ساكنًا، الذي يبدو أنه لا يفعل شيئًا، قد يكون مصغيًا بحاسة لا خبرة مباشرة لنا بها.

## التعرف على الأفراد {#recognition}

جاءت أهم النتائج اجتماعيًا من أعمال البثّ في أمبوسيلي.

فقد شغّل الباحثون نداءات تواصل مسجلة لعائلات فيلة وسجّلوا استجاباتها. فاستجابت الحيوانات على نحو مختلف بحسب صاحب النداء — بهدوء لنداءات حيوانات مألوفة، ودفاعيًا لنداءات غرباء.

وكان نطاق التعرف هو اللافت. فقد أشارت النتائج إلى أن الأنثى تستطيع تمييز نداءات عدد كبير من الأفراد، يتجاوز بكثير مجموعتها العائلية المباشرة.

وتلك القدرة ليست زينة. فمجتمع الفيلة انقسامي-التحامي: إذ تنقسم المجموعات العائلية وتلتحم عبر المشهد، فتصادف عائلات أخرى باستمرار. ومعرفة ما إذا كانت مجموعة مقتربة مألوفة أم مجهولة بالصوت تحدد هل تسترخي أم تنضم أم تبتعد — والخطأ في ذلك يهدر طاقة أو يستدعي نزاعًا.

وكانت الإناث المهيمنة الأكبر سنًا أفضل في هذا التمييز من الأصغر. وهذا من أوضح البراهين القابلة للقياس على قيمة القائدة الخبيرة لمجموعتها، وهو يتصل مباشرة بالمعرفة البيئية الموصوفة في {{link:echo-elephant|سجل أمبوسيلي الممتد أربعين عامًا}}.

## فيمَ تُستخدم النداءات {#repertoire}

صنّف الباحثون ذخيرة صوتية كبيرة مرتبطة بسياقات محددة.

فثمة نداءات تنسّق حركة المجموعة — هدير «هيا بنا» يسبق الرحيل. ونداءات تواصل بين حيوانات متفرقة، ونداءات إجابة تحدد مواقعها. وتسلسلات تحية مفصّلة حين تلتقي المجموعات العائلية بعد افتراق، تشمل الصوت واللمس والهياج البدني. ونداءات مرتبطة بالإناث في الشبق، تحمل لمسافات طويلة وتجتذب ذكورًا بعيدة. ونداءات إنذار تختلف بحسب التهديد.

وآخر هذه يستحق التنويه: فقد ثبت أن الفيلة تستجيب على نحو مختلف لأصوات مرتبطة بمجموعات بشرية مختلفة ولأصوات النحل — وهي النتيجة التي أنتجت التخفيف العملي الموصوف في {{link:human-elephant-conflict|ما الذي يوقف إغارة الفيلة على المزارع فعلًا}}.

## لماذا استغرق الأمر كل هذا الوقت {#why-late}

ثمة درس عام هنا عن حدود الرصد.

فالفيلة ضخمة وبارزة ومدروسة منذ قرون ومحفوظة في الأسر عبر العالم. وهي من أقل حيوانات الأرض غموضًا. ومع ذلك ظلت قناة تواصلها الأساسية غير مرصودة حتى ثمانينيات القرن الماضي، لسبب واحد: أنها تقع خارج نطاق الحواس البشرية.

فكل ما سجّله الباحثون قبل ذلك كان الجزء المسموع من إشارة أكبر بكثير. كانت الحيوانات تتحدث باستمرار أمام ناس لا يستطيعون سماعها.

وهذا ينبغي أن يورث شيئًا من التواضع تجاه أنواع أخرى. فما يجري في عالم الحيوان مما لا تبلغه حواسنا ليس، بحكم التعريف، في البيانات — وهو جدير بالتذكر عند قراءة دعاوى واثقة عما تفعله الحيوانات ولا تفعله، سواء عن {{link:elephant-mourning|استجابات الفيلة للموت}} أو عن {{link:orca-culture|لهجات الأوركا}}.
`,
  },
};
