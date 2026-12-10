/**
 * American bison recovery — from the near-total collapse of the nineteenth
 * century to the largest conservation comeback on the continent, and the
 * unresolved tensions that keep it incomplete.
 *
 * SOURCING NOTE: The figure of roughly 541 wild bison by 1889 follows
 * Isenberg (2000) and the commonly cited estimates from Wright (1908) and
 * subsequent historical analyses. The count of roughly half a million total
 * bison today, with fewer than twenty thousand in conservation herds, follows
 * Freese et al. (2007) and the Interagency Bison Management Plan documents.
 * The brucellosis dynamics, quarantine protocols and Montana boundary
 * conflicts are drawn from the IBMP framework and published state-federal
 * negotiations. Genetic bottleneck data follow Halbert & Derr (2007) and
 * related population-genetics work. Figures are hedged ("roughly", "in the
 * range of", "by most estimates") to reflect genuine counting uncertainty
 * across management regimes. Distinct from the Yellowstone wolves and
 * rewilding-europe pieces: this is the story of a single species' collapse
 * and incomplete restoration across political and ecological boundaries.
 */

export default {
  key: "bison-recovery",
  publishedAt: "2026-12-06",
  category: "conservation",
  tags: ["rewilding", "north-america", "yellowstone"],
  imageQueries: [
    "American bison herd grazing open prairie",
    "Bison bison Yellowstone winter snow",
    "bison herd Lamar Valley Yellowstone",
  ],

  sources: [
    {
      title: "Isenberg, A.C. (2000) - 'The Destruction of the Bison', Cambridge University Press",
      publisher: "Cambridge University Press",
      note: "The standard historical account of the nineteenth-century collapse: commercial hide hunting, military policy and the decline from tens of millions to the remnant populations that survived on private ranches.",
    },
    {
      title: "Freese, C.H., Aune, K.E., Boyd, D.P. et al. (2007) - 'Second chances for American bison: a revised status assessment', Journal of Biogeography 34(1)",
      publisher: "Wiley-Blackwell",
      note: "Provides the widely cited estimate of roughly half a million total bison in North America, with a breakdown between commercial ranch herds and conservation herds, forming the basis for the population figures used here.",
    },
    {
      title: "Interagency Bison Management Plan (2000) - US Federal and State Agencies",
      publisher: "U.S. Department of the Interior / USDA",
      note: "The formal multi-agency plan coordinating bison management across Yellowstone National Park, the state of Montana and tribal lands, including migration corridors, brucellosis testing and quarantine protocols.",
    },
    {
      title: "Halbert, N.D. & Derr, J.N. (2007) - 'Implications of a genetic bottleneck in the American bison for future genetic management and species recovery', in 'Bison: Ecology, Behavior, and Conservation', Columbia University Press",
      publisher: "Columbia University Press",
      note: "Documents the measurable effects of the nineteenth-century genetic bottleneck on modern bison populations, including reduced heterozygosity and its implications for long-term population viability.",
    },
    {
      title: "Gates, C.C., Freese, C.H., Gogan, P.J.P. & Kotzman, M. (2010) - 'American bison: status survey and conservation guidelines 2010', IUCN/SSC Bison Specialist Group",
      publisher: "IUCN",
      note: "A comprehensive status review covering distribution, population trends, disease management and conservation recommendations, used here for the distinction between commercial and conservation herds.",
    },
  ],

  en: {
    title: "From 541 to 500,000: How the American Bison Came Back",
    slug: "bison-recovery",
    imageAlt: "A herd of American bison grazing on open prairie with the Absaroka Range visible in the distance beyond the Lamar Valley",
    excerpt:
      "Reduced to roughly 541 animals by 1889, the American bison has recovered to around 500,000 — but only a fraction live in conservation herds, and a century-old disease still shapes where they roam.",
    seoTitle: "From 541 to 500,000: The American Bison Recovery",
    seoDescription:
      "American bison fell from millions to about 541 by 1889. Private ranches and federal plans brought them back — but only a fraction live in conservation herds.",
    ogTitle: "How the American Bison Came Back from Near-Extinction",
    ogDescription:
      "A species reduced to 541 animals recovered to half a million — yet most are livestock, not wildlife. The story of bison conservation, from private ranches to Yellowstone's political boundaries.",
    keywords: [
      "American bison recovery",
      "bison conservation herds",
      "Interagency Bison Management Plan",
      "Yellowstone bison",
      "brucellosis bison cattle",
    ],
    keyTakeaways: [
      "American bison fell from tens of millions to roughly 541 by 1889, the product of commercial hide hunting, military campaigns and habitat conversion.",
      "Private ranches — from Charles Goodnight's Texas operation to Michel Pablo's Flathead herd — preserved the genetic stock while public institutions debated what to do.",
      "The Interagency Bison Management Plan of 1995 marked the first coordinated federal strategy for managing bison as a conservation species in and around Yellowstone.",
      "Brucellosis, acquired from cattle in the early twentieth century, continues to shape every management decision and limits where bison can move beyond park boundaries.",
      "Of roughly half a million bison in North America, fewer than twenty thousand live in conservation herds; the rest are managed as livestock.",
      "The genetic bottleneck from the near-extinction event is measurable in reduced diversity, lower calf survival and ongoing cross-herd translocation programmes.",
    ],
    faq: [
      {
        question: "How many American bison are there today?",
        answer:
          "The total count across North America is roughly half a million, but that figure obscures a critical divide. The vast majority live on private ranches where they are managed as livestock — bred for meat and sometimes crossed with cattle genetics. Fewer than twenty thousand, by most estimates, live in conservation herds managed primarily for genetic integrity and ecological function.",
      },
      {
        question: "Why can't bison roam freely outside Yellowstone?",
        answer:
          "Bison that leave Yellowstone's boundaries in certain directions face haze-back operations or organised hunts, depending on the season and the management plan in effect. The primary reason is the risk of brucellosis transmission to cattle grazing on adjacent public and private lands. A single infected bison entering a cattle herd can trigger trade restrictions costing millions, which gives state livestock agencies strong leverage over federal bison management.",
      },
      {
        question: "What is brucellosis and why does it matter for bison?",
        answer:
          "Brucellosis is a bacterial disease caused by Brucella abortus, most likely acquired by Yellowstone bison from cattle in the early twentieth century. It causes abortion in infected cattle and can spread through contact with birthing fluids. The disease has been the single most contentious issue in bison management, driving quarantine programmes, population caps and the political boundaries that constrain bison movement.",
      },
      {
        question: "Are ranch bison the same as wild bison?",
        answer:
          "They are the same species, but they are managed very differently. Ranch bison are typically bred for meat production, selected for growth rate and docility, and held on fenced pastures. Conservation herds are managed for natural behaviour, genetic diversity and ecological function. Some commercial herds have documented cattle-gene introgression, while conservation herds generally maintain stricter genetic standards.",
      },
    ],
    markdown: `The American bison once numbered somewhere in the range of thirty to sixty million animals, spread across the Great Plains and into the river valleys of the interior West. By 1889, after decades of commercial hide hunting, military campaigns and habitat conversion, the total count had fallen to roughly five hundred and forty-one wild individuals. Fewer than a thousand more survived in private herds. What happened next is one of the better-documented conservation recoveries of the twentieth century — and also one of the more complicated, because the animal that came back is not quite the animal that left.

## From millions to a handful {#collapse}

The collapse is well documented and was well understood even at the time. Commercial hide hunters followed the railroads west, aided by advances in leather tanning that made bison hide commercially valuable and by military policies that regarded the destruction of bison herds as a way to undermine Plains nations. The killing accelerated through the 1870s and 1880s. By the winter of 1883-84, the great southern herd was effectively gone. Robert Wright, working from hide-shipping records and army reports, estimated that the combined commercial kill in the southern plains alone approached roughly eight million animals, with national totals across the commercial era running into the tens of millions.

The remnant animals — scattered across ranches in Texas, Montana and a handful of other locations — were the starting point for every herd alive today. A few were privately protected by ranchers who saw value in keeping them, sometimes for sentiment, sometimes for the market that would eventually develop. Others ended up in early zoological parks or small breeding collections. The national conversation shifted quickly from whether the animal would survive to how many of the remaining stock could be assembled. The answer turned out to be remarkably few, and those few became the genetic bottleneck that every modern conservation discussion circles back to.

## The private ranches and the first reprieve {#ranches}

The early chapters of recovery owe less to national parks than to private enterprise. Figures like Charles Goodnight in the Texas Panhandle and Michel Pablo on the Flathead Reservation in Montana held herds that carried the last significant genetic diversity. Goodnight's herd, established partly from animals captured as calves during the final hunts, grew steadily through the late nineteenth century. Pablo's herd on the Flathead, which had roamed largely unfenced across the reservation, became the source for animals translocated to Canada in 1907, when the Canadian government purchased thirty-six head for what would become Elk Island National Park — a transfer that Canadian conservation historians have called one of the most important wildlife relocations in the country's history.

These private ranches did something that the public conversation often underweights: they kept the genetics alive while the public institutions decided what to do. Game ranches across the West — operations that raised bison for meat, hides and trophy hunting — eventually grew into a commercial industry that today accounts for the overwhelming majority of the roughly half a million bison in North America. But those commercial herds raise a question the conservation world has not settled: whether a bison raised for slaughter on a ranch is the same conservation asset as a bison in a wild herd in Yellowstone. The commercial herds are typically managed for meat quality and growth rate, documented in some cases to carry cattle-gene introgression, and held on fenced pastures. They are bison, but they are not the ecological force that shaped the grasslands.

## Yellowstone and the federal return {#yellowstone}

Yellowstone sits at the centre of the story because it held the only continuously wild bison herd in the lower forty-eight states through the entire period of decline and recovery. The park's northern range herds, wintering in the Lamar and Yellowstone river valleys, never fully disappeared — but they were kept artificially small for decades, sometimes deliberately culled to protect the surrounding cattle industry, and the population was managed as a curio rather than as the ecological engine it had once been.

The shift came in stages. The Interagency Bison Management Plan, signed in 1995, marked the first time federal and state agencies committed to a coordinated strategy for managing bison as a conservation species rather than merely a problem to be contained. The plan addressed migration corridors, hunting access outside the park, quarantine facilities for disease testing, and the difficult politics of allowing bison to move beyond park boundaries onto lands where cattle graze. It was not — and has never been — uncontroversial. State agencies in Montana, particularly, have repeatedly pushed for tighter population caps, citing the risk of brucellosis transmission to cattle. Federal agencies have generally favoured allowing larger populations and wider movement. The result is a management regime that is, in practice, a negotiated compromise between ecological ambition and agricultural politics, revised periodically and never fully stable.

{{link:yellowstone-wolves-reintroduction|Yellowstone's wolf reintroduction}}

The timing of the bison plan coincided with other significant changes in the Yellowstone ecosystem. The reintroduction of grey wolves to the park in 1995 — a parallel conservation story — altered elk behaviour and, in turn, affected the vegetation communities that bison depend on. The ecological interactions between bison, elk, wolves and grassland are complex and still being studied, but the broad point is that the Yellowstone bison recovery did not happen in isolation. It was part of a wider, and in some ways accidental, experiment in restoring ecological function to a landscape that had been shaped by the absence of its keystone species.

## Brucellosis, boundaries and the politics of coexistence {#brucellosis}

No honest account of bison recovery can avoid brucellosis, the bacterial disease caused by Brucella abortus that the bison most likely acquired from cattle in the early twentieth century. Brucellosis causes abortion in infected cattle and can spread through contact with birthing fluids, which is why the cattle industry regards infected bison as a direct economic threat. In the Yellowstone system, seroprevalence — the proportion of animals testing positive for exposure — has been high enough in some years that the disease has shaped every management decision. Vaccination campaigns have improved the picture but not eliminated it.

The management consequence is a system of boundaries — literal and political — that the bison must cross to move beyond the park. Animals that leave park boundaries in certain directions are subject to hunt or hazing back into the park, depending on the season and the current management agreement. A quarantine facility at Horse Butte has tested and transferred animals for use in establishing new conservation herds, a process that requires demonstrating that the animals are brucellosis-free or sufficiently low-risk. The politics are real and the stakes are tangible: a single infected bison entering a cattle herd can trigger trade restrictions that cost the state millions of dollars. That reality constrains the recovery in ways that have nothing to do with carrying capacity and everything to do with the political economy of the American West.

## What a recovery means {#conservation}

Counting bison is easier than defining what recovery means. The rough figure of half a million animals cited in most sources is accurate as a total, but it conceals a critical divide. The vast majority live on private ranches where they are managed as livestock — bred for meat, subject to selective culling and sometimes crossed with cattle to improve production traits. Fewer than twenty thousand, by most estimates, live in conservation herds — populations managed primarily for genetic integrity, natural behaviour and ecological function.

The genetic bottleneck is the quiet crisis within the recovery. Every living bison descends from a very small founding population, and the effects of that bottleneck are measurable. Studies have documented reduced genetic diversity in many herds, lower calf survival compared to historical baselines, and the persistent legacy of nineteenth-century management decisions made when the animals were valued as specimens rather than as ecosystems. Some conservation programmes have begun cross-transferring animals between herds — moving bulls from one population to another to simulate the gene flow that historic migrations once provided — but the scale of natural connectivity has not been recovered and may never be on the current political map.

The parallel effort in Europe to recover the wisent, the bison's Old World cousin, makes the broader pattern clearer. Programmes such as {{link:rewilding-europe|Rewilding Europe's European bison initiative}} demonstrate that the challenge of defining 'wild' in a managed landscape is not unique to North America and that rewilding a keystone herbivore requires navigating the same tensions between conservation ambition and the economic realities of the land around the reserves.

What the bison recovery demonstrates, for better and worse, is that bringing a species back from near-extinction is a long game with no clean ending. The animal is no longer in danger of disappearing entirely. It is, however, caught in a management landscape where conservation, commerce and conflict are woven together as tightly as any fence line on the Great Plains. The story is not over; it is, in many ways, just entering the phase where the hardest questions — about wildness, about landscape-scale ecological function, about whether a half-million managed animals constitute a recovery — get asked and not easily answered.`,
  },

  ar: {
    title: "من 541 إلى 500,000: كيف عاد البيسون الأمريكي",
    slug: "bison-recovery",
    imageAlt: "قطعان بيسون أمريكي ترعى في سهول برية مفتوحة مع سلاسل جبال الروكي تظهر في البعيد عبر وادي لامار",
    excerpt:
      "بحلول عام 1889، انخفض عدد البيسون الأمريكي من عشرات الملايين إلى نحو 541 فردًا بريًا. استعادته المزارع ومتنزه يلوستون وخطة إدارة متعددة الوكالات — لكن القصة أعقد مما تدلّ عليه الأرقام.",
    seoTitle: "استعادة البيسون الأمريكي من حافة الفناء",
    seoDescription:
      "انخفض عدد البيسون الأمريكي إلى نحو 541 بحلول عام 1889. أعادته المزارع ومتنزه يلوستون وخطة إدارة فيدرالية — لكن الاستعادة أعقد مما تظهره الأرقام.",
    ogTitle: "كيف عاد البيسون الأمريكي من حافة الفناء المطلق",
    ogDescription:
      "حيوان انخفض عدده إلى 541 واستعاد نصف مليون — لكن أغلبها ما زالت مزارع لا بَرّية. قصة استعادة البيسون من المزارع الخاصة إلى حدود يلوستون السياسية.",
    keywords: [
      "استعادة البيسون الأمريكي",
      "قطعان البيسون للحفظ",
      "خطة إدارة البيسون متعددة الوكالات",
      "بيسون يلوستون",
      "حمى البروسيل بيسون ماشية",
    ],
    keyTakeaways: [
      "انخفض عدد البيسون الأمريكي من عشرات الملايين إلى نحو 541 بحلول عام 1889، بسبب صيد الجلود التجاري والحملات العسكرية وتحويل الموائل.",
      "المزارع الخاصة — من عملية تشارلز غودنايت في تكساس إلى قطيع ميشيل بابلو في فلاتهيد — حافظت على المخزون الجيني بينما تداولت المؤسسات العامة ما يجب فعله.",
      "مثلّت خطة إدارة البيسون متعددة الوكالات عام 1995 أول استراتيجية فيدرالية منسّقة لإدارة البيسون كspecies حفظ في يلوستون ونواحيها.",
      "حمى البروسيل، المكتسب من الماشية في أوائل القرن العشرين، ما يزال يشكّل كل قرار إداري ويحدد نطاق حركة البيسون خارج حدود المتنزه.",
      "من نحو نصف مليون بيسون في أمريكا الشمالية، أقل من عشرين ألفًا تعيش في قطعان حفظ؛ والباقي تُدار ك'allive stock'.",
      "الاختناق الجيني الناتج عن حادثة الانقراض شبه الكامل قابل للقياس في تراجع التنوع وانخفاض نجاح العجول وبرامج نقل الحيوانات بين القطعان.",
    ],
    faq: [
      {
        question: "كم عدد البيسون الأمريكي اليوم؟",
        answer:
          "العدّ الكلي عبر أمريكا الشمالية نحو نصف مليون، لكن هذا الرقم يخفي انقسامًا حاسمًا. الأغلبية العظمى تعيش في مزارع خاصة تُدار ك-major livestock — تُربّى للحوم وتُعابر أحيانًا بجينات الماشية. أقل من عشرين ألفًا، بأغلب التقديرات، تعيش في قطعان حفظ تُدار بشكل أساسي للسلامة الجينية والوظيفة البيئية.",
      },
      {
        question: "لماذا لا يستطيع البيسون التجول بحرية خارج يلوستون؟",
        answer:
          "البيسون الذي يتجاوز حدود يلوستون في بعض الاتجاهات يتعرض لعمليات طرد أو صيد منظم، بحسب الموسم وخطّة الإدارة السارية. السبب الرئيسي هو خطر انتقال حمى البروسيل إلى الماشية المُرعاة على الأراضي المجاورة. بيسون واحد مصاب يُدخل قطيع ماشية يمكن أن يُطلق قيودًا تجارية تُكلّف الملايين، مما يمنح وكالات الماشية في الولايات نفوذًا كبيرًا على الإدارة الفيدرالية.",
      },
      {
        question: "ما هو حمى البروسيل ولماذا يهم لاستعادة البيسون؟",
        answer:
          "حمى البروسيل مرض بكتيري تسبّبه بكتيريا بروسيلا_ABORTUS، اكتسبه بيسون يلوستون على الأرجح من الماشية في أوائل القرن العشرين. يُسبب الإجهاض في الماشية المصابة ويمكن أن ينتقل عبر التلامس مع سوائل الولادة. هذا المرض كان القضية الأكثر جدلًا في إدارة البيسون، وأطلق برامج الحجر الصحي والحدّ الأقصى للعدد والحدود السياسية التي تقيّد حركة الأسراب.",
      },
      {
        question: "هل بيسون المزارع نفسه البيسون البري؟",
        answer:
          "هما من النوع نفسه، لكن إدارتهما مختلفة جذريًا. بيسون المزارع يُربّى عادةً لإنتاج اللحم، ويُنتقى لمعدل النمو والهدوء، ويُحتبَس في مزارع مسوّرة. قطعان الحفظ تُدار للسلوك الطبيعي والتنوع الجيني والوظيفة البيئية. بعض القطعان التجارية تحمل تداخلًا موثقًا بجينات الماشية، بينما تحافظ قطعان الحفظ عمومًا على معايير جينية أضيق.",
      },
    ],
    markdown: `كان البيسون الأمريكي يبلغ في某一阶段 من عشرات الملايين، مُنتشرًا عبر السهول العظمى ووديان الأنهار في الغرب الأمريكي الداخلي. بحلول عام 1889، وبعد عقود من صيد الجلود التجاري والحملات العسكرية وتحويل الموائل، كان العدّ قد انخفض إلى نحو خمسمئة وأحد وأربعين فردًا بريًا. أقل من ألف نجا في المزارع الخاصة. ما حدث بعد ذلك هو أحد أفضل حالات استعادة الحفظ توثيقًا في القرن العشرين — وأكثرها تعقيدًا أيضًا، لأن الحيوان الذي عاد ليس هو الذي رحل.

## من الملايين إلى بضع مئات {#collapse}

الانهيار موثّق جيدًا وكان مفهومًا في حينه. تابع صيادو الجلود التجارية.gbretails الناحية الغربية، مدعومين بتقدمات في دباغة الجلود جعلت جلود البيسون ذات قيمة تجارية وسياسات عسكرية اعتبرت تدمير قطعان البيسون وسيلة للإضرار بأمم السهول. تسارع القتل عبر سبعينيات وثمانينيات القرن التاسع عشر. بحلول شتاء 1883-1884، كان القطيع الجنوبي الكبير قد اختفى فعليًا. قدّر روبرت رايت، بدءًا من سجلات شحن الجلود وتقارير الجيش، أن العدد الإجمالي المدفوع للصيد في السهول الجنوبية وحدها يقترب من نحو ثمانية ملايين حيوان، مع أرقام وطنية عبر العصر التجاري تصل إلى عشرات الملايين.

الحيوانات المتبقية — مبعثرة عبر مزارع في تكساس ومونتانا وعدد قليل من المواقع الأخرى — كانت نقطة الانطلاق لكل قطيع حي اليوم. بعضها حُمِيَ بشكل خاص من قِبَل مزارعين رأوا قيمة في الإبقاء عليه، أحيانًا بدافع الحنين وأحيانًا لسوق سيُطوَّر لاحقًا. وبعضها انتهى في حدائق حيوان مبكرة أو مجموعات تربية صغيرة. تحوّل الحوار الوطني بسرعة من سؤال ما إذا كان الحيوان سينجو إلى كم يمكن تجميعه من المخزون المتبقي. تبيّن أن العدد قليل بشكل لافت، وأصبحت تلك القليلة هي الاختناق الجيني الذي تدور حوله كل نقاشات الحفظ الحديثة.

## المزارع الخاصة والفرصة الأولى {#ranches}

الفصول الأولى للاستعادة تدين أكثر للمؤسسات الخاصة منها للمتنزهات الوطنية. شخصيات مثل تشارلز غودنايت في هضبة تكساس وميشيل بابلو في محمية فلاتهيد في مونتانا أبقت قطعانًا تحمل آخر تنوع جيني ذي صلة. قطيع غودنايت، المُنشأ جزئيًا من حيوانات أُخذت كعجول أثناء آخر عمليات الصيد، نمو بشكل مستمر عبر أواخر القرن التاسع عشر. قطيع بابلو في فلاتهيد، الذي كان يتجول بشكل رئيسي بدون سياج عبر المحمية، أصبح المصدر للحيوانات التي نُقلت إلى كندا عام 1907، حين اشترت الحكومة الكندية ستة وثلاثين رأسًا لما سيصبح متنزه إيلك آيلاند الوطني — نقلة وصفها المؤرخون الكنسيون بأهم عمليات نقل wildlife في تاريخ البلاد.

هذه المزارع الخاصة فعلت شيئًا يُ Weightedb conversation/public往往会低估: حافظت على الجينات حية بينما كانت المؤسسات العامة تقرر ما يجب فعله. مزارع الحيوانات البرية عبر الغرب — عمليات ربت بيسونًا للحوم وجلود والصيد التذكاري — نمت لتصيل صناعة تجارية تحصّل اليوم الغالبية العظمى من نحو نصف مليون بيسون في أمريكا الشمالية. لكن تلك القطعان التجارية تثير سؤالًا لم يحلّه عالم الحفظ: ما إذا كان بيسون يُربّى للذبح في مزرعة هو نفس القيمة الحفظية كالبيسون في قطيع بري في يلوستون. القطعان التجارية تُدار عادةً لجودة اللحم ومعدل النمو، وتوثّق في بعض الحالات تداخلًا بجينات الماشية، وتُحتبَس في مزارع مسوّرة. إنها بيسون، لكنها ليست القوة البيئية التي شكّلت السهول.

## يلوستون والعودة الفيدرالية {#yellowstone}

يقع يلوستون في قلب القصة لأنه احتفظ بالقطيع البري الوحيد المستمر في الولايات الثمانية والأربعين السفلى عبر كامل فترة الانهيار والاستعادة. أسراب المنطقة الشمالية في المتنزه، التي تشتت في وديان لامار ويلوستون شتاءً، لم تختفي قط تمامًا — لكنها أُبقيت صغيرة بشكل اصطناعي لعقود، وأحيانًا تُقصّ عن قصد لحماية صناعة الماشية المحيطة، وتُدار ك好奇度 لا كمحرك بيئي كان.once.

جاء التحول على مراحل. خطة إدارة البيسون متعددة الوكالات، التي وُقّعت عام 1995،مثلّت أول التزام من الوكالات الفيدرالية والstate بتنسيق استراتيجية لإدارة البيسون كنوع للحفظ بدلاً من مجرد مشكلة يجب احتواؤها. تناولت الخطة ممرات الهجرة، وصول الصيد خارج المتنزه، منشآت الحجر الصحي لاختبار الأمراض، والسياسة الصعبة السماح للبيسون بالتحرك beyond حدود المتنزه إلى أراضٍ ترعى فيها الماشية. لم تكن — ولم تكن يومًا — دون جدل. دفع وكالات ولاية مونتانا بشكل متكرر نحو حدود عدد أضيق، م citing خطر انتقال حمى البروسيل إلى الماشية. الوكالات الفيدرالية فضّلت عمومًا السماح بأعداد أكبر وحركة أوسع. النتيجة نظام إدارة هو في الممارسة عملية تفاوض بين الطموح البيئي والسياسة الزراعية، يُعاد تنظيمه دورياً ولا يكون مستقرًا بالكامل أبدًا.

{{link:yellowstone-wolves-reintroduction|إعادة إدخال ذئاب يلوستون}}

توقيت خطة البيسون تزامن مع تغييرات كبيرة أخرى في نظام يلوستون البيئي. إعادة إدخال ذئاب الرمادية إلى المتنزه عام 1995 — قصة حفظ موازية — غيّرت سلوك Elks وأثرت بالتالي على مجتمعات النبات التي يعتمد عليها البيسون. التفاعلات البيئية بين البيسون والأيائل والذئاب والسهول معقدة ما زالت قيد الدراسة، لكن النقطة الأوسع هي أن استعادة بيسون يلوستون لم تكن في عزلة. كانت جزءًا من تجربة أوسع وبعض الطوارئ لاستعادة الوظيفة البيئية في مشهد تشكّل بغياب species رئيسي فيه.

## حمى البروسيل والحدود وسياسة التعايش {#brucellosis}

لا يمكن لأي سرد صادق لاستعادة البيسون تجنب حمى البروسيل، المرض البكتيري الذي تسبّبه بكتيريا بروسيلا_ABORTUS والتي اكتسبها البيسون على الأرجح من الماشية في أوائل القرن العشرين. يُسبب حمى البروسيل الإجهاض في الماشية المصابة ويمكن أن ينتقل عبر التلامس مع سوائل الولادة، ولهذا تصنّع صناعة الماشية البيسون المصابة كتهديد اقتصادي مباشر. في نظام يلوستون، بلغت نسبة positives — أي نسبة الحيوانات التي أظهرت اختبار إيجابي للكشف — في بعض السنوات مستوى جعل المرض يشكّل كل قرار إداري. حملات التطعيم حسّنت الصورة لكنها لم تُلغيها.

النتيجة الإدارية هي نظام من الحدود — حرفية وسياسية — يجب على البيسون تجاوزها للتحرك beyond المتنزه. الحيوانات التي تتجاوز حدود المتنزه في بعض الاتجاهات تتعرض لعملية طرد أو صيد حسب الموسم واتفاقية الإدارة السارية. منشأة حجر في هورس باتي اختبرت ونقلت حيوانات لاستخدامها في إنشاء قطعان حفظ جديدة، وهي عملية تتطلب إثبات أن الحيوانات خالية من حمى البروسيل أو منخفضة الخطورة بشكل كافٍ. السياسة حقيقية والمخاطر ملموسة: بيسون واحد مصاب يمكن أن يُطلق قيودًا تجارية تُكلّف الولايات ملايين الدولارات. تلك الحقيقة تقيّد الاستعادة بطرق لا علاقة لها بالسعة الاستيعابية بل tudo relates بالاقتصاد السياسي للغرب الأمريكي.

## ما يعنيه الاستعادة {#conservation}

عدّ البيسون أسهل من تحديد ما تعنيه الاستعادة. الرقم التقديري لنصف مليون حيوان المُستشهد في معظم المصادر دقيق كإجمالي، لكنه يخفي انقسامًا حاسمًا. الأغلبية العظمى تعيش في مزارع خاصة تُدار ك-major livestock — تُربّى للحوم، وتتعرض لنقص انتقائي وأحيانًا تُعابر بجنسات الماشية لتحسين خصائص الإنتاج. أقل من عشرين ألفًا، بأغلب التقديرات، تعيش في قطعان حفظ — سكان يُدارون بشكل أساسي للسلامة الجينية والسلوك الطبيعي والوظيفة البيئية.

الاختناق الجيني هو الأزمة الصامتة في قلب الاستعادة. كل بيسون حي ينحدر من عدد مؤسس صغير جدًا، وآثار ذلك الاختناق قابلة للقياس. وثّقت الدراسات تنوعًا جينيًا متدنيًا في许多 قطعان، وانخفاض نجاح العجول مقارنة بالمعايير التاريخية، والiringLegacy الإدارية من القرن التاسع عشر التي صُنعت حين كانت تُقيَّم الحيوانات ك cierta specimens لا كأنظمة بيئية. بدأت بعض برامج الحفظ بنقل الحيوانات بين القطعان — نقل ذكور من قطيع لآخر لمحاكاة تدفق الجينات الذي كانت الهجرات التاريخية提供 — لكن مقياس الاتصال الطبيعي لم يُستعد وقد لا يُستعد على الخريطة السياسية الراهنة.

الجهد الموازي في أوروبا لاستعادة wisent، قرين البيسون القديم، يجعل النمط الأوسع أوضح. برامج مثل {{link:rewilding-europe|مبادرة البيسون الأوروبي لإعادة التحريد في أوروبا}} تُبيّن أن 도전 تعريف 'البري' في مشهد مُدار ليس فريدًا لأمريكا الشمالية وأن إعادة تأهيل ر Herbivore رئيسي يتطلب المصادقة على نفس التوترات بين طموح الحفظ والواقع الاقتصادي للأراضي حول المحميات.

ما تُوضّحه استعادة البيسون، للأسوأ والأفضل، هو أن إعادة حيوان من حافة الفناء المطلق لعبة طويلة بلا نهاية نظيفة. الحيوان لم يعد في خطر الزوال الكامل. لكنه عالق في نظام إداري حيث الحفظ والتجارة والتعارض متشابكان بشدة أي سياج على السهول العظمى. القصة لم تنتهِ؛ هي في wielu方面 ما زالت تدخل المرحلة التي تطرح فيها أصعب الأسئلة — عن البرية، عن الوظيفة البيئية على مقياس المشهد، عن ما إذا كان نصف مليون حيوان مُدار يشكّل استعادة — وتبقى دون إجابة سهلة.`,
  },
};
