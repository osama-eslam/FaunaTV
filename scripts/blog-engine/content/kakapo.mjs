/**
 * The kākāpō.
 *
 * SOURCING NOTE: exceptionally strong. New Zealand's Department of
 * Conservation names, tracks and genetically profiles every living bird, and
 * publishes population figures. The Kākāpō125+ genome project sequenced
 * essentially the entire species — something possible for almost no other
 * animal.
 */

export default {
  key: "kakapo",
  publishedAt: "2026-06-21",
  category: "conservation",
  tags: ["birds", "extinction", "rewilding", "field-research", "animal-intelligence"],
  imageQueries: [
    "kakapo Strigops habroptilus parrot",
    "kakapo New Zealand parrot",
    "flightless parrot New Zealand",
  ],

  sources: [
    { title: "New Zealand Department of Conservation — Kākāpō Recovery Programme", publisher: "Te Papa Atawhai / Department of Conservation, New Zealand", url: "https://www.doc.govt.nz/kakapo-recovery", note: "Population figures, individual bird records and management methods." },
    { title: "Dussex, N. et al. (2021) — 'Population genomics of the critically endangered kākāpō', Cell Genomics 1", publisher: "Cell Press", note: "Whole-genome analysis of nearly the entire living population plus historical specimens." },
    { title: "Merton, D.V., Morris, R.B. & Atkinson, I.A.E. (1984) — 'Lek behaviour in a parrot: the kakapo Strigops habroptilus', Ibis 126", publisher: "British Ornithologists' Union", note: "Description of the species' unique lek breeding system." },
    { title: "Elliott, G.P., Merton, D.V. & Jansen, P.W. (2001) — 'Intensive management of a critically endangered species: the kakapo', Biological Conservation 99", publisher: "Elsevier", note: "The management approach that reversed the decline." },
  ],

  en: {
    title: "The Kākāpō: Saving a Flightless Parrot One Bird at a Time",
    slug: "kakapo-parrot",
    imageAlt: "A kākāpō, a large green flightless parrot, standing among vegetation",
    excerpt:
      "There are around two hundred kākāpō alive. Every one has a name, a transmitter, and a sequenced genome. It is the most intensively managed bird population on earth, and it exists because a species that evolved without predators met animals that hunt by smell.",
    seoTitle: "The Kākāpō: How New Zealand Saved a Flightless Parrot",
    seoDescription:
      "The kākāpō is a flightless, nocturnal parrot down to around 200 birds. How it nearly vanished, why every individual is named and tracked, and what the genome revealed.",
    ogTitle: "The Kākāpō",
    ogDescription:
      "Around 200 birds. Every one has a name, a transmitter, and a sequenced genome.",
    keywords: ["kakapo", "flightless parrot", "kakapo recovery", "new zealand conservation", "critically endangered birds"],
    keyTakeaways: [
      "The kākāpō is the world's only flightless parrot and among the longest-lived birds, potentially reaching several decades.",
      "It evolved in New Zealand where the only predators were birds, so it hides by freezing — useless against mammals hunting by scent.",
      "The population fell to a few dozen birds; today it stands at roughly two hundred.",
      "Every living kākāpō is named, individually known, and fitted with a transmitter.",
      "Breeding is tied to the mast fruiting of rimu trees, which happens only every few years.",
      "Nearly the entire species has been genome-sequenced, allowing conservation decisions to be made on genetic grounds.",
    ],
    faq: [
      {
        question: "How many kākāpō are left?",
        answer:
          "Around two hundred, up from a low point of a few dozen in the 1990s. The exact number changes with each breeding season and is published by New Zealand's Department of Conservation, which tracks every individual bird by name.",
      },
      {
        question: "Why can't the kākāpō fly?",
        answer:
          "It evolved in New Zealand, which had no land mammals before human arrival. The only predators were birds of prey hunting by sight. Flight is metabolically expensive, so in the absence of ground predators there was no pressure to maintain it, and the kākāpō became heavy, ground-dwelling and nocturnal.",
      },
      {
        question: "What nearly wiped out the kākāpō?",
        answer:
          "Introduced mammals — rats, cats, stoats and dogs. The kākāpō's defence against aerial predators is to freeze and rely on camouflage. That works against a hawk. Against a stoat hunting by scent, a motionless bird is simply an easier target. The species also has a strong odour, which makes it easy for mammals to find.",
      },
      {
        question: "Why do kākāpō only breed some years?",
        answer:
          "Breeding is tied to the mast fruiting of rimu trees, which produce heavy fruit crops only every few years. Females breed when the fruit is abundant, because chicks depend on it. This means the population can go several years without producing any young at all.",
      },
    ],
    markdown: `There are roughly two hundred kākāpō in the world.

Every one of them has a name. Every one wears a transmitter. Every one's genome has been sequenced. Their nests are monitored around the clock, and eggs are sometimes moved between nests to give each chick the best chance.

This is what conservation looks like when a species is small enough to manage individually — and it is worth understanding both how it came to that point and what such intensive management can actually do.

## An island without mammals {#island}

New Zealand spent tens of millions of years without land mammals.

That absence shaped everything. Birds took the ecological roles that mammals occupy elsewhere — grazing, ground foraging, apex predation. Many lost flight, because flight is metabolically expensive and there was nothing on the ground to escape from.

The kākāpō is the extreme case. It is the world's only flightless parrot: heavy, nocturnal, moss-green, and among the longest-lived birds known, potentially surviving several decades.

Its predators were birds of prey hunting by sight. Against those, the kākāpō's defence is excellent — it freezes. The plumage is superb camouflage against forest vegetation, and a motionless bird is very hard for a visual hunter to detect.

## What changed {#the-mammals}

Then mammals arrived — first with Polynesian settlers, later with Europeans, bringing rats, cats, stoats and dogs.

The kākāpō's defence became a liability in a single step.

A stoat does not hunt by sight. It hunts by scent. A bird that freezes when threatened is not concealed from a mammal following its odour trail; it is simply stationary and easy to kill.

The kākāpō also has a strong, distinctive smell — often described as sweet and musty. Against visual predators that cost nothing. Against mammals it is a signal broadcasting the bird's location.

Add slow reproduction, ground nesting, and an inability to fly away, and the outcome was rapid. By the mid-twentieth century the species was widely assumed to be extinct.

The same mismatch destroyed much of New Zealand's endemic bird fauna, and it is one of the clearest demonstrations available that a defence is only a defence against the specific threat it evolved for.

## The recovery {#recovery}

Small populations were found in the 1970s, including birds on Stewart Island where cats were killing them.

The response was drastic and set the pattern for everything since: the surviving birds were caught and moved to offshore islands that had been cleared of introduced mammals.

That is the foundation of the entire programme. Kākāpō cannot coexist with stoats, rats or cats, so the species now exists only on predator-free islands, and its future depends on those islands staying that way.

From a low point of a few dozen birds, the population has climbed to around two hundred. That is a real recovery, and it took roughly half a century.

## What intensive management means {#management}

At this population size, conservation becomes something closer to individual care.

**Every bird is known.** Named, sexed, aged, with a known lineage and a known health history.

**Every bird carries a transmitter.** Location is tracked continuously, which also reveals when a female begins nesting.

**Nests are monitored.** Cameras and sensors watch nests; staff intervene when necessary. Eggs may be moved between nests, chicks fostered, and hand-rearing used when a chick is failing.

**Breeding is managed genetically.** Because the genome data exists, pairings can be chosen to maximise retained genetic diversity rather than left to chance.

**Supplementary feeding is used**, carefully — because it affects breeding, and specifically affects the sex ratio of chicks produced, which has to be managed rather than simply maximised.

The obvious criticism is that this is not really a wild population. It is a fair criticism. These birds live on managed islands under continuous human supervision, and could not currently persist without it.

The reply is that the alternative was extinction, and that intensive management buys time for the harder work — expanding predator-free habitat — to catch up.

## The rimu problem {#breeding}

The hardest constraint is one nobody chose.

Kākāpō breeding is tied to the mast fruiting of rimu trees, which produce heavy fruit crops only every few years. Females breed when rimu fruit is abundant, because chicks depend on it.

That means the population can go several years producing no young at all, then have a large breeding season when the trees fruit.

For a species with two hundred individuals, this is a serious brake on recovery. It also concentrates effort: a mast year is an enormous logistical operation, and a failed one is a lost opportunity that will not return for years.

## The genome {#genome}

The kākāpō is the subject of something almost no other species has: a whole-genome dataset covering essentially every living individual, plus historical museum specimens.

That is possible only because the population is small enough to sample completely — a grim silver lining.

What it enables is unusual precision. Inbreeding levels can be measured directly rather than estimated. Harmful genetic variants can be identified. Pairings can be chosen to reduce the risk of inherited disease and preserve diversity.

The historical specimens matter too, showing what diversity existed before the collapse, and therefore what has been lost rather than merely what remains.

This is a far more powerful position than most endangered species programmes occupy, and it is worth contrasting with {{link:sudan-white-rhino|the northern white rhino}}, where intervention began when only two non-breeding animals remained.

## The lek {#lek}

One last thing, because it explains why the birds are so hard to help.

Male kākāpō breed by lekking. A male digs a shallow bowl in the ground, positions it to project sound, and produces a very low-frequency boom — repeated for hours, night after night, for weeks.

The boom carries kilometres. Females travel to it, assess the males, choose one, mate, and leave. The male provides nothing further; the female raises the chicks alone.

For a species reduced to a few dozen birds spread across islands, this system is close to worst-case. A male may boom for an entire season and never be found. The females must travel, alone, to reach him.

It is also one of the strangest displays in the bird world, and the reason the species is so well known in New Zealand — a several-kilogram flightless parrot, sitting in a hollow it dug itself, producing a sound felt as much as heard, for a female who may not exist within range.

That is the animal being kept alive one bird at a time.
`,
  },

  ar: {
    title: "الكاكابو: إنقاذ ببغاء عاجز عن الطيران طائرًا طائرًا",
    slug: "kakapo-parrot",
    imageAlt: "ببغاء كاكابو أخضر كبير عاجز عن الطيران يقف بين النباتات",
    excerpt:
      "ثمة نحو مئتي كاكابو على قيد الحياة. ولكل واحد اسم وجهاز إرسال وجينوم مُسلسل. إنه أكثف مجتمع طيور إدارةً على وجه الأرض، وهو موجود لأن نوعًا تطوّر بلا مفترسات التقى حيوانات تصطاد بالرائحة.",
    seoTitle: "الكاكابو: كيف أنقذت نيوزيلندا ببغاءً لا يطير",
    seoDescription:
      "الكاكابو ببغاء ليلي لا يطير تراجعت أعداده إلى نحو مئتي طائر. كيف كاد يزول، ولماذا يُسمّى كل فرد ويُتتبع، وما كشفه الجينوم.",
    ogTitle: "الكاكابو",
    ogDescription: "نحو مئتي طائر. ولكل واحد اسم وجهاز إرسال وجينوم مُسلسل.",
    keywords: ["الكاكابو", "ببغاء لا يطير", "تعافي الكاكابو", "حفظ نيوزيلندا", "طيور مهددة بشدة"],
    keyTakeaways: [
      "الكاكابو الببغاء الوحيد في العالم العاجز عن الطيران، ومن أطول الطيور عمرًا، وقد يبلغ عدة عقود.",
      "تطوّر في نيوزيلندا حيث كانت المفترسات طيورًا فقط، فيختبئ بالتجمد — وهو عديم الجدوى أمام ثدييات تصطاد بالرائحة.",
      "هبطت أعداده إلى بضع عشرات من الطيور؛ وهي اليوم نحو مئتين.",
      "كل كاكابو حي مسمّى ومعروف فرديًا ومزوّد بجهاز إرسال.",
      "التكاثر مرتبط بإثمار أشجار الريمو الغزير، الذي لا يقع إلا كل بضع سنوات.",
      "سُلسل جينوم النوع كله تقريبًا، ما يتيح اتخاذ قرارات الحفظ على أسس جينية.",
    ],
    faq: [
      {
        question: "كم بقي من الكاكابو؟",
        answer:
          "نحو مئتين، ارتفاعًا من أدنى نقطة بلغت بضع عشرات في التسعينيات. والرقم الدقيق يتغير مع كل موسم تكاثر وتنشره وزارة الحفظ النيوزيلندية، التي تتتبع كل طائر بالاسم.",
      },
      {
        question: "لماذا لا يستطيع الكاكابو الطيران؟",
        answer:
          "تطوّر في نيوزيلندا التي لم تكن فيها ثدييات برية قبل وصول الإنسان. وكانت المفترسات الوحيدة طيور جوارح تصطاد بالبصر. والطيران باهظ أيضيًا، فمع غياب المفترسات الأرضية لم يكن ثمة ضغط للحفاظ عليه، فصار الكاكابو ثقيلًا أرضيًا ليليًا.",
      },
      {
        question: "ما الذي كاد يمحو الكاكابو؟",
        answer:
          "الثدييات الدخيلة — الجرذان والقطط وابن عرس والكلاب. فدفاع الكاكابو ضد المفترسات الجوية هو التجمد والاعتماد على التمويه. وهذا ينجح ضد صقر. أما أمام ابن عرس يصطاد بالرائحة، فالطائر الساكن هدف أسهل ببساطة. وللنوع كذلك رائحة قوية تسهّل على الثدييات العثور عليه.",
      },
      {
        question: "لماذا يتكاثر الكاكابو في بعض السنوات فقط؟",
        answer:
          "التكاثر مرتبط بإثمار أشجار الريمو الغزير، التي لا تنتج محاصيل ثمار ثقيلة إلا كل بضع سنوات. وتتكاثر الإناث حين تكون الثمار وفيرة لأن الفراخ تعتمد عليها. وهذا يعني أن المجتمع قد يمضي عدة سنوات دون إنتاج أي صغار إطلاقًا.",
      },
    ],
    markdown: `ثمة نحو مئتي كاكابو في العالم.

لكل واحد منها اسم. ولكل واحد جهاز إرسال. ولكل واحد جينوم مُسلسل. وأعشاشها مرصودة على مدار الساعة، وتُنقل البيوض أحيانًا بين الأعشاش لمنح كل فرخ أفضل فرصة.

هذا ما يبدو عليه الحفظ حين يصير النوع صغيرًا بما يكفي لإدارته فردًا فردًا — ويجدر فهم كيف بلغ تلك النقطة وما تستطيعه تلك الإدارة المكثفة فعلًا.

## جزيرة بلا ثدييات {#island}

قضت نيوزيلندا عشرات الملايين من السنين بلا ثدييات برية.

وذلك الغياب شكّل كل شيء. فقد أخذت الطيور الأدوار البيئية التي تشغلها الثدييات في غيرها — الرعي، والبحث الأرضي عن الغذاء، والافتراس القمّي. وفقد كثير منها الطيران، لأن الطيران باهظ أيضيًا ولم يكن على الأرض ما يُهرب منه.

والكاكابو هو الحالة القصوى. فهو الببغاء الوحيد في العالم العاجز عن الطيران: ثقيل، ليلي، أخضر كالطحلب، ومن أطول الطيور المعروفة عمرًا، وقد يعيش عدة عقود.

وكانت مفترساته طيور جوارح تصطاد بالبصر. وضدها يكون دفاع الكاكابو ممتازًا — فهو يتجمد. والريش تمويه بارع أمام نباتات الغابة، والطائر الساكن يصعب جدًا على صياد بصري رصده.

## ما الذي تغيّر {#the-mammals}

ثم وصلت الثدييات — أولًا مع المستوطنين البولينيزيين، ثم مع الأوروبيين، جالبةً الجرذان والقطط وابن عرس والكلاب.

فصار دفاع الكاكابو عبئًا في خطوة واحدة.

فابن عرس لا يصطاد بالبصر، بل بالرائحة. والطائر الذي يتجمد عند التهديد ليس مخفيًا عن ثديي يتتبع أثر رائحته؛ بل هو ساكن وسهل القتل ببساطة.

وللكاكابو كذلك رائحة قوية مميزة — توصف غالبًا بأنها حلوة عفنة. وأمام المفترسات البصرية لا تكلف شيئًا. أما أمام الثدييات فهي إشارة تبثّ موقع الطائر.

أضف تكاثرًا بطيئًا، وتعشيشًا أرضيًا، وعجزًا عن الطيران هربًا، فكانت النتيجة سريعة. وبحلول منتصف القرن العشرين كان يُفترض على نطاق واسع أن النوع انقرض.

وقد دمّر عدم التوافق نفسه كثيرًا من طيور نيوزيلندا المتوطنة، وهو من أوضح البراهين المتاحة على أن الدفاع ليس دفاعًا إلا ضد التهديد الذي تطوّر لأجله.

## التعافي {#recovery}

عُثر على مجتمعات صغيرة في السبعينيات، منها طيور في جزيرة ستيوارت حيث كانت القطط تقتلها.

وكانت الاستجابة جذرية وأرست النمط لكل ما تلا: فقد أُمسكت الطيور الباقية ونُقلت إلى جزر قبالة الساحل طُهّرت من الثدييات الدخيلة.

وذلك أساس البرنامج كله. فالكاكابو لا يستطيع التعايش مع ابن عرس أو الجرذان أو القطط، فالنوع اليوم لا يوجد إلا في جزر خالية من المفترسات، ومستقبله متوقف على بقائها كذلك.

ومن أدنى نقطة بلغت بضع عشرات من الطيور، ارتفعت الأعداد إلى نحو مئتين. وذلك تعافٍ حقيقي، استغرق نحو نصف قرن.

## ماذا تعني الإدارة المكثفة {#management}

عند هذا الحجم السكاني، يصير الحفظ أقرب إلى رعاية فردية.

**كل طائر معروف.** مسمّى، ومحدد الجنس والعمر، بنسب معروف وتاريخ صحي معروف.

**كل طائر يحمل جهاز إرسال.** فيُتتبع الموقع باستمرار، وهذا يكشف كذلك متى تبدأ الأنثى التعشيش.

**الأعشاش مرصودة.** فكاميرات ومستشعرات تراقب الأعشاش؛ ويتدخل العاملون عند اللزوم. وقد تُنقل البيوض بين الأعشاش، وتُكفَّل الفراخ، وتُستخدم التربية اليدوية حين يتعثر فرخ.

**التكاثر يُدار جينيًا.** فلأن بيانات الجينوم موجودة، يمكن اختيار الأزواج لتعظيم التنوع الجيني المحتفظ به بدل تركه للصدفة.

**تُستخدم التغذية التكميلية**، بحذر — لأنها تؤثر في التكاثر، وتؤثر تحديدًا في نسبة الجنس بين الفراخ المنتَجة، وهو ما يجب إدارته لا مجرد تعظيمه.

والانتقاد البديهي أن هذا ليس مجتمعًا بريًا حقًا. وهو انتقاد منصف. فهذه الطيور تعيش في جزر مُدارة تحت إشراف بشري متصل، ولا تستطيع حاليًا البقاء دونه.

والرد أن البديل كان الانقراض، وأن الإدارة المكثفة تشتري وقتًا ليلحق بها العمل الأصعب: توسيع الموئل الخالي من المفترسات.

## مشكلة الريمو {#breeding}

أقسى القيود قيدٌ لم يخترْه أحد.

فتكاثر الكاكابو مرتبط بإثمار أشجار الريمو الغزير، التي لا تنتج محاصيل ثمار ثقيلة إلا كل بضع سنوات. وتتكاثر الإناث حين تكون ثمار الريمو وفيرة، لأن الفراخ تعتمد عليها.

وهذا يعني أن المجتمع قد يمضي عدة سنوات دون إنتاج أي صغار، ثم يشهد موسم تكاثر كبيرًا حين تثمر الأشجار.

وبالنسبة لنوع فيه مئتا فرد، هذا كابح جدي للتعافي. وهو يركّز الجهد كذلك: فسنة الإثمار عملية لوجستية هائلة، والفاشلة منها فرصة ضائعة لن تعود قبل سنوات.

## الجينوم {#genome}

الكاكابو موضوع شيء لا يكاد يملكه نوع آخر: مجموعة بيانات جينوم كامل تغطي كل فرد حي تقريبًا، إضافة إلى عينات متحفية تاريخية.

وهذا ممكن فقط لأن المجتمع صغير بما يكفي لأخذ عينات منه كاملًا — وهي بطانة فضية كئيبة.

وما يتيحه دقة غير معتادة. فمستويات زواج الأقارب يمكن قياسها مباشرة لا تقديرها. والمتغيرات الجينية الضارة يمكن تحديدها. والأزواج يمكن اختيارها لتقليل خطر المرض الموروث وحفظ التنوع.

والعينات التاريخية مهمة كذلك، إذ تُظهر أي تنوع كان موجودًا قبل الانهيار، ومن ثم ما فُقد لا ما بقي فحسب.

وهذا موقع أقوى بكثير مما تشغله أغلب برامج الأنواع المهددة، ويجدر مقابلته بـ{{link:sudan-white-rhino|وحيد القرن الأبيض الشمالي}}، حيث بدأ التدخل ولم يبقَ سوى حيوانين غير متكاثرين.

## ساحة العرض {#lek}

أمر أخير، لأنه يفسّر لماذا يصعب عون هذه الطيور.

فذكور الكاكابو تتكاثر بنظام ساحة العرض. إذ يحفر الذكر جوفًا ضحلًا في الأرض، ويوجّهه ليُسقط الصوت، ويُصدر دويًا شديد انخفاض التردد — مكررًا ساعات، ليلة بعد ليلة، أسابيع.

ويحمل الدوي كيلومترات. فتسافر الإناث إليه، وتقيّم الذكور، وتختار واحدًا، وتتزاوج، وترحل. ولا يقدّم الذكر شيئًا بعد ذلك؛ فالأنثى تربّي الفراخ وحدها.

وبالنسبة لنوع تراجع إلى بضع عشرات موزعة على جزر، يقارب هذا النظام أسوأ الحالات. فقد يدوّي ذكر موسمًا كاملًا ولا يُعثر عليه قط. وعلى الإناث السفر، منفردات، لبلوغه.

وهو كذلك من أغرب العروض في عالم الطيور، وسبب شهرة النوع في نيوزيلندا — ببغاء يزن عدة كيلوغرامات لا يطير، يجلس في جوف حفره بنفسه، يُصدر صوتًا يُشعر به كما يُسمع، لأنثى قد لا توجد في المدى.

هذا هو الحيوان الذي يُبقى حيًا طائرًا طائرًا.
`,
  },
};
