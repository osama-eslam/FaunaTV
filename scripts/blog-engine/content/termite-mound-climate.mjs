/**
 * Termite mounds and the 'self-cooling chimney' — the famous passive-ventilation
 * idea, presented with the debate fairly represented.
 *
 * SOURCING NOTE: the classic claim is Lüscher's thermosiphon model (Sci. Am.,
 * 1961). The measured challenges are peer-reviewed and multiple: Korb &
 * Linsenmair (2000, Behav. Ecol.) found the thermosiphon plays only a minor
 * role in Macrotermes bellicosus; Korb (2003, Naturwissenschaften) reviews the
 * paradigms' thin evidence base; Turner (2001, Physiol. Biochem. Zool.) found
 * wind-driven tidal ventilation in M. michaelseni with steady convection rare;
 * King, Ocko & Mahadevan (2015, PNAS) and Ocko et al. (2017, J. Exp. Biol.)
 * measured diurnal solar-driven circulation directly; Vesala et al. (2023,
 * Ecol. Entomol.) profiled CO2 across open and closed Macrotermes mounds in
 * Kenya, finding architecture and season - not mound size - control gas levels,
 * with a real share of exchange through surrounding soil. Singh et al. (2019,
 * Sci. Adv.) CT-scanned nests and modelled the distributed flows. The Eastgate
 * Centre claims are hedged: the building works but uses fans and the
 * 'copied-from-termites' story is looser than the legend. No engineering
 * oversell.
 */

