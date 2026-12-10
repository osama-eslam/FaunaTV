/**
 * Hibernation science: not a long sleep, but a controlled shutdown.
 *
 * SOURCING NOTE: Torpor and hibernation physiology are drawn from the
 * comparative physiology literature, including work on black bears, marmots,
 * ground squirrels, and bats. Body temperatures, metabolic savings, and bout
 * lengths differ sharply among species and conditions, so numbers are framed
 * as approximate ranges. Bear hibernation is distinguished from the deep,
 * near-freezing torpor of small mammals.
 *
 * Planned publish date: 11 December 2026.
 */

export default {
  key: "hibernation-science",
  category: "behaviour",
  tags: ["bear", "wildlife-myths", "field-research", "arctic"],
  imageQueries: [
    "hibernating bear den",
    "marmot hibernation",
    "bat hibernating cave"
  ],

  sources: [
    { title: "Hibernation in black bears: independence of metabolic suppression from body temperature", publisher: "Science (Tøien et al., 2011)", note: "Showed that hibernating black bears suppress metabolism strongly with only a modest fall in body temperature." },
    { title: "Daily torpor and hibernation in birds and mammals", publisher: "Physiological Reviews (Geiser, 2004)", note: "Comparative review of torpor depth, duration, and energy savings across species." },
    { title: "Hibernation and torpor: pros and cons", publisher: "Annual Review of Physiology (Ruf & Geiser, 2015)", note: "Costs and benefits of heterothermy, including predation, immune function, and lost foraging time." },
    { title: "Bear denning and winter ecology resources", publisher: "National Park Service and state wildlife agencies", note: "Field context on denning seasons, fat stores, cub birth, and disturbance risks." },
  ],

  en: {
    title: "Hibernation Is Not a Long Sleep. It Is a Controlled Shutdown",
    slug: "hibernation-science",
    imageAlt: "A brown bear curled asleep inside a dark winter den",
    excerpt:
      "A hibernating marmot can cool almost to the temperature of its burrow, while a bear stays comparatively warm yet burns a fraction of its normal energy. The shared trick is not sleep — it is turning metabolism down without losing control.",
    seoTitle: "Hibernation Science: Torpor, Bears, and Metabolism",
    seoDescription:
      "Hibernation is controlled metabolic suppression, not months of ordinary sleep. How bears, marmots, and bats save energy and why they wake up.",
    ogTitle: "Hibernation Is Not a Long Sleep",
    ogDescription:
      "Cool bodies, slow hearts, periodic arousals, and a bear that gives birth in its den: the physiology behind winter shutdown.",
    keywords: ["hibernation science", "how hibernation works", "torpor vs hibernation", "bear hibernation metabolism", "marmot hibernation", "why animals wake from hibernation"],
    keyTakeaways: [
      "Hibernation is a state of torpor: metabolism, heart rate, breathing, and often body temperature fall far below normal resting levels.",
      "Small hibernators such as marmots and ground squirrels may cool close to burrow temperature; bears cool much less but still suppress metabolism profoundly.",
      "Most hibernators do not stay down all winter. Periodic arousals rewarm the body, at a large share of the season's energy cost.",
      "Fat is the fuel tank, but protein sparing, water balance, bone maintenance, and waste recycling are equally remarkable parts of the system.",
      "Hibernation trades safety and energy savings against missed food, slower immune responses, and vulnerability while torpid.",
      "Warming winters can disturb timing and energy budgets, though effects differ by species, snow cover, and food supply.",
    ],
    faq: [
      {
        question: "Do bears truly hibernate?",
        answer:
          "Yes, though their body temperature falls far less than a marmot's. Research on black bears shows strong metabolic suppression during denning, with little or no eating, drinking, urinating, or defecating for months. The modest cooling reflects the physics and needs of a very large body.",
      },
      {
        question: "Why do hibernating animals wake up during winter?",
        answer:
          "Periodic arousals probably help restore processes that torpor suppresses, including aspects of brain function, immune activity, and cellular maintenance. The exact balance of reasons is still studied. Rewarming is expensive, so animals would be unlikely to do it without benefit.",
      },
      {
        question: "Can a hibernating animal freeze to death?",
        answer:
          "Yes. Torpor lowers the defended body temperature, but it does not abolish it. If a burrow or roost becomes too cold, an animal may increase heat production, arouse, move, or die if energy runs out. Choosing a buffered den or cave is therefore crucial.",
      },
      {
        question: "What is the difference between torpor and hibernation?",
        answer:
          "Torpor is the general state of reduced metabolism and body temperature. Daily torpor lasts hours; hibernation usually means repeated or prolonged torpor bouts across a season, often in winter. The boundary is practical rather than absolute, and some species use torpor in summer drought or food shortage.",
      },
    ],
    markdown: `Imagine lowering a house thermostat so far that the pipes nearly freeze, then trusting the building to restart itself months later with no repair crew. That is closer to hibernation than the picture of an animal enjoying one very long nap. A hibernator turns down the machinery of life — heart, lungs, gut, immune system, and brain — while keeping enough control to defend a minimum temperature and, crucially, to warm up again. The feat is not staying asleep. It is shutting down without breaking.

Different animals solve the problem at different scales, which is why a bear in a den and a marmot in a burrow can both be hibernating yet look physiologically unlike each other.

## Torpor is the core trick {#torpor}

Warm-blooded animals normally defend a fairly stable body temperature, and that defence is expensive. Most of the energy a small mammal burns on a cold day goes not into movement but into heat. Torpor relaxes the set point. Metabolism falls, breathing slows, the heart beats only occasionally, and body temperature drifts toward the temperature of the den, burrow, or cave.

For a ground squirrel or marmot, the drop can be dramatic: body temperature may approach freezing, though the animal still defends a lower limit. A bat in a cold cave may become so still and cool that it feels like part of the rock. In such a state, energy use can fall to a small fraction of normal resting levels, stretching stored fat across weeks when insects, seeds, or green plants are unavailable.

Daily torpor is the short version. Hummingbirds and some small mammals cool for hours overnight, then rewarm for the day. Hibernation extends the strategy across a season, usually as a series of torpor bouts separated by brief arousals. It is therefore not one unbroken state but a rhythm of shutdown and restart.

## A bear breaks the simple picture {#bears}

Bears once caused arguments because they do not cool like marmots. A denning black bear's body temperature falls only modestly compared with its active temperature, and it can respond more readily if disturbed. Some older accounts therefore called bear winter sleep something other than true hibernation.

Measurements settled much of the dispute. Work published in Science in 2011 found that hibernating black bears suppressed metabolism far more than their modest cooling alone would predict. They can remain in dens for months without eating or drinking in any normal sense, living on fat while recycling nitrogenous waste rather than urinating it away. Females may even give birth and nurse cubs during this period, paying for milk from their own reserves.

Size explains part of the difference. A huge, insulated body cools and rewarms slowly, and dropping to near freezing would create enormous rewarming costs and risks. A bear instead keeps its tissues relatively warm while turning down the engines inside them. The lesson is that hibernation is defined less by a thermometer reading than by controlled metabolic suppression.

## Fat is only the beginning {#fat}

Autumn feeding is the visible preparation: bears gorge on berries, nuts, fish, or other seasonal foods where available; marmots graze through the short alpine summer; ground squirrels accumulate fat before burrows close. But storing fuel is not enough. A body that simply burned itself for months would consume muscle, weaken bone, accumulate waste, and wake up damaged.

Hibernators are unusually good at sparing protein. Fat supplies most energy, while nitrogen that would ordinarily leave as urea can be recycled into amino acids in some species, helping preserve lean tissue. Bears are especially studied for this trick, one reason they can emerge after months of inactivity without the catastrophic muscle loss a human would suffer from comparable bed rest.

Water is managed just as carefully. Animals that do not drink must limit losses through breath and skin and recover water from fat metabolism. Dens and burrows help by holding humid, stable air. Snow cover can insulate a burrow from the worst cold, which is why a winter with severe cold but little snow can be harder for some small mammals than a colder, snowier one.

## The expensive mystery of waking up {#arousals}

If torpor saves so much energy, why interrupt it? Many hibernators arouse every few days or weeks, rewarm to normal temperature for hours, perhaps urinate, shift position, or nibble cached food, then cool again. These arousals can consume a large share of the winter energy budget, sometimes most of it. Evolution does not usually preserve such an expensive habit without a payoff.

Several explanations likely overlap. A warm brain may need periodic activity akin to sleep; indeed, torpor may create a sleep debt that arousals repay. Immune defences work poorly at low temperature, so warming may let the body fight microbes. Cells may need to repair damage, restore chemical balances, or clear waste products that accumulate when systems run slowly.

The exact mixture probably varies among species. What is clear is that hibernation is actively managed. Animals sense temperature, adjust heat production, choose when to arouse, and can respond to disturbance. A torpid animal is vulnerable, but it is not simply switched off.

## Benefits, costs, and bad timing {#tradeoffs}

The benefit is obvious in a landscape where winter food is scarce and searching for it costs more energy than it returns. Hibernation also reduces exposure to predators and storms. For a bat that eats flying insects, there may be no profitable alternative when nights freeze. For an alpine marmot, the growing season is short and winter is long; fat and torpor bridge the gap.

The costs are subtler. A torpid animal reacts slowly if a predator digs into its burrow or a flood enters its cave. Immune responses are suppressed. Reproduction is delayed, and an animal that enters winter underweight may starve before spring. Emerging too early can mean facing cold with empty reserves; emerging too late can mean missing the first foods or the best breeding opportunities.

Timing is set by day length, temperature, body condition, and internal seasonal clocks. That makes climate change a complicated threat rather than a simple one. Warmer winters might shorten hibernation for some species but also increase energy use during torpor, reduce insulating snow, or create mismatches with spring food. A bear disturbed repeatedly, or one that dens where winter food and people now overlap, faces a different problem from a marmot whose meadow greens up before it emerges.

## What hibernation teaches medicine {#medicine}

Physiologists study hibernators because they do safely what human bodies cannot: tolerate low temperature, inactivity, fasting, and reduced blood flow, then recover. The interests are obvious — protecting organs for transplant, limiting damage after stroke or cardiac arrest, preventing muscle and bone loss during long illness or spaceflight. None of this means a human hibernation switch is waiting to be flipped. The systems are integrated across brain, hormones, blood, and tissues, and copying one part may not copy the protection.

Still, the animals offer a proof of principle. A mammal body is not forced to run at one speed. Under the right seasonal programme it can idle at a fraction of normal power, preserve itself with remarkable fidelity, and restart when conditions improve. Winter, for a hibernator, is not endured by toughness alone. It is negotiated, degree by degree, heartbeat by heartbeat.
`,
  },

  ar: {
    title: "السبات ليس نومًا طويلًا، بل إيقاف مضبوط للجسم",
    slug: "hibernation-science",
    imageAlt: "دب بني ملتفت نائم داخل وكر شتوي مظلم",
    excerpt:
      "قد يبرد مرموط سابت حتى يقترب من حرارة جحره، بينما يبقى الدب دافئًا نسبيًا ويحرق جزءًا صغيرًا من طاقته المعتادة. الحيلة المشتركة ليست النوم، بل خفض الأيض دون فقدان السيطرة.",
    seoTitle: "علم السبات: الخمول والدببة والأيض",
    seoDescription:
      "السبات كبح مضبوط للأيض لا أشهر من النوم العادي. كيف توفر الدببة والمرموط والخفافيش الطاقة ولماذا تستيقظ في منتصف الشتاء.",
    ogTitle: "السبات ليس نومًا طويلًا",
    ogDescription:
      "أجسام باردة وقلوب بطيئة واستيقاظات دورية ودبة تلد في وكرها: فسيولوجيا الإيقاف الشتوي.",
    keywords: ["علم السبات", "كيف يعمل السبات", "الخمول والسبات", "أيض سبات الدببة", "سبات المرموط", "لماذا تستيقظ الحيوانات من السبات"],
    keyTakeaways: [
      "السبات حالة خمول: ينخفض الأيض وضربات القلب والتنفس وغالبًا حرارة الجسم كثيرًا دون مستويات الراحة المعتادة.",
      "قد تبرد السابتات الصغيرة كالمرموط وسناجب الأرض قرب حرارة الجحر؛ أما الدببة فتبرد أقل بكثير لكنها تكبح أيضها بعمق.",
      "لا تبقى معظم السابتات خاملة طوال الشتاء؛ فالاستيقاظات الدورية تعيد تدفئة الجسم بكلفة كبيرة من طاقة الموسم.",
      "الدهن خزان الوقود، لكن حفظ البروتين وتوازن الماء وصيانة العظم وإعادة تدوير الفضلات أجزاء لا تقل إدهاشًا.",
      "يقايض السبات السلامة وتوفير الطاقة بفوات الغذاء وبطء الاستجابة المناعية والضعف أثناء الخمول.",
      "قد يربك دفء الشتاء التوقيت وميزانيات الطاقة، وإن اختلفت الآثار بحسب النوع والثلج والغذاء.",
    ],
    faq: [
      {
        question: "هل تسبت الدببة حقًا؟",
        answer:
          "نعم، وإن انخفضت حرارة جسمها أقل بكثير من المرموط. تُظهر أبحاث على الدببة السوداء كبحًا قويًا للأيض أثناء المكوث في الوكر، مع أكل وشرب وتبول وتغوط قليل أو معدوم لأشهر. ويعكس التبريد المتواضع فيزياء جسم ضخم جدًا وحاجاته.",
      },
      {
        question: "لماذا تستيقظ الحيوانات السابتة أثناء الشتاء؟",
        answer:
          "يرجح أن الاستيقاظات الدورية تساعد في استعادة عمليات يكبحها الخمول، منها جوانب من عمل الدماغ والنشاط المناعي وصيانة الخلايا. وما زال التوازن الدقيق للأسباب قيد الدراسة. وإعادة التدفئة مكلفة، لذا يبعد أن تفعلها الحيوانات بلا فائدة.",
      },
      {
        question: "هل يمكن أن يتجمد حيوان سابت حتى الموت؟",
        answer:
          "نعم. يخفض الخمول حرارة الجسم المدافع عنها لكنه لا يلغيها. فإذا برد جحر أو مجثم أكثر من اللازم فقد يزيد الحيوان إنتاج الحرارة أو يستيقظ أو ينتقل أو يموت إن نفدت طاقته. لذلك يعد اختيار وكر أو كهف معزول أمرًا حاسمًا.",
      },
      {
        question: "ما الفرق بين الخمول والسبات؟",
        answer:
          "الخمول هو الحالة العامة لانخفاض الأيض وحرارة الجسم. يدوم الخمول اليومي ساعات؛ أما السبات فيعني عادة نوبات خمول متكررة أو مطولة عبر موسم، غالبًا في الشتاء. والحد عملي لا مطلق، وتستخدم بعض الأنواع الخمول في جفاف الصيف أو شح الغذاء.",
      },
    ],
    markdown: `تخيل خفض منظم حرارة بيت حتى تكاد أنابيبه تتجمد، ثم الثقة بأن المبنى سيعيد تشغيل نفسه بعد أشهر بلا فريق إصلاح. ذلك أقرب إلى السبات من صورة حيوان يستمتع بقيلولة طويلة جدًا. فالسابت يخفض آلات الحياة، القلب والرئتين والأمعاء والجهاز المناعي والدماغ، مع الاحتفاظ بسيطرة كافية للدفاع عن حرارة دنيا، والأهم لإعادة التدفئة. والإنجاز ليس البقاء نائمًا، بل الإيقاف دون كسر.

وتحل حيوانات مختلفة المشكلة بمقاييس مختلفة، ولهذا قد يكون دب في وكر ومرموط في جحر سابتين معًا ويبدوان مختلفين فسيولوجيًا.

## الخمول هو الحيلة الأساسية {#torpor}

تدافع الحيوانات ذوات الدم الحار عادة عن حرارة جسم مستقرة نسبيًا، وذلك الدفاع مكلف. فمعظم الطاقة التي يحرقها ثديي صغير في يوم بارد لا تذهب إلى الحركة بل إلى الحرارة. ويرخي الخمول نقطة الضبط؛ ينخفض الأيض ويبطأ التنفس ولا ينبض القلب إلا أحيانًا وتنجرف حرارة الجسم نحو حرارة الوكر أو الجحر أو الكهف.

وبالنسبة إلى سنجاب أرض أو مرموط قد يكون الانخفاض دراميًا: تقترب حرارة الجسم من التجمد، وإن ظل الحيوان يدافع عن حد أدنى. وقد يصبح خفاش في كهف بارد ساكنًا وباردًا حتى يشبه جزءًا من الصخر. وفي حالة كهذه قد ينخفض استخدام الطاقة إلى جزء صغير من مستويات الراحة المعتادة، فيمتد الدهن المخزن عبر أسابيع تغيب فيها الحشرات أو البذور أو النباتات الخضراء.

والخمول اليومي هو الصورة القصيرة. تبرد الطيور الطنانة وبعض الثدييات الصغيرة ساعات ليلًا ثم تعيد التدفئة نهارًا. أما السبات فيمد الاستراتيجية عبر موسم، عادة سلسلة نوبات خمول تفصلها استيقاظات قصيرة. فهو إذن ليس حالة واحدة غير منقطعة بل إيقاع إيقاف وإعادة تشغيل.

## الدب يكسر الصورة البسيطة {#bears}

أثارت الدببة جدلًا لأنها لا تبرد كالمرموط. تنخفض حرارة جسم دب أسود في وكره انخفاضًا متواضعًا فقط قياسًا إلى حرارته النشطة، ويستطيع الاستجابة بسرعة أكبر إن أُزعج. لذلك وصفت حسابات قديمة نوم الدب الشتوي بأنه شيء غير السبات الحقيقي.

وحسمت القياسات كثيرًا من النزاع. فقد وجد عمل نُشر في مجلة ساينس عام 2011 أن الدببة السوداء السابتة تكبح الأيض أكثر بكثير مما يتنبأ به تبريدها المتواضع وحده. وتستطيع البقاء في أوكار أشهرًا دون أكل أو شرب بالمعنى المعتاد، عائشة على الدهن ومعيدة تدوير الفضلات النيتروجينية بدل طرحها في البول. وقد تلد الإناث وترضع صغارها أثناء هذه الفترة، دافعة ثمن الحليب من احتياطياتها.

ويفسر الحجم جزءًا من الفرق. فالجسم الضخم المعزول يبرد ويسخن ببطء، والهبوط قرب التجمد يخلق كلف إعادة تدفئة ومخاطر هائلة. بدلًا من ذلك يبقي الدب أنسجته دافئة نسبيًا بينما يخفض المحركات داخلها. والدرس أن السبات يُعرّف بقراءة مقياس حرارة أقل مما يُعرّف بكبح مضبوط للأيض.

## الدهن مجرد بداية {#fat}

التغذية الخريفية هي الإعداد الظاهر: تلتهم الدببة التوت والمكسرات والسمك أو أغذية موسمية أخرى حيث تتوفر؛ ويرعى المرموط عبر صيف ألبي قصير؛ وتجمع سناجب الأرض الدهن قبل إغلاق الجحور. لكن تخزين الوقود لا يكفي. فجسم يحرق نفسه ببساطة لأشهر سيستهلك العضلات ويضعف العظم ويراكم الفضلات ويستيقظ متضررًا.

والسابتات بارعة على نحو غير معتاد في حفظ البروتين. يوفر الدهن معظم الطاقة، بينما يمكن إعادة تدوير النيتروجين الذي يغادر عادة يوريا إلى أحماض أمينية في بعض الأنواع، مما يساعد في حفظ النسيج الخالي من الدهن. وتُدرس الدببة خاصة لهذه الحيلة، وهو أحد أسباب خروجها بعد أشهر خمول دون فقد العضلات الكارثي الذي يعانيه إنسان من رقود مماثل.

ويُدار الماء بحذر مماثل. فعلى حيوانات لا تشرب أن تحد من الفقد عبر النفس والجلد وتستعيد ماء من أيض الدهن. وتساعد الأوكار والجحور بحبس هواء رطب مستقر. ويمكن لغطاء ثلجي عزل جحر من أسوأ البرد، ولهذا قد يكون شتاء شديد البرد قليل الثلج أصعب على بعض الثدييات الصغيرة من شتاء أبرد وأكثر ثلجًا.

## لغز الاستيقاظ المكلف {#arousals}

إذا كان الخمول يوفر طاقة كثيرة، فلماذا مقاطعته؟ تستيقظ سابتات كثيرة كل بضعة أيام أو أسابيع، وتعيد التدفئة إلى الحرارة المعتادة ساعات، وربما تتبول أو تغير وضعها أو تقضم غذاء مخزنًا، ثم تبرد مجددًا. ويمكن لهذه الاستيقاظات استهلاك حصة كبيرة من ميزانية طاقة الشتاء، أحيانًا معظمها. ولا يحتفظ التطور عادة بعادة مكلفة كهذه بلا عائد.

ويرجح تداخل تفسيرات عدة. فقد يحتاج دماغ دافئ نشاطًا دوريًا يشبه النوم؛ بل قد يخلق الخمول دين نوم تسدده الاستيقاظات. وتعمل الدفاعات المناعية ضعيفًا عند حرارة منخفضة، لذا قد تتيح التدفئة للجسم محاربة الميكروبات. وقد تحتاج الخلايا إصلاح ضرر أو استعادة توازنات كيميائية أو إزالة فضلات تتراكم حين تعمل الأنظمة ببطء.

ويرجح اختلاف الخليط الدقيق بين الأنواع. والواضح أن السبات يُدار بنشاط. تستشعر الحيوانات الحرارة وتعدّل إنتاجها وتختار وقت الاستيقاظ وتستطيع الاستجابة للإزعاج. فالحيوان الخامل ضعيف، لكنه ليس مطفأ ببساطة.

## فوائد وكلف وتوقيت سيئ {#tradeoffs}

الفائدة واضحة في مشهد يشح فيه غذاء الشتاء ويكلف البحث عنه طاقة أكثر مما يعيد. ويقلل السبات أيضًا التعرض للمفترسات والعواصف. فبالنسبة إلى خفاش يأكل حشرات طائرة قد لا يوجد بديل مربح حين تتجمد الليالي. وبالنسبة إلى مرموط ألبي موسم النمو قصير والشتاء طويل؛ يجسر الدهن والخمول الفجوة.

والكلف أدق. يستجيب حيوان خامل ببطء إن حفر مفترس في جحره أو دخل فيضان كهفه. وتُكبح الاستجابات المناعية. ويتأخر التناسل، وقد يجوع حيوان دخل الشتاء ناقص الوزن قبل الربيع. والخروج مبكرًا جدًا قد يعني مواجهة البرد باحتياطيات فارغة؛ والخروج متأخرًا جدًا قد يعني فوات أول غذاء أو أفضل فرص التزاوج.

ويضبط التوقيت طول النهار والحرارة وحالة الجسم وساعات موسمية داخلية. وذلك يجعل تغير المناخ تهديدًا معقدًا لا بسيطًا. فقد يقصّر شتاء أدفأ سبات بعض الأنواع لكنه يزيد أيضًا استخدام الطاقة أثناء الخمول أو يقلل الثلج العازل أو يخلق عدم تطابق مع غذاء الربيع. ويواجه دب يُزعج مرارًا، أو يأوي حيث يتداخل الآن غذاء الشتاء والناس، مشكلة مختلفة عن مرموط تخضرّ مراعيه قبل خروجه.

## ما يعلمه السبات للطب {#medicine}

يدرس علماء الفسيولوجيا السابتات لأنها تفعل بأمان ما لا تستطيعه أجسام البشر: تحمل حرارة منخفضة وخمولًا وصيامًا وتدفق دم منخفضًا ثم التعافي. والمصالح واضحة: حماية أعضاء للزرع، والحد من ضرر بعد سكتة أو توقف قلب، ومنع فقد العضلات والعظم أثناء مرض طويل أو رحلة فضائية. ولا يعني هذا أن مفتاح سبات بشري ينتظر القلب. فالأنظمة متكاملة عبر الدماغ والهرمونات والدم والأنسجة، ونسخ جزء قد لا ينسخ الحماية.

ومع ذلك تقدم الحيوانات برهان مبدأ. فجسم ثديي غير مجبر على العمل بسرعة واحدة. وببرنامج موسمي مناسب يستطيع العمل الخامل بجزء من قوته المعتادة وحفظ نفسه بأمانة لافتة وإعادة التشغيل حين تتحسن الظروف. فالشتاء، بالنسبة إلى سابت، لا يُحتمل بالصلابة وحدها، بل يُتفاوض عليه درجة درجة ونبضة نبضة.
`,
  },
};
