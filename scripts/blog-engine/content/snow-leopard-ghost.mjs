/**
 * The snow leopard and the field research built around its invisibility.
 *
 * SOURCING NOTE: strong. The Snow Leopard Survival Strategy carries the
 * classic global population-range estimate and the standardised survey
 * methods; Jackson et al. (2006) is the foundational camera-trap density
 * study; McCarthy et al. (2008) is the method comparison that demonstrates
 * why snow leopard figures must be treated as estimates. The Snow Leopard
 * Trust's Mongolia collaring work underlies the home-range and behaviour
 * claims. No year is invented where unsure.
 */

export default {
  key: "snow-leopard-ghost",
  publishedAt: "2026-12-07",
  category: "big-cats",
  tags: ["leopard", "field-research", "human-wildlife-conflict", "india"],
  imageQueries: [
    "snow leopard Panthera uncia mountain",
    "snow leopard in the Himalayas rocky slope",
    "snow leopard Central Asia high altitude",
  ],

  sources: [
    { title: "Snow Leopard Network — Snow Leopard Survival Strategy", publisher: "Snow Leopard Network", note: "Range-country consensus assessment of status, threats and survey methods; the source of the classic global population-range estimate." },
    { title: "Jackson, R.M., Roe, J.D., Wangchuk, R. & Hunter, D.O. — 'Estimating snow leopard population abundance using photography and capture–recapture techniques', Wildlife Society Bulletin", publisher: "Wiley / The Wildlife Society", note: "The foundational camera-trap density study for snow leopards, built on individually identifiable pelage patterns." },
    { title: "McCarthy, K.P., Fuller, T.K., Ming, M., McCarthy, T.M., Waits, L. & Jumabaev, K. — 'Assessing estimators of snow leopard abundance', Journal of Wildlife Management", publisher: "Wiley / The Wildlife Society", note: "Direct comparison of survey methods on one population, showing estimates that disagree widely — the reason figures are best read as approximate." },
    { title: "Snow Leopard Trust — long-term GPS collaring and community conservation in Mongolia", publisher: "Snow Leopard Trust", note: "Collaring data on home ranges and behaviour, alongside predator-proof corrals and insurance schemes for herders." },
  ],

  en: {
    title: "The Snow Leopard: How Researchers Study a Cat That Almost Nobody Sees",
    slug: "snow-leopard-ghost",
    imageAlt: "A snow leopard crossing a rocky mountainside in the high ranges of Central Asia",
    excerpt:
      "Researchers who study the snow leopard mostly do it without seeing it — reading scat, scratches and camera grids across the highest mountains on Earth, and weighing what the numbers actually mean.",
    seoTitle: "How Researchers Study the Snow Leopard: Methods Nobody Sees",
    seoDescription:
      "Snow leopards are almost never seen even by the people who study them. Camera traps, scat DNA, GPS collars and the honest limits of population estimates, explained.",
    ogTitle: "The Snow Leopard, the Cat Almost Nobody Sees",
    ogDescription:
      "Scat, scratches, camera grids and GPS collars — fieldwork on an animal its own researchers rarely meet.",
    keywords: ["snow leopard research", "how do researchers study snow leopards", "snow leopard population estimate", "snow leopard camera trap", "snow leopard scat DNA"],
    keyTakeaways: [
      "Research on snow leopards is built around the animal's absence: scat, scrapes, footprints and camera grids stand in for direct observation.",
      "Scat is surprisingly powerful — prey hair reveals diet and DNA identifies individuals, enabling census work without ever handling the animal.",
      "Footprint surveys confirm presence but are the weakest basis for counts, a lesson underlined by the collapse of India's old pugmark-based tiger estimates.",
      "Camera-trap capture–recapture works because each snow leopard has unique rosettes, but very low density means confidence intervals stay wide.",
      "GPS collars — especially in Mongolia's South Gobi — revealed enormous home ranges, cross-border movement and kill sites no observer could have found.",
      "Global population figures are extrapolations from scattered local surveys, not counts, and survey teams describe them exactly that way.",
    ],
    faq: [
      {
        question: "Why is the snow leopard so rarely seen?",
        answer:
          "Its coat matches the rock it lives on, its density is extremely low across some of the least accessible terrain on Earth, and its social life runs on scent marks rather than encounters — there is no grassland theatre and no observation vehicle. Researchers routinely study the species for years before seeing a single animal in the wild.",
      },
      {
        question: "How do researchers count snow leopards without seeing them?",
        answer:
          "Indirectly. Sign surveys count scrapes, spray marks and scat along fixed transects; DNA from scat identifies individuals for capture–recapture; camera traps photograph each animal's unique pattern. When different methods are applied to the same population, they disagree — which is why results are consistently described as estimates.",
      },
      {
        question: "Can you tell individual snow leopards apart?",
        answer:
          "Yes, two ways. Every snow leopard carries a unique pattern of rosettes across its coat and tail, visible to paired camera traps. And scat carries DNA that geneticists can read down to the individual, so an animal can be identified without ever being seen, photographed or captured.",
      },
      {
        question: "Are global snow leopard population numbers reliable?",
        answer:
          "Only as estimates. The widely quoted range of roughly four to six and a half thousand comes from extrapolating a handful of local studies across a vast, mostly unsurveyed range. More recent national surveys have suggested the total may be higher, and parts of the range have never been surveyed at all. The direction of the trend is generally better supported than the absolute number.",
      },
    ],
    markdown: `The most useful fact about the snow leopard is not a fact about snow leopards at all. It is the fact that almost everyone who studies them has to do so without seeing them. The species lives across roughly two million square kilometres of the highest country in Asia, from the Himalaya through the Pamir and Tian Shan to the Altai, and its coat, its terrain and its numbers combine into near-total invisibility. So the research is built around the animal's absence: its droppings, its scratches, its footprints and its photographs. This article is about how that research actually happens, what each method can and cannot do, and why the population figures attached to the species are best read as estimates signed by honest survey teams.

## An animal built to stay lost {#ghost}

Almost every feature of the snow leopard is an adaptation to not being found.

Its coat is pale grey, softly rosette-marked, a convincing match for the limestone and granite walls it hunts through. Its build is compact — short legs, a deep chest and enormous lungs, the standard equipment of a predator working at three to four and a half thousand metres above sea level, where the air is thin and the prey scarce. Its tail is thick as an arm: used for balance on cliffs during the day, and wrapped around the face and paws while it sleeps.

It lives at very low density over very large home ranges — tens to hundreds of square kilometres per animal — and over most of that time it is simply not there to be watched. Its social life runs on signs rather than meetings. Snow leopards scrape the ground with their hind paws, spray urine over rocks and ridgelines, and leave scat in prominent places. That scratching and marking is not decoration: it is how a solitary animal spread over impossible terrain keeps track of its neighbours and finds a mate without ever seeing one.

Where it hunts there is no grassland theatre and no safari vehicle. The animal moves up and down steep, broken mountain faces, taking the mountain ungulates — blue sheep, Himalayan ibex, argali — along with marmots and pikas, and bringing down prey that outweighs it. Researchers in that terrain do not watch this happen; they read it afterwards. The contrast sharpens against a big cat like {{link:leopards-of-mumbai|the leopards of Mumbai}}, now followed to the individual inside a metropolis of twenty million — while the snow leopard, in a continent-scale wilderness, may never be seen by the person contracted to study it.

## Sign surveys: reading a ghost's mail {#signs}

The founding skill of snow leopard fieldwork is tracking without tracking — walking a landscape and reading what the animal has written.

The standard unit is the sign transect. A researcher walks a fixed route along a ridgeline or ravine, the travel corridors snow leopards prefer, and records every scrape, spray mark and scat encountered. The field manual that standardised the method laid out how these transects are designed so that results remain comparable across countries and surveys.

The scat is the paying part. Each dropping carries a record of diet in the form of prey hair, which tells researchers what the local population actually eats. It carries hormones that have been read for stress and reproduction. And it carries DNA, which does the heavy lifting: with enough genetic markers, a geneticist can identify a snow leopard to the individual from a few grams of old droppings. That makes scat the instrument of non-invasive capture–recapture — a census that never requires seeing, darting or handling an animal at all.

In Mongolia, the Snow Leopard Trust trains detection dogs to find snow leopard scat across terrain where the human eye fails, widening the sample area dramatically.

The limit is honesty about decay. A scrape lasts; a scat does not. A transect walked in summer records an animal that was there months before. Sign tells you the species is using an area. By itself, it does not tell you how many animals are using it.

## Pugmarks, and why footprints lie {#tracks}

The classic South Asian way of counting rare cats is the pugmark — measuring and comparing footprints.

For snow leopard researchers, footprints are the weakest currency in the toolkit. The method assumes you can measure a track, tell one animal from another and age the print. On the rocky ground of high mountains none of those assumptions holds well. Prints on snow distort as the snow melts and refreezes; prints in gravel barely register; foot size overlaps between animals; and one restless animal crossing the same scrape repeatedly inflates the count.

There is also a cautionary history from the region's best-known cat. Pugmark-based estimates of India's tiger population ran for decades and were eventually discredited: survey after survey produced numbers that camera trapping, once it arrived, showed to be far too high. The lesson carries over. For a tiger a footprint is good evidence of presence and poor evidence of abundance; for a snow leopard, whose prints are even harder to preserve, the same holds with extra emphasis.

That is why modern snow leopard work has moved to counting photographs and genes rather than paws.

## Camera traps, and the recapture problem {#camera}

The instrument that rescued the tiger statistical census works for snow leopards too — up to a point.

Every snow leopard carries a unique pattern of rosettes, so paired cameras along a ridgeline photograph both flanks and identify individuals, feeding exactly the capture–recapture machinery that underlies the {{link:camera-trap-science|science of camera trapping}}. If the same animal is photographed again and again, the population is probably small; if new animals keep appearing, it is large.

The difference from tigers is arithmetic. Tiger densities in good habitat run to several animals per hundred square kilometres. Snow leopard densities are typically below two per hundred square kilometres, and often far below. With so few animals and so much terrain, recaptures are rare, confidence intervals balloon, and a single camera survey can return a number that another season would reverse.

Researchers who compared methods directly found exactly this. A standard assessment in the Journal of Wildlife Management applied several snow leopard estimators to the same population and got answers that disagreed with one another by a wide margin. That study is why careful people describe every figure in this species as an estimate rather than a count.

## GPS collars: following an animal you will never see {#collars}

All of the methods above measure the ghost indirectly. The one method that turns it into a data point is the GPS collar.

Capturing a snow leopard means darting it at close range on a cliff face — as demanding as any immobilisation in animal research — but teams working in Mongolia, China, Kyrgyzstan and India have done it enough times to fit a meaningful number of collars.

The collared animals repaid the effort. In the South Gobi of Mongolia, Snow Leopard Trust research found home ranges far larger than earlier impressionistic estimates, animals climbing and descending thousands of metres of elevation, and — the finding that changed how protected areas get planned — cats crossing national frontiers as a matter of routine. Collars also find what observers cannot: clusters of GPS fixes mark kill sites, so diet and livestock loss are measured directly rather than inferred, and den sites are located, putting cub survival into the record for the first time.

None of this is easy data. Steep terrain swallows satellite fixes, battery life is short at altitude and in the cold, and the sample sizes are small. But collar data are the nearest thing the field has to an argument the ghost cannot dispute.

## What the data said back {#ecology}

Even sparse data corrected a striking amount of folklore.

Snow leopards turned out to be more solitary than the "mysterious loner" story suggests, but in a particular way: mated pairs and mothers with cubs within a wide home-range system, contact managed through scent rather than recounters. Where researchers read hormones and watched dens, the reproductive picture is of a cat with a small litter — typically two to three cubs — and a long dependence period, which means the population recovers slowly from any setback. Kill a snow leopard and the hole stays a hole for years.

Diet, read from scat hair, puts the mountain herbivores at the centre, with marmots and pikas as the easy small-game layer. Where wild prey have been depleted by hunting or overgrazing, livestock rises in the diet. The animal also caches — burying kills under snow and rock and returning over days — an economy that suits a predator whose kills are spaced far apart.

None of this was known from watching. All of it was learned from droppings, collars and cameras.

## The livestock problem {#conflict}

High above the valleys, snow leopard habitat and herding country are the same country.

Goats, sheep, horses and yaks move into the summer pastures the cat hunts. They are larger, slower and more concentrated than blue sheep, and for a snow leopard they cost no calories to catch.

The nuance worth documenting, repeatedly confirmed in surveys, is that the snow leopard is not usually the herder's main predator. In several studied areas wolves take considerably more livestock than snow leopards do. But a single goat or a horse lost in one night is a serious blow to a household, and retaliatory killing — along with poaching for pelts and for bones that leak into the tiger-bone trade — remains a documented pressure wherever livestock and snow leopard range overlap.

The response has followed the pattern of community conservation elsewhere. Predator-proof corrals funded through the Snow Leopard Trust have cut precisely the losses that most often trigger retaliation. Insurance and compensation schemes spread the cost of the attacks that remain. And programmes that pay herders for monitoring and tolerance — the same logic that built the Lion Guardians movement in East Africa, told in {{link:maasai-lion-guardians|the Lion Guardians story}} — turn the people who have the most to lose from the cat into its best field assistants.

## The population figure, and why it keeps moving {#population}

Ask for the global number and you will be told something like "four to six and a half thousand". Almost everyone who gives you that range will promptly add a disclaimer.

The figure originates in the Snow Leopard Survival Strategy, a consensus assessment by range-country scientists. It was not a census. It was an extrapolation: local density estimates from a handful of well-studied areas, multiplied across an enormous and mostly unsurveyed range. Since then, better national surveys — China holds the largest share of habitat — have suggested the true total may sit above the classic range. It may equally sit below. Parts of the range have never been surveyed at all.

That is worth being blunt about. The survey teams that publish these numbers describe them as models rather than measurements, and the methodological comparisons discussed earlier are exactly why. A global population figure for the snow leopard is a knowingly rough instrument: useful for direction, not for precision.

What the research does support is trend and density. The IUCN assessment lists the species as Vulnerable with a broadly declining population trend; published density estimates cluster low; and in the small number of areas with long-running programmes, the evidence points to stability or recovery rather than continued decline.

## Conservation's strange advantage {#conservation}

The conservation picture has real threats and one remarkable asset.

The threats: poaching for pelts and bones; retaliatory killing by herders; the depletion of wild prey; a changing climate pushing treelines and pastures upslope and squeezing the alpine zone from both ends; and the fragmenting geometry of roads, mines and border fences cutting across valleys.

The asset is that the snow leopard carries the whole ecosystem with it. It is the umbrella species of an alpine world that holds snow and water for rivers supporting billions of people downstream. That is why the political machinery around it runs unusually deep for a big cat: twelve range countries, under the Global Snow Leopard and Ecosystem Protection Program begun in 2013, committed to protecting a defined landscape network — an agreement without parallel for any other large cat.

And there is the ghost effect itself. The invisibility that drives researchers to read droppings has, quietly, been the species' best defence: an animal that is almost never there to be encountered is hard to shoot, hard to trap and hard to disturb.

What the invisibility cannot do is protect the animal from arithmetic. The estimates the surveys produce, approximate as they are, are what conservation planning must work with — which is why the unfashionable business of collecting scat turns out to be the thing that decides whether the ghost has a future.
`,
  },

  ar: {
    title: "نمر الثلج: كيف يدرس الباحثون قطةً لا يكاد أحدٌ يراها",
    slug: "snow-leopard-ghost",
    imageAlt: "نمر ثلج يعبر سفوحًا صخرية في المرتفعات الوسطى من آسيا",
    excerpt:
      "من يدرسون نمر الثلج يقضون سنوات يقرؤون فضلاته وخدوشه وصور كاميراته قبل أن يروا الحيوان نفسه؛ وهذه الأساليب وما تفضي إليه من تقديرات للأعداد، بحدودها الصريحة، موضوع هذا المقال.",
    seoTitle: "كيف يدرس الباحثون نمر الثلج؟ أدوات لا ترى الحيوان قط",
    seoDescription:
      "نمر الثلج لا يراه حتى من يدرسه؛ فالبحث يمضي عبر الفضلات والخدوش والمصائد الكاميرية وأطواق التتبع. أرقام الأعداد هنا تقديرات ينبغي قراءتها بحذر.",
    ogTitle: "نمر الثلج: القطة التي لا يكاد أحدٌ يراها",
    ogDescription: "فضلات وخدوش وشبكات كاميرات وأطواق تتبع — بحثٌ ميداني عن حيوان لا يلقى باحثوه حتى رؤيته.",
    keywords: ["نمر الثلج", "أبحاث نمر الثلج", "تقدير أعداد نمر الثلج", "مصائد كاميرية نمر الثلج", "حمض نووي من فضلات نمر الثلج"],
    keyTakeaways: [
      "يبني البحثُ على نمر الثلج على غياب الحيوان: ففضلاته وخدوشه وآثار أقدامه وشبكات كاميراته تقوم مقام المشاهدة المباشرة.",
      "الفضلة أداة قوية على نحو مفاجئ: شعر الفرائس يكشف الحمية، والحمض النووي يعرّف الأفراد، فيتم التعداد دون لمس الحيوان إطلاقًا.",
      "بصمات الأقدام تثبت الحضور لكنها أضعف أساس للأعداد، ودرس انهيار تقديرات النمر البنغالي القائمة على البصمات في الهند يؤكد ذلك.",
      "نظام الأسر وإعادة الأسر بالمصائد الكاميرية ينجح لأن وريدات كل نمر ثلج فريدة، لكن الكثافة المنخفضة تجعل فواصل الثقة واسعة.",
      "كشفت أطواق التتبع — خصوصًا في غوبي منغوليا الجنوبية — نطاقات منزلية هائلة وحركة عبر الحدود ومواقع قتل لم يكن ليجدها راصِد.",
      "أرقام الأعداد العالمية استقراءات من مسوح محلية متفرقة لا إحصاءات، وتصفها فرق المسح نفسها بأنها تقديرات.",
    ],
    faq: [
      {
        question: "لماذا يُرى نمر الثلج نادرًا إلى هذا الحد؟",
        answer:
          "لأن فراءه يطابق الصخر الذي يعيش عليه، وكثافته منخفضة جدًا عبر تضاريس من أشد تضاريس الأرض تحصينًا، واجتماعيته تسير على الروائح لا اللقاءات، فلا مسرحِ عشبي ولا سيارة مراقبة. والباحثون يقضون سنوات في دراسة النوع قبل أن يروا حيوانًا واحدًا في البرية.",
      },
      {
        question: "كيف يعدّ الباحثون نمور الثلج دون أن يروها؟",
        answer:
          "بطرق غير مباشرة. فمسوح العلامات تحصي الخدوش وبقع البول والفضلات على مقاطع ثابتة؛ والحمض النووي من الفضلات يعرّف الأفراد لنظام الأسر وإعادة الأسر؛ والمصائد الكاميرية تصور النمط الفريد لكل حيوان. وحين تُطبَّق أساليب مختلفة على المجتمع نفسه تتباين نتائجها، ولهذا توصف النتائج دائمًا بأنها تقديرات.",
      },
      {
        question: "هل يمكن تمييز أفراد نمر الثلج بعضهم من بعض؟",
        answer:
          "نعم، بوسيلتين. فكل نمر ثلج يحمل نمطًا فريدًا من الوريدات على فرائه وذيله ترصده كاميرات متقابلة. وتحمل الفضلات حمضًا نوويًا يستطيع علماء الوراثة قراءته حتى مستوى الفرد، فيعرَّف الحيوان دون أن يُرى أو يُصوَّر أو يُمسّك.",
      },
      {
        question: "هل أرقام أعداد نمر الثلج العالمية موثوقة؟",
        answer:
          "موثوقة بوصفها تقديرات فحسب. فالمدى الشائع الذكر، نحو أربعة إلى ستة آلاف ونصف، جاء من استقراء جيوبٍ معدودة من الدراسات المحلية عبر نطاقٍ شاسع غير ممسوح في معظمه. وقد أشارت مسوح وطنية أحدث إلى أن المجموع قد يكون أعلى، وأنصافٌ من النطاق لم تُمسح قط. واتجاه المنحنى يلقى من الدعم أكثر مما تلقاه القيمة المطلقة.",
      },
    ],
    markdown: `أكثر المعلومة نفعًا عن نمر الثلج ليست معلومةً عن نمور الثلج أصلًا، بل هي أن كل من يدرسها تقريبًا يضطر إلى ذلك دون أن يراها. يعيش النوع على مساحة تُقدَّر بنحو مليوني كيلومتر مربع من أعلى بلاد آسيا، من الهمالايا عبر بامير وتيان شان حتى ألتاي، ويتضافر لونُ فرائه وموائله وأعداده لتجعلَ رؤيته شبه مستحيلة. لذلك بُني البحث على غياب الحيوان لا على حضوره: على فضلاته وخدوشه وآثار أقدامه وصوره الفوتوغرافية. وهذا المقال عن كيفية وقوع ذلك البحث فعلًا، وعمّا يستطيع كل أسلوب أن يقدمه وما يعجز عنه، وعن سبب وجوب قراءة أرقام أعداد النوع بوصفها تقديراتٍ موقعةً من فرق مسح أمينة.

## حيوان صُنع كي يبقى مفقودًا {#ghost}

كل سمة من سمات نمر الثلج تقريبًا تكيُّفٌ كي لا يُرى.

فراؤه رمادي فاتح تعلوه وريدات خفيفة، مطابقٌ مقنعًا للجدران الجيرية والغرانيتية التي يصطاد عبرها. وبنيته مكتنزة: قوائم قصيرة، وصدر عميق، ورئتان ضخمتان — عدةُ مفترسٍ يعمل على ارتفاع ثلاثة إلى أربعة آلاف وخمسمئة مترٍ فوق سطح البحر حيث الهواء رقيق والفريسة شحيحة. وذيله بسماكة ذراع، يستعمله للتوازن على الجروف نهارًا ويلفّه على وجهه وقوائمه حين ينام.

ويعيش بكثافة منخفضة جدًا على نطاقات منزلية واسعة جدًا — عشرات، بل مئات، من الكيلومترات المربعة للفرد الواحد — ولا يكون حاضرًا في أكثر ذلك الوقت كي يُرصد. واجتماعيته تسير على العلامات لا على اللقاءات: تجرف الأرض بقوائمها الخلفية، وترش البول على الصخور وخطوط التلال، وتترك فضلاتها في مواقع بارزة. وتلك الخدوش والعلامات ليست زينة، فحيوانٌ منفرد منتشر على تضاريس مستحيلة يستعملها ليتتبع جيرانه ويعثر على شريكٍ له دون أن يرى أحدًا.

ولا يوجد في مواطنه مسرحٌ عشبي ولا سيارة سفاري. يصعد الحيوان ويهبط وجوهًا جبلية حادة متكسرة، يفترس ذوات الحوافر الجبلية — الأغنام الزرقاء والوعول وأغنام الأرغالي — مع المرموط والوكب، ويصطاد فرائس تزن أكثر منه. والباحثون في ذلك التضاريس لا يشهدون تلك الصيدات، بل يقرؤونها بعد وقوعها. والتباينُ حادٌ مع قط كبير مثل {{link:leopards-of-mumbai|فهود مومباي}} التي صار تتبعها فردًا فردًا ممكنًا داخل مدينة من عشرين مليونًا، في حين أن نمر الثلج، في بريةٍ بعرض قارة، قد لا يراه من وُكّل إليه دراسته.

## مسح العلامات: قراءة رسائل الشبح {#signs}

المهارة التأسيسية في ميدان نمور الثلج هي التتبع دون تتبُّع: أن تمشي أرضًا وتقرأ ما كتبه الحيوان.

والوحدة القياسية هي مقطعُ مسح العلامات: يسير الباحث مسارًا ثابتًا على طول خط تلال أو وادٍ — وهي ممراتُ السفر التي يفضلها الحيوان — ويسجّل كل خدشٍ وبقعةِ بولٍ وفضلةٍ يصادفها. والدليل الميداني الذي وحّد هذا الأسلوب رسم الكيفية التي تُصمَّم بها تلك المقاطع لتظلّ نتائجها قابلة للمقارنة بين البلدان والمسوح.

والفضلة هي الجزء المثمر. فكل فضلة تحمل سجلَّ حميةٍ في صورة شعر الفرائس، يُخبر الباحثين بما يأكله المجتمع المحلي فعلًا. وتحمل هرموناتٍ قُرئت لقياس الإجهاد والتكاثر. وتحمل حمضًا نوويًا يقوم بالعمل الأثقل: فبوسمات وراثية كافية يستطيع عالِمُ الوراثة أن يعرّف نمر ثلجٍ بعينه من بضعة غرامات من فضلات قديمة. وهذا يجعل الفضلةَ أداةَ الأسر وإعادة الأسر غير المتطفلة — إحصاءً لا يتطلب رؤية الحيوان ولا تخديره ولا مسّه إطلاقًا.

وفي منغوليا درّبت جمعيةُ نمر الثلج كلابًا كاشفةً لتجد فضلاتها في تضاريس يفشل فيها نظر الإنسان، فاتسعت مساحةُ العينة كثيرًا.

والحدّ هو الصدق في التدهور: فالشخشخةُ تعمّر، والفضلة لا تعمّر، ومقطعٌ يُسلك صيفًا يسجّل حيوانًا كان هناك قبل شهور. فالعلامات تخبرك أن النوع يستعمل المنطقة، وهي وحدها لا تخبرك بكم حيوانًا يستعملها.

## بصمات الأقدام، ولماذا تكذب {#tracks}

الطريقة الجنوب آسيوية الكلاسيكية لإحصاء القطط النادرة هي «البصمة» — قياسُ آثار الأقدام ومقارنتها.

وليست في صندوق أدوات باحث نمور الثلج سوى أضعف أوراقه. فالطريقة تفرض أن تقيس أثرًا، وتميّز حيوانًا من حيوان، وتقدّر عمر الأثر. وعلى الأرض الصخرية للجبال الشاهقة لا يصدُق أيٌّ من تلك الفروض صدقًا جيدًا. فالآثار على الجليد تتشوه ذوبانًا وتجمدًا، والآثار على الحصباء تكاد لا ترتسم، ومدى حجم القدم يتداخل بين الحيوانات، وحمارٌ واحدٌ قلق يعبر الخدش نفسه مرارًا يضخّم العدد.

وثمة تاريخٌ تحذيري من أشهر قطة في المنطقة. فقد خدمت تقديراتُ بصماتِ الأقدام تعدادَ النمر البنغالي في الهند عقودًا ثم انهارت: فمسحٌ إثر مسح أنتج أرقامًا أظهرت المصائدُ الكاميرية، حين وصلت، أنها أعلى من الحقيقة بكثير. والدرس ينتقل. فبصمةُ النمر دليل جيد على الحضور ودليلٌ رديء على الوفرة، وبالنسبة لنمر الثلج، الذي أصعبُ آثارُه بقاءً، صدقُ ذلك مضاعف.

ولهذا انتقل العمل الحديث على نمر الثلج إلى عدّ الصور والجينات لا الكفوف.

## المصائد الكاميرية، ومشكلة إعادة الأسر {#camera}

الأداةُ التي أنقذت الإحصاءَ القياسي للنمور تصلح لنمر الثلج أيضًا — إلى حد.

فكل نمر ثلج يحمل نمطَ وريداتٍ فريدًا، فكاميراتٌ متقابلة على طول خط تل تصوّر الجانبين وتعرّف الفرد، مغذّيةً آليةَ الأسر وإعادة الأسر نفسها التي تقوم عليها {{link:camera-trap-science|علوم المصائد الكاميرية}}. فإن أُعيد تصوير الحيوان نفسه مرارًا فالمجتمع على الأرجح صغير؛ وإن توالت حيوانات جديدة فهو كبير.

والفرق عن النمر البنغالي حسابي. فكثافة النمر البنغالي في الموئل الجيد أفرادٌ معدودون في كل مئة كيلومتر مربع. أما كثافة نمر الثلج فتنخفض عادةً دون حيوانين في المئة كيلومتر المربعة، وأدنى من ذلك كثيرًا في مواضع شتى. وبأعدادٍ بهذا الندرة وميدانٍ بهذه السعة، يعود الأسرُ نادرًا، فتتضخم فواصلُ الثقة، ويستطيع مسحُ كاميري واحد أن يعيد رقمًا يقلبه موسمٌ آخر رأسًا على عقب.

والباحثون الذين قارنوا الأساليبَ مباشرةً وجدوا هذا بالضبط. فدراسةٌ معيارية في دورية إدارة الحياة البرية طبّقت عدةَ مقدرات على المجتمع نفسه فخرجت بأجوبة تتباين تباينًا واسعًا. وتلك الدراسة هي السبب في أن المتحرزين يصفون كل رقم في هذا النوع بوصفه تقديرًا لا إحصاءً.

## أطواق التتبع: مطاردة حيوان لن تراه أبدًا {#collars}

كل الأساليب المذكورة تقيس الشبحَ بالواسطة. والأسلوبُ الوحيد الذي يحيله نقطةَ بياناتٍ ملموسة هو طوق التتبع.

فأسرُ نمر الثلج يعني تخديره عن قربٍ على وجه جرف — من أصعب ما في تثبيت الحيوانات بحثًا — لكن فرقًا في منغوليا والصين وقيرغيزستان والهند كرّرت ذلك مراتٍ كافيةً لتجهيز عددٍ ذي مغزى من الأطواق.

وقد ردّ المطوَّقُ عناءَه. ففي غوبي منغوليا الجنوبية وجدت أبحاثُ جمعية نمر الثلج نطاقاتٍ منزلية أكبر بكثير مما توحي به التقديرات الانطباعية القديمة، وحيواناتٍ تصعد وتهبط آلافَ الأمتار، و—وهي النتيجة التي غيّرت رسمَ المتنزهات— قططًا تعبر الحدود الوطنية أمرًا معتادًا. والأطواق تجد أيضًا ما يعجز عنه الراصد: فتجمعاتُ إشارات التتبع تدل على مواقع القتل، فتُقاس الفرائسُ وفقدانُ الماشية قياسًا مباشرًا لا استنتاجًا، وتُحدد مواقعُ الأوجار فيدخل بقاءُ الأشبال في السجل لأول مرة.

ولا شيء من ذلك بياناتُ يسيرة: فالتضاريسُ الوعرة تبتلع إشارات الأقمار الصناعية، وعمرُ البطارية قصيرٌ في البرد والمرتفعات، والعيناتُ صغيرة. لكن بيانات الأطواق أقربُ ما في الميدان إلى حجةٍ لا يستطيع الشبح دحضها.

## ما الذي قالته البيانات {#ecology}

حتى البياناتُ الشحيحة صحّحت قدرًا مدهشًا من الحكايات الشعبية.

ظهر نمر الثلج وحيدًا أكثر مما تقوله قصةُ «الوحيد الغامض»، لكن بعينةٍ خاصة: أزواجٌ وأمهاتٌ مع أشبال في داخل نظام نطاقاتٍ منزلية واسعة، يُدار التماسُّ فيه بالروائح لا بالمقابلات. وحيث قرئت الهرمونات ورُصدت الأوجار، صورةُ التكاثر لقطةٍ شحيحةِ المربيتةِ — شبلان إلى ثلاثة عادةً — طويلةِ مدةِ الاعتماد، مما يعني أن المجتمع يتعافى ببطءٍ من أي نكسة. فأقتلْ نمر الثلج ويبقى الفراغُ فراغًا سنوات.

وحميةُ الحيوان، المقروءةُ من شعر الفرائس في الفضلات، تضع قوائمَ العاشبات الجبلية في المركز، مع المرموط والوكب طبقةً من الطرائد الصغيرة السهلة. وحيث استُنزفت الفرائسُ البرية بالصيد أو الرعي الجائر ارتفعت الماشيةُ في الحمية. والحيوانُ يخفّئ كذلك — يدفن صيده تحت الجليد والصخر ويعود إليه أيامًا — اقتصادٌ يليق بمفترسٍ تتقاسمه جثثٌ متباعدة.

ولا شيء من هذا عُرف بالمشاهدة. كله عُرف بالفضلات والأطواق والكاميرات.

## مشكلة الماشية {#conflict}

فوق الأودية، موطنُ نمر الثلج وبلادُ الرعاة أرضٌ واحدة.

فالماعزُ والأغنامُ والخيولُ والجواميسُ تصعد إلى المراعي الصيفية التي يصطاد فيها القط، وهي أكبرُ وأبطأُ وأشدُّ تركّزًا من الأغنام الزرقاء، ونمرُ الثلج لا يحرق سعراتٍ لاصطيادها.

والدقةُ المهمة، الموثقةُ مرارًا في المسوح، أن نمر الثلج ليس في الغالب المفترسَ الأولَ للراعي. ففي عدة مناطقَ محلولةٍ تأخذ الذئابُ من الماشية أكثرَ مما تأخذه نمورُ الثلج. لكن ماعزًا واحدًا أو حصانًا يضيع في ليلةٍ خسارةٌ جسيمةٌ على أسرة، وقتلُ نمر الثلج انتقامًا — مع الصيدِ الجائرِ من أجل الفراء والعظام التي تتسرّب إلى تجارة عظام النمر — يظل ضغطًا موثقًا في كل موضعٍ تتداخل فيه الماشية مع نطاقه.

واتبعت الاستجابةُ نمطَ الحفظ المجتمعي في مواضع أخرى. فقد قلّصت الحظائرُ المنيعةُ التي تمولها جمعيةُ نمر الثلج الخسائرَ التي تثير غالبًا الانتقام. وتوزّع خططُ التأمين والتعويض كلفةَ الهجمات التي لا مفر منها. ومشاريعُ تكافئ الرعاة على الرصد والتسامح — المنطقُ ذاته الذي بنى حركة حرّاس الأسود في شرق أفريقيا، المحكية في {{link:maasai-lion-guardians|قصة حرّاس الأسود}} — تحوّل من لهم أكثرُ ما يخسرونه من القط إلى خيرَ مساعدين ميدانيين له.

## رقمُ العدد، ولماذا لا يكف عن التقلب {#population}

اسألْ عن الرقم العالمي فسيقال لك ما يشبه «أربعةً إلى ستة آلافٍ ونصف». وكلُّ من يعطيك ذلك المدى يكاد يضيف فورًا تحفظًا.

ويعود الرقم إلى استراتيجية بقاء نمر الثلج، وهو تقديرُ إجماعٍ لعلماء بلدان النطاق. ولم يكن إحصاءً، بل استقراءً: تقديراتُ كثافةٍ محلية من جيوبٍ معدودةٍ من المناطق المدروسة جيدًا، مضاعفةً عبر نطاقٍ شاسعٍ غير ممسوحٍ في معظمه. ومنذ ذلك الحين أفضت مسوحٌ وطنية أفضل — والصينُ تحوز أكبرَ حصةٍ من الموئل — إلى إيحاءٍ بأن المجموعَ الحقيقي قد يعلو على المدى الكلاسيكي، وقد يدنو عنه كذلك. وأنصافُ النطاق لم تُمسح قط.

وذاك ما يجدر الوضوحُ فيه. ففرقُ المسح التي تنشر هذه الأرقام تصفها بوصفها نماذجَ لا قياسات، والمقارناتُ المنهجية الموصوفة سابقًا هي بالضبط السبب. فالرقمُ العالمي لعدد نمور الثلج أداةٌ خشنةٌ عن عِلم، تصلح للتوجيه ولا تصلح للضبط.

وما يدعمه البحثُ فعلًا هو الاتجاهُ والكثافة. فقائمةُ الاتحاد الدولي لحفظ الطبيعة تصف النوعَ بوصفه مهددًا بعددٍ يتناقص في عمومه؛ وتقديراتُ الكثافة المنشورة تتراكم منخفضة؛ وفي الجيوب القليلة ذات البرامج طويلة الأمد تدل الأدلة على استقرارٍ أو تعافٍ لا على انحدارٍ متواصل.

## ميزةُ الحفظِ الغريبة {#conservation}

لصون هذا النوع تهديداتٌ حقيقية، وموجودٌ واحدٌ لافت.

فالتحديات: الصيدُ الجائرُ للفراء والعظام، والقتلُ انتقامًا عند الرعاة، واستنزافُ الفرائس البرية، ومناخٌ متغيرٌ يدفع خطوط الأشجار والمراعي صعودًا فيعصر النطاقَ الألبي بين طرفين، وهندسةُ تقطيعٍ من طرقٍ ومناجمَ وأسلاك حدودٍ تعترض الأودية.

وأما الموجودُ اللافت فهو أن نمر الثلج يحمل المنظومةَ كلها معه. فهو النوعُ المظلِّلُ لعالمٍ ألبي يحبس الثلجَ والماءَ لأنهارٍ تغذي ملياراتِ البشر في الأسفل. ولهذا يسير حوله جهازٌ سياسيٌ أعمق من المعتاد بالنسبة لقطٍ كبير: اثنا عشر بلدًا في نطاقه، بموجب برنامج الحماية العالمية لمنظومة نمر الثلج الذي بدأ عام 2013، التزمت بحماية شبكةِ مشاهدَ محددة — اتفاقٌ لا نظيرَ له لأي قطٍ كبيرٍ آخر.

وثمة تأثيرُ الشبح ذاته. فالاختفاءُ الذي يحمل الباحثين على قراءة الفضلات كان، بهدوء، خيرَ دفاعٍ للنوع: فحيوانٌ يكاد لا يكون هناك ليلقاك حيوانٌ يصعب تصويبُ النار إليه، ويصعب نصبُ الفخ له، ويصعب إزعاجُه.

ولن يحمي الاختفاءُ الحيوانَ من الحساب. فالتقديراتُ التي تنتجها المسوح، تقريبيةً كما هي، هي ما يخطّط الصونُ على ضوئه — ولهذا فإن حرفةَ جمع الفضلات غيرَ الأنيقةِ هي على الأرجح ما يقرر هل لهذا الشبح مستقبلٌ.
`,
  },
};