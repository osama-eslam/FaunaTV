/**
 * The debate over wind turbines and bird and bat fatalities.
 *
 * SOURCING NOTE: the headline US figures rest on the systematic reviews by Loss,
 * Will and Marra (the bird-mortality and window-collision estimates) and on the
 * same team's cat-mortality work via the companion analyses; the turbine slice of
 * roughly 140,000–679,000 birds a year is set against well over a billion to
 * cats. Smallwood's work argues the turbine number is biased low and that
 * raptors, golden eagles especially, are over-represented. Bat curtailment
 * figures come from published field trials, which report reductions on the order
 * of 40–90%+. All contested figures are hedged and attributed.
 */

export default {
  key: "wind-farms-birds-debate",
  publishedAt: "2026-04-29",
  category: "conservation",
  tags: ["birds", "north-america"],
  imageQueries: [
    "wind turbines landscape birds",
    "golden eagle wind turbine",
    "offshore wind farm birds",
  ],

  sources: [
    { title: "Loss, S.R., Will, T. & Marra, P.P. (2013) — 'Estimates of bird collision mortality at wind facilities in the contiguous United States', Biological Conservation 168", publisher: "Elsevier", url: "https://www.sciencedirect.com/science/article/pii/S0006320713003961", note: "Collated published studies to estimate roughly 140,000–679,000 bird deaths a year at US wind turbines, with a midpoint in the hundreds of thousands." },
    { title: "Loss, S.R., Will, T. & Marra, P.P. (2012) — stray-cat and window-collision mortality estimates", publisher: "Nature Communications / related peer-reviewed work", note: "Companion estimates of well over a billion birds a year to free-ranging cats and hundreds of millions to buildings and vehicles, the denominators used in comparison." },
    { title: "Smallwood, K.S. — raptor fatality research at wind facilities", publisher: "peer-reviewed literature", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0055534", note: "Argues turbine fatality counting is biased downward and that raptors, golden eagles especially at ridge-top sites, are more vulnerable than bird averages suggest." },
    { title: "US Fish & Wildlife Service — Eagle 'take' permit programme and curtailment research", publisher: "US Fish & Wildlife Service", note: "The permit system for unavoidable eagle deaths and the basis for curtailment and siting mitigation; bat curtailment field trials report roughly 40–90%+ fatality reductions." },
  ],

  en: {
    title: "Wind Turbines and Birds: The Numbers Behind the Fight",
    slug: "wind-turbines-birds-debate",
    imageAlt: "Wind turbines standing in a landscape with birds flying nearby",
    excerpt:
      "Wind turbines kill birds and bats. The argument is not really about whether they do — it is about how many, compared with what, and what a fair response looks like. Two uncomfortable positions are both defensible.",
    seoTitle: "Wind Turbines and Birds: The Real Numbers in the Debate",
    seoDescription:
      "Roughly 140,000 to 679,000 birds a year may die at US turbines — against well over a billion to cats. Two moral frameworks, one contested calculus.",
    ogTitle: "Wind Turbines vs Birds: The Numbers That Matter",
    ogDescription:
      "A few hundred thousand turbine deaths vs a billion-plus to cats. What is 'small' in a transition?",
    keywords: ["wind turbines birds", "golden eagle wind turbine", "bird collision mortality", "bat fatalities turbines", "wind farm siting raptors"],
    keyTakeaways: [
      "The most-cited US review (Loss, Will & Marra) estimated roughly 140,000 to 679,000 bird deaths a year at wind turbines, with a midpoint in the hundreds of thousands.",
      "Companion estimates put free-ranging cats at well over a billion bird deaths a year and buildings and vehicles at hundreds of millions in the same country.",
      "Some analysts, including Smallwood, argue turbine fatality counts are biased downward and that raptors, golden eagles especially, are more vulnerable than averages suggest.",
      "Bats are a separate concern, since blade and nacelle strikes can deplete local populations at some sites.",
      "Mitigation is documented: siting away from migration corridors, the USFWS eagle 'take' permit system, and curtailment that trials report can cut bat fatalities by roughly 40–90%+.",
      "The unresolved core is moral, not factual: whether 'small relative to cats and windows' is a fair defence while building tens of thousands of new towers.",
    ],
    faq: [
      {
        question: "How many birds do US wind turbines actually kill?",
        answer:
          "The most-cited estimate, from Loss, Will and Marra collating published studies, is roughly 140,000 to 679,000 birds a year, with a midpoint in the hundreds of thousands. Some researchers, including Smallwood, argue this is an underestimate, particularly for raptors.",
      },
      {
        question: "Aren't cats and windows the bigger problem?",
        answer:
          "By volume, yes: companion estimates put free-ranging cats at well over a billion bird deaths a year and buildings and vehicles at hundreds of millions in the US. The debate is about whether that makes turbine deaths acceptable while thousands of new towers are built for the electricity transition.",
      },
      {
        question: "Are golden eagles a special case?",
        answer:
          "Yes. Analysts such as Smallwood argue that raptors, and golden eagles especially at ridge-top sites, are more vulnerable to turbines than bird averages suggest, and that fatality counting is biased downward for them specifically.",
      },
      {
        question: "What mitigation actually works?",
        answer:
          "Siting turbines away from migration corridors and raptor flyways, and the US Fish & Wildlife Service's eagle 'take' permit system, manage some risk. For bats, curtailment — holding turbines below cut-in speeds when bats are active — is documented in field trials to reduce fatalities by roughly 40–90% or more, and rotor and deterrent experiments continue.",
      },
    ],
    markdown: `A wind turbine is a low, fast, largely invisible structure to a bird in flight, and every year a measurable number of birds and bats die against them. That sentence is not controversial. What is contested is almost everything downstream of it: how many animals, compared with how many die from other causes, and what any of that comparison should mean for a country building tens of thousands of new towers.

Both instinctive reactions are popular and both are partly right. The first is that turbines are a genuine cost in a programme that most conservationists otherwise support. The second is that the cost is small next to the staggering toll of cats, glass and traffic. Neither observation ends the argument, because they answer different questions about the same numbers.

## The counts themselves {#counts}

The figures most often quoted in the United States come from the work of Scott Loss, Tom Will and Peter Marra, who collated the published studies on bird collision mortality. Their estimate for wind turbines in the contiguous United States is roughly 140,000 to 679,000 birds a year, with a midpoint in the hundreds of thousands. That is a real number, and it is also immediately read against larger ones.

The same group's companion estimates put free-ranging cats at well over a billion bird deaths a year, and buildings and vehicles at hundreds of millions, in the same country. Set beside those, turbines look small by an order of magnitude or more. This comparison is the engine of the entire public argument, and it is where the two camps first part company.

## The counting objection {#counting}

A serious challenge to the turbine number comes from researchers who argue it is biased downward. K. Shawn Smallwood, whose work focuses especially on raptors, has made the case that fatality counting at wind facilities systematically misses birds: carcasses are scavenged before they are found, search areas miss many strikes, and detection probabilities are often low.

Raptors warrant particular attention on this reading. Golden eagles, which hunt along ridge-top sites exactly where turbines are often sited, are large, slow-reproducing and sometimes territorial in ways that make a few individual deaths weigh more heavily than the raw average for small songbirds. So while the headline comparison says turbines are minor, the counter-argument insists that the comparison hides an uneven and under-counted problem concentrated in vulnerable species.

## Bats as a separate question {#bats}

Birds dominate the headlines, but bats are often the sharper worry for ecologists. Bats are killed by direct blade strikes and, it appears, by pressure changes near the rotors. The concern is not merely the count but the effect on local populations: many bat species reproduce slowly, and at some sites turbine collisions have been documented to deplete or even threaten local colonies.

Unlike the bird debate, where the sheer scale of other sources shapes the argument, bat mortality is usually discussed on its own terms, because there is no reassuring comparison to blunt it. It is also why curtailment has become a genuine research area rather than a slogan.

## What mitigation does {#mitigation}

The strongest point in the turbines' favour is that the problem is not being ignored. Siting is the first tool: putting turbines away from migration corridors and known raptor flyways avoids a large share of risk before any blade turns. The US Fish & Wildlife Service operates an eagle 'take' permit system that allows unavoidable eagle deaths under conditions meant to minimise them and to compensate elsewhere.

For bats specifically, curtailment has produced striking results. The idea is simple: when bats are most active, turbines are held below their cut-in speeds, the point at which the blades begin generating power and turning fast enough to kill. Published field trials report reductions in bat fatalities on the order of 40 to 90 percent or more. There are also experiments with painted blades and deterrent devices, some promising, all still being tested.

## Two moral frameworks {#two-frameworks}

With the numbers and the mitigation on the table, the genuine disagreement finally shows itself to be moral rather than factual. The proportionality camp argues that turbines kill comparatively few birds, that every form of energy and infrastructure kills wildlife, and that the imperative of decarbonisation means the cost is acceptable and should be managed, not prevented by refusal. On this view the comparison to cats and windows is exactly the right way to think.

The precautionary camp replies that proportionality is a rationalisation. The transition may be necessary, they say, but it is a choice being made deliberately, at scale, over decades, and a known conservation cost repeated across tens of thousands of towers deserves a far higher standard of proof than a comparison to problems everyone agrees are bad anyway. On this view, the same comparison is precisely how you talk yourself out of caring.

Neither side is being dishonest, and that is why the debate is durable. The defender can point to documented mitigation and a modest share of a moving problem; the critic can point to biased counts, vulnerable species and slow-reproducing bats, and ask why the burden of proof should sit with the animals. The wider point about causality is not unique to turbines: arguments over which threat matters most have shaped the debate around {{link:outdoor-cats-birds|free-ranging cats and birds}} for years, with the same gap between a large denominator and a concentrated, defensible cost.

The honest summary is that turbines kill birds and bats, that the counts are real and contested, that mitigation works in measurable ways, and that neither the dismissive nor the alarmed reading is fully settled. What is settled is that the numbers will be quoted for decades, and that they will continue to mean opposite things to the people arguing.
`,
  },

  ar: {
    title: "عنفات الرياح والطيور: الأرقام الكامنة خلف المعركة",
    slug: "wind-turbines-birds-debate",
    imageAlt: "عنفات رياح واقفة في مشهد طبيعي تحلق حولها طيور",
    excerpt:
      "تقتل عنفات الرياح طيورًا وخفافيش. والخلاف ليس فعلًا حول ما إذا كانت تفعل ذلك؛ بل حول كم، وبالمقارنة مع ماذا، وما الردّ العادل. موقفان غير مريحين كلاهما قابل للدفاع.",
    seoTitle: "عنفات الرياح والطيور: الأرقام الحقيقية في الجدل",
    seoDescription:
      "قد يموت بسبب عنفات أمريكية نحو 140 ألفًا إلى 679 ألف طائر سنويًا — مقابل أكثر من مليار بسبب القطط. إطاران أخلاقيان وحساب متنازع عليه.",
    ogTitle: "عنفات الرياح ضد الطيور: الأرقام المهمة",
    ogDescription: "بضع مئات الألوف من وفيات العنفات مقابل أكثر من مليار للقطط. ما «الضئيل» في مرحلة الانتقال؟",
    keywords: ["عنفات الرياح الطيور", "العقاب الذهبي عنفات الرياح", "وفيات اصطدام الطيور", "وفيات الخفافيش العنفات", "تحديد مواقع العنفات الجوارح"],
    keyTakeaways: [
      "قدّرت المراجعة الأكثر استشهادًا أمريكيًا (Loss وWill وMarra) نحو 140 ألفًا إلى 679 ألف وفاة طائر سنويًا في عنفات الرياح، بنقطة وسطى في مئات الألوف.",
      "تقديرات مصاحبة تضع القطط المطلقة عند أكثر من مليار وفاة طائر سنويًا والمباني والمركبات عند مئات الملايين في البلد نفسه.",
      "يرى بعض المحللين، ومنهم سمولوود، أن أعداد وفيات العنفات متحيزة بالخفض وأن الجوارح، لا سيما العقاب الذهبي، أكثر تأثرًا مما توحي به المتوسطات.",
      "الخفافيش شاغل مستقل، إذ إن اصطدامات الشفرات والبنية قد تستنزف تجمعات محلية في بعض المواقع.",
      "التخفيف موثق: تحديد المواقع بعيدًا عن ممرات الهجرة، ونظام التصريح «بالأخذ» للعقاب لدى خدمة الأسماك والحياة البرية، وتخفيض السرعة الذي تذكر تجارب أنه يخفض وفيات الخفافيش بنحو 40–90% فأكثر.",
      "اللب غير المحسوم أخلاقي لا واقعي: هل «الضئيل قياسًا إلى القطط والنوافذ» دفاع عادل بينما تُبنى عشرات الآلاف من الأبراج الجديدة؟",
    ],
    faq: [
      {
        question: "كم طائرًا تقتل عنفات الرياح الأمريكية فعلًا؟",
        answer:
          "التقدير الأكثر استشهادًا، من Loss وWill وMarra بتجميع الدراسات المنشورة، هو نحو 140 ألفًا إلى 679 ألف طائر سنويًا، بنقطة وسطى في مئات الألوف. ويرى بعض الباحثين، ومنهم سمولوود، أن هذا أقل من الواقع، لا سيما للجوارح.",
      },
      {
        question: "أليست القطط والنوافذ المشكلة الأكبر؟",
        answer:
          "بالحجم نعم: تقديرات مصاحبة تضع القطط المطلقة عند أكثر من مليار وفاة طائر سنويًا والمباني والمركبات عند مئات الملايين في الولايات المتحدة. والجدل حول ما إذا كان ذلك يجعل وفيات العنفات مقبولة بينما تُبنى آلاف الأبراج الجديدة لانتقال الطاقة.",
      },
      {
        question: "هل العقاب الذهبي حالة خاصة؟",
        answer:
          "نعم. يرى محللون مثل سمولوود أن الجوارح، ولا سيما العقاب الذهبي في مواقع قمم الجبال، أكثر تأثرًا بالعنفات من المتوسطات العامة، وأن عدّ وفياتها متحيز بالخفض على نحو خاص.",
      },
      {
        question: "ما التخفيف الذي ينجح فعلًا؟",
        answer:
          "تحديد المواقع بعيدًا عن ممرات الهجرة وممرات طيران الجوارح، ونظام تراخيص «الأخذ» للعقاب لدى خدمة الأسماك والحياة البرية، يديران جانبًا من الخطر. أما الخفافيش فتُوثّق تخفيض السرعة — إبقاء العنفات دون سرعة بدء التشغيل حين تكون نشطة — في التجارب الميدانية على نحو يخفض الوفيات بنسبة 40–90% فأكثر، وتتواصل تجارب الشفرات والطاردات.",
      },
    ],
    markdown: `إن عنفة الرياح هيكل منخفض سريع شبه غير مرئي لطائر أثناء الطيران، ويموت كل عام عدد قابل للقياس من الطيور والخفافيش باصطدامها بها. هذه الجملة ليست مثيرة للجدل. المتنازع فيه هو كل ما يتفرع عنها: كم حيوانًا، وبالمقارنة مع كم يموت من أسباب أخرى، وما الذي يجب أن يعنيه أي من ذلك لبلد يبني عشرات الآلاف من الأبراج الجديدة.

الاستجابتان الغريزيتان شائعتان وكلتاهما صحيحة جزئيًا. الأولى أن العنفات كلفة حقيقية ضمن برنامج يؤيده معظم دعاة الحفاظ من حيث المبدأ. والثانية أن الكلفة ضئيلة بجانب الحصاد المذهل للقطط والزجاج والمرور. لكن لا نهاية للجدل في أي من الملاحظتين، لأنهما تجيبان عن سؤالين مختلفين حول الأرقام نفسها.

## الأعداد ذاتها {#counts}

الأرقام الأكثر تداولًا في الولايات المتحدة مصدرها عمل سكوت لوس وتوم ويل وبطرس مارا، الذين جمعوا الدراسات المنشورة عن وفيات اصطدام الطيور. وتقديرهم لعنفات الولايات المتحدة المتجاورة نحو 140 ألفًا إلى 679 ألف طائر سنويًا، بنقطة وسطى في مئات الألوف. ذلك رقم حقيقي، وهو أيضًا يُقرأ فورًا مقابل أرقام أكبر.

تقديرات المجموعة ذاتها المصاحبة تضع القطط المطلقة عند أكثر من مليار وفاة طائر سنويًا، والمباني والمركبات عند مئات الملايين، في البلد نفسه. وقياسًا إليها تبدو العنفات صغيرة بدرجة من رتبة العشرة أو أكثر. هذه المقارنة محرك الجدل العام كله، وهي النقطة التي يفترق فيها المعسكران أول مرة.

## الاعتراض على العدّ {#counting}

تحدٍّ جاد لرقم العنفات يأتي من باحثين يرون أنه متحيز بالخفض. فقد قدّم ك. شون سمولوود، الذي تركز أعماله على الجوارح خاصة، حجة أن عدّ الوفيات في منشآت الرياح يفوت منه من الناحية المنهجية: الجيف يُلتهم قبل العثور عليه، ومناطق البحث تفوت اصطدامات كثيرة، واحتمالات الكشف غالبًا منخفضة.

والجوارح تستحق اهتمامًا خاصًا على هذه القراءة. فالعقاب الذهبي، الذي يصيد على طول قمم الجبال حيث تُنصب العنفات غالبًا، كبير بطيء التكاثر إقليمي أحيانًا على نحو يجعل وفيات أفراد قليلة أشد وزنًا من متوسط الطيور الصغيرة المغردة. فبينما يقول العنوان العريض إن العنفات ثانوية، يصرّ الجواب المعاكس على أن المقارنة تخفي مشكلة غير متكافئة ومقيسة بالخفض تتركز في أنواع هشة. فالخلاف هنا ليس على المنهجية المجردة بل على ما إذا كان الرقم المقبول صغيرًا فعلًا، أم صغيرًا لأن طريقة قياسه تجعله كذلك، ولهذا يُلحُّ الناقدون على أن العناية بالنسور والعقبان لا تُرى في متوسط يشمل اليمام والسنونو معًا.

## الخفافيش سؤال مستقل {#bats}

تحتل الطيور العناوين، لكن الخفافيش غالبًا الشاغل الأشد إيلامًا لدى علماء البيئة. تُقتل الخفافيش بالاصطدام المباشر بالشفرات، ويبدو أيضًا بتغيّرات الضغط قرب الدوّار. والقلق ليس العدد وحده بل أثره في التجمعات المحلية: كثير من أنواع الخفافيش بطيء التكاثر، وفي بعض المواقع وُثّق أن اصطدامات العنفات استنزفت مستعمرات محلية أو هددتها.

خلافًا لجدل الطيور، حيث يشكّل ضخامة المصادر الأخرى طابع الحجة، تُناقش وفيات الخفافيش عادة بشروطها الخاصة، لأن لا مقارنة مريحة تخفف منها. ولهذا صار تخفيض السرعة مجال بحث حقيقيًا لا شعارًا. فلكل خفاش يُفقد في موقع عنفة قد يُحسب ضمن أثر تراكمي يجعل تجمعًا محليًا مهددًا بالكامل، وهو ما يفسر لماذا يركّز علماء البيئة على هذه المسألة أكثر مما تركز عليه الأخبار.

## ما الذي ينجزه التخفيف {#mitigation}

أقوى نقطة لصالح العنفات أن المشكلة غير متجاهلة. تحديد الموقع هو الأداة الأولى: وضع العنفات بعيدًا عن ممرات الهجرة وممرات طيران الجوارح المعروفة يتجنب حصة كبيرة من الخطر قبل أن تدور شفرة. وتدير خدمة الأسماك والحياة البرية الأمريكية نظام تراخيص «الأخذ» للعقاب، يسمح بوفيات عقاب لا مفر منها بشروط تهدف إلى تقليلها والتعويض عن النواقص في مواضع أخرى.

أما الخفافيش على وجه التحديد فقد أنتج تخفيض السرعة نتائج لافتة. الفكرة بسيطة: حين تكون الخفافيش أكثر نشاطًا تُبقى العنفات دون سرعات بدء تشغيلها، أي النقطة التي تبدأ فيها الشفرات بتوليد الطاقة وتدور بسرعة كافية للقتل. وتفيد التجارب الميدانية المنشورة بانخفاض وفيات الخفافيش بنحو 40 إلى 90% أو أكثر. وهناك أيضًا تجارب على شفرات مصبوغة وأجهزة طاردة، بعضها واعد وما زال جميعها قيد الاختبار.

## إطاران أخلاقيان {#two-frameworks}

مع وضع الأرقام والتخفيف على الطاولة، يتجلى أخيرًا أن الخلاف الحقيقي أخلاقي لا واقعي. يرى معسكر التناسب أن العنفات تقتل طيورًا قليلة نسبيًا، وأن كل شكل من أشكال الطاقة والبنية التحتية يقتل حياة برية، وأن ضرورة إزالة الكربون تعني أن الكلفة مقبولة وتُدار لا أن تُمنع بالرفض. وعلى هذا الرأي فإن المقارنة بالقطط والنوافذ هي بالضبط الطريقة الصحيحة في التفكير.

ويرد معسكر الحذر بأن التناسب ذريعة. فالانتقال قد يكون لازمًا على قولهم، لكنه اختيار يُتخذ عمدًا وعلى نطاق عبر عقود، وكلفة حفظ معروفة تتكرر عبر عشرات الآلاف من الأبراج تستحق معيار إثبات أعلى بكثير من مقارنة بمشاكل الكل متفق على سوئها على أي حال. وعلى هذا الرأي فإن المقارنة نفسها هي بالضبط كيف تقنع نفسك بأن لا شيء يستحق الاكتراث.

لا أحد من الجانبين غير صادق، ولهذا يدوم الجدل. يستطيع المدافع أن يشير إلى تخفيف موثق وبحصة متواضعة من مشكلة متحركة؛ ويمكن للناقد أن يشير إلى عدّ متحيز وأنواع هشة وخفافيش بطيئة التكاثر، ويسأل لماذا يجب أن يقع عبء الإثبات على الحيوانات. والنقطة الأوسع عن السببية ليست خاصة بالعنفات: فالحجج حول أي تهديد أهم شكلت لسنوات الجدل الدائر حول {{link:outdoor-cats-birds|القطط المنزلية والطيور}}، مع الفجوة ذاتها بين قاسم كبير وكلفة مركزة قابلة للدفاع.

والخلاصة الأمينة أن العنفات تقتل طيورًا وخفافيش، وأن الأعداد حقيقية ومتنازع عليها، وأن التخفيف ينجح بطرق قابلة للقياس، وأن القراءة المستهينة والقراءة المهلولة معًا غير محسومة. والحسوم أنها أرقام ستُقتُبس لعقود، وستظل تعني عند المختلفين معنيين متعاكسين.
`,
  },
};
