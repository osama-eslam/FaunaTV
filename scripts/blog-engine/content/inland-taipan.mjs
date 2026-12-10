/**
 * Inland taipan.
 *
 * SOURCING NOTE: strong. The inland taipan's "most venomous snake" title is a
 * genuine but methodology-bound statistic (mouse LD50 data in the Australian
 * toxin literature); its absence of confirmed human fatalities is a statement
 * about distribution and behaviour, not venom. Mortality figures come from WHO
 * snakebite estimates, which are explicitly separated from toxicity rankings
 * throughout.
 */

export default {
  key: "inland-taipan",
  publishedAt: "2026-09-28",
  category: "reptiles",
  tags: ["wildlife-myths", "field-research", "india"],
  imageQueries: [
    "Oxyuranus microlepidotus inland taipan",
    "inland taipan snake Australia desert",
    "inland taipan coiled defensive posture",
  ],

  sources: [
    { title: "Broad, A.J., Sutherland, S.K. & Coulter, A.R. — 'The lethality in mice of dangerous Australian and other snake venoms', Toxicon", publisher: "Pergamon Press", note: "Mouse LD50 values that underpin the inland taipan's position at the top of terrestrial venom-toxicity tables." },
    { title: "Shine, R. & Covacevich, J. (1983) — 'Ecology of highly venomous snakes: the Australian genus Oxyuranus (Elapidae)', Journal of Herpetology 17", publisher: "Society for the Study of Amphibians and Reptiles", note: "Field ecology of the taipans: habitat, diet, activity and behaviour of the inland and coastal species." },
    { title: "Gutiérrez, J.M., Calvete, J.J., Habib, A.G., Harrison, R.A., Williams, D.J. & Warrell, D.A. (2017) — 'Snakebite envenoming', Nature Reviews Disease Primers", publisher: "Springer Nature", note: "Authoritative review of snakebite epidemiology, venoms and the global mortality estimates." },
    { title: "World Health Organization — 'Snakebite envenoming' fact sheet and envenoming programme materials", publisher: "World Health Organization", note: "Global burden figures for snakebite envenoming, including India's disproportionate share of annual deaths." },
  ],

  en: {
    title: "The Inland Taipan: The World's Most Venomous Snake Has Never Provably Killed Anyone",
    slug: "inland-taipan",
    imageAlt: "An inland taipan coiled on bare cracking clay soil in the Australian outback",
    excerpt:
      "The inland taipan holds the title 'most venomous snake in the world' — a ranking produced by injecting mice in a laboratory. It also has no confirmed human kill to its name. How a number about toxicity became a list about danger, and why the snakes that actually kill people are different.",
    seoTitle: "Inland Taipan: Most Venomous Snake That Never Kills Anyone",
    seoDescription:
      "The inland taipan tops the mouse-based toxicity rankings and has never provably killed a human. Venom potency and danger to people are not the same thing.",
    ogTitle: "The World's Most Venomous Snake Has Never Killed Anyone",
    ogDescription:
      "The inland taipan wins the LD50 title, tested on mice. Human lethality is a completely different spreadsheet.",
    keywords: ["inland taipan", "most venomous snake", "inland taipan venom", "deadliest snake", "snakebite deaths", "LD50 venom"],
    keyTakeaways: [
      "The inland taipan's 'most venomous' title rests on LD50 tests in mice — a laboratory measure of toxicity, not a prediction of what a real bite does to a person.",
      "LD50 rankings shift with the species tested, the route of injection and the sample quality; the crown is a statistic with caveats, not a fixed throne.",
      "Danger is a separate calculation: distribution, encounter rate, bite delivery, dose and distance to a hospital all matter more than raw potency.",
      "The inland taipan lives in one of the emptiest regions of Australia, hunts native rodents in soil cracks and virtually never meets people — no confirmed human death from its bite is on record.",
      "The snakes with real body counts — saw-scaled vipers, Russell's viper, cobras, kraits, the black mamba — are unremarkable in lab rankings but live where people farm and sleep.",
      "Australian polyvalent antivenom neutralises the inland taipan's venom; the lethal variable in snakebite is time to treatment, not the LD50 document.",
    ],
    faq: [
      {
        question: "Is the inland taipan the most venomous snake in the world?",
        answer:
          "By the standard laboratory measure — subcutaneous LD50 in mice — generally yes, at least among terrestrial snakes, with values usually placed around 0.025 mg/kg. But the ranking depends on the animal tested and the route of injection, and a few sea snakes have been claimed above it on far thinner data. It is a genuine statistic and a fragile crown at the same time.",
      },
      {
        question: "Has the inland taipan ever killed anyone?",
        answer:
          "No confirmed human death from an inland taipan bite is on record. The species is so remote and so shy that bites are extraordinarily rare. That absence is partly a product of the snake never meeting people, but it is still meaningful: its near relative the coastal taipan, which does overlap with humans, has documented fatal bites.",
      },
      {
        question: "What is the most dangerous snake to humans?",
        answer:
          "The ones whose ranges overlap large rural and agricultural populations. Saw-scaled vipers, Russell's viper, the Indian cobra and common krait, and in Africa the black mamba, account for most of the roughly one hundred thousand annual snakebite deaths estimated by the WHO. Their venoms are unspectacular next to the inland taipan's — they simply bite people much, much more often.",
      },
      {
        question: "What happens if you are bitten by an inland taipan?",
        answer:
          "Its venom is dominated by neurotoxins that disrupt signalling between nerves and muscles, so untreated envenoming can progress to generalised paralysis and, eventually, respiratory failure. Australian antivenom covers the species, so with rapid evacuation, supportive care and antiserum the outcome is usually good. The distance from a hospital is the part that actually kills.",
      },
    ],
    markdown: `Nobody has ever been confirmed killed by the inland taipan. Read that again, because the same snake carries a title usually promoted as the most alarming in herpetology: the most venomous snake in the world, awarded on the strength of a laboratory injection performed in mice.

Both statements are accurate, and holding them together is the point of this article. The title describes what the venom does to a small rodent under controlled conditions. Dying from a snakebite requires something entirely different — an encounter, a bite, a dose, and a delay. Once you separate toxicity from danger, most "world's deadliest snake" lists turn out to be ranking the wrong snakes.

## A crown displayed on a lab bench {#the-title}

Every version of the "most venomous snake" claim traces back to the same family of experiments, summarised by a number called LD50 — the dose that kills half of a group of test animals.

Mice are the standard subjects. Venom is injected by a defined route in measured, escalating doses, and the result is expressed as milligrams of venom per kilogram of body weight. The lower the number, the more toxic the venom. The inland taipan, Oxyuranus microlepidotus, sits at the top of the terrestrial tables, with subcutaneous values usually placed around 0.025 milligrams per kilogram. The coastal taipan, its close northern relative, routinely runs second; the cobras, mambas and vipers trail well behind.

The title is real, but it is a title awarded by a spreadsheet, and spreadsheets have limits. Change the animal tested and the order reshuffles: a venom refined against one prey lineage is not automatically as potent in another mammal. Include sea snakes and the picture clouds further, because a few species have been placed at the very top on the basis of far thinner samples. The mouse is a convenient laboratory proxy for a mammal that must actually be bitten. It is not a person.

## Venom potency is not the same thing as danger {#danger}

This is the distinction that keeps getting lost, and it is the whole story.

Toxicity is a measurement of what a venom does under controlled injection. Danger is a calculation that begins with probability: does the snake live where people walk? What does it do when it meets them — strike, or retreat? Does the bite deliver a dose that reaches a human bloodstream? Is antivenom available, and how many hours is the average bite from a hospital?

That last ingredient matters more than any column of LD50 values. A person outweighs a mouse by orders of magnitude, and a venom's performance at one body size does not scale in a straight line to another. The outcome depends on how much venom a snake actually injects, where the bite lands, the victim's health and age, and above everything else, the time to treatment.

One note on words: a snake is venomous, not poisonous. Poison is ingested; venom is injected, and that mechanical detail is the entire architecture of a bite.

The same gap between reputation and evidence surrounds venom in other reptiles. {{link:komodo-dragon-venom|A Komodo dragon's bite}} was marketed for decades as a uniquely infectious wound before anyone measured what its glands actually secrete. In both cases the biochemistry is genuinely interesting and tells you almost nothing about how often the animal is a danger to any particular person.

## A snake built to dodge its own reputation {#lifestyle}

The inland taipan's distribution could almost have been designed to keep it clear of people.

It is confined to a stretch of arid floodplain in the Channel Country of central Australia — black-soil plains and cracking clay across far western Queensland and into north-eastern South Australia. This is a region measured in hundreds of kilometres of emptiness. The snake lives literally in the cracks: sheltering in soil fissures and the abandoned burrows of other animals, emerging to hunt. Its diet is overwhelmingly native rodents, and its fortunes follow the dramatic boom-and-bust cycles of inland rat populations, which erupt after good rains and vanish in drought.

It is also remarkably shy. Cornered or handled, it defends itself — as any snake would — and it can strike with unusual speed and precision. But its strategy toward the average human is avoidance, and it works so well that bites are extraordinarily rare. No confirmed human death from an inland taipan bite is on record. That absence is partly a statistical inevitability: an animal that almost never meets a person cannot accumulate a body count. But it is not vacuous, because the same cannot be said of its sister species. The coastal taipan, which overlaps farmland, cane country and settlements across northern and eastern Australia, is responsible for documented fatal bites. Place the two side by side — near-identical chemistry at the top of the toxicity tables, wildly different human tolls — and the argument writes itself.

## The snakes with actual body counts {#the-real-list}

The list that measures harm to people is occupied by species that score unremarkably on laboratory rankings but live where people do.

The saw-scaled vipers, stretched across drylands from Africa to South Asia — masters of camouflage, quick to anger, and present in enormous numbers around farms and villages. Russell's viper, a heavy-bodied hunter of agricultural rodents, as comfortable in rice paddies as in scrub. The Indian cobra and the common krait, members of the four species responsible for the great majority of snakebite deaths in India. Across Africa, the black mamba — swiftest of the large snakes, with untreated bites documented as regularly fatal.

Added together, they underwrite the World Health Organization's estimate of roughly one hundred thousand snakebite deaths a year, with India alone accounting for a huge share. Measured against that, the inland taipan's zero is not luck but design. It is the same shape we see in other celebrated dangers: {{link:man-eater-biology|the big cats that kill people}} are not, by and large, the species with the grandest reputations either. Everything that decides which snake is dangerous — on this list, at least — comes down to how many people stand in its territory, not to the potency column.

## The medicine exists — the problem is time {#antivenom}

Every dangerous Australian snake is covered by antivenom, and has been for decades. The polyvalent preparation raised in horses in Australia neutralises the major groups — the brown snakes, taipans, tiger snakes, black snakes and death adders — and there is no documented reason an inland taipan bite cannot be treated.

The difficulty was never the potency of the venom, which the antiserum handles. It is the distance between a remote bite and a refrigerated stock of antivenom. The pathology of an untreated inland taipan bite is dominated by presynaptic neurotoxins that block the delivery of signals between nerves and muscles, threatening a progressive paralysis that can ultimately reach the muscles of the chest and diaphragm. Rapid transport, supportive care on the way, and antivenom on arrival change the picture completely. Snakebite deaths across Australia, at the population level, are counted in single digits in most years — and a substantial share of those occur where treatment is hours away, or is sought late.

## Making peace with the crown {#reckoning}

The title is worth keeping, provided it is understood for what it is.

The inland taipan is a remarkable animal: a venom apparatus refined over millions of years of quiet rat-hunting, living in one of the emptiest corners of a vast continent, changing colour with the seasons — dark against the cold earth of winter, paling in the summer heat. It is a genuine superlative, and it needs no exaggeration.

What the superlative does not do is climb down from the lab bench and bite anyone. The world's most venomous snake, by the measure that made it famous, mostly never meets a person at all; and when it does, the medicine exists. The snakes that genuinely kill people are ordinary venom animals whose single failure is living near us. That is the correction, whole: the deadliest snake is not the one at the top of the toxicity table but the one standing in a rice field.
`,
  },

  ar: {
    title: "التايبان الداخلي: أشدّ أفاعي العالم سمًّا، وأبعدها عن قتل البشر",
    slug: "inland-taipan",
    imageAlt: "تايبان داخلي ملفوف على تربة طينية متشققة في أستراليا الداخلية",
    excerpt:
      "يحمل التايبان الداخلي لقب «أشدّ أفاعي العالم سمًّا» — ترتيبٌ يُنتَج بحقن فئران في المختبر. كما لا يملك في سجله قتيلًا واحدًا مؤكدًا بين البشر. كيف صار رقمٌ عن السمية قائمةً عن الخطر، ولماذا الأفاعي القاتلة فعليًا غيرها.",
    seoTitle: "التايبان الداخلي: أشد الأفاعي سمًّا ولم يُسجَّل له قتيل",
    seoDescription:
      "يحتل التايبان الداخلي صدارة قوائم سمية الأفاعي في اختبار يُجرى على الفئران. ومع ذلك لا توجد وفاة مؤكدة بسبب عضته — لأن السمية ليست هي الخطر.",
    ogTitle: "أشدّ أفاعي العالم سمًّا لم تقتل إنسانًا",
    ogDescription: "التايبان الداخلي يفوز بلقب السمية في فئران المختبر. أما قتل البشر فقائمة مختلفة تمامًا.",
    keywords: ["التايبان الداخلي", "أشد الأفاعي سمًا", "سم التايبان", "أخطر أفعى في العالم", "لدغات الأفاعي القاتلة"],
    keyTakeaways: [
      "يرتكز لقب التايبان الداخلي «الأشد سمًّا» على اختبارات LD50 على الفئران — مقياس مخبري للسمية، لا توقعًا لما تفعله عضة حقيقية بإنسان.",
      "تتبدل القوائم بتغيّر الحيوان المختبر وطريقة الحقن وجودة العيّنات؛ فاللقب إحصاءٌ يخضع للتحفظات لا عرشٌ ثابت.",
      "الخطر حسابٌ منفصل: فالتوزيع الجغرافي ومعدل الملاقاة وكيفية العضّ والجرعة والمسافة إلى المستشفى أجدر بالاعتبار من السمية المجردة.",
      "يعيش التايبان الداخلي في أحد أقفر أقاليم أستراليا، يصيد القوارض الأصلية في شقوق التربة، ويكاد لا يلتقي إنسانًا — ولا توجد وفاة بشرية مؤكدة بسبب عضته.",
      "الأفعى صاحبة الحصيلة الحقيقية من القتلى — الأفاعي المنشارية وأفعى راسل والكوبرا والبونغار والمامبا السوداء — متواضعة في القوائم المخبرية لكنها تعيش حيث يزرع الناس وينامون.",
      "يحيد المصل الأسترالي متعدد التركيبات عن سمّ التايبان الداخلي؛ فالعامل القاتل في لدغات الأفاعي هو الوقت حتى العلاج لا رقم السمية.",
    ],
    faq: [
      {
        question: "هل التايبان الداخلي أشدّ أفاعي العالم سمًّا؟",
        answer:
          "بالقياس المخبري القياسي — LD50 تحت الجلد عند الفئران — نعم في الغالب، على الأقل بين الأفاعي الأرضية، بقيمٍ تُذكر عادةً عند نحو 0.025 ملليغرام لكل كيلوغرام. لكن الترتيب يعتمد على الحيوان المختبر وطريقة الحقن، وأفاعيَ بحرٍ قليلة وُضعت في القمة على بياناتٍ أهزل بكثير. إنه إحصاء حقيقي وتاج هشّ في آن.",
      },
      {
        question: "هل قتل التايبان الداخلي إنسانًا يومًا؟",
        answer:
          "لا توجد في السجل وفاة بشرية مؤكدة بسبب عضة التايبان الداخلي. فالنوع نائيٌّ وخجول إلى درجة تجعل اللدغ نادرًا على نحو استثنائي. وهذا الغياب في جزءٍ منه نتيجة أن الأفعى لا تلتقي الناس أصلًا، لكنه يظل ذا دلالة: فقريبُها التايبان الساحلي، الذي يقاسم البشر أرضه، مسجّلٌ في حسابه لدغات قاتلة موثّقة.",
      },
      {
        question: "ما أخطر أفعى على البشر؟",
        answer:
          "تلك التي تتداخل نطاقاتها مع التجمعات الريفية والزراعية الكبيرة. فالأفاعي المنشارية وأفعى راسل والكوبرا الهندية والبونغار الشائع، وفي أفريقيا المامبا السوداء، مسؤولة عن معظم الوفيات السنوية التي تقدّرها منظمة الصحة العالمية بنحو مئة ألف حالة. وسُمومها متواضعةٌ مقارنة بسمّ التايبان الداخلي — لكنها تلدغ الناس أكثر بكثير.",
      },
      {
        question: "ماذا يحدث إن لدغك التايبان الداخلي؟",
        answer:
          "يغلب على سمّه سمومٌ عصبية تعطّل الإشارة بين الأعصاب والعضلات، فمن غير العلاج قد يتفاقم التسمم إلى شللٍ عام ثم قصورٍ تنفسي في نهاية المطاف. والمصل الأسترالي يغطي هذا النوع، فمع النقل السريع والرعاية الداعمة يكون المصير جيدًا في الغالب. والمسافة عن المستشفى هي الجزء الذي يقتل فعلًا.",
      },
    ],
    markdown: `لم تُوثَّق أبدًا وفاة إنسان مؤكدة بسبب عضة من التايبان الداخلي. أعد قراءة الجملة، لأن الأفعى نفسها تحمل اللقب الذي يُروَّج له عادةً بوصفه الأكثر إثارة للرعب في علم الزواحف: أشدّ أفاعي العالم سمًّا، لقبٌ نالته على قوة حقنة مختبرية أُجريت على الفئران.

العبارتان صادقتان معًا، والجمع بينهما هو موضوع هذا المقال. فكلمة «الأشد سمًّا» تصف ما يفعله السم بفأرٍ صغير في ظروف مضبوطة. أما الموت من لدغة أفعى فيتطلب شيئًا آخر مختلفًا جذريًا — ملاقاةً، وعضة، وجرعة، وطولَ مدةٍ قبل العلاج. ومتى فصلتَ السمية عن الخطر، تبيّن أن أغلب قوائم «أخطر أفاعي العالم» لا ترتّب الأفاعي التي ينبغي الخوف منها حقًّا.

## تاجٌ موضوعٌ على طاولة المختبر {#the-title}

ترجع جميع نسخ دعوى «أشدّ الأفاعي سمًّا» إلى عائلة التجارب ذاتها، مُلخّصةً في رقمٍ يُدعى LD50 — الجرعة التي تقتل نصف مجموعة من حيوانات الاختبار.

الفئران هي الأداة القياسية. يُحقن السمُّ بطريقٍ محدد، بجرعاتٍ محسوبة ومتصاعدة، وتُعرض النتيجة بملليغرامات السمَّ مقابل كل كيلوغرام من وزن الحيوان. وكلما صغُر الرقم زادت السمية. يقبع التايبان الداخلي، Oxyuranus microlepidotus، في قمة جداول الأفاعي الأرضية، بقيمٍ تُذكر عادةً عند نحو 0.025 ملليغرام لكل كيلوغرام بواسطة الحقن تحت الجلد. والتايبان الساحلي، قريبه الأدنى في الشمال، يأتي ثانيًا بانتظام؛ وتتخلف الكوبرات والمامبات والأفاعي خلفهما بمسافة.

اللقب حقيقي، لكنه لقبٌ تمنحه جدولةُ أرقام، وللجداول حدودها. غيّر الحيوان الذي يُختبر عليه، انقلب الترتيب: فالسمُّ المصقول ضد سلالة فريسةٍ بعينها ليس بالضرورة قويًّا بالدرجة نفسها في ثديّيٍ آخر. وأدخل أفاعي البحر في المشهد، صار المشهد أضبأ، إذ وُضعت أنواعٌ قليلة منها في القمة على أساس عيناتٍ أهزل بكثير. الفأر وكيلٌ مخبري ملائم عن الثديّ الذي يجب أن يُلدغ فعلًا كي يُحدث السمُّ أثرًا. وهو ليس إنسانًا.

## السمية ليست هي الخطر {#danger}

هذا هو الحدُّ الذي يضيع مرارًا، وهو القصة كلها.

السمية قياسٌ لما يفعله السم تحت حقنة مضبوطة. أما الخطر فحسابٌ يبدأ من الاحتمال: هل تعيش الأفعى حيث يمشي الناس؟ وماذا تفعل حين تلتقيهم — تلدغ أم تنسحب؟ هل توصل العضةُ جرعةً تبلغ مجرى دم إنسان؟ وهل يتوفر المصل، وكم ساعةً تفصل لدغةً متوسطة عن أقرب مستشفى؟

ذلك العنصر الأخير أهمُّ من أي عمود في جداول LD50. فالإنسان يفوق الفأر وزنًا بمراتب، وأداءُ السم عند حجم جسدٍ لا يتدرج خطًّا مستقيمًا عند حجم آخر. والنتيجة تتوقف على كمية السم التي تحقنها الأفعى فعلًا، وموضع العضة، وصحة الضحية وعمره، وفوق كل ذلك الوقتَ حتى العلاج.

وتذكرةٌ عن الألفاظ: الأفعى سمّية لا «سامّة» بالمعنى الدارج؛ فالسامّ يُبتلَع، والسمّيّ يُحقن، وهذا الفرق في آلية التوصيل هو بنية العضة بأكملها.

والفجوة ذاتها بين السمعة والدليل تحيط بالسم في زواحف أخرى: فـ{{link:komodo-dragon-venom|عضة تنين كومودو}} سُوّقت عقودًا بوصفها جرحًا معدِيًا فريدًا قبل أن يقيس أحد ما تفرزه غدده فعلًا. وفي الحالتين تكون الكيمياء مثيرةً للاهتمام حقًّا، ولا تخبرك تقريبًا بشيء عن عدد المرات التي يصبح فيها الحيوان خطرًا على إنسانٍ بعينه.

## أفعى صُنعت لتتجنب شهرتها {#lifestyle}

يكاد نطاقُ التايبان الداخلي أن يكون مصمَّمًا عمدًا لإبعاده عن الناس.

فهو محصور في شريحةٍ من السهول الفيضية القاحلة في قلب أستراليا، فيما يُعرف بـ«الكانتري القنوي» — سهولٌ من الطين الأسود وصلصالٍ مشقّق تمتد عبر أقصى غرب كوينزلاند وحتى شمال شرق جنوب أستراليا. ومنطقةٌ تُقاس أبعادُها بمئات الكيلومترات من الفراغ. وتعيش الأفعى حرفيًا في الشقوق: تأوي في تصدّعات التربة وجحورٍ مهجورةٍ حفرتْها حيوانات أخرى، ثم تخرج للصيد. وغذاؤها قوارضُ أصلية في غالبه، ومستقبلُها مربوط بدورات التكاثر الانفجاري والانهيار في أعداد الجرذان الداخلية، التي تتكاثر بعد الأمطار الغزيرة وتختفي في مواسم الجفاف.

وهي كذلك خجولةٌ على نحوٍ لافت. فإذا حُوصرت أو أمسكَ بها أحد، دافعت عن نفسها — كأي أفعى — وقد تضرب بسرعةٍ ودقةٍ غير عاديتين. لكن استراتيجيتها تجاه الإنسان العادي هي التهرب، وهذه الاستراتيجية تعمل إلى درجة يندر معها اللدغ ندرةً بالغة. ولا توجد في السجل وفاةٌ بشرية مؤكدة بسبب عضة التايبان الداخلي. وهذا الغياب في قسمٍ منه حتميةٌ إحصائية: فالحيوان الذي يكاد لا يلتقي إنسانًا لا يمكنه أن يراكم الضحايا. لكنه ليس غيابًا فارغًا، لأن الكلام نفسه لا يُقال عن أختها القريبة. فالتايبان الساحلي، الذي يقاسم المزارعَ وحقولَ القصب والمستوطنات أرضَها في شمال أستراليا وشرقها، مسؤولٌ عن لدغاتٍ قاتلة موثّقة. ضع الاثنين جنبًا إلى جنب — كيمياء متقاربة في قمة جداول السمية، وأثرٌ بشري مختلف تمامًا — وستكتب الحجةُ نفسها.

## الأفاعي صاحبة الحصيلة الحقيقية {#the-real-list}

تُشغَل القائمة التي تقيس الضررَ بالبشر أنواعٌ رتيبةٌ في القوائم المخبرية لكنها تعيش حيث يعيش الناس.

الأفاعي المنشارية، الممتدة عبر القفار من أفريقيا إلى جنوب آسيا — أستاذةٌ في التمويه، سريعةُ الغضب، وحاضرةٌ بأعداد هائلة حول المزارع والقرى. وأفعى راسل، الصيادةُ ثقيلةُ البدن لقوارض الحقول، تألف حقول الأرز كما تألف الأدغال. والكوبرا الهندية والبونغار الشائع، عضوان في الأنواع الأربعة المسؤولة عن الغالبية الساحقة من وفيات لدغ الأفاعي في الهند. وعبر أفريقيا، المامبا السوداء — أسرعُ الأفاعي الكبيرة، وعضاتُها غير المعالجة موثّقةٌ بوصفها قاتلةً بصورة متكررة.

وهي مجتمعةً ترتكز عليها تقديراتُ منظمة الصحة العالمية: نحو مئة ألف حالة وفاة سنويًّا بسبب لدغ الأفاعي، وتأتي الهند وحدها بنصيب ضخم. ومقابل ذلك، فإن صفر التايبان الداخلي ليس حظًّا بل تصميمًا. وهو الشكل نفسه الذي نراه في أخطارٍ شهيرة أخرى: فـ{{link:man-eater-biology|السنوريات التي تقتل الناس}} ليست في المجمل الأنواعَ ذات المكانة الأعظم في الأذهان. وكلُّ ما يقرر أيَّ أفعى خطرٌ وأيَّها ليس كذلك — في هذه القائمة على الأقل — يرجع إلى عدد الناس الواقفين في إقليمها، لا إلى عمود السمية.

## الدواء موجود — والمشكلة وقت {#antivenom}

كل أفعى أسترالية خطرةٍ يغطّيها مصلٌّ مضادٌّ للسم، منذ عقود. فالمستحضر متعدد التركيبات الذي تُنتَج أجسامه في الخيول داخل أستراليا يحيد المجموعات الكبرى — الأفاعي البنية والتايبانات وأفاعي النمر والأفاعي السوداء والأفعى القاتلة المسماة «ديث أددر» — ولا يوجد سببٌ موثّق يمنع معالجة عضة التايبان الداخلي.

لم تكن الصعوبة يومًا في سمية السم، التي يتولاها المصل، بل في المسافة بين لدغةٍ نائية ومخزونِ مصلٍّ محفوظٍ في تبريد. ويسيطر على مسار عضة التايبان الداخلي غير المعالجة سمومٌ عصبية ما قبل تشابكية تعطّل إيصال الإشارات بين الأعصاب والعضلات، متوعدةً بشللٍ متصاعد قد يبلغ في نهاية الأمر عضلات الصدر والحجاب الحاجز. والنقلُ السريع والرعايةُ الداعمة في الطريق والمصلُ عند الوصول يقلبون الصورة رأسًا على عقب. ووفيات لدغ الأفاعي في أستراليا كلها، على مستوى السكان، تُعَدّ بوحداتِ أفرادٍ في أغلب السنوات — ويقع جزءٌ كبير منها حيث العلاجُ على بُعدِ ساعات، أو حيث يتأخر طلبُه.

## مصالحة مع التاج {#reckoning}

اللقبُ جديرٌ بالاحتفاظ به، شرطَ أن يُفهَم على حقيقته.

فالتايبان الداخلي حيوانٌ مدهش: آلةُ سمٍّ صُقلت عبر ملايين السنين من الصيد الهادئ للجرذان، تعيش في أحد أقفر أركان قارةٍ شاسعة، وتغيّر لونها مع الفصول — داكنةً على تربتها الباردة شتاءً، شاحبةً في حرِّ الصيف. إنها مفخرةٌ حقيقية لا تحتاج إلى تهويل.

وما لا تفعله هذه المفخرة هو النزولُ عن طاولة المختبر إلى لدغ أحد. فأشدُّ أفاعي العالم، بالقياس الذي جعلها مشهورة، تكاد لا تلتقي إنسانًا أصلًا؛ وحين تلتقيه، فالدواء موجود. أما الأفاعي التي تقتل الناس فعلًا فحيواناتٌ سمُّها عادي، وعيبُها الوحيد أنها تعيش بقربنا. ذلك هو التصحيح كله: الأفعى الأشدُّ قتلًا ليست صاحبةَ قمة جدول السمية، بل تلك الواقفة في حقل الأرز.
`,
  },
};