/**
 * Polar–grizzly hybrids — "pizzly" / "grolar" bears and the species-boundary
 * question.
 *
 * SOURCING NOTE: strong. The 2006 case (hunter shot, NWT, confirmed by
 * Wildlife Genetics International) is documented in a GNWT press release and
 * contemporary wire coverage. Pongracz et al. (2017, Arctic 70(2)) traced the
 * eight confirmed wild hybrids to a single female polar bear; a 2024 genomic
 * survey across 800+ samples confirmed their rarity. Paetkau et al. (2007)
 * documents grizzly expansion onto Melville Island, and Cahill et al. (2013,
 * PLoS Genetics) the ancient polar-bear introgression in Alexander Archipelago
 * brown bears. The "1991 MacDonald zoo cross" sometimes circulated in briefs
 * could not be verified in the record, so the captive-history section uses the
 * documented 1930s National Zoo crosses, "Gene" (1950) and Osnabrück (2004)
 * instead. Population-affecting figures are qualified with reference to the
 * early-2020s sample screens.
 */

export default {
  key: "polar-grizzly-hybrids",
  publishedAt: "2026-06-10",
  category: "bears",
  tags: ["bear", "arctic", "north-america", "field-research"],
  imageQueries: [
    "polar bear arctic tundra",
    "grizzly bear Ursus arctos horribilis",
    "grizzly polar bear hybrid specimen",
  ],

  sources: [
    { title: "DNA Testing Confirms Polar/Grizzly Bear Hybrid Shot Near Banks Island", publisher: "Government of the Northwest Territories — Department of Environment and Natural Resources", note: "May 2006 release confirming the first genetically verified wild polar–grizzly hybrid, shot near Nelson Head on southern Banks Island." },
    { title: "Pongracz, J.D., Paetkau, D., Branigan, M. & Richardson, E. (2017) — 'Recent hybridization between a polar bear and grizzly bears in the Canadian Arctic', Arctic 70(2)", publisher: "Arctic (Arctic Institute of North America, University of Calgary)", note: "Documents the eight confirmed wild hybrids and traces their descent from a single female polar bear and two male grizzlies." },
    { title: "Paetkau, D., Furze, M., England, J.H. & Doupé, J.P. (2007) — 'Most Northerly Observation of a Grizzly Bear (Ursus arctos) in Canada: Photographic and DNA Evidence from Melville Island, Northwest Territories', Arctic 60(3)", publisher: "Arctic (Arctic Institute of North America)", note: "Photographic and DNA evidence of grizzly presence on Melville Island in 2003–04, documenting northward range expansion into polar bear country." },
    { title: "Cahill, J.A. et al. (2013) — 'Genomic Evidence for Island Population Conversion Resolves Conflicting Theories of Polar Bear Evolution', PLoS Genetics 9(3)", publisher: "PLoS Genetics", note: "Genomic evidence that Alexander Archipelago brown bears carry polar bear mitochondrial DNA — ancient introgression across the same boundary." },
  ],

  en: {
    title: "Pizzly, Grolar, or Neither: The Polar–Grizzly Hybrid Question",
    slug: "polar-grizzly-hybrids",
    imageAlt: "A bear with pale fur, humped shoulders and long claws on Arctic tundra",
    excerpt:
      "In 2006 a hunter shot a bear that looked almost like a polar bear, and DNA showed it was something never verified in the wild before. A handful of hybrids later, the real question is about where species begin and end.",
    seoTitle: "Pizzly Bears: What Polar–Grizzly Hybrids Really Mean",
    seoDescription:
      "The first DNA-confirmed wild polar–grizzly hybrid was shot on Banks Island in 2006. Eight hybrids on, here is what cross-breeding does and does not mean.",
    ogTitle: "Pizzly, Grolar, or Neither: Hybrid Bears and Species Boundaries",
    ogDescription:
      "One bear shot in 2006 became a global headline. Eight hybrids later, the real lesson is about where species end and begin.",
    keywords: ["pizzly bear", "grolar bear", "polar bear grizzly hybrid", "polar grizzly hybridization", "species boundaries climate change", "hybrid bears arctic"],
    keyTakeaways: [
      "The first DNA-confirmed wild polar–grizzly hybrid was shot on Banks Island, Northwest Territories, in April 2006; testing showed a polar bear mother and a grizzly father.",
      "Hybridization capacity was never in doubt — zoos had produced fertile polar–brown bear crosses decades earlier, including a second-generation 'double hybrid' in 1950.",
      "As of the early 2020s only eight wild hybrids are confirmed, all descended from a single female polar bear that mated with two male grizzlies.",
      "Climate-driven range overlap is real but still small: grizzlies ranging north while polar bears spend longer ashore, with contact rare.",
      "Hybrids are neither a new species nor a rescue; a mottled coat is poor camouflage on sea ice, and no amount of interbreeding preserves the ice itself.",
      "Bear species boundaries have long been leaky — introgressed genes appear throughout bear genomes, unlike the dire wolf, which shows no trace of mixing with grey wolves.",
    ],
    faq: [
      {
        question: "Are pizzly or grolar bears real?",
        answer:
          "Yes. The first wild polar–grizzly hybrid was confirmed by DNA testing in 2006, after being shot on Banks Island in Canada's Northwest Territories. As of the early 2020s, eight wild hybrids have been genetically confirmed in total, all descended from a single female polar bear.",
      },
      {
        question: "Is the pizzly bear a new species?",
        answer:
          "No. A species is more than a cross that can occur — it requires a population that reproduces and maintains itself. The documented hybrids are a handful of individuals and their backcrosses, not a self-sustaining lineage. They do not have a formal scientific name.",
      },
      {
        question: "Are these hybrids fertile?",
        answer:
          "Some are. Unlike mules, which are sterile, hybrid bears have produced young both in captivity — including second-generation offspring in 1950 — and in the wild, where the confirmed backcross bears of the late 2000s had a hybrid mother and a grizzly father. Fertility is not uniform across hybrids, however.",
      },
      {
        question: "Does climate change cause pizzly bears?",
        answer:
          "It raises the odds of contact, not the outcome. Retreating sea ice keeps polar bears ashore longer while grizzlies range farther north, so the two species come nearer each other more often. But each mating still requires two scarce events to coincide, and hybridization does not protect polar bears from the loss of the ice itself.",
      },
    ],
    markdown: `In April 2006, a hunter on a licensed polar bear hunt north of the Canadian mainland killed a bear that was almost a polar bear. The coat was creamy white, but the claws were too long, the face too flat, and a hump rose behind the shoulders where a grizzly's does. The DNA test that followed confirmed what the animal's appearance only hinted at: the first genetically verified polar–grizzly hybrid ever documented in the wild.

## The bear that was almost a polar bear {#banks-island-2006}

The animal was shot on 16 April 2006 near Nelson Head, on the southern end of Banks Island in the Northwest Territories, by an American hunter named Jim Martell, guided by Inuvialuit tracker Roger Kuptana of Sachs Harbour.

The party had set out for polar bear. The bear they killed was white, so at first it seemed like an ordinary polar bear. It was not. The claws on its forepaws were long and curved like a grizzly's. Its face was shallower than a polar bear's, its back slightly humped, its eyes ringed with dark fur. Kuptana noticed the details almost immediately. Wildlife officials seized the carcass, and a DNA laboratory in British Columbia — Wildlife Genetics International — delivered the result that made headlines in May 2006: the animal's mother was a polar bear, its father a grizzly.

It was the first time such a hybrid had ever been verified in the wild. Journalists split the portmanteau in two directions — "pizzly" and "grolar" — and Canadian wildlife authorities floated a one-word option rooted in Inuktitut: nanulak. The bear also forced a legal question. The hunter had paid for a polar bear licence, grizzly hunting was governed differently, and the animal had been a bit of both.

## Zoos crossed them long before the wild did {#captive-crosses}

The word "hybrid" in the 2006 headlines surprised nobody who knew the zoological record.

Polar bears and brown bears — the grizzly is a North American form of the brown bear — had been crossed in captivity decades earlier. During the 1930s at the Smithsonian's National Zoological Park in Washington DC, a male polar bear and a female Alaskan brown bear produced cubs, and those cubs turned out to be capable of breeding. In 1950 the zoological community was presented with "Gene", a second-generation double hybrid, proof that these crosses were not a biological dead end.

More followed elsewhere. At Osnabrück Zoo in Germany in 2004, a female brown bear gave birth to a pair of cubs sired by a male polar bear in an adjacent enclosure — cubs the press took evident pleasure in calling "cappuccino bears". By 2009, some seventeen polar–grizzly crosses were known in captivity.

So the capability was never in question. What nobody had managed to document was whether it happened in the wild, where the two species do not exactly mingle.

## A family tree of one female polar bear {#the-family-tree}

After 2006, more oddly coloured bears were shot or captured in the Canadian Arctic, and in each case DNA had the final word.

In April 2010, an Inuvialuit hunter named David Kuptana shot a bear near Ulukhaktok on Victoria Island that he took for a polar bear. The genetic result was more interesting than that. Its mother had been a first-generation hybrid and its father a grizzly, making it a backcross with roughly a quarter polar ancestry and three-quarters grizzly.

As the records accumulated, a clearer picture emerged. As of the early 2020s, eight wild hybrids have been genetically confirmed in total. Every one of them descends from a single female polar bear. Four are first-generation crosses, and that one female appears to have mated with two different male grizzlies — in one case across two separate years, producing full siblings three years apart. The other four are backcrosses, all from one of those first-generation females.

A 2024 genomic survey screened more than eight hundred sampled bears and found essentially the same short list of hybrids, leading the researchers to a blunt conclusion: in the measured populations, polar–grizzly hybridization is extremely rare.

## Two species moving toward each other {#climate-overlap}

The ecological backstory is the part that genuinely is about climate change.

Grizzlies were historically rare or absent across most of the Arctic islands. A grizzly was killed on Banks Island as far back as 1951. In the early 1990s, bears were seen hunting seals on the sea ice near Melville Island, far from the mainland, and in 2003 and 2004 a geological team obtained photographs and DNA confirmation of grizzly presence on the island. Over the same period, retreating summer sea ice has kept polar bears on land longer, where they hunt less successfully in a habitat that is not theirs.

Put the two trends together and geography does the rest: polar bears spending more time ashore, grizzlies ranging farther north, the two ranges overlapping at edges where they once did not.

None of this makes hybrids inevitable or imminent. Contact is still uncommon, and every mating still requires two bears to coincide in the right place at the right time. What the trend does is raise the odds that occasional crosses keep occurring where they did not before. And a generalist species built for land does not stop being adaptable when it moves north: the grizzly that feeds on berries in the Arctic is, farther south, the same animal whose roadside life is chronicled in the record of {{link:grizzly-399|Grizzly 399}}.

## Where the line between species really is {#species-boundaries}

Here the hybrid stops being a curiosity and becomes a biology lesson.

Polar bears are a recent offshoot of brown bears, having diverged on the order of a few hundred thousand years ago. Across bear species as a whole, genomes show that lineages swapped genes with each other repeatedly over evolutionary time. The brown bears of Alaska's Alexander Archipelago, for instance, carry mitochondrial DNA that is entirely polar in origin, even though the rest of their genome is overwhelmingly brown bear — the signature of one population absorbing genes from another long ago.

This is introgression, the slow exchange of genes across a species boundary, and it is common across the tree of life. Species are not sealed containers. They are more like currents in the same river: distinguishable where you look, while exchanging water all the time.

The contrast is instructive. Grey wolves, coyotes and domestic dogs hybridize readily, yet {{link:dire-wolf|the dire wolf}} shared the Americas with grey wolves for millennia and left no genetic trace of mixing with them. Boundaries vary from one pair of species to the next, and without a look at the genome you cannot reliably predict which species will stay apart and which will blur. A name like *Ursus maritimus* or *Ursus arctos* is a working tool, and it keeps working because the animals remain distinguishable in practice — which, for most purposes, they do.

## What it does — and doesn't — mean {#what-it-means}

The headline version — that climate change is producing a new hybrid "super bear" — is what an actual biologist would call overreach.

There is no evidence that hybrids outcompete either parent. A mottled coat is poor camouflage on sea ice, which is a problem for an animal trying to hunt like a polar bear, and a hybrid that tries to forage like a grizzly is competing against bears that have been doing exactly that for longer. Nor does hybridization rescue either species, which is the claim that matters most. Even if polar bear genes flow into grizzly populations, that does not preserve the sea ice the polar bear depends on. Gene exchange is not habitat.

What the pizzly case genuinely does is stress-test the concept of a species in public, using a real animal instead of a textbook. Two species that we name and regulate differently produced offspring, the offspring were fertile, and the classification still holds — because the classification is a working tool, not a truth about the universe. The bears are not confused about the matter. They never read the names.
`,
  },

  ar: {
    title: "هجين الدب القطبي والدب الرمادي: ما الذي تعنيه حدود النوع فعلًا",
    slug: "polar-grizzly-hybrids",
    imageAlt: "دب بفراء باهت وحدبة على الكتفين ومخالب طويلة في التندرا القطبية",
    excerpt:
      "في 2006 أطلق صياد النار على دب بدا قطبيًا تقريبًا، فأظهر الحمض النووي أنه شيء لم يُثبت قط في البرية من قبل. وبعد حفنة من الهجائن، السؤال الحقيقي يدور حول أين تبدأ الأنواع وتنتهي.",
    seoTitle: "دب البيزلي: حقيقة هجين الدب القطبي والرمادي",
    seoDescription:
      "أُطلق النار على أول هجين بري مؤكد بين الدب القطبي والرمادي في جزيرة بانكس عام 2006. وبعد ثمانية هجائن مؤكدة، إليك ما يعنيه التهجين — وما لا يعنيه.",
    ogTitle: "بيزلي أم غرولار: حدود الأنواع تحت الاختبار",
    ogDescription: "دب أُطلق عليه النار عام 2006 صار خبرًا عالميًا. وبعد ثمانية هجائن، الدرس الحقيقي عن أين تبدأ الأنواع وتنتهي.",
    keywords: ["دب البيزلي", "دب الغرولار", "هجين الدب القطبي والرمادي", "التهجين بين الدببة القطبية", "حدود الأنواع والتغير المناخي", "دببة مهجنة في القطب"],
    keyTakeaways: [
      "أُطلق النار على أول هجين بري مؤكد بين الدب القطبي والرمادي في جزيرة بانكس بالأقاليم الشمالية الغربية في أبريل 2006، وأظهر الفحص أن أمه دبة قطبية وأباه دب رمادي.",
      "لم تكن القدرة على التهجين موضع شك يومًا — فحدائق الحيوان أنجبت هجائن خصبة بين القطبي والبنّي قبل ذلك بعقود، بما فيها هجين مزدوج من الجيل الثاني عام 1950.",
      "بحلول أوائل العشرينيات من القرن الحالي تأكد في البرية ثمانية هجائن فقط، جميعها تنحدر من دبة قطبية واحدة تزاوجت مع ذكرين من الدببة الرمادية.",
      "تداخل المدى بدافع مناخي حقيقي لكنه ما زال محدودًا: دببة رمادية تمدد شمالًا ودببة قطبية تطيل البقاء على اليابسة، والاتصال بينهما نادر.",
      "الهجائن ليست نوعًا جديدًا ولا خلاصًا؛ فالفراء المرقش تمويه رديء على الجليد، ولا يحفظ أي قدر من التهجين الجليد نفسه.",
      "حدود الأنواع عند الدببة منفذة منذ زمن طويل — فهي تظهر في جينومات الدببة عبر التخلّق الجيني المتخلّل، على نقيض الذئب الرهيب الذي لم يترك أثرًا للاختلاط بالذئاب الرمادية.",
    ],
    faq: [
      {
        question: "هل دببة البيزلي أو الغرولار حقيقية؟",
        answer:
          "نعم. فقد تأكد أول هجين بري بين الدب القطبي والرمادي بفحص الحمض النووي عام 2006، بعد إطلاق النار عليه في جزيرة بانكس بالأقاليم الشمالية الغربية الكندية. وبحلول أوائل العشرينيات من القرن الحالي تأكد جينيًا في البرية ثمانية هجائن، جميعها من نسل دبة قطبية واحدة.",
      },
      {
        question: "هل دب البيزلي نوع جديد؟",
        answer:
          "لا. فالنوع أكثر من تهجين يمكن أن يقع — فهو يتطلب مجتمعًا يتكاثر ويحافظ على نفسه. والهجائن الموثقة حفنة من الأفراد وذريتهم الرجعية، لا سلالة قائمة بذاتها. وليس لها اسم علمي رسمي.",
      },
      {
        question: "هل هذه الهجائن خصبة؟",
        answer:
          "بعضها. فعلى عكس البغال التي تلد عقيمًا، أنجبت الدببة المهجنة صغارًا في الأسر — بما فيها نسل من الجيل الثاني عام 1950 — وفي البرية، حيث كانت أم الهجائن الرجعية المؤكدة في أواخر العقد الأول من القرن هجينًا من الجيل الأول وأبوها دب رمادي. غير أن الخصوبة ليست موحدة بين الهجائن.",
      },
      {
        question: "هل يسبب التغير المناخي دببة البيزلي؟",
        answer:
          "يرفع احتمال الاتصال لا النتيجة نفسها. فتراجع الجليد البحري الصيفي يُبقي الدببة القطبية على اليابسة أطول بينما تتقدم الدببة الرمادية شمالًا، فيتقارب النوعان أكثر من ذي قبل. لكن كل تزاوج ما زال يتطلب أن يتموضع حدثان نادران في الوقت نفسه، والتهجين لا يحمي الدب القطبي من فقدان الجليد نفسه.",
      },
    ],
    markdown: `في أبريل 2006 قتل صيادٌ خاضع لترخيص صيد الدببة القطبية، شمال الساحل الكندي، دبًّا كان قطبيًا تقريبًا. ففروه أبيض قشدي، لكن المخالب كانت أطول من اللازم، والوجه أكثر انبساطًا، وحدبة ظهرت خلف الكتفين حيث تظهر حدبة الدب الرمادي. والاختبار الجيني الذي تبع ذلك أكد ما لم تلمّح إليه إلا الملامح: أول هجين بري موثق على الإطلاق بين الدب القطبي والدب الرمادي.

## الدب الذي كان قطبيًا تقريبًا {#banks-island-2006}

أُطلق النار على الحيوان في 16 أبريل 2006 قرب نيلسون هيد، في الطرف الجنوبي لجزيرة بانكس في الأقاليم الشمالية الغربية، على يد صياد أمريكي اسمه جيم مارتل، وبتوجيه من تعقّب الإنوفيالويت روجر كوبتانا من ساكس هاربور.

كانت الرحلة موجهة للدب القطبي. والدب الذي قتلوه كان أبيض، فبدا أول الأمر دبًّا قطبيًا عاديًا. لكنه لم يكن كذلك. فمخالب يديه الأماميتين طويلة ومنحنية كطول وانحناء مخالب الدب الرمادي. ووجهه أكثر انبساطًا من وجه الدب القطبي، وظهره محدودب قليلًا، وعيناه محاطتان بفراء داكن. ولفتت هذه التفاصيل نظر كوبتانا شبه فورًا. فصادر مسؤولو الحياة البرية الجثة، وقدم مختبر جينيات في كولومبيا البريطانية — ويلدلايف جينيتيكس إنترناشيونال — النتيجة التي تصدّرت العناوين في مايو 2006: أم هذا الحيوان دبة قطبية وأبوه دب رمادي.

وكانت أول مرة يُثبت فيها مثل هذا الهجين في البرية. وانقسم الصحفيون في تسميته على مقطعين: «بيزلي» و«غرولار»، وطرحت السلطات الكندية خيارًا بلفظ واحد من جذر إنوكتيتوتي: «نانولاك». وأثار الدب كذلك سؤالًا قانونيًا. فالصياد كان قد دفع ثمن رخصة دب قطبي، وصيد الدب الرمادي تحكمه قواعد مختلفة، والحيوان كان شيئًا منهما معًا.

## حدائق الحيوان سبقت البرية إليها بزمن {#captive-crosses}

كلمة «هجين» في عناوين 2006 لم تفاجئ أحدًا يعرف السجل الحيواني.

فالدببة القطبية والدببة البنية — الدب الرمادي شكل من الدب البني في أمريكا الشمالية — تهجّنت في الأسر منذ عقود سابقة. ففي الثلاثينيات في حديقة سميثسونيان الوطنية بواشنطن، أنجبت دبة بنية من ألاسكا أشبالًا من ذكر قطبي، وتبيّن أن تلك الأشبال قادرة على التكاثر. وفي 1950 قُدّمت لعلماء الحيوان «جين»، هجين مزدوج من الجيل الثاني، دليلٌ على أن هذه الدروب ليست طريقًا بيولوجيًا مسدودًا.

وتلته حالات أخرى. ففي حديقة أوسنابروك الألمانية عام 2004 أنجبت دبة بنية شبلين من أب قطبي في حظيرة مجاورة — شبلان أطلقت عليهما الصحافة بسرور تسمية «دببة الكابتشينو». وبحلول 2009 عُرف في الأسر نحو سبعة عشر هجينًا بين القطبي والرمادي.

فالقدرة على التهجين لم تكن موضع سؤال يومًا. أما ما لم يستطع أحد توثيقه فهو ما إذا كان يقع في البرية، حيث لا يتآلف النوعان كثيرًا.

## شجرة عائلة دبة قطبية واحدة {#the-family-tree}

بعد 2006 أُطلق النار على مزيد من الدببة الغريبة اللون أو أُمسكت في القطب الشمالي الكندي، وكان للحمض النووي الكلمة الأخيرة في كل مرة.

ففي أبريل 2010 أطلق تعقّب من الإنوفيالويت اسمه ديفيد كوبتانا النار قرب أولوخاتوك في جزيرة فيكتوريا على دب ظنه قطبيًا. وكانت النتيجة الجينية أشد إثارة من ذلك: فوالدته كانت هجينًا من الجيل الأول وأبوه دب رمادي، ما يجعله هجينًا رجعيًا يحمل نحو ربع نسب قطبي وثلاثة أرباع نسب رمادي.

ومع تراكم السجلات اتضحت الصورة أكثر. فبحلول أوائل العشرينيات من القرن الحالي تأكد جينيًا في البرية ثمانية هجائن في المجموع. وكلها تنحدر من دبة قطبية واحدة. أربعة منها من الجيل الأول، ويبدو أن تلك الدبة تزاوجت مع ذكرين مختلفين من الدببة الرمادية — في إحدى الحالتين عبر سنتين منفصلتين، فأنجبت أشقاء كاملين يفصل بينهما ثلاث سنوات. أما الأربعة الباقون فهجائن رجعية، نسلٌ كلها لإحدى إناث الجيل الأول.

وقد فحص مسح جينومي أجري عام 2024 أكثر من ثمانمائة دب من العينات، فوجد عمليًا القائمة نفسها القصيرة من الهجائن، ليصل الباحثون إلى نتيجة مباشرة: ففي المجتمعات التي قيست، التهجين بين القطبي والرمادي نادر للغاية.

## نوعان يتحركان نحو بعضهما {#climate-overlap}

الخلفية الإيكولوجية هي الجزء المتصل فعلًا بالتغير المناخي.

كانت الدببة الرمادية نادرة أو غائبة عبر أغلب الجزر القطبية تاريخيًا. فقد قُتل دب رمادي في جزيرة بانكس منذ 1951. وفي أوائل التسعينيات شوهدت دببة تصطاد الفقمة على الجليد البحري قرب جزيرة ميلفيل بعيدًا عن البر الرئيسي، وفي 2003 و2004 حصل فريق جيولوجي على صور وتأكيد جيني لوجود دببة رمادية في الجزيرة. وفي الفترة نفسها أثقل تراجع الجليد البحري الصيفي الدببة القطبية على اليابسة، حيث تصطاد بنجاح أقل في موئل ليس موئلها.

ضع الاتجاهين معًا والباقي تفعله الجغرافيا: دببة قطبية تطيل البقاء على الشاطئ، ودببة رمادية تمدد مداها شمالًا، ومديان يتداخلان عند أطراف لم تتداخل من قبل.

ولا يجعل ذلك من الهجائن حتمية أو وشيكة. فالاتصال ما زال غير شائع، وكل تزاوج يتطلب دبّين يلتقيان في المكان الصحيح في الوقت المناسب. وما يفعله الاتجاه هو رفع احتمال استمرار تهجين منفرد حيث لم يكن يقع من قبل. والنوع العام التغذية المبني لليابسة لا يكف عن المرونة لمجرد انتقاله شمالًا: فالدب الرمادي الذي يتغذى على التوت في القطب هو نفسه، أبعد جنوبًا، الحيوان الذي وثّق مسار حياته إلى جوار الطرق، كما في سجل {{link:grizzly-399|الدبة 399}}.

## أين يقع الخط الفاصل بين الأنواع فعلًا {#species-boundaries}

هنا يتوقف الدب الهجين عن كونه طرفة ويصير درسًا في الأحياء.

الدببة القطبية فرع حديث النشأة من الدببة البنية، تباعدت عنها في حدود مئات الآلاف من السنين. وتشير جينومات الدببة قاطبة إلى أن سلالات تبادلت الجينات فيما بينها مرارًا عبر الزمن التطوري. فدببة أرخبيل ألكسندر في ألاسكا، على سبيل المثال، تحمل حمضًا نوويًا متقدريًا قطبيًا بالكامل، وإن كانت سائر جينوماتها بنية في غالبيتها العظمى — بصمة مجتمع امتص جينات مجتمع آخر منذ زمن بعيد.

وهذا هو التخلّق الجيني المتخلّل، التبادل البطيء للجينات عبر حد النوع، وهو شائع في شجرة الحياة. فالأنواع ليست أوعية محكمة. إنها أشبه بتيارات في نهر واحد: متمايزة حيث تنظر، في تبادل مستمر للمياه.

والمقابلة مفيدة هنا. فالذئاب الرمادية وذئاب البراري والكلاب الأليفة تتهجّن بيسر، ومع ذلك فإن {{link:dire-wolf|الذئب الرهيب}} شارك الذئبَ الرمادي الأمريكتين آلافَ السنين دون أن يترك أثرًا جينيًا للاختلاط به. فالحدود تتباين من زوج أنواع إلى آخر، ولا يمكنك من دون نظرة إلى الجينوم أن تتنبأ على وجه يقين أي الأنواع ستبقى منعزلة وأيها ستمتزج. والاسم أمثال *Ursus maritimus* أو *Ursus arctos* أداة عمل، وتظل تعمل لأن الحيوانات تبقى متمايزة عمليًا — وهي كذلك، في أغلب المقاصد.

## ماذا يعني هذا — وماذا لا يعني {#what-it-means}

الرواية التي تتصدر العناوين — أن التغير المناخي يصنع دبًّا هجينًا «خارقًا» جديدًا — هي ما يسميه عالم أحياء حقيقي مبالغة.

فلا دليل على أن الهجائن تتفوق على أي من أبوَيها. والفراء المرقش تمويه رديء على الجليد البحري، وهي مشكلة لحيوان يحاول أن يصطاد مثل الدب القطبي، والهجين الذي يحاول أن يقتات مثل الدب الرمادي ينافس دببة تتقن ذلك منذ أمد أطول. ولا يُنقذ التهجين أيًا من النوعين، وهذا هو الادعاء الأهم. فحتى لو تدفقت جينات الدب القطبي إلى مجتمعات الدب الرمادي، فإن ذلك لا يحفظ الجليد البحري الذي يعتمد عليه الدب القطبي. فتبادل الجينات ليس موئلًا.

وما تفعله قصة الدب الهجين فعلًا هو اختبار مفهوم النوع أمام الجمهور، بحيوان حقيقي لا بنص في كتاب. نوعان نسميهما ونظمّهما على نحو مختلف أنجبا نسلًا، والنسل خصب، والتصنيف ما زال قائمًا — لأن التصنيف أداة عمل لا حقيقة عن الكون. والدببة غير حائرة في أمرها. إنها لم تقرأ الأسماء يومًا.
`,
  },
};