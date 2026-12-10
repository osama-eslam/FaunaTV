/**
 * The ivory-billed woodpecker: a species account kept open.
 *
 * SOURCING NOTE: the article is built around the documented-versus-claimed
 * divide. The documented thread is solid and ends in 1944 — Audubon's
 * 19th-century accounts of the bird, and the last universally accepted record
 * at the Singer Tract in Louisiana (Don Eckelberry's 1944 observation before
 * the tract's timber was logged). Everything after that is presented as
 * disputed: the 2004–05 Arkansas (Big Woods) claims and 2005 Science paper, the
 * Cornell Lab search programme, the re-analyses of the Luneau video, and the
 * U.S. Fish & Wildlife Service delisting episode. No post-1944 record is
 * stated as fact, and the absence of irrefutable evidence is stated plainly.
 */

export default {
  key: "ivorybill-search",
  publishedAt: "2026-10-06",
  category: "conservation",
  tags: ["birds", "extinction", "north-america", "field-research", "history"],
  imageQueries: [
    "ivory-billed woodpecker specimen museum",
    "Campephilus principalis mounted specimen",
    "ivory-billed woodpecker Audubon plate",
  ],

  sources: [
    { title: "Fitzpatrick, J.W. et al. — 'Ivory-billed woodpecker (Campephilus principalis) persists in continental North America', Science", publisher: "Science / AAAS", note: "The 2005 paper reporting video and sightings from the Arkansas Big Woods in 2004–05." },
    { title: "Cornell Lab of Ornithology — Search for the Ivory-billed Woodpecker programme (Big Woods Conservation Partnership)", publisher: "Cornell University", note: "The coordinated field search and the analysis of the Luneau video and recorded calls." },
    { title: "Audubon, J.J. — 19th-century accounts and illustrations of the ivory-billed woodpecker", publisher: "The Birds of America / Ornithological Biography", note: "The primary historical documentation of the species in abundance." },
    { title: "U.S. Fish & Wildlife Service — proposed delisting documents for the ivory-billed woodpecker and the subsequent decision", publisher: "U.S. Fish & Wildlife Service", note: "The agency's proposal to declare the species extinct and its later decision not to proceed with delisting." },
  ],

  en: {
    title: "The Ivory-Billed Woodpecker: A Species Account Kept Open",
    slug: "ivorybill-search",
    imageAlt: "A mounted ivory-billed woodpecker specimen showing the large ivory bill and black-and-white plumage",
    excerpt:
      "The last universally accepted ivory-billed woodpecker record is from 1944, in Louisiana. Nearly a century of sightings since then have not produced a single piece of irrefutable evidence — and the search has become a test of how science handles hope.",
    seoTitle: "Ivory-Billed Woodpecker: Documented vs Claimed Sightings",
    seoDescription:
      "The last accepted ivory-billed woodpecker sighting was in 1944. Decades of disputed reports and one famous video have tested how science declares a species extinct.",
    ogTitle: "The Ivory-Billed Woodpecker: A Species Account Kept Open",
    ogDescription:
      "One accepted record from 1944, decades of disputed ones since, and a question every sighting raises: what would prove the bird is gone?",
    keywords: ["ivory-billed woodpecker", "ivorybill extinction", "Singer Tract 1944", "big woods arkansas", "Campephilus principalis"],
    keyTakeaways: [
      "The last universally accepted record of the ivory-billed woodpecker is Don Eckelberry's 1944 sighting at the Singer Tract in Louisiana.",
      "Everything after 1944 — including the celebrated 2004–05 Arkansas claims and the Luneau video — is disputed and has produced no irrefutable evidence.",
      "The 2005 Science paper rested on brief recordings and a short video that later analyses argued could show a pileated woodpecker instead.",
      "The U.S. Fish & Wildlife Service at one point proposed declaring the species extinct, then declined to finalise that delisting.",
      "The case shows how a species account stays open when the question is not whether a bird was seen but whether any one record meets the burden of proof.",
      "The distinction between what is documented and what is claimed is the only reliable way to read the whole controversy.",
    ],
    faq: [
      {
        question: "Is the ivory-billed woodpecker extinct?",
        answer:
          "The evidence does not allow a confident yes. The last universally accepted record was in 1944. Every credible record since then has been disputed, and no one has produced a clear photograph, a specimen, or a genetic sample that survives examination. Many ornithologists treat the species as extinct; others consider it unproven either way. What no one has is certainty.",
      },
      {
        question: "What was the 2004–05 Arkansas claim?",
        answer:
          "A Cornell Lab of Ornithology-led search team in the Big Woods of Arkansas — the Cache and White River region — reported ivory-billed woodpecker sightings in 2004–05, supported by a short video taken by David Luneau and recordings of possible calls. The findings were published in Science in 2005. The evidence was contested from the start, and later analyses argued the video most likely showed a pileated woodpecker.",
      },
      {
        question: "Why is the Singer Tract record from 1944 accepted?",
        answer:
          "Because it was the last sighting made in the habitat that still supported a known population, by an experienced observer, shortly before that habitat was destroyed. The Singer Tract in Louisiana held the last well-documented ivory-billed population, and after its timber was logged the accepted records stop. That is why 1944 is treated as the turning point between documented and disputed.",
      },
      {
        question: "Why did the U.S. Fish & Wildlife Service's delisting become controversial?",
        answer:
          "The agency proposed declaring the species extinct and removing it from the Endangered Species Act list, which would also have freed its habitat from certain protections. Conservationists and searchers pushed back, arguing the record did not justify an extinction declaration. The service ultimately declined to finalise the delisting, keeping the species listed and its protections in place.",
      },
    ],
    markdown: `The ivory-billed woodpecker keeps dying and keeps not being dead. Most ornithologists and federal agencies treat it as gone; a determined minority insists it is not; and every few years, someone in the river bottoms of the American south reports a large black-and-white woodpecker that should not, if the species accounts are right, still be able to exist. That unfinished story is the subject here — not because a record has finally been confirmed, but because the case forces a plain answer to an uncomfortable question: what counts as evidence that a species is extinct, and what would it take to prove it is not?

## What the record actually holds {#the-record}

The ivory-billed woodpecker, *Campephilus principalis*, was the largest woodpecker in North America. John James Audubon's accounts from the nineteenth century describe it as abundant, flashing through the great old-growth swamps and hardwood forests of the southeast with long, powerful strokes, silent glides, and a call like the sharp ringing taps of a tin horn. For Audubon it was an ever-present forest bird, shot freely as specimen material, its behavior described at length and captured in the plates that made it famous.

That early record matters because it gives the species a documented baseline. Before the mid-1900s the ivory-bill was, by every reliable account, real, present, and ecologically significant across a huge range. What we know of its biology comes from that period: its dependence on large, mature timber and dead standing trees, its wide home range, and the fact that it was a bird of deeply forested river country rather than of parkland or edge.

## The Singer Tract, and the end of the accepted record {#the-last-record}

The turning point is well established. By the early twentieth century, the old-growth forests the ivory-bill depended on were being logged out, and the bird's range had collapsed into a few remnant patches. The last place with a well-documented population was the Singer Tract, a large privately held forest in Madison Parish, Louisiana.

The accepted record ends there. In 1944 the ornithologist and artist Don Eckelberry made a sighting of the ivory-bill in that tract. The difficulty is not the observation itself — experienced observers had documented the population for years — but that the habitat was about to disappear. The Singer Tract's standing timber was logged shortly afterward, removing the last known ground where the species demonstrably lived. After 1944, no record of the ivory-billed woodpecker is universally accepted.

This is the spine of the whole story. Everything before 1944 is documentation. In the decades since, the bird has been reported again and again, in Florida, in South Carolina, in Louisiana, in Arkansas. None of those reports — repeat the point carefully — meets the standard of proof. A clear photograph, a specimen, a usable genetic sample: none exists.

## The Arkansas claim, and the video {#arkansas}

The most consequential of the disputed records came in 2004 and 2005, when a search effort led by the Cornell Lab of Ornithology worked the Big Woods region of eastern Arkansas, along the Cache and White Rivers. The team reported multiple sightings, and in February 2004 David Luneau recorded a few seconds of video of a large woodpecker taking flight across the water.

That clip became the centrepiece of a paper published in Science in 2005, which argued that the ivory-billed woodpecker persisted in continental North America. The announcement was enormous — a species given up for extinct rediscovered, with habitat and funding to protect. It seemed the case was over.

It was not. From the beginning the evidence was contested. The sightings were brief and distant. The video was short, four or five seconds, shot from a moving canoe, and showed a bird in silhouette against a bright sky. And the species the bird most plausibly could have been — the pileated woodpecker, which is still common across the same forests and is similar in outline, though distinctly smaller — was abundant in the very area being searched.

## Reading the footage, and the fallout {#reading-the-video}

This is where the dispute gets honest, because it turns on what a single poor image can and cannot establish. Subsequent analyses of the Luneau video argued that the proportions of the bird — in particular the patterns on the wings and back, and the apparent markings on the folded wing that were taken to signal an ivory-bill — were consistent with a pileated woodpecker under the same lighting and motion. Analysts pointed out that the frame rates and angles undercut the markers the 2005 paper relied on. A computer-aided search continued for years, using automated recording units placed through the region to listen for the ivory-bill's distinctive double-knock and tin-horn calls, and it too produced no record that withstood scrutiny.

The controversy among ornithologists is real and not about bad faith. One side holds that the post-1944 evidence — including the Arkansas material — is too thin to overturn the default that a bird this conspicuous, searched this intensively, would have been photographed clearly if it existed. The other side holds that a handful of credible observers describing what they saw, combined with so much intact but under-surveyed habitat, is enough to keep the account open. Neither position is irrational. The disagreement is over the burden of proof.

## The delisting episode, and what it revealed {#delisting}

The question of whether the species is extinct moved from birding podcasts into government rule-making. The U.S. Fish & Wildlife Service at one stage proposed delisting the ivory-billed woodpecker under the Endangered Species Act — a formal declaration that the species was extinct, which would also have ended federal protection of its critical habitat.

The proposal alarmed conservationists and searchers, who argued that the record did not meet the standard for writing the species off, and that removing habitat protections on the strength of an unconfirmed absence was a mistake. The controversy was significant enough that the service ultimately declined to finalise the delisting, keeping the species listed. The practical consequence is illuminating: a species that most experts believe is very likely gone remains formally protected because the evidence of its absence was judged insufficient.

This is nearly the reverse of the reasoning that closed other accounts. The {{link:passenger-pigeon|passenger pigeon}} and the {{link:thylacine|thylacine}} were declared gone on solid, documented grounds — a last known individual and then nothing at all. The ivory-bill sits in a different category, a species whose account no one can close with confidence because the evidence cuts both ways.

## What the case teaches {#what-it-teaches}

The ivory-billed woodpecker is a useful case precisely because it is unresolved, and it teaches three things about how science handles species extinction.

First, extinction is a claim like any other, and it has a burden of proof. Declaring an animal gone is a positive scientific statement — one that, in this case, has policy consequences. The lesson from the USFWS episode is that a declaration of extinction should be held to a standard comparable to a declaration of rediscovery.

Second, absence is argument, not proof. Searches that find nothing, and recording units that hear nothing, shift no single record but they do change the weight of the whole. After decades of sustained effort, the searchers' own best material is a few seconds of disputed video. That is a fact that must sit on the table no matter how much one wants the bird back.

Third, hope and evidence are different currencies, and a good species account keeps them separate. Believing the ivory-bill survives, and establishing that it does, are not the same act. The compartments are documented and claimed, and the honest position is to hold them apart the way the record itself does: one accepted record in 1944, decades of disputed ones after, and no irrefutable evidence that the bird is gone — or that it is not.

That is not a failure of the science. It is what an open species account looks like. The bird, if it exists at all, has stayed out of focus for eight decades. The case for keeping the search going, and the case for closing the account, both rest on that same stubborn fact.
`,
  },

  ar: {
    title: "نقّار الخشب ذو المنقار العاجي: سجل نوعٍ ظلّ مفتوحًا",
    slug: "ivorybill-search",
    imageAlt: "عينة محنطة من طائر نقّار الخشب ذي المنقار العاجي تظهر منقاره العاجي الكبير وريشه الأسود والأبيض",
    excerpt:
      "آخر رصد مقبول على نحوٍ قاطع لنقّار الخشب ذي المنقار العاجي كان عام 1944 في لويزيانا. ومنذ ذلك الحين، لم تنتج عقودٌ من المشاهدات المتنازَع عليها دليلاً واحدًا لا يقبل الجدل — وأصبح البحث اختبارًا لكيفية تعامل العلم مع الأمل.",
    seoTitle: "نقّار الخشب ذو المنقار العاجي: الموثّق والمتنازَع عليه",
    seoDescription:
      "آخر رصد مقبول لنقّار الخشب ذي المنقار العاجي كان عام 1944. ومنذ ذلك الحين، اختربت عقود من التقارير المتنازَع عليها وفيديو شهير كيف يعلن العلم انقراض نوعٍ ما.",
    ogTitle: "نقّار الخشب ذو المنقار العاجي: سجلٌ ظلّ مفتوحًا",
    ogDescription:
      "رصدٌ مقبول واحد في 1944، وعقودٌ من المشاهدات المتنازَع عليها بعده، وسؤالٌ يثيره كل رصد: ما الذي يثبت أن الطائر اختفى؟",
    keywords: ["نقار الخشب ذو المنقار العاجي", "انقراض النقار العاجي", "سينغر تراكت 1944", "بيغ وودز أركنساس", "Campephilus principalis"],
    keyTakeaways: [
      "آخر رصد مقبول على نحوٍ قاطع لنقّار الخشب ذي المنقار العاجي هو مشهد دون إيكلبيري عام 1944 في سينغر تراكت بولاية لويزيانا.",
      "كل ما جاء بعد 1944 — بما في ذلك ادعاءات أركنساس الشهيرة عام 2004–2005 وفيديو لونو — متنازَع عليه ولم ينتج أي دليل لا يقبل الجدل.",
      "اعتمدت ورقةُ «ساينس» لعام 2005 على تسجيلات قصيرة وفيديو قصير قال تحليلٌ لاحق إنه قد يظهر نقّارًا خشبًا من نوع آخر.",
      "اقترحت هيئة الأسماك والحياة البرية الأمريكية في مرحلة ما إعلان انقراض النوع، ثم امتنعت عن إتمام هذا الشطب.",
      "تظهر القضية كيف يبقى سجل النوع مفتوحًا حين لا يكون السؤال هل شوهد الطائر، بل هل يبلغ أي رصدٍ عتبةَ الإثبات المطلوبة.",
      "الفصل بين ما هو موثّق وما هو مُدّعًى هو السبيل الوحيد الموثوق لقراءة هذا الجدل كله.",
    ],
    faq: [
      {
        question: "هل نقّار الخشب ذو المنقار العاجي منقرض؟",
        answer:
          "الدليل لا يسمح بجواب واثق. آخر رصد مقبول كان عام 1944. وكل رصد ذي مصداقية بعده مُتنازَع عليه، ولم يُنتِج أحد صورة واضحة أو عيّنة أو مادة جينية تتحمل الفحص. وكثيرٌ من علماء الطيور يتعاملون معه بوصفه منقرضًا، وآخرون يرون أنه غير مُثبَت من أي جهة. وما لا يملكه أحد هو اليقين.",
      },
      {
        question: "ما هو ادعاء أركنساس عام 2004–2005؟",
        answer:
          "أبلغ فريقُ بحث بقيادة مختبر كورنيل لعلم الطيور في «الغابات الكبيرة» بأركنساس — منطقة نهرَي كاش ووايت — عن مشاهدات لنقّار الخشب ذي المنقار العاجي في 2004–2005، مدعومةً بمقطع فيديو قصير صوّره ديفيد لونو وتسجيلات لنداءات محتملة. ونشرت النتائج في «ساينس» عام 2005. وكان الدليل محلّ جدلٍ منذ البداية، وقالت تحليلات لاحقة إن الفيديو يُرجَّح أن يكون لنقّار خشب من نوع آخر شائع.",
      },
      {
        question: "لماذا يُقبَل رصد سينغر تراكت لعام 1944؟",
        answer:
          "لأنه آخر رصد جرى في الموئل الذي ما زال يؤوي جمهرةً معروفة، على يد مراقبٍ خبير، قبل أن يُدمَّر ذلك الموئل بوقت قصير. فقد كان سينغر تراكت في لويزيانا آخر موضعٍ فيه جمهرة موثّقة لنقّار الخشب ذي المنقار العاجي، وبعد قطع أخشابه تتوقف الرصدات المقبولة. ولهذا يُعامل عام 1944 بوصفه نقطةَ التحوّل بين الموثّق والمتنازَع عليه.",
      },
      {
        question: "لماذا أصبح شطبُ هيئة الأسماك والحياة البرية مثيرًا للجدل؟",
        answer:
          "اقترحت الهيئة إعلان انقراض النوع ورفعه من قائمة الأنواع المهددة، وهو ما كان سيُسقط حمايةَ موائله الحرجة أيضًا. فاعترض المحافظون على البيئة والباحثون، بحجة أن السجل لا يبرر إعلان انقراض، وأن رفع حماية الموائل على قوةِ غيابٍ غير مؤكد خطأ. وفي النهاية امتنعت الهيئة عن إتمام الشطب، مُبقيةً النوع في القائمة وحماياته قائمة.",
      },
    ],
    markdown: `يظلُّ نقّار الخشب ذو المنقار العاجي يموت ولا يموت. فمعظم علماء الطيور والهيئات الفيدرالية يتعاملون معه بوصفه منقرضًا، وأقليةٌ مصمِّمة تصر على أنه ما زال موجودًا، وكل بضع سنوات يُبلَّغ في مستنقعات جنوب أمريكا عن طائر نقّار كبير أسود وأبيض لا يجوز، إن كانت سجلات الأنواع صحيحة، أن يستمر وجوده. وهذه القصة غير المكتملة هي موضوعنا هنا — لا لأن رصدًا قد حُسم أخيرًا، بل لأن هذه القضية تفرض جوابًا واضحًا على سؤالٍ مُقلق: ماذا يعدّ دليلًا على انقراض نوعٍ ما؟ وما الذي يلزم لإثبات أنه ليس منقرضًا؟

## ما الذي يحمله السجل فعلًا {#the-record}

كان نقّار الخشب ذو المنقار العاجي، Campephilus principalis، أكبر نقّار خشب في أمريكا الشمالية. تصفه روايات جون جيمس أودوبون من القرن التاسع عشر بأنه طائر وفير، يترقّى في الغابات العذراء القديمة ومستنقعات الجنوب الشرقي بأجنحة طويلة قوية وانزلاقات هادئة، ونداءٍ كقرعٍ حادّ رنّان. كان عند أودوبون طائرَ غابةٍ دائم الحضور، تُقتل عيناته بسهولة، ووصف سلوكه بإسهابٍ والتقطه في لوحاتٍ جعلته مشهورًا.

وذاك السجل المبكر مهم لأنه يعطي النوع أساسًا موثّقًا. فقبل منتصف القرن العشرين كان النقّار العاجي، بكل رواية موثوقة، حقيقيًا وحاضرًا ومهمًّا بيئيًا عبر مدىً شاسع. وما نعرفه عن أحيائه يأتي من تلك الفترة: اعتماده على الأخشاب الناضجة الكبيرة والأشجار النافقة الواقفة، وبيته الواسع، وكونه طائرَ بلادٍ مشجَّرة نهرية عميقة لا طائرَ منتزهاتٍ أو حوافّ.

## سينغر تراكت، ونهاية السجل المقبول {#the-last-record}

نقطة التحول مثبتةٌ جيدًا. فبحلول أوائل القرن العشرين كانت الغابات العذراء التي يعتمد عليها النقّار العاجي تُقطع وتُستنزف، وانهار مدى الطائر إلى بضعة بقاع متبقية. وآخر مكانٍ فيه جمهرة موثّقة جيدًا كان سينغر تراكت، وهي غابة خاصة كبيرة في مقاطعة ماديسون بولاية لويزيانا.

وينتهي السجل المقبول هناك. ففي عام 1944 أدلى عالم الطيور والفنان دون إيكلبيري بمشهدٍ للنقّار العاجي في تلك الغابة. وليست الصعوبة في الرصد نفسه — فقد وثّق مراقبون خبراء الجمهرةَ لسنوات — بل في أن الموئل كان على وشك الاختفاء. فقد قُطعت أخشاب سينغر تراكت الواقفة بعد ذلك بوقت قصير، مزيلةً آخر أرضٍ يعيش فيها النوع على نحوٍ مُثبَت. وبعد 1944، لا يُقبَل أي رصدٍ لنقّار الخشب ذي المنقار العاجي إجماعًا.

وهذا هو عمود القصة كلها. فكل ما قبل 1944 توثيق. وفي العقود التالية أُبلغ عن الطائر مرارًا: في فلوريدا، وفي كارولينا الجنوبية، وفي لويزيانا، وفي أركنساس. ولا يُوفي أيٌّ من تلك التقارير، بتكرارٍ متعمد للعبارة، بمعيار الإثبات. صورة واضحة، أو عيّنة، أو مادة جينية صالحة للاستعمال: لا شيء من هذا موجود.

## ادعاءُ أركنساس، والفيديو {#arkansas}

جاء أبلغ تلك الرصدات المتنازَع عليها في 2004 و2005، حين عمل جهدُ بحثٍ بقيادة مختبر كورنيل لعلم الطيور في منطقة «الغابات الكبيرة» بشرق أركنساس، على نهري كاش ووايت. وأبلغ الفريق عن مشاهدات متعددة، وفي شباط/فبراير 2004 صوّر ديفيد لونو بضع ثوانٍ من الفيديو لطائر نقّار كبير يُقلع طائرًا فوق الماء.

وأصبح ذلك المقطع محور ورقةٍ نشرتها «ساينس» عام 2005، جادلت بأن نقّار الخشب ذا المنقار العاجي ما زال يقطن أمريكا الشمالية القارية. وكان الإعلان هائلًا — نوعٌ أُلهيَ بوصفه منقرضًا أُعيد اكتشافه، مع موئلٍ يُحمى وتمويلٍ يُخصَّص. وبدا أن القضية قد حُسمت.

لم تُحسم. فمن البداية كان الدليل محلّ طعنٍ. المشاهدات قصيرة وبعيدة. والفيديو قصير، أربع أو خمس ثوانٍ، صُوّر من زورقٍ متحرك، ويُظهر طائرًا في صورة ظلية مقابل سماءٍ مضيئة. والنوع الذي كان يمكن أن يكونه الطائر بأقصى امتناعٍ عن الجزم — نقّار الخشب البَيْلِيّ، الذي ما زال شائعًا في الغابات نفسها وتتشابه حدوده الخارجية معه وإن كان أصغر بوضوح — كان وفيرًا في المنطقة نفسها التي تُفتّش.

## قراءة اللقطات، وما تلاها {#reading-the-video}

هنا يصبح الخلاف صريحًا، لأنه يتحول إلى ما يمكن لصورةٍ واحدة رديئة أن تُثبته وما لا يمكن. فقد جادل تحليلٌ لاحقٌ لفيديو لونو بأن نسب الطائر — ولا سيما أنماط الجناحين والظهر، والعلامات الظاهرة على الجناح المطوي التي اعتُبرت دليلًا على النقّار العاجي — متوافقة مع نقّار الخشب البَيْلِيّ تحت الإضاءة والحركة نفسيهما. وأشار المحللون إلى أن معدلات الإطار والزوايا تُضعف المؤشرات التي اعتمدت عليها ورقةُ عام 2005. واستمر بحثٌ بمساعدة الحاسوب سنواتٍ، مستخدمًا وحدات تسجيل آلية موزّعة على المنطقة لالتقاط نداء النقّار العاجي المزدوج وقرعِه الرنّان، ولم يُنتِج بدوره رصدًا يصمد أمام الفحص.

والخلاف بين علماء الطيور حقيقي وليس منطلقًا من سوء نية. ففريقٌ يرى أن الأدلة اللاحقة لعام 1944 — بما فيها مادة أركنساس — أضعف من أن تقلب القاعدةَ المقرَّرة: طائرٌ بهذا الظهور، بُحِث عنه بهذه الكثافة، لكان صُوّر بوضوح لو وُجد. وفريقٌ آخر يرى أن عددًا من المراقبين ذوي المصداقية وصفوا ما شاهدوه، إلى جانب موئلٍ سليمٍ لكنه غير مَفتّش بما يكفي، يكفي لإبقاء السجل مفتوحًا. ولا موقفَ من الاثنين غير عقلاني. والخلافُ على معيار الإثبات.

## حادثةُ الشطب، وما كشفت عنه {#delisting}

انتقل سؤالُ انقراض النوع من حلقات نقاشية بين محبي الطيور إلى صناعة السياسة في الحكومة. فقد اقترحت هيئة الأسماك والحياة البرية الأمريكية في مرحلةٍ ما شطب نقّار الخشب ذي المنقار العاجي بموجب قانون الأنواع المهددة — وهو إعلانٌ رسمي بانقراض النوع، كان سيلغي أيضًا حمايةَ موائله الحرجة فيدراليًا.

وأقلق الاقتراحُ محافظي البيئة والباحثين، الذين جادلوا بأن السجل لا يبلغ معيارَ شطب النوع نهائيًا، وأن رفع حماية الموائل على قوةِ غيابٍ غير مُثبَت خطأ. وكان الجدل كبيرًا بما يكفي لأن تمتنع الهيئة في النهاية عن إتمام الشطب، مُبقيةً النوع في القائمة. والنتيجة العملية كاشفة: فالنوع الذي يعتقد معظم الخبراء أنه منقرضٌ على الأرجح يبقى محميًا رسميًا لأن دليلَ غيابه اعتُبر ناقصًا.

وهذا يكاد يكون عكس المنطق الذي أُغلقت به سجلات أخرى. فقد أُعلنت قصةُ {{link:passenger-pigeon|الحمام الزاجل}} و{{link:thylacine|النمر التسماني}} منقرضةً على أسس موثّقة صلبة — فردٌ أخير معروف ثم لا شيء بعدها. أما النقّار العاجي فيقف في مرتبة مختلفة، نوعٌ لا يستطيع أحد إغلاق سجله بثقة لأن الأدلة تُشير في الاتجاهين معًا.

## ماذا علّمنا الموقفُ {#what-it-teaches}

نقّار الخشب ذو المنقار العاجي حالةٌ مفيدة تحديدًا لأنه غير محسوم، وهو يعلّم ثلاثة دروس عن كيف يتعامل العلمُ مع انقراض الأنواع.

الدرس الأول أن الانقراض ادعاءٌ كأي ادعاء، وعليه عتبةُ إثباتٍ. فإعلان اختفاء حيوان بيانٌ علمي إيجابي — له، في هذه الحالة، عواقبُ سياسات. والعبرة من حادثة الهيئة أن إعلانَ الانقراض ينبغي أن يُحتفظ له بمعيار يُضاهي معيارَ إعلان إعادة الاكتشاف.

والدرس الثاني أن الغيابَ حجّةٌ لا برهان. فعمليات البحث التي لا تجد شيئًا، والوحدات التي لا تسمع شيئًا، لا تُزيح أي رصدٍ بعينه، لكنها تغيّر وزنَ الكل. فبعد عقودٍ من الجهد المتواصل، يبقى أفضل ما عند الباحثين أنفسهم بضعَ ثوانٍ من فيديو متنازَع عليه. وهذه حقيقةٌ يجب أن تظل على الطاولة مهما كان المرء متشوقًا لعودة الطائر.

والدرس الثالث أن الأملَ والإثباتَ عملتان مختلفتان، والسجلُّ الجيد للنوع يفصل بينهما. فتصديقُ أن النقّار العاجي يعيش، وإثباتُ أنه يعيش، ليسا الفعلَ نفسه. والمقصورتان هما «الموثّق» و«المُدّعَى»، والموقفُ الأمين أن نبقيَ بينهما فاصلًا كما يفعل السجلُّ نفسه: رصدٌ مقبول واحد في 1944، وعقودٌ من الرصدات المتنازَع عليها بعده، ولا دليلَ لا يقبل الجدل على أن الطائر اختفى — ولا على أنه لم يختفِ.

وذلك ليس قصورًا في العلم، بل هو ما يبدو عليه سجلُّ نوعٍ مفتوح. فالطائر، إن وُجد أصلًا، ظلّ خارج نطاق الوضوح ثمانيةَ عقود. والحجتان — حجةُ مواصلة البحث وحجةُ إغلاق السجل — تستندان معًا إلى تلك الحقيقة الراسخة نفسها.
`,
  },
};
