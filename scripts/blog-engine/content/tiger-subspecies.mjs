/**
 * How many tiger subspecies are left — and why the answer keeps changing.
 *
 * SOURCING NOTE: the 2017 shift from nine (or six) "subspecies" to two rests on
 * the IUCN Cat Specialist Group's formal revision (Kitchener et al. 2017, Cat
 * News Special Issue 11) — a 3,000-specimen, genetics-first classification that
 * collapsed everything into a continental Panthera tigris tigris and a Sunda
 * P. t. sondaica. The six-subspecies reading descended from Luo et al. (2004,
 * PLOS Biology) and its mitochondrial-DNA trees; the two-subspecies reading is
 * reinforced by whole-genome work (Liu et al. 2018, Current Biology). The
 * morphological tradition that produced higher counts rests on craniometric
 * comparisons (Mazák 2010 and related work). Population and range figures
 * follow the IUCN Red List entry for Panthera tigris and are hedged throughout.
 * The captive-breeding passages reflect the zoo-community studbook record
 * (WAZA-linked species programmes), where historic mixing of geographic stock
 * complicates any attempt to preserve "pure" subspecies in a facility. This is
 * a taxonomy explainer, deliberately distinct from the Amur tiger (siberian-tiger)
 * article: it is about the classification itself, not one regional population.
 */

