/**
 * The Amur tiger surviving −40°C winters in the Russian Far East.
 *
 * SOURCING NOTE: strong. The size-correction passage rests on the only large
 * body of weighed wild adults, the WCS-led Siberian Tiger Project radio-collar
 * work. The near-extinction story is anchored to Kaplanov's posthumously
 * published surveys and the 1947 hunting ban; the population figures follow
 * modern camera-trap censuses and are hedged throughout.
 */

export default {
  key: "siberian-tiger",
  publishedAt: "2026-04-01",
  category: "big-cats",
  tags: ["tiger", "arctic", "extinction", "field-research", "human-wildlife-conflict"],
  imageQueries: [
    "Siberian tiger",
    "Amur tiger",
    "Panthera tigris altaica snow"
  ],

  sources: [
    { title: "Goodrich, J.M., Miquelle, D.G., Smirnov, E.N., Kerley, L.L., Quigley, H.B. & Hornocker, M.G. (2010) — 'Social structure of Amur (Siberian) tigers (Panthera tigris altaica) on Sikhote-Alin Zapovednik, Russia', Journal of Mammalogy 91(6)", publisher: "American Society of Mammalogists / Oxford University Press", note: "Radio-collar data on home-range sizes, territorial spacing and social structure from the core study population." },
    { title: "Miquelle, D.G., Smirnov, E.N., Quigley, H.B., Hornocker, M.G., Nikolaev, I.G. & Matyushkin, E.N. (1996) — 'Food habits of Amur tigers in the Sikhote-Alin Zapovednik and the Russian Far East, and implications for conservation', Journal of Wildlife Research 1(2)", publisher: "Journal of Wildlife Research", note: "Kill-site analysis showing wild boar and red deer (wapiti) dominate the Amur tiger diet." },
    { title: "Kaplanov, L.G. (1948) — Тигр. Изюбрь. Лось (The Tiger, Red Deer, Elk)", publisher: "Moscow Society of Naturalists", note: "The foundational field surveys of the Sikhote-Alin tiger, published posthumously after the author was shot by poachers in 1943; the primary witness to the population's collapse." },
    { title: "Wildlife Conservation Society Russia / Russian Ministry of Natural Resources — Amur Tiger Programme and the national Amur tiger census", publisher: "WCS Russia", url: "https://russia.wcs.org/", note: "Continuation of the collaring project and the countrywide camera-trap inventories behind modern population estimates." },
  ],

  en: {
    title: "The Amur Tiger: Surviving −40°C in the Russian Far East",
    slug: "siberian-tiger",
    imageAlt: "An Amur tiger moving through deep snow in the Sikhote-Alin mountains",
    excerpt:
      "Leave the tropical tiger clichés behind: the coldest large cat on Earth also holds some of the largest home ranges ever mapped — and the radio-collared measurements that rebuilt its reputation quietly corrected its record books.",
    seoTitle: "The Amur Tiger: Surviving −40°C in the Russian Far East",
    seoDescription:
      "How the Amur tiger survives −40°C winters in the Sikhote-Alin: snow and prey biology, radio-collared home ranges, and the recovery from a few dozen animals.",
    ogTitle: "The Amur Tiger: The Coldest Big Cat on Earth",
    ogDescription:
      "A tiger built for −40°C winters, with home ranges mapped by radio collar — and a record book that needed correcting.",
    keywords: ["amur tiger", "siberian tiger", "sikhote-alin tiger", "amur tiger snow habitat", "siberian tiger conservation"],
    keyTakeaways: [
      "The Amur tiger is the only tiger that lives in a near-arctic winter climate, enduring −40°C and deep snow in the Sikhote-Alin mountains.",
      "Wild boar and red deer (wapiti) form the core of its diet, and snow depth effectively dictates where it can hunt from week to week.",
      "Radio-collar tracking documented enormous home ranges — many male Amur tigers cover several hundred square kilometres or more.",
      "The same collared measurements undercut the old 'largest tiger ever' record book; wild weights did not match the captive-era claims.",
      "By the 1940s the population had fallen to a few dozen; the 1947 hunting ban and decades of protection rebuilt it to a few hundred.",
      "Conflict with villages — livestock and dogs taken, attacks on people very rare — is managed by response teams and compensation but never fully solved.",
    ],
    faq: [
      {
        question: "How big is an Amur tiger's territory?",
        answer:
          "Collared males in Sikhote-Alin have been documented covering several hundred square kilometres, with the largest individuals' ranges exceeding a thousand. Females hold smaller ranges, typically in the low hundreds of square kilometres. These are among the largest home ranges recorded for any cat, reflecting low prey density and the cost of winter movement.",
      },
      {
        question: "Do Amur tigers really survive −40°C?",
        answer:
          "Yes. Winter temperatures routinely fall far below freezing and the tigers keep hunting. A dense winter coat, fat reserves and broad, thickly furred paws that work like snowshoes help them cross deep cover. But deep snow raises the cost of every step, and tigers avoid the heaviest drifts — partly by following prey that flees heavy snow in its own right.",
      },
      {
        question: "Is the Siberian tiger really the largest tiger?",
        answer:
          "Not as cleanly as the old records claimed. Much-cited 'record' weights of 300 kg and more came largely from captive animals and, in some celebrated cases, from estimates rather than weighings. Masses taken from wild collared Amur males in the project clustered from roughly 150 to 250 kg. The claim that this subspecies is categorically the largest tiger is no longer treated as an established measurement.",
      },
      {
        question: "Are Amur tigers dangerous to people?",
        answer:
          "They are large predators and encounters occur, but attacks on people are far rarer than in several Indian tiger populations, and the man-eating pattern documented there never established itself here. Most conflict is economic — livestock and dogs taken, with occasional injuries — which is why response teams and compensation schemes exist.",
      },
    ],
    markdown: `Most of the world's tigers live in heat. Monsoon forest, tall grass, the kind of landscape where the phrase "tiger country" means humidity and insects. One subspecies does not. The Amur tiger of the Russian Far East owns a winter landscape where the thermometer falls to −40°C, the snow buries surveyors past the waist, and the animal itself — the coldest large cat in existence — was nearly gone by the 1940s before becoming the subject of one of the most careful field projects ever run on a tiger.

## The tiger that has no business being there {#range}

Call it Siberian, call it Amur — \`Panthera tigris altaica\` either way. Its only real stronghold is the Sikhote-Alin, a mountain range running down the coast of Russia's Primorsky and Khabarovsk territories toward the Sea of Japan, with a small but growing population spilling across the border into northeast China.

Every other tiger lives in the tropics or hot subtropics. This one lives at roughly 45°N, in mountain forest where winter temperatures routinely drop below −40°C, and it is not a seasonal visitor to that cold — it is a full-time resident. More than size or colour, it is that geographic fact that sets it apart from every other tiger on the planet.

## Built for a winter that never really ends {#winter}

The Amur tiger looks the way a tiger would if a tailor had been asked for an arctic version. The winter coat is longer and denser than any tropical tiger's, the underfur thick enough that snow does not soak to the skin, and the colour runs paler — less orange, more the gold of frozen grass — beneath a broad pale belly that stands out against the white. Under the coat sits a layer of fat a tropical tiger would not be carrying.

The paws are the trickier engineering: broad, thickly furred, larger than the cat's weight strictly requires. Functionally they are snowshoes, spreading the load of a 150–250 kg animal across more surface. A tiger that sank to the chest with every step would pay a crippling energy tax just to cross its own territory.

Snow is still the limiting factor. Deep, soft snow punishes the biggest cats hardest, and it punishes some prey too: wild boar, with their short legs and stiff frames, struggle to root through moderate snow, which is one reason the diet shifts with the depth of the winter.

## The prey ledger {#prey}

Wild boar and red deer — the Far Eastern wapiti known locally as the izyubr — are the backbone of the Amur tiger's diet, dominating kill records compiled in the Sikhote-Alin reserves. Sika deer, Siberian roe deer, musk deer, badgers and even young bears fill the gaps.

The interesting part is the timing. In deep-snow winters, boar become too costly to pursue and tigers lean harder on the deer that the same snow pushes down slope and into the river valleys. The tiger is not merely following prey; it is following the prey's response to weather, which turns the entire cold mountain range into a moving target.

## A home range measured in countries {#ranges}

For a tropical tiger, a male's territory measured in hundreds of square kilometres is already exceptional. In Sikhote-Alin, radio-collared males have been tracked across ranges of several hundred square kilometres, the largest documented individuals covering more than a thousand, while females hold smaller but still enormous areas in the low hundreds. These are among the largest home ranges recorded for any cat anywhere.

The reason is not vanity. Prey density is low at these latitudes, winter forces longer travel between kills, and a resident male must patrol boundaries it cannot possibly walk every day. The collars turned that abstraction into numbers.

## The collar that rewrote the record book {#collar}

The Siberian Tiger Project, run by the Wildlife Conservation Society with Russian colleagues in and around Sikhote-Alin Zapovednik from the early 1990s, did what no earlier survey had managed: it put instruments on the animals. Dozens of tigers were captured, weighed, measured and radio-collared, and two decades of fieldwork tracked their movements, cub survival, prey selection and mortality.

It is hard to overstate what that changed. The weights from the capture-and-collar work became the first large body of measurements taken from truly wild adult Amur tigers — and they collided with the record books.

## The greatest tiger ever — revised {#size}

For a long time the Amur tiger was simply sold as the largest of all tigers: the record-holder of the family, with heroic weights of three hundred kilograms and more repeated across books, zoos and tourist brochures until they felt like furniture.

The collared males did not cooperate. Weights from wild Sikhote-Alin males clustered from roughly 150 to 250 kg, with exceptional animals approaching, occasionally touching, the 300 kg mark. That leaves the Amur tiger among the heaviest cats alive — no small thing — but the tidy claim that this subspecies is categorically the largest tiger ever measured does not survive contact with an actual scale. The old numbers mostly came from captive animals and, in celebrated cases, from estimates rather than weighings: a problem of record-keeping, not of tiger.

## The decades at the brink {#brink}

The same century that inflated its size records almost erased it. By the 1940s, war, unrest and an open season on wildlife had cut the population to a meeting-room of animals — commonly cited as perhaps twenty to thirty left, with some accounts lower.

In 1947 the Soviet Union banned tiger hunting outright, one of the first blanket national protections given to the species anywhere. Recovery was slow and never linear — the rebuild of the prey base mattered as much as the ban itself — but the trajectory turned. By the 1980s counts were back in the low hundreds, and modern countrywide inventories, increasingly built on {{link:camera-trap-science|camera-trap surveys}} rather than on skid marks in snow, put Russia's wild population in the region of about five hundred animals, the overwhelming majority in Primorsky Krai.

That is still not a safe number. But it is a number that was standing on the edge in 1945 and actually came back — one of the few bright, verifiable recoveries among the world's tiger subspecies.

## Tiger and village {#conflict}

A tiger living at −40°C does not live in a wilderness theme park. Villages, roads, hunting camps and farms share the same valleys, and the collision is economic before it is physical. Amur tigers take livestock — calves, pigs, at times whole strings of hunting dogs — and a hungry tiger at the edge of a settlement is an expensive problem for households whose wealth is counted in animals.

Attacks on people, by contrast, are strikingly rare. The man-eating pattern documented for some Indian tigers — the long career of an animal like {{link:champawat-tiger|the Champawat tigress}} — has no real equivalent here, and the conditions that produce man-eaters, surveyed in {{link:man-eater-biology|man-eater biology}}, barely apply to a population whose prey base, however thin, still exists. So conflict management is mostly industrial: compensation payments, rapid-response teams that track problem animals, and — the quiet but essential part — work to keep both the forest and the livestock economy alive.

## What pays for a tiger at 45°N {#support}

The Amur tiger's existence is best understood as an equation between snow, forest and ungulates. The Sikhote-Alin's temperate forests are extraordinarily productive for their latitude, converting rain and short summers into enough standing stock of boar, deer and roe deer to support a predator that needs, by the collar data, a territory the size of a small country.

Connectivity matters as much as productivity. Tigers here move along river corridors and across elevation gradients, and a protected core such as Sikhote-Alin Zapovednik functions as a source of dispersing animals for the wider landscape. When the prey thins, the tiger thins; when the forest fragments, the ranges the collars measured become impassable. Every measured thing about this animal — its range, its diet, its recovery — reduces back to that arithmetic.

The coldest tiger is, in the end, the most fragile of them — and also the best-documented, which is the only honest reason to bet on it.
`,
  },

  ar: {
    title: "النمر السيبيري: المتبقي في جليد الشرق الأقصى الروسي",
    slug: "siberian-tiger",
    imageAlt: "نمر سيبيري يسير في ثلوج عميقة في جبال سيخوت-ألين",
    excerpt:
      "دع كل صورة نمطية عن نمور المناطق الحارة خلفك: أبرد قطة كبيرة على الأرض تمتلك أيضًا بعضًا من أكبر مساحات العيش المسجلة — والقياسات من أطواقها الراديوية صحّحت بهدوء كتب الأرقام.",
    seoTitle: "النمر السيبيري: النجاة في شتاء 40 تحت الصفر بالشرق الأقصى الروسي",
    seoDescription:
      "كيف ينجو النمر السيبيري من شتاء تنخفض فيه الحرارة إلى 40 تحت الصفر: بيولوجيا الثلج والفرائس، ومساحات عيش محسوبة بأطواق راديو، والتعافي من عشرات الحيوانات.",
    ogTitle: "النمر السيبيري: أبرد قطة كبيرة على الأرض",
    ogDescription:
      "نمر مبني لشتاء تبلغ حرارته 40 تحت الصفر، ومساحات عيش رسمتها أطواق راديو — وسجل أرقام كان في حاجة إلى تصحيح.",
    keywords: ["النمر السيبيري", "ببر آمور", "نمر سيخوت ألين", "النمر السيبيري والثلوج", "حفظ النمر السيبيري"],
    keyTakeaways: [
      "النمر السيبيري هو النمر الوحيد الذي يقيم في مناخ شتوي قريب من الصقيع، ويتحمل 40 درجة تحت الصفر والثلوج العميقة في جبال سيخوت-ألين.",
      "يشكل الخنزير البري والغزال الأحمر (الوابيتي) عماد غذائه، ويحدد عمق الثلج عمليًا أين يستطيع الصيد من أسبوع إلى آخر.",
      "وثّقت أطواق الراديو مساحات عيش هائلة، إذ تجوب ذكور كثيرة عدة مئات من الكيلومترات المربعة أو أكثر.",
      "القياسات نفسها قوّضت ادعاء «أكبر نمر على الإطلاق» القديم، إذ لم تبلغ أوزان البرية الأرقام المنسوبة إلى عصر الحبس في الأقفاص.",
      "انخفضت العشيرة إلى عشرات قليلة في أربعينيات القرن الماضي، ثم أعادها منع صيد النمر سنة 1947 وعقود من الحماية إلى بضع مئات.",
      "تعارض النمر مع القرى — ماشية وكلاب وهجمات على البشر نادرة جدًا — يُدار بفرق الاستجابة والتعويضات لكنه لا يُحل نهائيًا.",
    ],
    faq: [
      {
        question: "ما حجم المنطقة التي يتنقل فيها النمر السيبيري؟",
        answer:
          "وُثّقت ذكور مرصودة في سيخوت-ألين وهي تجوب مساحات تبلغ عدة مئات من الكيلومترات المربعة، وقد تتجاوز المساحات الأكبر توثيقًا الألف. أما الإناث فتحتفظ بمساحات أصغر تبلغ عادةً المئات المنخفضة. وهذه من أكبر مساحات العيش المسجلة لأي سنّور في العالم، وتعكس قلة الفرائس وكلفة التنقل في الشتاء.",
      },
      {
        question: "هل يعيش النمر السيبيري فعلًا في 40 درجة تحت الصفر؟",
        answer:
          "نعم. تنخفض حرارة الشتاء بانتظام إلى ما دون ذلك في موطنه، ويواصل النمر الصيد. والفرو الشتوي الكثيف وشحوم الجسم والأقدام العريضة المغلفة بالشعر، التي تعمل كخفّي ثلج، تعينه على عبور الثلوج العميقة. لكنه يتجنب أشد الانجرافات ثلوجًا، جزئيًا عبر تتبع فرائس تفر هي الأخرى من الثلوج الثقيلة.",
      },
      {
        question: "هل النمر السيبيري هو حقًا أكبر النمور؟",
        answer:
          "ليس بالمعنى القاطع الذي رُوّج طويلًا. فكثير من الأرقام الشهيرة التي تتجاوز 300 كيلوغرام جاءت في معظمها من حيوانات أسيرة، وفي حالات محتفى بها من تقديرات لا من أوزان موثقة. أما كتل الذكور البرية المطوّقة في مشروع سيخوت-ألين فتركزت بين 150 و250 كيلوغرامًا تقريبًا. ولم يعد يُتعامل مع ادعاء أن هذه السلالة هي الأكبر قياسًا بين النمور بوصفه حقيقة مقيسة.",
      },
      {
        question: "هل النمر السيبيري خطر على الناس؟",
        answer:
          "إنه مفترس ضخم وتقع مواجهات، لكن هجماته على البشر أندر بكثير من حالات بعض عشائر النمور الهندية، ونمط الأكل للبشر الموثق هناك لم يتأسس له فرع هنا. فمعظم التعارض اقتصادي — ماشية وكلاب مع جروح نادرة — ولهذا وُجدت فرق استجابة وتعويضات للمتضررين.",
      },
    ],
    markdown: `تعيش أغلب نمور العالم في الحرارة: حراج مونسون، وأعشاب طوال، وبلد يُترجم فيه عنوان «بلاد النمور» الرطوبةَ والحشرات. لكن لسلالة واحدة وجهة مخالفة تمامًا. فالنمر السيبيري يحكم مشهدًا شتويًا تنحدر فيه الحرارة إلى 40 درجة تحت الصفر، ويدفن الثلج مساحي البيئة حتى الخصر، وهو الحيوان — أبرد قطة كبيرة على وجه الأرض — الذي كاد يختفي في أربعينيات القرن الماضي قبل أن يتحول إلى موضوع واحد من أدق المشاريع الحقلية في تاريخ النمور.

## النمر الذي لا يُفترض أن يكون هنا {#range}

سموه سيبيريًا أو سموه «ببر آمور»، فهو في كل الأحوال \`Panthera tigris altaica\`. معقله الوحيد الحقيقي جبال سيخوت-ألين الممتدة على ساحل إقليمي بريموري وخاباروفسك الروسيين نحو بحر اليابان، مع عديد صغير ولكنه متنامٍ يعبر الحدود إلى شمال شرقي الصين.

كل النمور الأخرى تعيش في المدارات الحارة أو شبه الحارة. أما هذا النمر فيعيش على عرض 45 درجة تقريبًا شمالًا، في غابات جبلية تنخفض فيها حرارة الشتاء بانتظام إلى ما دون 40 تحت الصفر، وهو ليس زائرًا موسميًا لذلك البرد بل مقيمًا دائمًا فيه. وهذه الحقيقة الجغرافية، لا الحجم ولا اللون، هي ما يميّزه عن كل نمر آخر على الأرض.

## جسد مُهيأ لشتاء لا ينتهي {#winter}

يبدو النمر السيبيري كما لو أن خياطًا طُلب منه نسخة قطبية من النمر. فالفرو الشتوي أطول وأكثف من فرو أي نمر مداري، وطبقته السفلية سميكة لا تنفذ إليها رطوبة الثلج، واللون أفعل — أقل برتقالية وأقرب إلى ذهب العشب المتجمد — مع بطن عريض فاتح يتباين مع البياض. وتحت الفرو طبقة شحم لا يحمل ما يماثلها نمر مدارٍ.

أما الأقدام فهي الهندسة الأصعب: عريضة، مغطاة بالشعر، أكبر مما يستلزمه وزن الحيوان. وهي عمليًا خُفّان للثلج يوزعان وزن حيوان يتراوح بين 150 و250 كيلوغرامًا على مساحة أوسع. فالنمر الذي يغوص حتى صدره مع كل خطوة كان ليدفع غرامة طاقة فادحة لعبور بيته.

ومع ذلك يظل الثلج هو العامل الحاسم. فالثلم العميق الليّن يعاقب أكبر القطط أشد العقاب، ويمسّ بعض الفرائس كذلك: فالخنزير البري بقوائمه القصيرة وجسمه الجامد يعجز عن الاقتيات حتى في ثلج معتدل، وهذا أحد أسباب انزياح النظام الغذائي مع عمق الشتاء.

## سجل الفرائس {#prey}

الخنزير البري والغزال الأحمر — وابيتي الشرق الأقصى المعروف محليًا باسم «الإيزيوبر» — هما عماد طعام النمر السيبيري، ويطغيان على سجلات القتل الموثقة في محميات سيخوت-ألين. ويأتي الغزال السيكا واليحمور السيبيري وغزال المسك والغرير وصغار الدببة لسد الفراغات وإضافة التنويع.

المدهش هو التوقيت: ففي الشتاءات ذات الثلوج العميقة يصبح الخنزير باهظ الكلفة فيُهمَل، ويضغط النمر على الغزلان التي يدفعها الثلج نفسه نحو المنحدرات ووديان الأنهار. فالنمر لا يطارد الفريسة فقط، بل يطارد استجابة الفريسة للطقس، وهو ما يحوّل سلسلة الجبال الباردة كلها إلى هدف متحرك.

## بيت بحجم دولة {#ranges}

عند النمر المداري، يُعد إقليم الذكر الممتد عبر مئات الكيلومترات المربعة استثنائيًا. وفي سيخوت-ألين، وُثّقت ذكور مرصودة بأطواق راديو وهي تجوب مساحات تبلغ عدة مئات من الكيلومترات المربعة، وتجاوزت المساحات الأكبر توثيقًا الألف، فيما تحتفظ الإناث بمساحات أصغر لكنها مع ذلك هائلة تتراوح في نطاق المئات المنخفضة. وهذه من أكبر مساحات العيش المسجلة لأي سنّور في أي مكان.

والسبب ليس نزوة. فكثافة الفرائس منخفضة في هذه العروض، والشتاء يفرض أسفارًا أطول بين القتل والقتل، والذكر المقيم مطالب بتفقد حدود يوسمها بالرائحة ولا يستطيع سيرها كل يوم. وحوّلت بيانات الطوق ذلك التجريد إلى أرقام.

## الطوق الذي صحّح كتب الأرقام {#collar}

مشروع النمر السيبيري بقيادة جمعية الحفاظ على الحياة البرية، مع زملاء روس في محيط محمية سيخوت-ألين الطبيعية منذ مطلع التسعينيات، فعل ما لم تنجح فيه أي دراسة سابقة: وضع أدوات على الحيوانات نفسها. فأُلقي القبض على عشرات النمور ووُزنت وقُيست وحُلّت بأطواق راديو، وتابع العمل الميداني على مدى عقدين حركاتها وحياة صغارها واختيارها للفرائس ونفوقها.

من الصعب المبالغة في حجم ما غيّره ذلك. فقد صارت أوزان الطرز الذي يلتقط والتطويق أول مجموعة قياسات كبيرة مأخوذة من نمور آمور بالغة برية فعلًا — لتتصادم مع كتب الأرقام.

## أكبر نمر على الإطلاق... نسخة منقحة {#size}

طويلًا، بيع النمر السيبيري بوصفه أكبر كل النمور: صاحب الرقم القياسي للعائلة، بأوزان بطولية تتجاوز ثلاثمئة كيلوغرام تكررت في الكتب والحدائق والمطويات السياحية حتى صارت كأنها أثاث.

ولم تتعاون الذكور المطوّقة. فقد تركزت أوزان الذكور البرية في سيخوت-ألين بين 150 و250 كيلوغرامًا تقريبًا، مع أفراد استثنائية تقترب من علامة الثلاثمئة وقد تلامسها أحيانًا. وهذا يبقي النمر السيبيري بين أثقل القطط الحية — وهو أمر ليس بهين — لكن الادعاء المرتب بأن هذه السلالة هي الأكبر قياسًا بين كل النمور لم يعد يصمد أمام ميزان حقيقي. فالأرقام القديمة جاءت في معظمها من حيوانات أسيرة، وفي حالات محتفى بها من تقديرات لا من أوزان موثقة: مشكلة في حفظ السجلات لا في النمر نفسه.

## العقد على شفير الهاوية {#brink}

القرن نفسه الذي تضخمت فيه أرقام حجمه كاد يمحوه. فبحلول أربعينيات القرن الماضي قطع الحرب والاضطراب والصيد المفتوح على الحياة البرية عددًا يفي لقاعة اجتماع — يُستشهد به عادةً على أنه ما بين عشرين وثلاثين نمرًا، وبعض الروايات أقل.

وفي سنة 1947 منعت السلطات السوفياتية صيد النمور نهائيًا، في واحدة من أوائل الحمايات الوطنية الشاملة التي أُعطيت لهذا النوع أينما كان. وكان التعافي بطيئًا ولم يعد خطيًا أبدًا — فإعادة بناء الفرائس لم تكن أقل أهمية من الحظر نفسه — لكن المسار انقلب. ففي الثمانينيات عادت الأعداد إلى المئات المنخفضة، وتضع المسوحات الوطنية الحديثة، القائمة على نحو متزايد على {{link:camera-trap-science|مسوحات الكاميرات الفخّاخة}} لا على آثار أقدام في الثلج، عدد نمور روسيا عند حدود خمسمئة حيوان تقريبًا، بأغلبية ساحقة في إقليم بريموري.

وهذا رقم لا يزال غير آمن. لكنه رقم كان وقوفًا على الحافة سنة 1945 ثم عاد فعلًا — واحد من أندر حالات التعافي المشرقة الموثقة بين سلالات النمر في العالم.

## النمر على حدود القرية {#conflict}

نمر يعيش في 40 تحت الصفر لا يعيش في حديقة برية متخيلة. فالقرية والطريق ومعسكر الصيد والمزرعة تتزاحم في الوديان نفسها، والتصادم اقتصادي قبل أن يكون جسديًا. فيأخذ النمر السيبيري الماشية — عجولًا وخنازير وسلاسل كاملة من كلاب الصيد أحيانًا — والشتاء يجعل النمر الجائع على حافة القرية مشكلة مكلفة لأسر تُحسب ثروتها بالحيوان.

أما الهجوم على البشر فبالغ الندرة بالمقابل. فالنمط الآكل للبشر الموثق عند بعض نمور الهند — المهنة الطويلة لحيوان مثل {{link:champawat-tiger|نمر شامباوات}} — ليس له مقابل حقيقي هنا، والظروف التي تصنع آكلي البشر، وهي موضوع {{link:man-eater-biology|بيولوجيا آكل اللحوم البشرية}}، تنطبق عمليًا على عشيرة ما تزال فرائسها، مهما رقّت، موجودة. وهكذا أصبحت إدارة التعارض صناعية في معظمها: تعويضات، وفرق استجابة سريعة تتعقب الحيوان المشكل، والعنصر الهادئ الأخير — وهو الجوهري — عملٌ على إبقاء الغابة واقتصاد الماشية حيين معًا.

## من يدفع ثمن نمر عند 45 شمالًا {#support}

أفضل طريقة لفهم وجود النمر السيبيري هي معادلة بين الثلج والغابة والحافريات. فحراج سيخوت-ألين المعتدلة منتجة بشكل استثنائي لعروضها، إذ تحوّل المطر والصيف القصير إلى محصول دائم من الخنازير والغزلان واليحمور يكفي لمساندة مفترس يحتاج، ببيانات الطوق، إلى مساحة بحجم دولة صغيرة.

والاتصال بين البيئات لا يقل أهمية عن الإنتاجية. فالنمور هنا تتنقل عبر ممرات الأنهار وعلى درجات الارتفاع المختلفة، ومحمية النواة كسيخوت-ألين تعمل مصدرًا للحيوانات المتشتتة نحو المشهد الأوسع. حين تَرقّ الفرائس يرِقّ النمر، وحين تتفتت الغابة تصبح المساحات التي قاستها الأطواق غير قابلة للعبور. وكل معلومة قيسها الناس عن هذا الحيوان — بيته وطعامه وتعافيه — تعود إلى تلك الحسابات البسيطة.

النمر الأبرد هو في النهاية أهشّ السلالات — وهو أيضًا أفضلُها توثيقًا، وهذا هو السبب الوحيد الصادق للرهان عليه.
`,
  },
};