/**
 * Europe's returning predators: wolves, lynx and bears.
 *
 * SOURCING NOTE: population figures here are monitoring estimates from the
 * Large Carnivore Initiative for Europe / IUCN (LCIE), and thus are attributed
 * to scanning/monitoring bodies rather than asserted as exact counts. The
 * recolonisation trend itself and the LIFE reintroduction programmes are
 * documented, but this piece deliberately avoids the inflated "rewilded
 * wilderness" headline narrative in favour of a measured, evidence-first view.
 */

export default {
  key: "rewilding-europe",
  publishedAt: "2026-11-08",
  category: "conservation",
  tags: ["wolf", "bear", "extinction", "rewilding", "human-wildlife-conflict"],
  imageQueries: [
    "Eurasian lynx European forest",
    "grey wolf Europe forest",
    "brown bear Carpathians Romania",
  ],

  sources: [
    { title: "Large Carnivore Initiative for Europe (LCIE) — monitoring status estimates for wolf, lynx and brown bear in Europe", publisher: "IUCN / LCIE", note: "The standard scanning-and-monitoring source for European large carnivore distribution and population estimates, maintained by national experts." },
    { title: "Chapron, G. et al. — 'Recovery of large carnivores in Europe's modern human-dominated landscapes', Science", publisher: "Science / AAAS", note: "The major 2014 assessment showing wolves, bears, lynx and wolverines recovering and coexisting with dense human populations." },
    { title: "EU LIFE programme — large carnivore and reintroduction projects (e.g. LYNX LIFE in the Iberian peninsula)", publisher: "European Commission", note: "EU-funded conservation projects, including the Eurasian lynx reintroductions in the Iberian peninsula and wolf/bear projects across member states." },
    { title: "European Commission — reporting on Large Carnivore Initiative for Europe and damage compensation schemes", publisher: "European Commission", note: "Context for livestock depreciation data and the compensation systems used in member states." },
  ],

  en: {
    title: "Europe's Returning Predators: Wolves, Lynx and Bears Are Coming Back",
    slug: "rewilding-europe",
    imageAlt: "A Eurasian lynx in a European forest",
    excerpt:
      "A century ago most of Europe's big predators were gone from the west. Now wolves, lynx and bears are reconquering a crowded continent — the result of law, land-use change and deliberate reintroduction, and of a conflict nobody has fully solved.",
    seoTitle: "Rewilding Europe: Wolves, Lynx and Bears Returning",
    seoDescription:
      "How wolves, Eurasian lynx and brown bears recolonised crowded Europe — legal protection, reintroductions, monitoring behind the numbers, and the livestock conflict.",
    ogTitle: "Europe's Returning Predators",
    ogDescription:
      "A crowded continent is quietly getting wilder. Wolves, lynx and bears are back — and the reasons are more prosaic than the headlines.",
    keywords: ["wolves returning to Europe", "rewilding Europe", "Eurasian lynx reintroduction", "brown bear range expansion", "European wolves livestock conflict", "large carnivore monitoring LCIE"],
    keyTakeaways: [
      "Western and central Europe's large carnivores were nearly wiped out by the late 19th century; their redistribution since then is real and accelerating.",
      "The main drivers were legal protection, urbanisation and the abandonment of farmland, and — for lynx — deliberate reintroduction.",
      "Population figures for wolves, lynx and bears come from national monitoring coordinated via the Large Carnivore Initiative for Europe; they are coordinated estimates, not censuses.",
      "Recolonisation has run furthest in forests and farmland returned to scrub, not in untouched wilderness — there is no true wilderness left in this Europe.",
      "Depredation of livestock is a real cost concentrated in specific regions, and compensation schemes only partly resolve the deeper rural resentment.",
      "A rewilded Europe looks less like a Yellowstone poster and more like a patchwork countryside where predators persist in heavily used, human landscapes.",
    ],
    faq: [
      {
        question: "Are wolves really returning to western Europe?",
        answer:
          "Yes. Wolves are establishing populations in countries from which they had been absent for decades or longer, including France, Germany, the Netherlands, Denmark and the Iberian peninsula. They recolonise along corridors from strongholds in eastern and southern Europe, aided by legal protection and by forest and abandoned farmland.",
      },
      {
        question: "How do ecologists count wolves, lynx and bears?",
        answer:
          "Mainly through coordinated national monitoring — scat and DNA surveys, camera traps, track counts, and den checks — combined into the estimates coordinated by the Large Carnivore Initiative for Europe. Because these animals are wide-ranging and secretive, the headline numbers are coordinated estimates with real margins of uncertainty, not census totals.",
      },
      {
        question: "Why was the Eurasian lynx reintroduced?",
        answer:
          "Unlike wolves, which largely returned by walking back, the lynx in several countries had to be brought back on purpose. Reintroduction programmes, several co-funded by the EU LIFE instrument, moved lynx from healthy populations in the Carpathians and elsewhere into sites in the Alps, the Jura, and the Iberian peninsula, where small introduced groups have slowly expanded.",
      },
      {
        question: "Do the returning wolves cause serious problems for farmers?",
        answer:
          "In absolute terms, depredation is a small fraction of livestock deaths — disease and other causes kill far more. But the losses are concentrated and real: a wolf can kill several sheep in one night, and compensation schemes, where they exist, rarely make a farmer whole or soothe the loss of free-ranging livestock in open pasture. This is the honest core of the conflict.",
      },
    ],
    markdown: `The story is true, and it is worth telling precisely because the easy version of it is misleading. Over the past few decades wolves, Eurasian lynx and brown bears have returned to parts of Europe they had not occupied, or had occupied only in safe numbers, for a century or more. That is a documented biogeographical fact. The interesting question is what did it and what it means.

Europe is the most densely populated, heavily modified continent on Earth. There is almost no true wilderness left in it. And yet its large carnivores are redistributing east to west, colonising forest, scrub and abandoned farmland, in one of the more quietly remarkable ecological recoveries of the past half-century. This piece tries to explain how that happened, how we know what we claim, and how much of it is actually "rewilding".

## How the predators disappeared {#disappearance}

A century ago the trajectory was in the other direction. Wolves were exterminated across most of western and central Europe by the late nineteenth century — shot, poisoned and trapped in a sustained campaign that treated a predator as vermin. The last wolves of Britain, of much of France and Germany, of the Alpine valleys, were gone well within living, generational memory.

The European bison had been reduced to a handful of survivors. The brown bear, once ranging across the whole continent, was pushed to the Carpathians, the Balkans and Scandinavia. The Eurasian lynx survived a patchwork of strongholds in dense eastern forest. Everywhere else, large carnivore populations either collapsed or vanished outright.

The pressures were the obvious ones: direct persecution, industrial agriculture and the near-total transformation of the land. A predator in a continent being fenced, ploughed and urbanised was a predator being removed. That is the baseline against which the modern return has to be measured.

## Why they came back {#drivers}

The return was never going to happen by itself. Three forces, working together, put the recolonisation in motion.

The first is legal protection. From the 1970s onward, international and European instruments — the Bern Convention and, for the wolf in particular, the EU's Habitats Directive — gave large carnivores protected status, ending the open season that had driven them to the margins. Killing is still permitted in controlled circumstances, but the background legal standing changed completely.

The second is land-use change. Europe has been hollowing out its rural areas for decades. Small farms were abandoned, marginal pasture returned to scrub and young forest, and the human population concentrated in cities. The result is a countryside with more cover and fewer people — a space large carnivores could physically occupy again. This is the least romantic and most decisive of the three.

The third is deliberate reintroduction. Wolves mostly walked back on their own, expanding outward from eastern populations. But the {{link:alpha-wolf-myth|Eurasian lynx in several countries}} had to be actively transported in, in coordinated programmes — several co-funded by the EU's LIFE instrument — moving animals from healthy Carpathian stock into the Alps, the Jura and the Iberian peninsula.

## How we know the numbers {#monitoring}

Every headline figure in this story — so many wolves in Germany, so many bears in the Carpathians — begins with someone counting, and the counting is harder than it looks.

European large carnivores are wide-ranging, secretive and almost never fully visible. They are also, crucially, transboundary: a wolf pack may sleep in one country and hunt in the next. Because of this, no single national survey can produce a reliable total on its own.

The way it works in practice is that nations run their own monitoring — scat and DNA sampling, camera-trap grids, track and snow-count surveys, den and litter checks — and that regional data is harmonised and published by the Large Carnivore Initiative for Europe (LCIE), a specialist group of the IUCN. The LCIE is the closest thing the continent has to a referee for these numbers, and it does not pretend they are precise. They are coordinated estimates, with real margins of uncertainty attached.

So when the literature reports recovery — most famously the 2014 assessment in Science showing wolves, bears, lynx and wolverines coexisting with Europe's dense human population — it is reporting a genuinely documented trend, not wishful extrapolation. The trend is real. The exact arithmetic, like the range of any secretive species, carries uncertainty that should be stated rather than hidden.

## Wolves, lynx, bears — the pattern {#the-pattern}

Each species returned on its own terms.

Wolves have recolonised most dramatically. After decades of absence they now have established, breeding populations in countries like France, Germany, the Netherlands, Denmark and the Iberian peninsula, recolonising along natural corridors from eastern and southern strongholds. Their flexibility is the key: wolves can live in farmland and forest edges, adapt their diet to available wild and domestic prey, and travel enormous distances, which is exactly how a young dispersing wolf ends up nearly anywhere.

The Eurasian Lynx returned differently. Its recovery depended on reintroduction, because it cannot disperse across open country as readily. The reintroduced lynx of the western Alps, the Jura and Iberia descended from small founder groups, and have slowly spread — a slower, more fragile version of recolonisation, dependent on continued habitat connectivity.

The brown bear has re-expanded its European range in a third way, consolidating and slowly enlarging its strongholds in the Carpathians, Scandinavia and the Balkans. Bears are the least Mediterranean of the three in their recolonisation strategy: they persist where they persisted, widen their range where they can, and remain most numerous in the big eastern forest blocks — as documented in the hunting and ecology tradition of {{link:grizzly-399|the American bears}} in a very different, even more human-touched way.

## What a rewilded Europe actually looks like {#reality}

This is where the honest part begins, because "rewilding" carries a lot of emotional weight and most of it points at the wrong picture.

The recomposition of European large carnivores is not the Yellowstone story. There was never a Yellowstone-sized national park standing empty waiting to be refilled; there is no intact wilderness in modern central Europe to return to. What is happening instead is recolonisation of a fragmented, working countryside — a mosaic of forest, farm, town and infrastructure — by animals flexible enough to exploit it.

That brings a tension the advocacy version of this story usually skips. The same land that suits a wolf also contains sheep, cattle and people who farm them. Depredation is not a rounding error: it is real, regionally concentrated, and emotionally significant. A wolf that kills a dozen sheep in a night has caused damage out of all proportion to the national statistics, and no compensation scheme in Europe fully makes that farmer whole.

As {{link:human-elephant-conflict|human–wildlife conflict go}} in other regions — the elephants raiding fields and the predators taking livestock described across this site — the European version is a negotiation, not a return. The predators are back because law and land change allowed it. The question now is not whether they persist, but at what number, across what range, and with what tolerance by the people who actually live with them. That is the real, unglamorous, working definition of rewilding in Europe.
`,
  },

  ar: {
    title: "عودة مفترسات أوروبا: الذئاب والوشق والدببة تعود",
    slug: "rewilding-europe",
    imageAlt: "وشق أوراسي في غابة أوروبية",
    excerpt:
      "منذ قرنٍ مضى كان معظم مفترسي أوروبا الكبار قد اختفوا من الغرب. اليوم تعود الذئاب والوشق والدببة لتستعمر قارة مكتظة — ثمرة قانون وتغيّر في استخدام الأرض وإعادة إدخال مدروسة، وثمرة نزاع لم يحسمه أحد بعد.",
    seoTitle: "إعادة التبرّي في أوروبا: عودة الذئاب والوشق والدببة",
    seoDescription:
      "كيف أعادت الذئاب والوشق الأوراسي والدببة البنية استعمار أوروبا المكتظة — الحماية القانونية، وإعادة الإدخال، والرصد خلف الأرقام، ونزاع الماشية.",
    ogTitle: "عودة مفترسات أوروبا",
    ogDescription: "قارة مكتظة تعود بهدوء إلى الوحشية. الذئاب والوشق والدببة عادت — والأسباب أبسط مما توحي العناوين.",
    keywords: ["عودة الذئاب إلى أوروبا", "إعادة التبرّي في أوروبا", "إعادة إدخال الوشق الأوراسي", "توسّع نطاق الدب البني", "نزاع الذئاب والماشية في أوروبا", "رصد المفترسات الكبيرة"],
    keyTakeaways: [
      "كادت المفترسات الكبيرة في غرب ووسط أوروبا أن تُباد بالكامل أواخر القرن التاسع عشر؛ وإعادة توزعها منذ ذلك الحين حقيقية ومتسارعة.",
      "كانت المحركات الرئيسية الحماية القانونية والتوسع الحضري وهجر الأراضي الزراعية، وبالنسبة للوشق إعادة إدخال مدروسة.",
      "أرقام الذئاب والوشق والدببة تأتي من رصد وطني منسق عبر مجموعة مبادرة أوروبا للمفترسات الكبيرة؛ وهي تقديرات منسقة لا إحصاءات دقيقة.",
      "بلغت إعادة الاستعمار أقصاها في الغابات والأراضي الزراعية المهجورة لا في برية سليمة — فلا توجد برية حقيقية متبقية في هذه أوروبا.",
      "افتراس الماشية كلفة حقيقية مركّزة في مناطق بعينها، وخطط التعويض لا تحل تمامًا المرارة الريفية الأعمق.",
      "تبدو أوروبا المُعاد تبرّيها أشبه بريف مرقّع يعيش فيه المفترسون ضمن مناظر بشرية كثيفة الاستخدام، لا بملصق يلوستون.",
    ],
    faq: [
      {
        question: "هل تعود الذئاب فعلًا إلى غرب أوروبا؟",
        answer:
          "نعم. تتأسس جماعات ذئاب في بلدان كانت الذئاب قد غابت عنها عقودًا أو أكثر، منها فرنسا وألمانيا وهولندا والدنمارك وشبه الجزيرة الإيبيرية. وهي تستعمر عبر ممرات من معاقل في شرق وجنوب أوروبا، بمساعدة الحماية القانونية وبفضل الغابات والأراضي الزراعية المهجورة.",
      },
      {
        question: "كيف يحصي علماء البيئة الذئاب والوشق والدببة؟",
        answer:
          "في الغالب عبر رصد وطني منسق — عيّنات براز وحمض نووي، وشبكات كاميرات فخّية، وتعداد مسارات، وفحص أوكار — تُدمج في تقديرات تنسقها مجموعة مبادرة أوروبا للمفترسات الكبيرة. وبما أن هذه الحيوانات واسعة الانتشار وخفية، فإن أرقام العناوين تقديرات منسقة تحمل هوامش عدم يقين حقيقية لا إحصاءات شاملة.",
      },
      {
        question: "لماذا أُعيد إدخال الوشق الأوراسي؟",
        answer:
          "خلافًا للذئاب التي عادت غالبًا بالعودة بنفسها، أُعيد الوشق في عدة بلدان عن قصد. ونقلت برامج إعادة إدخال، مولّتها جزئيًا أداة LIFE الأوروبية، وشقًا من جماعات صحية في الكاربات وغيرها إلى مواقع في الألب والجورا وشبه الجزيرة الإيبيرية، حيث توسّعت جماعات مُدخلة صغيرة ببطء.",
      },
      {
        question: "هل تسبب الذئاب العائدة مشكلات خطيرة للمزارعين؟",
        answer:
          "بالمقام المطلق يشكل الافتراس جزءًا صغيرًا من نفوق الماشية — فالمرض وعوامل أخرى تقتل أكثر بكثير. لكن الخسائر مركّزة وحقيقية: فقد يقتل ذئب عدة أغنام في ليلة واحدة، وخطط التعويض حيث توجد نادرًا ما تُنصف الراعي أو تطفئ ألم فقد رعي حرّ في مراعٍ مفتوحة. هذا هو الجوهر الصريح للنزاع.",
      },
    ],
    markdown: `القصة حقيقية، ويجدر روايتها بدقة لأن النسخة السهلة منها مضللة. على مدى العقود الماضية عادت الذئاب والوشق الأوراسي والدببة البنية إلى أجزاء من أوروبا لم تكن تشغلها، أو لم تشغلها إلا بأعداد آمنة، منذ قرن أو أكثر. تلك حقيقة جغرافية حيوية موثقة. والسؤال المثير هو ما الذي تسبب فيها وماذا تعني.

فأوروبا هي أكثر قارات الأرض ازدحامًا بالسكان وأشدها تعديلًا. ولا تكاد فيها برية حقيقية باقية. ومع ذلك فإن مفترساتها الكبار تعيد توزيع نفسها من الشرق إلى الغرب، مستعمرةً الغابات والأدغال والأراضي الزراعية المهجورة، في واحد من أكثر تعافيات الأنظمة البيئية إبهارًا في النصف الأخير من القرن الماضي. تحاول هذه القطعة تفسير كيف حدث ذلك، وكيف نعرف ما ندّعي، وكم من ذلك هو فعلًا «إعادة تبرّ».

## كيف اختفت المفترسات {#disappearance}

منذ قرن كان المسار في الاتجاه المعاكس. فقُضي على الذئاب في معظم غرب ووسط أوروبا بحلول أواخر القرن التاسع عشر — إطلاقًا وتسميمًا ومصائد في حملة متواصلة عاملت المفترس كآفة. آخر ذئاب بريطانيا وكثير من فرنسا وألمانيا ووديان الألب، اختفت في ذاكرة أحياء عاشت أبعد منها.

أما البيسون الأوروبي فقد تقلص إلى حفنة ناجية. والدب البني، الذي كان ينتشر في القارة كلها يومًا، دُفع إلى الكاربات والبلقان وإسكندنافيا. والوشق الأوراسي نجا في بقع معاقل في غابات الشرق الكثيفة. وفي كل مكان آخر إما انهارت جماعات المفترسات الكبيرة أو اختفت بالكامل.

وكانت الضغوط واضحة: اضطهاد مباشر، وزراعة صناعية، وتحوّل شبه كامل للأرض. فالمفترس في قارة تُسيّج وتُحرث وتُتحضّر هو مفترس يُزال. وتلك هي خط الأساس الذي يجب أن تُقاس عليه العودة الحديثة.

## لماذا عادت {#drivers}

لم تكن العودة لتحدث أبدًا من تلقاء نفسها. ثلاث قوى، تعمل معًا، وضعت إعادة الاستعمار موضع التنفيذ.

الأولى الحماية القانونية. فمنذ سبعينيات القرن الماضي منحت صكوك دولية وأوروبية — اتفاقية برن وللذئب تحديدًا توجيه الموائل الأوروبي — المفترسات الكبيرة صفة الحماية، منتهيةً بذلك الموسم المفتوح الذي دفعها إلى الأطراف. لا يزال القتل مباحًا في ظروف منضبطة، لكن المكانة القانونية العامة تغيرت كليًا.

الثانية تغيّر استخدام الأرض. فسكان أوروبا الريفية في انحسار منذ عقود. هُجرت المزارع الصغيرة، وعادت المراعي الهامشية أدغالًا وغابات فتية، وتركز سكان البشر في المدن. والنتيجة ريف يحتوي غطاءً أكثر وبشرًا أقل — فضاءً صار بوسع المفترسات أن تشغله مجددًا. وهذا هو الأقل رومانسية والأكثر حسمًا من العوامل الثلاثة.

الثالثة إعادة الإدخال المدروسة. فالذئاب في الغالب عادت بنفسها، متوسعةً من جماعات شرقية. أما الوشق الأوراسي في عدة بلدان فقد كان يجب نقله بفعالية، في برامج منسقة — مولتها جزئيًا أداة LIFE الأوروبية — تنقل حيوانات من مخزون الكاربات الصحي إلى جبال الألب والجورا وشبه الجزيرة الإيبيرية.

## كيف نعرف الأرقام {#monitoring}

كل رقم في عنوان هذه القصة — كم ذئبًا في ألمانيا، كم دبًّا في الكاربات — يبدأ بشخص يعدّ، والعدّ أصعب مما يبدو.

مفترسات أوروبا الكبار واسعة الانتشار، خفية، ولا تكاد تكون مرئية بالكامل على الإطلاق. والأهم أنها عابرة للحدود: فقد تنام عشيرة ذئاب في بلد وتصطاد في البلد التالي. ولهذا لا يستطيع أي مسح وطني منفرد إنتاج إجمالي موثوق بذاته.

والطريقة العملية أن تدير الدول رصدها الخاص — عيّنات براز وحمض نووي، وشبكات كاميرات فخّية، وتعداد آثار وجليد، وفحص أوكار وأشبال — ثم تُوفَّق البيئات الإقليمية وتُنشر عبر مبادرة أوروبا للمفترسات الكبيرة (LCIE)، وهي مجموعة متخصصة تابعة للاتحاد الدولي لحفظ الطبيعة. وهي أقرب ما تملك القارة إلى حَكَم لهذه الأرقام، ولا تدّعي أنها دقيقة. إنها تقديرات منسقة تحمل هوامش عدم يقين حقيقية.

لذا حين يذكر التقرير بعضه — أشهره تقييم 2014 في دورية Science الذي أظهر تعايش الذئاب والدببة والوشق والولفيرين مع سكان أوروبا الكثيفين — فهو يقرر اتجاهًا موثقًا فعلًا لا استقراءً متمنيًا. الاتجاه حقيقي. أما الحساب الدقيق، كمدى أي نوع خفيّ آخر، فيحمل عدم يقين يجدر التصريح به لا إخفاؤه.

## الذئاب و الوشق والدببة — النمط {#the-pattern}

عاد كل نوع بشروطه الخاصة.

استعمرت الذئاب الأكثر درامية. فبعد عقود من الغياب تملك الآن جماعات متكاثرة مستقرة في بلدان مثل فرنسا وألمانيا وهولندا والدنمارك وشبه الجزيرة الإيبيرية، مستعمرةً عبر ممرات طبيعية من معاقل الشرق والجنوب. مرونتها هي المفتاح: فالذئاب تعيش في أطراف الزراعة والغابات، وتكيّف غذاءها مع الفرائس البرية والمنزلية المتاحة، وتقطع مسافات هائلة — وهو بالضبط كيف ينتهي ذئب مشتت فتيّ في أي مكان تقريبًا.

أما الوشق الأوراسي فقد عاد بطريقة مختلفة. اعتمد تعافيه على إعادة الإدخال، لأنه لا يستطيع الانتشار عبر الأرض المفتوحة بسهولة. ووشق الألب الغربية والجورا وإيبيريا ينحدر من جماعات مؤسِّسة صغيرة، وانتشر ببطء — نسخة أبطأ وأهشّ من إعادة الاستعمار، رهينة استمرار ترابط الموائل.

أما الدب البني فقد وسّع نطاقه الأوروبي بطريقة ثالثة، مركّزًا نطاقه وموسّعًا إياه ببطء في معاقله الكارباتية والإسكندنافية والبلقانية. والدببة الأقل «متوسطية» من الثلاثة في استراتيجية إعادة الاستعمار: تبقي حيث أبقت، وتوسع حيث أمكن، وتبقى أكثر عددًا في كتل الغابات الشرقية الكبيرة.

## كيف تبدو أوروبا المُعاد تبرّيها فعلًا {#reality}

هنا يبدأ الجزء الصريح، لأن «إعادة التبرّي» تحمل ثقلًا عاطفيًا كبيرًا وأكثره يشير إلى الصورة الخطأ.

فإعادة تركيب مفترسات أوروبا الكبار ليست قصة يلوستون. لم يكن هناك قط متنزه وطني بحجم يلوستون خاوٍ ينتظر أن يُملأ؛ فلا برية سليمة متبقية في وسط أوروبا الحديثة تعود إليها. الذي يحدث بدلًا من ذلك إعادة استعمار ريف مجزأ مشغول — فسيفساء من غابة وحقل ومدينة وبُنية تحتية — بحيوانات مرنة بما يكفي لاستغلاله.

وذلك يجرّ توترًا تتجاهله عادةً الرواية الدعائية. فالأرض نفسها التي تناسب الذئب تضمّ أيضًا غنمًا وبقرًا وبشرًا يربّونها. والافتراس ليس خطأ تقريبًا في الحساب: فهو حقيقي ومركّز إقليميًا وشديد الأثر العاطفي. فذئب يقتل دزينة أغنام في ليلة أحدث أضرارًا خارج كل نسبة إلى الإحصاء الوطني، ولا خطة تعويض في أوروبا تُنصف ذلك الراعي تمامًا.

وكما تقتضي {{link:human-elephant-conflict|نزاعات الإنسان والحيوان}} في مناطق أخرى — الفيلة التي تجتاح الحقول والمفترسات التي تأخذ الماشية — فإن النسخة الأوروبية تفاوض لا عودة. لقد عادت المفترسات لأن القانون وتغيّر الأرض سمحا بذلك. والسؤال الآن ليس هل تبقى، بل ما العدد وما النطاق وما التسامح من جانب من يعيشون معها فعلًا. ذلك هو التعريف الصريح غير الباهر، والعامل فعليًا، لإعادة التبرّي في أوروبا.
`,
  },
};