export default {
  key: "tiger-subspecies",
  publishedAt: "2026-03-18",
  category: "big-cats",
  tags: ["tiger", "conservation", "extinction", "history"],
  imageQueries: [
    "Bengal tiger",
    "tiger walking forest",
    "Malayan tiger",
  ],

  sources: [
    { title: "Kitchener, A.C., Breitenmoser-Würsten, C., Eizirik, E., Gentry, A., Werdelin, L., Wilting, A., et al. (2017) — 'A revised taxonomy of the Felidae', Cat News Special Issue 11", publisher: "IUCN SSC Cat Specialist Group", note: "The 2017, genetics-first revision that collapsed the classical tiger subspecies into two (continental Panthera tigris tigris and Sunda P. t. sondaica) — the backbone of this article's taxonomy claim." },
    { title: "Luo, S.-J., Kim, J.-H., Johnson, W.E., van der Walt, J., Martenson, J., et al. (2004) — 'Phylogeography and genetic ancestry of tigers (Panthera tigris)', PLOS Biology 2(12)", publisher: "PLOS", note: "The mitochondrial-DNA study that supported the six-subspecies classification still widely quoted today — the source of the 'six recognized' list this article explains." },
    { title: "Liu, Y.-C., Sun, X., Driscoll, C., Miquelle, D.G., Xu, X., et al. (2018) — 'Genome-wide evolutionary analysis of natural history and adaptation in the world's tigers', Current Biology 28", publisher: "Cell Press", note: "Whole-genome analysis of wild tigers that reinforced the two-subspecies view over earlier mitochondrial-based counts." },
    { title: "IUCN (2015, assessed, updated) — 'Panthera tigris' , The IUCN Red List of Threatened Species", publisher: "IUCN / Species Survival Commission", note: "Source for the current wild population range (roughly a few thousand tigers) and the conservation-unit framing of the species." },
    { title: "Mazák, J.H. (2010) — 'Craniometric variation in the tiger (Panthera tigris): implications for patterns of diversity, taxonomy and conservation', Mammalian Biology 75", publisher: "Elsevier", note: "Represents the morphological (skull-measurement) tradition that continued to recognise several regional subspecies even after the genetic work consolidated them." },
    { title: "WAZA / regional zoological associations — tiger regional studbooks and species survival programmes", publisher: "World Association of Zoos and Aquariums / regional associations", note: "Documents the historic mixing of geographic tiger stock in captive collections, which is why a captive 'subspecies' is so hard to define or protect." },
  ],

  en: {
    title: "How Many Tiger Subspecies Are Left, and Why the Answer Keeps Changing",
    slug: "tiger-subspecies",
    imageAlt: "A Bengal tiger walking through dense forest understory",
    excerpt:
      "Nine, then six, now two: the number of tiger subspecies is a classification with a history, not a fixed fact. The 2017 genetic revision collapsed the old list, and why the old numbers still circulate matters for every captive-bred tiger on Earth.",
    seoTitle: "Tiger Subspecies: Why the Count Keeps Changing",
    seoDescription:
      "The 2017 genetic revision collapsed nine tiger subspecies into two. Why the six-subspecies list still circulates, and what that means for conservation.",
    ogTitle: "Two Subspecies, or Six? The Tiger Classification Story",
    ogDescription:
      "Genetics collapsed the nine traditional tiger subspecies into two. Why the old numbers persist, and what it changes for conservation and captivity.",
    keywords: ["tiger subspecies", "tiger taxonomy", "Panthera tigris tigris", "Sunda tiger sondaica", "tiger conservation genetics"],
    keyTakeaways: [
      "For most of the zoo and field era, tigers were divided into eight or nine regional subspecies, with the list later trimmed to six that 'everyone knew'.",
      "In 2017 the IUCN Cat Specialist Group revised tiger taxonomy on genetic evidence to just two: the continental Panthera tigris tigris and the Sunda P. t. sondaica.",
      "Morphological studies, based on skull measurements and stripe patterns, tended to multiply subspecies; whole-genome data compressed the group.",
      "The six-subspecies list still circulates because it is baked into older books, popular writing and some institutional records, and because 'subspecies' means different things to different fields.",
      "The revision matters practically: with no discrete subspecies left, captive breeding aimed at 'pure' regional stock collapses into 'which ancestry does this facility hold'.",
      "Conservation units have shifted from preserving named subspecies to protecting the two-lineage split and the landscapes that still support genuinely wild tigers.",
    ],
    faq: [
      {
        question: "Are there really only two subspecies of tiger?",
        answer:
          "Under the 2017, genetics-first revision, yes: all living tigers fall into the continental Panthera tigris tigris or the Sunda P. t. sondaica. The younger, more widely repeated list of six or nine reflects older morphological and mitochondrial-DNA thinking. 'Subspecies' is a human classification, and the number depends on the evidence and definitions chosen.",
      },
      {
        question: "Why did the six-subspecies list survive for so long?",
        answer:
          "Because it was founded on real patterns: the best available genetic data of their era (mitochondrial DNA) plus skull-and-pelage morphology did separate Bengal, Amur, Indochinese, Malayan, South China and Sumatran groups. Once whole-genome studies replaced that evidence, and a formal revision was published in 2017, the older list became a habit rather than a finding — still reproduced in books and databases that predate the revision.",
      },
      {
        question: "What changed for captive tigers?",
        answer:
          "Zoo collections historically mixed geographic stock, so an animal labelled 'Bengal' or 'Amur' often carries mixed ancestry. With only two subspecies recognised, a keeper trying to preserve a 'pure' regional strain no longer has a clean unit to breed toward, and studbooks now wrestle with ancestry rather than simple labels.",
      },
      {
        question: "Does the revision mean the Bengal tiger no longer exists?",
        answer:
          "The animals still exist; only the category changed. A Bengal tiger is still a Bengal tiger in the popular and regional sense — it is simply no longer given its own formal subspecies rank. It is classified instead as a population of the continental Panthera tigris tigris, which also includes the Amur, Indochinese, Malayan and historically the Caspian and South China tigers.",
      },
    ],
    markdown: `Ask how many tiger subspecies survive and you will get different numbers on different days: nine, six, or since 2017, two. The question sounds like a fact-check about a big cat, but it is really a question about how biologists classify things — and the answer has been rewritten by genetics twice in a generation. The number matters, because on it hang captive-breeding programmes, protection priorities and what it even means to save "a tiger" when wild populations have shrunk to scattered strongholds.

## From nine, to six, to two {#nine}

For most of the twentieth century, naturalists sorted tigers into eight or nine regional forms by skull measurements, pelage colour and range: Bengal, Amur (Siberian), Indochinese, Malayan, South China, Sumatran, Caspian, Javan and Bali, with some lists merging the island forms. It was a neat, geography-first taxonomy, and it dominated every field guide. The extinct-insular trio — the Caspian (now gone), the Javan and the Bali tigers — once anchored the high count, their distinct insular forms completing the nine.

As genetic methods arrived, the list first shrank to six. A widely cited 2004 study built on mitochondrial DNA recovered six well-supported groups among the living tigers, and that "six subspecies" reading hardened into the standard answer taught and repeated for the next decade — in schools, encyclopedias and zoos alike. Then, in 2017, the picture changed again.

## The 2017 revision {#genomics}

In 2017 the IUCN Cat Specialist Group published a formal revision of cat taxonomy, and for the tiger it was a dismantling. Working from a large sample and placing genetics ahead of appearance, the revision collapsed all that variety into two subspecies. The first is the continental tiger, Panthera tigris tigris, which absorbs the Bengal, Amur, Indochinese and Malayan tigers and, historically, the Caspian and South China forms. The second is the Sunda tiger, Panthera tigris sondaica, native to the islands of southeast Asia — today represented only by the Sumatran tiger, together with the extinct Javan and Bali forms.

The logic was simple on paper: whole-genome studies of wild tigers found the deepest genetic split ran along the Sunda shelf — the ancient land bridge and sea barrier that separated mainland Asia from the Indonesian islands — rather than between the mainland's named regional forms. Along the mainland, the old "subspecies" proved to be far more closely related than their stripes and skulls suggested, so the revision stopped treating them as separate evolutionary units.

## Morphology versus genomes {#morphology}

The disagreement between six-and-nine and two was never sloppiness; it was two different lines of evidence pointing in different directions. The morphological tradition measured what could be held in the hand — skull dimensions, body size, the spacing of stripes — and those measurements, compared across museum specimens, kept separating regional groups. A Bengal skull and a South China skull do not look identical, which is why careful anatomists long resisted merging them.

The genetic evidence flipped the priority. Mitochondrial DNA in 2004 and then whole-genome sequences from 2018 showed that the morphological differences had accumulated much faster than any real reproductive isolation. Two populations that look different may still be one gene pool, and the genetic data said the mainland tigers, whatever their appearance, were essentially one breeding group. Subspecies, it turned out, had been fitted to the way tigers looked rather than the way they evolved.

## Why the old six still circulate {#why-six}

None of this made the six-subspecies list disappear overnight, and it is worth understanding why, because it affects every source you will read. The six were locked into a generation of books, museum labels, zoo databases and conservation reports published before 2017, and "subspecies" is defined loosely enough across fields that a taxonomist and a field conservationist disagree on what the word means. To many people working with tigers on the ground, a Bengal tiger and an Amur tiger are different enough in where they live and how they behave that treating them as one unit feels like losing information, not gaining clarity.

The result is a genuinely mixed record: formally, wildlife authorities and the genetics literature treat the tiger as two subspecies; informally, a great deal of popular and regional writing — and some institutional data — still operates on six. The six are not "wrong" the way a factual error is wrong; they are a classification preserved beyond the evidence that once justified it. The two are the classification that best reflects the balance of modern genetic data.

## The captive-breeding problem {#captive}

The practical fallout hits animal collections first. Zoos built their tiger programmes around the old subspecies, and for decades many facilities — especially in North America and Europe — cross-bred regional stock, so an animal labelled "Bengal" or "Amur" in a studbook often carried mixed ancestry before the 2017 revision made that a headline problem. A formal breeding programme aimed at preserving a pure regional strain now has no clean unit to target: if Bengal and Amur tigers are the same subspecies, then "pure Bengal" is not a lineage you can select for, only an ancestry you can try to reconstruct with genetic fingerprinting.

Some programmes respond by managing tigers as two broad groups, continental and Sunda, and trying to screen out hybrid ancestry as best the pedigree record allows. The honest position is that captivity preserves individual tigers, not tidy taxonomic units — and the revision simply forced that truth into the open.

## What it means for conservation {#conservation}

For wild-tiger conservation, the reframing is less about lowering a number and more about shifting the aim. The old framing pushed agencies toward saving every named subspecies as its own unit, each with a slim chance of a viable population. The revised framing concentrates attention on the two deepest lineages and the landscapes that still carry genuinely wild tigers. What matters now is less the label on a tiger — Bengal, Malayan, or the last Sumatrans — and more whether the forest corridors and prey bases beneath those labels still function, and whether the mainland versus Sunda split remains intact in the wild.

Tigers number only in the low thousands in the wild today, scattered and fragmented, so the taxonomy debate can feel academic against that urgency. It is not. The count of subspecies is the definition of what we are trying to save, and whether the answer is six or two changes both the conservation units formally protected and every captive tiger whose breeding future depends on a label that keeps changing.
`,
  },

  ar: {
    title: "كم سلالةً من النمر تبقى، ولماذا يتغير الجواب باستمرار",
    slug: "tiger-subspecies",
    imageAlt: "نمر بنغالي يسير في أرضية غابة كثيفة",
    excerpt:
      "تسع، ثم ست، ثم اثنتان: عدد سلالات النمر تصنيفٌ له تاريخه لا حقيقة ثابتة. التنقيح الجيني لعام 2017 هدم القائمة القديمة، ولماذا ما تزال الأرقام القديمة متداولة مسألة تهم كل نمر يُربى في الأسر.",
    seoTitle: "سلالات النمر: لماذا يتغير عددها باستمرار",
    seoDescription:
      "التنقيح الجيني لعام 2017 حصر سلالات النمر في اثنتين. لماذا ما تزال قائمة السلالات الست متداولة، وماذا يعني ذلك لتربية الأسر ووحدات الحفاظ.",
    ogTitle: "سلالتان أم ست؟ قصة تصنيف النمر",
    ogDescription:
      "اختصرت الجينات السلالات التسع التقليدية للنمر إلى اثنتين. لماذا بقيت الأرقام القديمة، وما الذي تغيّر في الحفاظ والتربية.",
    keywords: ["سلالات النمر", "تصنيف النمر", "ببر البنغال", "النمر السوندا", "جينات الحفاظ على النمر"],
    keyTakeaways: [
      "طوال عصر الحدائق والعمل الميداني قُسم النمر إلى ثماني أو تسع سلالات إقليمية، ثم خُفّضت لاحقًا إلى ست سلالات «يعرفها الجميع».",
      "في 2017 نقّحت مجموعة خبراء القطط في الاتحاد الدولي لصون الطبيعة تصنيف النمر على أساس جيني فحصرته في اثنتين: القاري Panthera tigris tigris والسوندا P. t. sondaica.",
      "الدراسات المورفولوجية، القائمة على قياس الجماجم وأنماط الخطوط، كانت تكثر السلالات؛ بينما ضغطت البيانات الوراثية الكاملة المجموعةَ إلى اثنتين.",
      "قائمة السلالات الست ما تزال متداولة لأنها مطبوعة في كتب أقدم وكتابات شعبية وبعض السجلات المؤسسية، ولأن معنى «سلالة» يختلف بين التخصصات.",
      "التنقيح مهم عمليًا: مع زوال السلالات المنفصلة، ينهار هدف التربية في الأسر من «الحفاظ على مخزون إقليمي نقي» إلى سؤال «أي أسلاف يحمل هذا الحيوان».",
      "انتقلت وحدات الحفاظ من حفظ سلالات مُسمّاة إلى صون الانشطار إلى خطين عظيمين والمناظر الطبيعية التي ما تزال تحمل نمورًا برية فعلًا.",
    ],
    faq: [
      {
        question: "هل تبقى سلالتان فقط من النمر فعلًا؟",
        answer:
          "بموجب التنقيح لعام 2017 القائم على الجينات أولًا، نعم: كل النمور الحية تندرج تحت القاري Panthera tigris tigris أو السوندا P. t. sondaica. أما القائمة الأكثر شيوعًا من ست أو تسع فتعكس تفكيرًا مورفولوجيًا وحمضًا نوويًا قديمًا. «السلالة» تصنيف بشري، وعددها يعتمد على الأدلة والتعريفات المختارة.",
      },
      {
        question: "لماذا صمدت قائمة السلالات الست طويلًا؟",
        answer:
          "لأنها قامت على أنماط حقيقية: أفضل البيانات الوراثية في زمنها (الحمض النووي للميتوكوندريا) مع المورفولوجيا فصلت فعلًا بين مجموعات البنغال وآمور والهند الصينية والملايو وجنوب الصين وسومطرة. وحين حلت دراسات الجينوم الكامل محل ذلك الدليل ونُشر تنقيح رسمي في 2017، صارت القائمة القديمة عادةً لا نتيجةً — ما تزال تُكرر في كتب وقواعد بيانات سابقة على التنقيح.",
      },
      {
        question: "ما الذي تغيّر بالنسبة للنمور الأسيرة؟",
        answer:
          "خلطت مجموعات حدائق الحيوان تاريخيًا مخزونها الإقليمي، فالحيوان الموصوم بأنه «بنغالي» أو «آموري» قد يحمل أسلافًا مختلطة. ومع عدم الاعتراف إلا بسلالتين، لم يعد أمام المربي وحدة نظيفة يسعى إلى الحفاظ عليها، فأصبحت سجلات التربية تتعامل مع مسألة الأسلاف لا مع مجرد تسميات.",
      },
      {
        question: "هل يعني التنقيح أن نمر البنغال لم يعد موجودًا؟",
        answer:
          "الحيوانات ما تزال موجودة — فقط تغيّر التصنيف. نمر البنغال ما يزال نمر بنغال بالمعنى الشعبي والإقليمي، لكنه لم يعد يُمنح رتبة سلالة رسمية خاصة به، بل يُصنَّف بوصفه عشيرةً من القاري Panthera tigris tigris الذي يضم أيضًا نمور آمور والهند الصينية والملايو وتاريخيًا قزوين وجنوب الصين.",
      },
    ],
    markdown: `اسأل كم سلالةً من النمر تبقى وستحصل على أرقام مختلفة في أيام مختلفة: تسع، أو ست، أو منذ 2017، اثنتان. يبدو السؤال كأنه تدقيق لحقيقة عن قطة كبيرة، لكنه في الحقيقة سؤال عن كيفية تصنيف العلماء للأشياء — وقد أعادت الجينات كتابةَ الجواب مرتين في جيل واحد. والعدد مهم لأن عليه تناط برامج التربية في الأسر وأولويات الحماية ومعنى إنقاذ «نمر» في وقت تقلصت فيه العشائر البرية إلى معاقل متناثرة.

## من تسع إلى ست، ثم اثنتين {#nine}

طوال معظم القرن العشرين صنّف علماء الطبيعة النمور إلى ثماني أو تسع صور إقليمية بالجماجم والمظهر النمطيّ للفرو والانتشار الجغرافي: البنغال، وآمور (السيبيري)، والهند الصينية، والملايو، وجنوب الصين، وسومطرة، وقزوين، وجاوة، وبالي، مع دمج بعض القوائم للصور الجزيرية. كان تصنيفًا أنيقًا تتصدره الجغرافيا، وسيطر على كل دليل ميداني. والثلاثي الجزيري المنقرض — قزوين (الذي زال الآن) ونمرا جاوة وبالي — كان يرسّخ يومًا العددَ المرتفع بصوره الجزيرية المميزة، ليكتمل التسعة.

ومع وصول الطرائق الجينية، تقلّصت القائمة أولًا إلى ست. فدراسة شهيرة سنة 2004 بُنيت على الحمض النووي للميتوكوندريا استعادت ست مجموعات مدعومة جيدًا بين النمور الحية، فتحوّل هذا التقسيم «إلى ست سلالات» إلى الجواب المعياري الذي قُدّم وتردد في العقد التالي في المدارس والموسوعات وحدائق الحيوان معًا. ثم سنة 2017 تغيّرت الصورة مجددًا.

## تنقيح 2017 {#genomics}

سنة 2017 نشرت مجموعة خبراء القطط في الاتحاد الدولي لصون الطبيعة تنقيحًا رسميًا لتصنيف القطط، وكان بالنسبة للنمر تفكيكًا. فانطلاقًا من عينة كبيرة، وإذ تُقدَّم الجينات على المظهر، هدم التنقيحُ ذلك التنوع كله ليحصرَه في سلالتين. الأولى النمر القاري Panthera tigris tigris، وهو يضم نمور البنغال وآمور والهند الصينية والملايو، وتاريخيًا صورتي قزوين وجنوب الصين. والثانية نمر السوندا Panthera tigris sondaica، موطن جزر جنوب شرق آسيا — ويمثلها اليوم نمر سومطرة وحده، إلى جانب صورتي جاوة وبالي المنقرضتين.

كان المنطق بسيطًا على الورق: وجدت دراسات الجينوم الكامل للنمور البرية أن أعمق انشطار وراثي يمر على طول رصيف سوندا — جسر اليابسة القديم والحاجز البحري الذي فصل آسيا القارية عن الجزر الإندونيسية — لا بين الصور الإقليمية المُسمّاة في البر الرئيسي. فالصور «السلالية» القديمة على البر الرئيسي تبين أنها أقرب بكثير بعضها إلى بعض مما توحي خطوطها وجماجمها، فكفّ التنقيح عن معاملتها وحدات تطورية منفصلة.

## المورفولوجيا مقابل الجينوم {#morphology}

الخلاف بين ست وتسع من جهة واثنتين من جهة أخرى لم يكن يومًا إهمالًا؛ بل خطّا أدلة مختلفان يشيران في اتجاهين مختلفين. فالتقليد المورفولوجي يقيس ما يمكن إمساكه باليد — أبعاد الجمجمة وحجم الجسم والمسافات بين الخطوط — وهذه القياسات، مقارنةً على عينات المتاحف، ظلت تفصل المجموعات الإقليمية. فجمجمة نمر بنغال وجمجمة نمر جنوب الصين ليستا متطابقتين، ولهذا قاوم علماء تشريح دقيقون طويلًا دمجهما.

أما الدليل الجيني فقلب الأولويات. فالحمض النووي للميتوكوندريا سنة 2004 ثم تسلسلات الجينوم الكامل بعد 2018 أظهرا أن الفروق المورفولوجية تراكمت أسرع بكثير من أي عزلة إنجابية حقيقية. فعددان يبدوان مختلفين قد يكونان بركة جينات واحدة، وقالت البيانات الجينية إن نمور البر الرئيسي، مهما بدت مظاهرها، هي في جوهرها مجموعة تكاثر واحدة. فقد تبين أن «السلالة» صيغت على شكل النمر لا على طريقة تطوره.

## لماذا ما تزال الست متداولة {#why-six}

لم يجرِ ذلك شيئًا فجعل قائمة الست تختفي بين ليلة وضحاها، ومن الجدير فهم السبب لأنه يؤثر في كل مصدر تقرؤه. فالست حُصرت في جيل من الكتب وملصقات المتاحف وقواعد بيانات الحدائق وتقارير الحفاظ المنشورة قبل 2017، ومعنى «سلالة» فضفاض بما يكفي عبر التخصصات ليتعارض فيه عالم التصنيف مع عالم الحفاظ الميداني. فكثير ممن يعملون مع النمور ميدانيًا يرون أن نمر بنغال ونمر آمور يختلفان بما يكفي في الموئل والسلوك، فمعاملتهما وحدة واحدة تبدو لهم خسارة للمعلومات لا ربحًا فيها.

والنتيجة سجل مختلط حقًا: رسميًا، تعامل السلطات البيئية وأدبيات الوراثة النمرَ بوصفه سلالتين؛ وغير رسمي، ما تزال شطرٌ كبير من الكتابات الشعبية والإقليمية — وبعض البيانات المؤسسية — تعمل بالست. فالست ليست «خاطئة» بمعنى الخطأ الواقعي، بل تصنيف بقِي بعد تجاوز الأدلة التي بررته يومًا. أما الاثنتان فهما التصنيف الذي يمثل أفضل توازن للبيانات الوراثية الحديثة.

## مشكلة التربية في الأسر {#captive}

الانعكاس العملي يصيب مجموعات الحيوانات أولًا. فقد بنت حدائق الحيوان برامجها حول السلالات القديمة، وعقودًا خلط كثير من المنشآت — خصوصًا في أمريكا الشمالية وأوروبا — المخزونَ الإقليمي بعضه ببعض، فالحيوان الموصوم «بنغاليًا» أو «آموريًا» في سجل التربية كثيرًا ما حمل أسلافًا مختلطة قبل أن يجعل تنقيح 2017 ذلك مشكلة مؤجَّلة الصدى. والبرنامج الرسمي الهادف إلى الحفاظ على صورة إقليمية نقية لم يعد أمامه وحدة نظيفة يستهدفها: فإذا كان نمرا البنغال وآمور سلالة واحدة، فإن «البنغال النقي» ليس سلالة يمكن الانتقاء لها، بل أسلافٌ لا يمكن إلا محاولة إعادة بنائه ببصمة وراثية.

وتستجيب بعض البرامج بإدارة النمور بوصفها مجموعتين عريضتين قارية وسوندا، ومحاولة استبعاد الأسلاف الهجينة بقدر ما تسمح به سجلات الأنساب. والحقيقة أن الأسر يحفظ النمورَ أفرادًا لا وحدات تصنيفية مرتبة — والتنقيح كشف تلك الحقيقة المكشوفة أصلًا.

## ماذا يعني ذلك للحفاظ {#conservation}

أما بالنسبة للحفاظ على النمر البري فإعادة التأطير أقل انخفاضًا في رقم وأكثر تحويلًا للهدف. فالتأطير القديم دفع الجهات إلى إنقاذ كل سلالة مُسمّاة بوصفها وحدة مستقلة، لكل منها أمل ضئيل في عشيرة قابلة للحياة. والتأطير الجديد يركّز الاهتمام على الانشطارين الأعمق والمناظر الطبيعية التي ما تزال تحمل نمورًا برية فعلًا. والمهم الآن ليس التسمية على النمر — بنغاليًا أم ملايويًا أم آخر نمور سومطرة — بل هل ما تزال ممرات الغابات وقواعد الفرائس تحت هذه التسميات تعمل، وهل يبقى الانشطار القاري/السوندا سليمًا في البرية.

والنمور اليوم لا تتجاوز بعض الآلاف في البرية، مشتتة ومجزأة، فجدال التصنيف قد يبدو أكاديميًا أمام تلك الضرورة. وهو ليس كذلك. فعدد السلالات هو تعريف ما نحاول إنقاذه، وسواء كان الجواب ستًا أم اثنتين، فإنه يغيّر وحدات الحفاظ المحمية رسميًا وكل نمر أسير يرتهن مستقبل تكاثره بتسميةٍ ما تزال تتغير.
`,
  },
};