export default {
  key: "termite-mound-climate",
  publishedAt: "2026-09-27",
  category: "behaviour",
  tags: ["social-structure", "field-research", "africa"],
  imageQueries: [
    "termite mound",
    "termite mound Australia"
  ],

  sources: [
    { title: "Lüscher, M. (1961) - 'Air-conditioned termite nests', Scientific American 205", publisher: "Scientific American", note: "The origin of the thermosiphon model: metabolic heat driving buoyant convection through the mound's central shaft and surface channels, with gas exchange through porous walls. The idea behind the textbook 'self-cooling chimney'." },
    { title: "Korb, J. & Linsenmair, K.E. (2000) - 'Ventilation of termite mounds: new results require a new model', Behavioral Ecology 11", publisher: "Oxford University Press", note: "Field tests in cathedral-shaped Macrotermes bellicosus mounds in Ivory Coast savannah: the thermosiphon plays only a minor role; daytime exchange is externally (solar) driven and only a weak internal loop appears at night." },
    { title: "Korb, J. (2003) - 'Thermoregulation and ventilation of termite mounds', Naturwissenschaften 90", publisher: "Springer", note: "A review arguing the textbook paradigms rested on a very small number of uncritically tested papers, and that nest thermal stability and gas exchange are properties of architecture, ambient temperature and colony metabolism working together." },
    { title: "Turner, J.S. (2001) - 'On the mound of Macrotermes michaelseni as an organ of respiratory gas exchange', Physiological and Biochemical Zoology 74", publisher: "University of Chicago Press", note: "Tracer-gas study of a closed Namibian mound: nests are ventilated by a tidal movement of air driven by variation in wind speed and direction, and density gradients steep enough to drive bulk convection are rare." },
    { title: "King, H., Ocko, S. & Mahadevan, L. (2015) - 'Termite mounds harness diurnal temperature oscillations to ventilate', PNAS 112", publisher: "National Academy of Sciences", note: "Direct airflow measurements inside mounds showing the flow reverses morning and evening - solar-driven diurnal convection, a mound that 'breathes' about once a day, not a steady chimney draft." },
    { title: "Ocko, S.A. et al. (2017) - 'Solar-powered ventilation of African termite mounds', Journal of Experimental Biology 220", publisher: "The Company of Biologists", note: "Direct measurements of airflow, temperature and CO2 in African Macrotermes mounds showing solar-driven circulation and fairly uniform nest CO2, with a daily cycle tied to radiant heating." },
    { title: "Vesala, R., Räsänen, M., Leitner, S. et al. (2023) - 'Mound architecture and season affect concentrations of CO2, CH4 and N2O in nests of African fungus-growing termites', Ecological Entomology 48", publisher: "Royal Entomological Society / Wiley", note: "Gas-chromatography profiling of 30 open and closed Macrotermes mounds in southern Kenya across seasons: open mounds held lower CO2 than closed ones, mound size did not determine gas levels, season mattered, and a measurable share of gas leaves through the surrounding soil." },
    { title: "Singh, K. et al. (2019) - 'The architectural design of smart ventilation and drainage systems in termite nests', Science Advances 5", publisher: "AAAS", note: "X-ray tomography and porous-media modelling of nest architecture by an engineering-biology team (University of Reading, Nottingham, Toulouse), showing the distributed channel systems that actually exchange air and drain water." },
  ],

  en: {
    title: "Termite Mounds and the Self-Cooling Story: What the Tests Show",
    slug: "termite-mound-climate",
    imageAlt: "A tall fluted Macrotermes termite mound rising from dry African savannah grass",
    excerpt:
      "The story that termite mounds are passive 'self-cooling' chimneys has inspired buildings from Harare to Harvard. Real airflow and CO2 measurements tell a richer, more contested story - and the truth is more interesting than the legend.",
    seoTitle: "Termite Mounds: Do They Really Self-Cool? The Science",
    seoDescription:
      "The classic claim is that termite mounds are passive cooling chimneys. Real airflow and CO2 measurements show a more complex, contested picture.",
    ogTitle: "The Self-Cooling Termite Mound, Put to the Test",
    ogDescription:
      "The story that termite mounds are passive air-conditioning chimneys inspired real buildings - then measurements complicated it. What the mounds actually do.",
    keywords: ["termite mound air conditioning", "does a termite mound self cool", "termite mound ventilation science", "Macrotermes mound CO2", "Eastgate Centre termite cooling"],
    keyTakeaways: [
      "Macrotermes mounds can stand metres tall above an underground nest combining the colony with its fungus gardens - together a warm, breathing biomass that must exchange gases to survive.",
      "The classic 'thermosiphon' story - nest metabolic heat driving a clean convection loop through chimney and flutes - has largely failed direct tests in the field.",
      "Measured air movement is plural: solar-driven diurnal convection in closed mounds, wind-driven flow through open vents, diffuse exchange through porous walls, and leakage through surrounding soil.",
      "CO2 profiling in Kenya found open, chimneyed mounds held lower carbon dioxide than sealed mounds - and that bigger mounds were not better ventilated, undercutting the simple model.",
      "Nest interiors are genuinely stable - large savannah mounds can stay near 30 degrees C year-round with swings of under 2 degrees - so regulation is real even if the elegant loop is oversimplified.",
      "The Eastgate Centre in Harare works, but it is not a passive copy of a mound: the inspiration is real and the metaphor is looser than the legend.",
    ],
    faq: [
      {
        question: "Are termite mounds really self-cooling 'air conditioners'?",
        answer:
          "The nest interior is genuinely stable - large savannah mounds can hold near 30 degrees C all year with swings under 2 degrees even when outside air swings far more. But field measurements show the ventilation behind that stability is not one elegant passive loop: it is solar-driven daily convection in closed mounds, wind through open vents, diffusion through porous walls, and some exchange through the surrounding soil.",
      },
      {
        question: "What was the original 'termite air-conditioning' claim?",
        answer:
          "The Swiss entomologist Martin Lüscher proposed it in the 1950s: metabolic heat from the nest warms carbon-dioxide-rich air, which rises through a central shaft, cools in channels under the mound surface and sinks again, while gases leak through the porous wall. Retold in textbooks for decades, that thermosiphon model inspired the passive-ventilation design of the Eastgate Centre in Harare.",
      },
      {
        question: "Why did measurements overturn the story?",
        answer:
          "Because the neat loop was never actually measured. Korb and Linsenmair found the thermosiphon plays only a minor role in Macrotermes bellicosus, with the sun driving daytime exchange; Turner's tracer studies found wind-driven, tidal air movement in M. michaelseni; and direct airflow probes by King, Ocko and Mahadevan showed the flow reverses daily with the sun - the mound 'breathes' about once a day rather than drafting steadily.",
      },
      {
        question: "Does the Eastgate Centre really work 'like a termite mound'?",
        answer:
          "It works - on Harare's climate, dense walls storing heat, night flushing and shading do real energy work. But the building also uses fans, and the 'copied from termites' story is a simplification. The surviving lesson is general: a thick, dense, mass-heavy envelope plus the daily rhythm of sun and night air can smooth out large temperature swings with very little energy.",
      },
    ],
    markdown: `In the dry grass of the African savannah, the mounds of fungus-growing termites of the genus Macrotermes rise like small clay buildings: a metre or two high, some taller, some shaped like worn cathedrals, others slim towers ridged like flutes. For decades these mounds have carried a single famous idea - that they are self-cooling chimneys, so elegant that architects reportedly copied them into a working building in Harare. The idea is not entirely wrong. It is simplified in ways that later measurements exposed, and the story of that correction is as interesting as the mounds themselves.

## The mound above a breathing nest {#icon}

A mound is a sculpture of soil, saliva and chewed plant material, and its architecture matters because of what lives beneath it. The mound sits over an underground complex of chambers, and in the deepest parts is the nest: the nursery galleries, the royal cell holding the queen and king, and the fungus gardens, where workers cultivate Termitomyces fungi on cut grass and wood. The partnership is a mutualism - the fungus digests cellulose the termites cannot - and everything in that complex respires. Together the colony and its gardens have been described as a warm biomass with the oxygen demand of a large animal; one classic estimate put a colony of roughly two million termites at about twenty kilograms, needing on the order of 240 litres of oxygen a day. Without a way to exchange gases, carbon dioxide would accumulate and oxygen would fall. That exchange is what the mound is for, and it is managed with remarkably little machinery: no fans, no pumps, mostly just shape, sunlight, wind and walls.

## The classic claim: a self-cooling chimney {#classic}

The famous explanation came from the Swiss entomologist Martin Lüscher in the 1950s, who proposed what became known as the thermosiphon model. Metabolic heat from the nest warms air rich in carbon dioxide; the air rises through a central shaft, travels out along channels running just beneath the mound surface, cools against the outer wall, and sinks back toward the nest; respiratory gases leak out through the porous wall while fresh air is drawn in. Warm air out, cool air in, driven by nothing but temperature and geometry - a passive loop with no moving parts. The story was retold in textbooks and documentaries for decades, and in the mid-1990s the Zimbabwean architect Mick Pearce, working with the engineering firm Arup, built the Eastgate Centre in Harare partly on the idea: tall chimneys, dense walls storing heat, night air flushing the building. Eastgate works. But the biology behind its inspiration turned out to be considerably more complicated than the drawing on the office wall.

## The measurements that complicated the story {#measurements}

When researchers finally tested the loop directly, it largely failed. Judith Korb and Karl Linsenmair worked on the cathedral-shaped mounds of Macrotermes bellicosus in the Ivory Coast savannah and concluded that the thermosiphon plays only a minor role: during the day it is the sun heating the mound's ridges - not the nest's own metabolism - that drives most of the air exchange, and only at night does a weak upward flow appear at all. J. Scott Turner reached a different conclusion for the closed mounds of Macrotermes michaelseni in Namibia, where tracer-gas experiments showed air moving tidally - sloshing in and out with gusts and lulls in the wind - and argued that density differences steep enough to drive steady natural convection would be rare. Then, in the 2010s, Hunter King, Sam Ocko and L. Mahadevan built instruments that measured airflow directly inside mounds and found neither a steady chimney draft nor a purely wind-driven system: the flow reverses morning and evening, pushed by the sun warming the mound's skin, so that the mound effectively breathes about once a day. Follow-up work on African mounds found a similar diurnal, solar-driven circulation, with carbon dioxide distributed fairly evenly through the nest. None of this means mounds do not exchange gases. It means the neat single loop the textbooks drew was a hopeful sketch, not a measurement.

## Carbon dioxide tells the rest of the story {#co2}

The sharpest corrections came from profiling the gas itself. Interior carbon dioxide is genuinely high - a few percent in large closed mounds, roughly a hundred times the atmospheric level of about 0.04% - so ventilation demonstrably does not keep the nest near ambient air. In 2023 a team sampling thirty Macrotermes mounds in southern Kenya across different seasons found that the picture depends on architecture and weather together: mounds with open vents exposed to wind held lower carbon dioxide than sealed mounds with porous walls; carbon dioxide did not fall as mounds grew larger; season mattered at least as much as size; and a measurable share of the respired gas left the nest not through the mound at all, but sideways through the surrounding soil. The pattern says gas exchange is real but distributed - it leans on wind where chimneys exist, on solar-driven circulation and leaky walls elsewhere, on soil permeability all around, and on the colony's own activity. That is a regulated system, just not the one in the legend.

## What survives the corrections {#standing}

A few claims still stand. The nest interior is genuinely stable: in large savannah mounds, nest temperatures stay near 30 degrees C year-round with swings of under 2 degrees, even when outside air swings by 30 degrees or more between day and night and across the seasons. The colony and its fungus garden survive and flourish in carbon dioxide that would be uncomfortable for people, which means exchange is adequate over time even if it is not constant or tidy. And termites are not passive occupants of a fixed building: they thicken walls, rebuild flutes, seal breaches and adjust the structure as conditions change, an active shaping that later work has shown to be as important as any passive physics. The measured conclusion is plural rather than elegant: diurnal solar convection in closed mounds, wind through open vents, diffusion through porous walls, leakage through soil, and an animal colony that keeps tuning the machine.

## The building, and what the mound really teaches {#building}

The Eastgate Centre deserves its reputation as an energy-smart building: on Harare's climate, mass-heavy walls, night flushing and careful shading do real work. But honest reports note that it uses fans too, and the "copied from the termites" story is looser than the legend. The lesson that survives scrutiny is not "build a chimney like a mound." It is the general principle that a thick, dense, permeable envelope - combined with the daily rhythm of sun and night air - can smooth out huge temperature swings with very little energy. That principle is real and was genuinely inspired by termite mounds. The mounds regulate their world, they are not cooling machines in the simple sense, and the truth - several mechanisms, partly passive and partly a colony actively tuning its home - is more interesting than the icon ever was.`,
  },

  ar: {
    title: "أبراج النمل الأبيض وقصة التبريد الذاتي: ما الذي تظهره القياسات",
    slug: "termite-mound-climate",
    imageAlt: "برج نمل أبيض طويل محزّز يرتفع من عشب السافانا الأفريقية الجاف",
    excerpt:
      "القصة أن أبراج النمل الأبيض مداخن «تبريد ذاتي» سلبي ألهمت مباني من هراري إلى هارفارد. القياسات الحقيقية للجريان وثاني أكسيد الكربون ترسم صورة أغنى وأكثر نزاعًا — والحقيقة أكثر تشويقًا من الأسطورة.",
    seoTitle: "هل تبرد أبراج النمل الأبيض نفسها فعلًا؟",
    seoDescription:
      "الادعاء الكلاسيكي أن أبراج النمل الأبيض مداخن تبريد سلبية تُبرّد نفسها. قياسات الجريان وثاني أكسيد الكربون ترسم صورة أعقد وأكثر نزاعًا. العلم موضح.",
    ogTitle: "برج النمل الأبيض الذي «يبرّد نفسه» تحت الاختبار",
    ogDescription:
      "قصة المداخن السلبية التي ألهمت مباني حقيقية — ثم عقدتها القياسات. ماذا تفعل أبراج النمل الأبيض فعلًا.",
    keywords: ["تكييف هواء أبراج النمل الأبيض", "هل تبرد أبراج النمل الأبيض نفسها", "علم تهوية أبراج النمل الأبيض", "ثاني أكسيد الكربون أبراج النمل الأبيض", "مركز إيستغيت تبريد النمل الأبيض"],
    keyTakeaways: [
      "يمكن لأبراج Macrotermes أن تعلو أمتارًا فوق عش تحت الأرض يجمع المستعمرة بحدائق الفطر — كتلة حية دافئة يجب أن تبادل الغازات لتنجو.",
      "قصة «التيرموسيفون» الكلاسيكية — استقلاب العش يقود حلقة حمل حراري نظيفة عبر المدخنة والحواف — فشلت إلى حد كبير في الاختبارات الميدانية المباشرة.",
      "الحركة المقاسة متعددة: دوران نهاري مدفوع بالشمس في الأبراج المغلقة، وتدفق تدفعه الريح عبر الفتحات المكشوفة، وتبادل منتشر عبر الجدران المسامية، وتسرب عبر التربة المحيطة.",
      "رسم تراكيز ثاني أكسيد الكربون في كينيا وجد أن الأبراج المفتوحة ذات المداخن تحمل غازًا أقل من المغلقة — وأن الأكبر ليس أفضلها تهوية، ما يقوّض النموذج البسيط.",
      "داخل العش مستقر فعلًا — أبراج السافانا الكبيرة تبقى قرب 30 درجة مئوية بتقلبات دون درجتين — فالتنظيم حقيقي وإن كانت الحلقة الأنيقة مبسطة.",
      "مركز إيستغيت في هراري يعمل، لكنه ليس نسخة سلبية من برج: الإلهام حقيقي والاستعارة أوسع من الأسطورة.",
    ],
    faq: [
      {
        question: "هل أبراج النمل الأبيض «مكيفات هواء» ذاتية فعلًا؟",
        answer:
          "داخل العش مستقر فعلًا — أبراج السافانا الكبيرة قد تحافظ على نحو 30 درجة مئوية طوال العام بتقلبات دون درجتين، حتى حين تتأرجح حرارة الخارج أكثر بكثير. لكن القياسات الميدانية تظهر أن التهوية خلف هذا الاستقرار ليست حلقة سلبية أنيقة واحدة: بل دوران يومي مدفوع بالشمس في الأبراج المغلقة، وريح عبر الفتحات المكشوفة، وانتشار عبر الجدران المسامية، وقسط من التبادل عبر التربة المحيطة.",
      },
      {
        question: "ما كان الادعاء الأصلي «بتكييف النمل الأبيض»؟",
        answer:
          "اقترحه عالم الحشرات السويسري مارتن لوشير في خمسينيات القرن الماضي: حرارة الاستقلاب في العش تدفّئ هواءً غنيًا بثاني أكسيد الكربون، فيرتفع عبر عمود مركزي، ويبرد في قنوات تحت سطح البرج ثم يهبط عائدًا، بينما تتسرب الغازات عبر الجدار المسامي. وقد أُعيدت هذه القصة في الكتب لعقود، وألهمت نموذج التهوية السلبية في مركز إيستغيت بمدينة هراري.",
      },
      {
        question: "لماذا قلبت القياسات القصة؟",
        answer:
          "لأن الحلقة الأنيقة لم تُقاس أصلًا. وجدت كوروب ولينزينماير أن التيرموسيفون يؤدي دورًا ثانويًا فقط عند Macrotermes bellicosus، إذ تقود الشمس تبادل النهار؛ ووجدت تجارب تيرنر بالغاز المتتبَّع حركة هواء مدًّا وجزرًا تدفعها الريح؛ وأظهرت مسابر الجريان المباشر لعمل كينغ وأوكو والمهيديفان أن التيار ينعكس يوميًا مع الشمس — فالبرج «يتنفس» نحو مرة في اليوم لا يسحب دفعة ثابتة.",
      },
      {
        question: "هل يعمل مركز إيستغيت «مثل برج النمل الأبيض» فعلًا؟",
        answer:
          "إنه يعمل — ففي مناخ هراري تؤدي الجدران الكثيفة التي تخزّن الحرارة وغسل الهواء الليلي والتظليل عملًا حقيقيًا. لكن المبنى يستخدم مراوح أيضًا، وقصة «المنقول من النمل الأبيض» تبسيط. الدرس الباقي عام: غلاف سميك كثيف ثقيل الكتلة مع إيقاع الشمس والهواء الليلي اليومي يستطيع أن ينعّم تأرجحات حرارة كبيرة بطاقة يسيرة جدًا.",
      },
    ],
    markdown: `في العشب الجاف للسافانا الأفريقية، تعلو أبراج النمل الأبيض الفطرية من جنس Macrotermes كأنها مبانٍ طينية صغيرة: مترًا أو مترين، وبعضها أطول، وبعضها على هيئة كاتدرائيات بالية، وأخرى أبراج أنيقة محزّزة كالناي. وقد حملت هذه الأبراج لعقود فكرة واحدة شهيرة — أنها مداخن تبرّد نفسها بنفسها، وهي أنيقة إلى حد أن المعماريين يُروى أنهم نقلوها إلى مبنى يعمل فعلًا في هراري. الفكرة ليست خاطئة كلها؛ لكنها مبسطة على نحو كشفت عنه القياسات لاحقًا، وقصة ذلك التصحيح لا تقل تشويقًا عن الأبراج نفسها.

## البرج فوق عشّ يتنفس {#icon}

البرج منحوتة من تربة ولعاب ومواد نباتية ممضوغة، وتهمّ بنيته لأن ما يعيش تحته هو ما يصنع قيمته. يقوم البرج فوق مجمع غرف تحت الأرض، وفي أعمق أجزائها يقع العش: دهاليز الحضانة، والغرفة الملكية حيث تعيش الملكة والملك، وحدائق الفطر حيث يزرع العمال فطر Termitomyces على العشب والخشب المقطوع. الشراكة تبادل منفعة — الفطر يهضم السليلوز الذي لا يستطيع النمل هضمه — وكل شيء في ذلك المجمع يتنفس. وقد وُصف مجتمع المستعمرة وحدائقها معًا بأنه كتلة حية دافئة بحاجة إلى أكسجين بقدر حيوان كبير؛ قدر أحد التقديرات الكلاسيكية مستعمرةً من نحو مليوني نملة بعشرين كيلوغرامًا تقريبًا، تحتاج إلى نحو 240 لترًا من الأكسجين يوميًا. فمن دون وسيلة لتبادل الغازات لتراكم ثاني أكسيد الكربون وهبط الأكسجين. وهذا التبادل هو ما يصنع البرج من أجله، وهو يتم بآلات قليلة بشكل لافت: لا مراوح ولا مضخات، بل في الغالب شكلٌ وشمسٌ وريحٌ وجدران.

## الادعاء الكلاسيكي: مدخنة تبرّد نفسها {#classic}

التفسير الشهير جاء من عالم الحشرات السويسري مارتن لوشير في خمسينيات القرن الماضي، فاقترح ما عُرف لاحقًا بنموذج «التيرموسيفون» (المضخة الحرارية الطبيعية). حرارة الاستقلاب من العش تدفّئ هواءً غنيًا بثاني أكسيد الكربون؛ فيرتفع الهواء عبر عمود مركزي، وينتقل على طول قنوات تجري تحت سطح البرج مباشرة، ويبرد عند الجدار الخارجي، ثم يهبط عائدًا نحو العش؛ وتتسرب غازات التنفس عبر الجدار المسامي بينما يُسحب هواء نقي. هواء ساخن يخرج وهواء بارد يدخل، مدفوعين لا بشيء سوى الحرارة والهندسة — حلقة سلبية بلا أجزاء متحركة. أُعيدت هذه القصة في الكتب والأفلام الوثائقية لأجيال، وفي منتصف التسعينيات بنى المعماري الزيمبابوي مايك بيرس، بالتعاون مع مكتب «أروب» الهندسي، مركز إيستغيت في هراري جزئيًا على الفكرة: مداخن عالية، وجدران كثيفة تخزّن الحرارة، وهواء ليلي يغسل المبنى. إيستغيت يعمل. أما البيولوجيا التي كانت وراء إلهامه فقد تبين أنها أعقد بكثير من الرسم المعلق على جدار المكتب.

## القياسات التي عقدت القصة {#measurements}

حين اختبر الباحثون الحلقة أخيرًا اختبارًا مباشرًا، فشلت إلى حد كبير. عملت يوديث كوروب وكارل لينزينماير على الأبراج الكاتدرائية لـ Macrotermes bellicosus في سافانا ساحل العاج وخلصا إلى أن التيرموسيفون يؤدي دورًا ثانويًا فقط: ففي النهار تكون الشمس هي التي تسخّن حواف البرج — لا استقلاب العش نفسه — وهي التي تقود معظم تبادل الهواء، ولا يظهر تيار صاعد ضعيف إلا في الليل. وبلغ سكوت تيرنر نتيجة مختلفة بالنسبة لأبراج Macrotermes michaelseni المغلقة في ناميبيا، حيث أظهرت تجارب غازٍ متتبَّع أن الهواء يتحرك مدًّا وجزرًا — يتموج داخلاً وخارجًا مع عواصف الريح وسكناتها — وجادل بأن فروق الكثافة الحادة بما يكفي لقيادة تيار حمل حراري ثابت نادرة. ثم في العقد 2010، صنع هنتر كينغ وسام أوكو ولام. المهيديفان أدواتٍ قاست التيارات داخل الأبراج مباشرة فلم يجدوا لا مسودة مدخنة ثابتة ولا نظامًا تدفعه الريح وحدها: ينعكس التيار صباحًا ومساءً، مدفوعًا بالشمس التي تسخّن جلد البرج، فيتنفس البرج نحو مرة واحدة في اليوم. وعملٌ لاحق على الأبراج الأفريقية وجد دورانًا يوميًا مشابهًا مدفوعًا بالشمس، مع توزع ثاني أكسيد الكربون بانتظام نسبي في العش. لا يعني هذا أن الأبراج لا تبادل الغازات؛ بل يعني أن الحلقة الواحدة الأنيقة التي رسمتها الكتب كانت رسمًا تفاؤليًا، لا قياسًا.

## ثاني أكسيد الكربون يروي بقية القصة {#co2}

أحدث التصحيحات حدةً جاءت من رسم تركيز الغاز نفسه. فثاني أكسيد الكربون الداخلي مرتفع فعلًا — نسبة مئوية قليلة في الأبراج المغلقة الكبيرة، أي نحو مئة ضعف المستوى الجوي البالغ نحو 0.04% — فتبادل الهواء إذن لا يُبقي العش قريبًا من الهواء المحيط. وفي 2023 قام فريق بأخذ عينات من ثلاثين برجًا من أبراج Macrotermes في جنوب كينيا عبر فصول مختلفة فوجد أن الصورة تعتمد على البنية والطقس معًا: أبراجٌ بفتحات مكشوفة للريح حملت ثاني أكسيد كربون أقل من أبراج مغلقة بجدران مسامية؛ ولم يكن ثاني أكسيد الكربون ينخفض كلما كبرت الأبراج؛ وكان الفصل مؤثرًا بقدر الحجم على الأقل؛ وحصة ملموسة من الغاز المتنفس غادرت العش لا عبر البرج إطلاقًا، بل جانبيًا عبر التربة المحيطة. النمط يقول إن تبادل الغازات حقيقي لكنه موزَّع — يعتمد على الريح حيث توجد المداخن، وعلى دوران مدفوع بالشمس وجدران ناضحة في غير ذلك، وعلى نفاذية التربة في كل الاتجاهات، وعلى نشاط المستعمرة نفسها. هذا نظام مضبوط، لكنه ليس ذاك الذي في الأسطورة.

## ما الذي يصمد أمام التصحيحات {#standing}

لا تزال ادعاءات قليلة قائمة. فداخل العش مستقر فعلًا: في أبراج السافانا الكبيرة تبقى حرارة العش قرب 30 درجة مئوية طوال العام بتقلبات دون درجتين، حتى حين تتأرجح حرارة الهواء الخارجي 30 درجة أو أكثر بين النهار والليل وبين الفصول. والمستعمرة وحديقة فطرها تعيشان وتزدهران في ثاني أكسيد كربون قد يكون غير مريح للناس، ما يعني أن التبادل كافٍ على مر الزمن وإن لم يكن ثابتًا أو مرتبًا. والنمل الأبيض ليس ساكنًا سلبيًا في بناية ثابتة: فهو يثخّن الجدران، ويعيد بناء الحواف، ويسد الثغرات، ويعدّل البنية حين تتغير الظروف — تشكيل نشط أظهرته الأعمال اللاحقة أنه لا يقل أهمية عن أي فيزياء سلبية. الاستنتاج المقاس تعددٌ لا أناقةٌ: دوران نهاري مدفوع بالشمس في الأبراج المغلقة، وريح عبر الفتحات المكشوفة، وانتشار عبر الجدران المسامية، وتسرب عبر التربة، ومستعمرة حيوانية تواصل إعادة ضبط الآلة.

## المبنى، وما يعلّمه البرج فعلًا {#building}

يستحق مركز إيستغيت سمعته بوصفه مبنىً ذكيًا في الطاقة: ففي مناخ هراري، تؤدي الجدران الكثيفة الثقيلة وغسل الهواء الليلي والتظليل الدقيق عملًا حقيقيًا. لكن التقارير الأمينة تلاحظ أنه يستخدم مراوح أيضًا، وأن قصة «المنقول من النمل الأبيض» فضفاضة أكثر من الأسطورة. فالدرس الذي يصمد أمام التدقيق ليس «ابنِ مدخنة كالبرج»، بل المبدأ العام: غلاف سميك كثيف نافذ — مع إيقاع الشمس والهواء الليلي اليومي — يستطيع أن ينعّم تأرجحات حرارة هائلة بطاقة يسيرة جدًا. وهذا المبدأ حقيقي، وقد ألهمته أبراج النمل الأبيض فعلًا. الأبراج تنظم عالمها، وهي ليست آلات تبريد بالمعنى البسيط، والحقيقة — آليات متعددة، بعضها سلبي وبعضها مستعمرة تضبط بيتها بنشاط — أكثر تشويقًا من الأيقونة التي كانت.`,
  },
};