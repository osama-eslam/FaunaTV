/**
 * The Exxon Valdez oil spill's wildlife impact.
 *
 * SOURCING NOTE: NOAA and the Exxon Valdez Oil Spill Trustee Council (a
 * joint federal-state body created by the settlement) have published
 * detailed, regularly updated species-by-species recovery status for
 * decades. This is one of the best-monitored wildlife disasters in history
 * precisely because the settlement funded the monitoring. Numbers below are
 * drawn from those published assessments, not from press estimates at the
 * time of the spill, which were less reliable.
 */

export default {
  key: "exxon-valdez-spill",
  publishedAt: "2026-10-02",
  category: "conservation",
  tags: ["marine", "north-america", "history", "human-wildlife-conflict"],
  imageQueries: [
    "sea otter Prince William Sound",
    "Alaska coastline wildlife",
    "harbor seal Alaska",
  ],

  sources: [
    { title: "Exxon Valdez Oil Spill Trustee Council — Status of Injured Resources and Services", publisher: "State of Alaska / U.S. Government joint trustee council", url: "https://evostc.state.ak.us/", note: "The primary, continuously updated source for species recovery status." },
    { title: "NOAA Office of Response and Restoration — Exxon Valdez Oil Spill", publisher: "National Oceanic and Atmospheric Administration", url: "https://response.restoration.noaa.gov/", note: "Federal scientific assessment of spill extent and impact." },
    { title: "Peterson, C.H. et al. (2003) — 'Long-Term Ecosystem Response to the Exxon Valdez Oil Spill', Science 302(5653)", publisher: "AAAS", note: "Peer-reviewed long-term ecological assessment, notable for documenting persistence of oil far longer than initially expected." },
  ],

  en: {
    title: "The Exxon Valdez Oil Spill: What Happened to the Wildlife",
    slug: "exxon-valdez-spill",
    imageAlt: "A sea otter floating in the cold waters of Prince William Sound, Alaska",
    excerpt:
      "In 1989, an oil tanker ran aground in Prince William Sound and spilled roughly 11 million gallons of crude oil into one of the richest marine ecosystems in North America. Decades of continuous monitoring, funded by the settlement itself, produced an unusually precise record of exactly which species recovered, which did not, and why.",
    seoTitle: "Exxon Valdez Oil Spill: The Wildlife Impact, Explained",
    seoDescription:
      "The Exxon Valdez spill's wildlife toll is documented in detail across decades of monitoring. What recovered, what did not, and why oil lingered so long.",
    ogTitle: "The Exxon Valdez Oil Spill",
    ogDescription: "Decades of monitoring produced an unusually precise record of the wildlife impact.",
    keywords: ["exxon valdez oil spill", "exxon valdez wildlife", "prince william sound oil spill", "oil spill animals"],
    keyTakeaways: [
      "The tanker Exxon Valdez ran aground on Bligh Reef in Prince William Sound, Alaska, on March 24, 1989, spilling approximately 11 million gallons of crude oil.",
      "Initial wildlife deaths were substantial: estimates in the peer-reviewed literature and Trustee Council reports include roughly 250,000 seabirds, thousands of sea otters, and hundreds of harbor seals and bald eagles killed in the immediate aftermath.",
      "A joint federal-state Trustee Council was created by the legal settlement specifically to fund and publish long-term recovery monitoring, producing one of the most detailed wildlife-disaster datasets in existence.",
      "Some species, including bald eagles and river otters, were declared recovered within a decade or two. Others, including certain pods of killer whales and Pacific herring, never recovered to pre-spill numbers.",
      "A 2003 study published in Science found that oil persisted in subsurface sediment far longer than initial models predicted, continuing to affect species like sea otters and harlequin ducks decades after the spill.",
      "The disaster led directly to the U.S. Oil Pollution Act of 1990, which mandated double-hulled tankers, a design change credited with reducing the frequency of similarly catastrophic spills since.",
    ],
    faq: [
      {
        question: "How much oil did the Exxon Valdez spill?",
        answer:
          "Approximately 11 million gallons (about 257,000 barrels) of crude oil, based on NOAA's assessment. It was, at the time, the largest oil spill in U.S. waters, a record later surpassed by the 2010 Deepwater Horizon spill in the Gulf of Mexico, though the Valdez spill's impact on a comparatively pristine, biologically dense sound made its ecological consequences especially severe.",
      },
      {
        question: "How many animals died?",
        answer:
          "Figures from the scientific literature and Trustee Council reports estimate roughly 250,000 seabirds, several thousand sea otters, up to 300 harbor seals, and around 250 bald eagles killed in the spill's immediate aftermath, along with billions of salmon and herring eggs. These are estimates derived from surveys and modelling, not exact counts, since a comprehensive census of wildlife deaths across a spill of that scale is not possible — but they are official figures published by the responsible monitoring agencies, not informal press estimates.",
      },
      {
        question: "Has Prince William Sound fully recovered?",
        answer:
          "Partially. The Trustee Council's own published status reports classify some species and habitats as 'recovered' (including bald eagles, river otters, and pink salmon), others as 'recovering,' and some — notably certain pods of killer whales that lost breeding-age females in the spill and have not recovered their numbers since, and Pacific herring, whose population collapsed years after the spill for reasons still debated — as showing little to no recovery decades later.",
      },
      {
        question: "Why did oil persist longer than expected?",
        answer:
          "A study published in the journal Science in 2003 found that oil had become trapped in subsurface beach sediment in a form that degraded far more slowly than surface oil exposed to sunlight and wave action. This subsurface oil continued to leach into the water column and affect species that forage in beach sediment, such as sea otters and harlequin ducks, for far longer than the original response models had assumed.",
      },
    ],
    markdown: `On March 24, 1989, the oil tanker Exxon Valdez struck Bligh Reef in Alaska's Prince William Sound and spilled roughly 11 million gallons of crude oil into one of the most biologically productive marine environments in North America.

What makes this disaster unusually well understood, compared to most environmental catastrophes, is what happened afterward: the legal settlement created a body specifically tasked with funding and publishing long-term monitoring, which has now tracked the ecosystem's recovery — or lack of it — for more than three decades.

## The immediate toll {#immediate-toll}

The spill occurred in spring, coinciding with seabird nesting season and salmon spawning runs, timing that maximised the damage. Oil spread across roughly 1,300 miles of coastline.

Official estimates compiled from the scientific literature and the Trustee Council's own assessments put the immediate wildlife toll at approximately 250,000 seabirds, several thousand sea otters, up to 300 harbor seals, and around 250 bald eagles, along with an estimated loss of billions of salmon and herring eggs in the intertidal and nearshore zones where the oil concentrated. These figures come from aerial and beach surveys combined with statistical modelling of carcasses likely never recovered, not a literal body count — a limitation the reporting agencies state openly rather than presenting the numbers as precise.

## Why the monitoring is unusually good {#the-monitoring}

Most wildlife disasters are studied intensively for a few years and then attention moves on. The Exxon Valdez spill is different because the legal settlement between Exxon, the U.S. government and the State of Alaska created the Exxon Valdez Oil Spill Trustee Council, a joint body with a specific, funded mandate to monitor long-term ecological recovery and publish its findings.

That structure is why it is possible to say, with real confidence, which species recovered and which did not, rather than relying on anecdote or a single follow-up study. The Council's published status reports classify affected species and habitats into categories — recovered, recovering, not recovering, or unknown — updated as new data comes in.

## What recovered, and what did not {#recovery-status}

Bald eagles, river otters, and pink salmon are among the species the Trustee Council has classified as recovered, generally returning to pre-spill population levels within one to two decades.

Others have not. Two pods of resident killer whales in the sound lost a disproportionate number of breeding-age females in the spill, and because killer whales reproduce slowly and depend on stable social structures, at least one of those pods has continued to decline and, according to more recent assessments, may not recover at all as a distinct group. Pacific herring, a foundational species for the sound's food web, collapsed several years after the spill — a delayed crash whose exact cause (whether oil exposure, disease, or a combination) remains debated among researchers, illustrating that a wildlife disaster's effects are not always immediate or straightforward to trace to a single cause.

## The surprise that changed the science {#the-persistence-finding}

Perhaps the most scientifically significant finding came more than a decade after the spill. A study published in the journal *Science* in 2003 found that oil had become trapped beneath the surface of beaches in a form that was not weathering away as expected — shielded from the sunlight, oxygen and wave action that normally break oil down, this subsurface oil remained only mildly degraded even fifteen years on.

This mattered directly for wildlife because sea otters and diving ducks such as harlequin ducks forage by digging into precisely the kind of shallow sediment where this oil persisted, exposing them to contamination long after the spill was considered, by initial estimates, to have largely dissipated. The finding forced a broader rethink of how spill-response models account for long-term subsurface persistence, not just visible surface oil.

## The sea otter as a long-term gauge {#the-sea-otter}

Of all the species affected, the sea otter has come to stand for the spill's long aftermath more than any other. Thousands were among the immediate casualties. Oil coats and mats the fur that keeps an otter warm in cold water, destroying the insulation that depends on a layer of trapped air, so even otters that survived the initial contact often died before help arrived. Their tendency to forage in shallow, nearshore sediment placed them squarely where the oil concentrated and lingered.

Because the Trustee Council's monitoring was designed to run for decades rather than months, the sea otter's fate was recorded continuously rather than fixed in a single early survey. That record shows recovery was not uniform. In parts of the sound where the ecosystem rebounded, otter numbers were eventually judged recovered. In the areas that were hit hardest and stayed oiled longest, populations remained below pre-spill levels for decades, and more recent status reports have continued to list some of those groups as still not recovered.

What separated the recovered from the unrecovered, the assessments suggest, was largely the persistence of the oil itself: where subsurface contamination survived in the sediment, otters kept digging back into it, extending the exposure far beyond the spill itself. The sea otter's slow, uneven return is therefore not a side note to the story of the disaster — it is the same story told from the waterline.

## What changed afterward {#the-legacy}

The disaster's most concrete legacy is regulatory. The U.S. Oil Pollution Act of 1990, passed within eighteen months of the spill, mandated that oil tankers operating in U.S. waters be built with double hulls — an additional layer of separation between the cargo and the outer hull designed to reduce the chance that a single hull breach spills the entire cargo. Maritime safety researchers generally credit this design change, alongside improved navigation and tanker-routing rules, with reducing the frequency of comparably catastrophic tanker spills in U.S. waters since.

More than three decades later, Prince William Sound is neither the pristine ecosystem it was before 1989 nor the wholly devastated one early news coverage sometimes implied. It is, according to the agencies that have actually measured it every year since, a mixed and still-changing picture — most species recovered, several important ones did not, and the mechanism by which oil kept doing damage for over a decade was something nobody fully anticipated at the time.
`,
  },

  ar: {
    title: "تسرب نفط إكسون فالديز: ماذا حدث للحياة البرية",
    slug: "exxon-valdez-spill",
    imageAlt: "ثعلب بحر يطفو في مياه باردة بمضيق أمير ويليام في ألاسكا",
    excerpt:
      "عام 1989، جنحت ناقلة نفط في مضيق أمير ويليام وسكبت نحو 11 مليون غالون من النفط الخام في أحد أغنى النظم البيئية البحرية في أمريكا الشمالية. أنتجت عقود من الرصد المستمر، المموَّل من التسوية نفسها، سجلًا دقيقًا بشكل غير معتاد لأي الأنواع تعافت وأيها لم يتعافَ ولماذا.",
    seoTitle: "تسرب نفط إكسون فالديز: الأثر على الحياة البرية",
    seoDescription:
      "أثر تسرب إكسون فالديز على الحياة البرية موثق عبر عقود من الرصد. ما تعافى وما لم يتعافَ، ولماذا بقي النفط أطول بكثير من المتوقع.",
    ogTitle: "تسرب نفط إكسون فالديز",
    ogDescription: "أنتجت عقود من الرصد سجلًا دقيقًا بشكل غير معتاد للأثر على الحياة البرية.",
    keywords: ["تسرب نفط إكسون فالديز", "إكسون فالديز والحياة البرية", "تسرب نفط مضيق أمير ويليام"],
    keyTakeaways: [
      "جنحت ناقلة إكسون فالديز على شعبة بلاي في مضيق أمير ويليام بألاسكا في 24 مارس 1989، سربت نحو 11 مليون غالون من النفط الخام.",
      "كانت الوفيات الفورية للحياة البرية كبيرة: تشمل التقديرات في الأدبيات المحكّمة وتقارير مجلس الأمناء نحو 250 ألف طائر بحري وآلاف من ثعالب البحر ومئات من الفقمات المرفئية والعقبان الأصلع قُتلت في الأعقاب المباشرة.",
      "أُنشئ مجلس أمناء فيدرالي-ولائي مشترك بموجب التسوية القانونية خصيصًا لتمويل ونشر رصد التعافي طويل الأمد، منتجًا واحدة من أكثر مجموعات بيانات كوارث الحياة البرية تفصيلًا.",
      "أُعلن تعافي بعض الأنواع، منها العقاب الأصلع وثعلب الماء النهري، خلال عقد أو عقدين. ولم تتعافَ أنواع أخرى، منها قطعان معينة من الحيتان القاتلة وسمك الرنجة الهادئ، إلى أعدادها ما قبل التسرب.",
      "وجدت دراسة عام 2003 نُشرت في مجلة Science أن النفط بقي في الرواسب تحت السطحية أطول بكثير مما توقعته النماذج الأولية، مواصلًا التأثير في أنواع كثعالب البحر وبط الهارلكوين عقودًا بعد التسرب.",
      "أدت الكارثة مباشرة إلى قانون تلوث النفط الأمريكي لعام 1990، الذي فرض ناقلات مزدوجة الهيكل، تغيير تصميمي يُنسب إليه تقليل تواتر تسربات كارثية مماثلة منذ ذلك الحين.",
    ],
    faq: [
      {
        question: "كم من النفط سرّبته إكسون فالديز؟",
        answer:
          "نحو 11 مليون غالون (حوالي 257 ألف برميل) من النفط الخام، وفق تقييم الإدارة الوطنية للمحيطات والغلاف الجوي. وكان حينها أكبر تسرب نفطي في المياه الأمريكية، رقم تجاوزه لاحقًا تسرب ديب ووتر هورايزون عام 2010 في خليج المكسيك، وإن جعل تأثير تسرب فالديز في مضيق نقي نسبيًا وكثيف بيولوجيًا عواقبه البيئية شديدة الخطورة بشكل خاص.",
      },
      {
        question: "كم حيوانًا نفق؟",
        answer:
          "تقدّر أرقام من الأدبيات العلمية وتقارير مجلس الأمناء نحو 250 ألف طائر بحري، وآلاف عدة من ثعالب البحر، وحتى 300 فقمة مرفئية، ونحو 250 عقابًا أصلع قُتلت في الأعقاب المباشرة للتسرب، إلى جانب مليارات من بيض السلمون والرنجة. وهذه تقديرات مستمدة من مسوحات جوية وشاطئية مع نمذجة إحصائية لجثث لم تُستعد على الأرجح، لا إحصاء حرفي — قيد تعلنه الوكالات المُبلِّغة صراحة بدل تقديم الأرقام دقيقة قطعًا.",
      },
      {
        question: "هل تعافى مضيق أمير ويليام بالكامل؟",
        answer:
          "جزئيًا. تصنّف تقارير حالة مجلس الأمناء المنشورة بعض الأنواع والموائل «متعافية» (منها العقاب الأصلع وثعلب الماء النهري وسلمون البينك)، وأخرى «في طور التعافي»، وبعضها — خصوصًا قطعان معينة من الحيتان القاتلة فقدت عددًا غير متناسب من الإناث في سن التكاثر خلال التسرب ولم تستعد أعدادها منذ ذلك الحين، وسمك الرنجة الهادئ الذي انهار مجتمعه سنوات بعد التسرب لأسباب لا تزال محل نقاش — تُظهر تعافيًا ضئيلًا أو معدومًا بعد عقود.",
      },
      {
        question: "لماذا بقي النفط أطول مما كان متوقعًا؟",
        answer:
          "وجدت دراسة نُشرت في مجلة *Science* عام 2003 أن النفط عَلِق تحت سطح الشواطئ بشكل لم يتحلل كما كان متوقعًا — محميًا من ضوء الشمس والأكسجين وحركة الأمواج التي تُحلل النفط عادةً، بقي هذا النفط تحت السطحي متحللًا بشكل طفيف حتى بعد خمسة عشر عامًا. وهذا مهم مباشرة للحياة البرية لأن ثعالب البحر وبط الغوص كبط الهارلكوين تبحث عن غذائها بالحفر في نوع الرواسب الضحلة نفسه الذي بقي فيه هذا النفط، معرِّضة إياها للتلوث لفترة أطول بكثير مما افترضته النماذج الأولية للاستجابة.",
      },
    ],
    markdown: `في 24 مارس 1989، اصطدمت ناقلة النفط إكسون فالديز بشعبة بلاي في مضيق أمير ويليام بألاسكا وسرّبت نحو 11 مليون غالون من النفط الخام في واحدة من أكثر البيئات البحرية إنتاجية بيولوجية في أمريكا الشمالية.

وما يجعل هذه الكارثة مفهومة بشكل غير معتاد، مقارنة بمعظم الكوارث البيئية، هو ما حدث بعدها: خلقت التسوية القانونية هيئة مكلفة تحديدًا بتمويل ونشر رصد طويل الأمد، تتبعت الآن تعافي النظام البيئي — أو غيابه — لأكثر من ثلاثة عقود.

## الحصيلة الفورية {#immediate-toll}

وقع التسرب في الربيع، متزامنًا مع موسم تعشيش الطيور البحرية ومواسم تفريخ السلمون، توقيت ضاعف الضرر. وانتشر النفط عبر نحو 1300 ميل من الساحل.

تضع التقديرات الرسمية المجمّعة من الأدبيات العلمية وتقييمات مجلس الأمناء نفسها الحصيلة الفورية للحياة البرية عند نحو 250 ألف طائر بحري، وآلاف عدة من ثعالب البحر، وحتى 300 فقمة مرفئية، ونحو 250 عقابًا أصلع، إلى جانب خسارة تُقدَّر بمليارات من بيض السلمون والرنجة في المناطق المدّية والقريبة من الشاطئ حيث تركز النفط. وتأتي هذه الأرقام من مسوحات جوية وشاطئية مقترنة بنمذجة إحصائية لجثث لم تُستعد على الأرجح، لا عدًّا حرفيًا للجثث — قيد تعلنه الوكالات المُبلِّغة صراحة بدل تقديم الأرقام بوصفها دقيقة.

## لماذا الرصد جيد بشكل غير معتاد {#the-monitoring}

تُدرس معظم كوارث الحياة البرية بكثافة لسنوات قليلة ثم ينصرف الاهتمام. أما تسرب إكسون فالديز فمختلف لأن التسوية القانونية بين إكسون والحكومة الأمريكية وولاية ألاسكا خلقت مجلس أمناء تسرب نفط إكسون فالديز، هيئة مشتركة بتفويض محدد وممول لرصد التعافي البيئي طويل الأمد ونشر نتائجه.

وهذا الهيكل هو سبب إمكانية القول، بثقة حقيقية، أي الأنواع تعافت وأيها لم يتعافَ، بدل الاعتماد على قصص متناقلة أو دراسة متابعة واحدة. وتصنّف تقارير حالة المجلس المنشورة الأنواع والموائل المتأثرة إلى فئات — متعافٍ، في طور التعافي، غير متعافٍ، أو غير معروف — تُحدَّث مع ورود بيانات جديدة.

## ما تعافى وما لم يتعافَ {#recovery-status}

العقاب الأصلع وثعلب الماء النهري وسلمون البينك من الأنواع التي صنّفها مجلس الأمناء متعافية، عائدة عمومًا إلى مستويات أعداد ما قبل التسرب خلال عقد إلى عقدين.

ولم يتعافَ غيرها. فقدت قطيعان من الحيتان القاتلة المقيمة في المضيق عددًا غير متناسب من الإناث في سن التكاثر خلال التسرب، ولأن الحيتان القاتلة تتكاثر ببطء وتعتمد على بنى اجتماعية مستقرة، واصل أحد ذينك القطيعين على الأقل التراجع، وقد لا يتعافى إطلاقًا كمجموعة متمايزة وفق تقييمات أحدث. وانهار سمك الرنجة الهادئ، نوع أساسي لشبكة غذاء المضيق، بعد سنوات عدة من التسرب — انهيار متأخر لا يزال سببه الدقيق (سواء التعرض للنفط أو المرض أو مزيج منهما) محل نقاش بين الباحثين، ما يوضح أن آثار كارثة الحياة البرية ليست دائمًا فورية أو مباشرة التتبع لسبب واحد.

## المفاجأة التي غيّرت العلم {#the-persistence-finding}

ربما جاء الاكتشاف الأهم علميًا بعد أكثر من عقد من التسرب. وجدت دراسة نُشرت في مجلة *Science* عام 2003 أن النفط عَلِق تحت سطح الشواطئ بشكل لم يتلاشَ كما كان متوقعًا — محميًا من ضوء الشمس والأكسجين وحركة الأمواج التي تُحلل النفط عادةً، بقي هذا النفط تحت السطحي متحللًا بشكل طفيف حتى بعد خمسة عشر عامًا.

وهذا مهم مباشرة للحياة البرية لأن ثعالب البحر وبط الغوص كبط الهارلكوين تبحث عن غذائها بالحفر في نوع الرواسب الضحلة نفسه الذي بقي فيه هذا النفط، معرِّضة إياها للتلوث فترة أطول بكثير مما اعتُبر، وفق التقديرات الأولية، أن التسرب قد تلاشى إلى حد كبير عنده. ودفع الاكتشاف إلى إعادة تفكير أوسع في كيفية مراعاة نماذج الاستجابة للتسرب استمرار النفط تحت السطح لا النفط السطحي المرئي وحده.

## ثعلب البحر بوصفه مقياسًا طويل الأمد {#the-sea-otter}

من بين جميع الأنواع المتأثرة، أصبح ثعلب البحر يرمز لما بعد التسرب أكثر من أي نوع آخر. وكانت آلاف منها ضمن الخسائر الفورية. يغلف النفط الفراء الذي يُبقي ثعلب البحر دافئًا في المياه الباردة ويُشبعه، مدمِّرًا العزل الذي يعتمد على طبقة من الهواء المحتبسة، فحتى ثعالب البحر التي نجت من التلامس الأولي هلكت غالبًا قبل وصول المساعدة. وميلها إلى البحث عن الغذاء في الرواسب الضحلة القريبة من الشاطئ وضعها في المكان الذي تركز فيه النفط وبقي فيه.

ولأن رصد مجلس الأمناء صُمم ليمتد لعقود لا لأشهر، جرى توثيق مصير ثعلب البحر باستمرار بدل تثبيته في مسح مبكر واحد. ويُظهر هذا السجل أن التعافي لم يكن موحدًا. ففي أجزاء من المضيق حيث تعافى النظام البيئي، اعتُبرت أعداد ثعالب البحر متعافية في النهاية. وفي المناطق التي ضربها التسرب بأقسى ما كان وأطول بقاءً للنفط، ظلت الأعداد دون مستويات ما قبل التسرب لعقود، وواصلت تقارير الحالة الأحدث إدراج بعض تلك المجموعات بوصفها لم تتعافَ بعد.

وما فصَل بين المتعافي وغير المتعافي، كما تشير التقييمات، كان في الغالب بقاء النفط نفسه: فحيثما نجا التلوث تحت السطحي في الرواسب، واصلت ثعالب البحر الحفر عائدة إليه، ممدِّدة التعرض إلى ما بعد التسرب نفسه. لذا فإن عودة ثعلب البحر البطيئة والمتفاوتة ليست هامشًا في قصة الكارثة — بل هي القصة نفسها تُروى من خط الماء.

## ما تغيّر بعد ذلك {#the-legacy}

الإرث الأكثر تحديدًا للكارثة تنظيمي. فرض قانون تلوث النفط الأمريكي لعام 1990، الذي أُقر خلال ثمانية عشر شهرًا من التسرب، أن تُبنى ناقلات النفط العاملة في المياه الأمريكية بهياكل مزدوجة — طبقة فصل إضافية بين الحمولة والهيكل الخارجي مصممة لتقليل احتمال أن يسكب اختراق هيكل واحد الحمولة كاملة. ويُنسب باحثو السلامة البحرية عمومًا إلى هذا التغيير التصميمي، إلى جانب تحسين قواعد الملاحة وتوجيه الناقلات، تقليل تواتر تسربات ناقلات كارثية مماثلة في المياه الأمريكية منذ ذلك الحين.

بعد أكثر من ثلاثة عقود، ليس مضيق أمير ويليام النظام البيئي النقي الذي كان عليه قبل 1989 ولا الخرب كليًا الذي أوحت به التغطية الإخبارية المبكرة أحيانًا. إنه، وفق الوكالات التي قاسته فعليًا كل عام منذ ذلك الحين، صورة مختلطة ولا تزال متغيرة — تعافت معظم الأنواع، ولم تتعافَ عدة أنواع مهمة، وآلية استمرار ضرر النفط لأكثر من عقد كانت شيئًا لم يتوقعه أحد بالكامل حينها.
`,
  },
};
