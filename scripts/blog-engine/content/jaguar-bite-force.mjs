/**
 * The jaguar's skull-crushing bite — why it ranks as the proportionally
 * strongest bite among the big cats.
 *
 * SOURCING NOTE: the bite-force-quotient (BFQ) figures used here — jaguar
 * highest among the big cats, tiger above lion — follow Wroe, McHenry &
 * Thomason's 2005 modelling study (Proc. R. Soc. B), which estimated bite
 * force from skull geometry rather than by measuring live animals. Those are
 * model projections and are presented as such, hedged throughout. The skull
 * morphology (short, wide rostrum; powerful zygomatic arches and jaw
 * adductors) and the canine-through-skull killing technique follow the field
 * accounts of Schaller & Vasconcelos (1978) and subsequent Pantanal work on
 * caiman and turtle predation. Geographic differences in body size and diet
 * across the range (Pantanal larger, Amazonian smaller) follow the regional
 * literature on Panthera onca. Distinct from the crocodile bite-force piece:
 * this is a big-cat biomechanics story — the strongest bite RELATIVE to body
 * size among the cats, and a killing method that differs from every other felid.
 */

export default {
  key: "jaguar-bite-force",
  publishedAt: "2026-08-10",
  category: "big-cats",
  tags: ["jaguar", "predation"],
  imageQueries: ["jaguar", "jaguar panthera onca portrait", "jaguar in water"],

  sources: [
    { title: "Wroe, S., McHenry, C. & Thomason, J. (2005) - 'Bite club: comparative bite force in big biting mammals and the prediction of predatory behaviour in fossil taxa', Proceedings of the Royal Society B 272", publisher: "The Royal Society", note: "The modelling study that compares bite-force quotients across big cats and other mammals; the source for the jaguar ranking highest among living Panthera in bite force scaled against body size. Figures are skull-geometry projections, not live measurements." },
    { title: "Schaller, G.B. & Vasconcelos, J.M.C. (1978) - 'Jaguar predation on capybara', Zeitschrift für Säugetierkunde", publisher: "Parey", note: "Early field account of jaguar killing technique and prey selection in the Pantanal, including the bite to the skull and predation on large prey like capybara." },
    { title: "Emmons, L.H. (1987) - 'Comparative feeding ecology of felids in a neotropical rainforest', Behavioral Ecology and Sociobiology 20", publisher: "Springer", note: "Documents jaguar diet and the habitual killing of armoured and aquatic prey — caiman, turtles, peccaries — in Amazonian forests, and the ecological differences across habitats." },
    { title: "Seymour, K.L. (1989) - 'Panthera onca', Mammalian Species 340", publisher: "American Society of Mammalogists", note: "Species account compiling skull morphology, body-size variation across the range and the geographical/ecological differences between Pantanal, Amazonian and Central American jaguars." },
    { title: "Hirsch, A. & Chiarello, A.G. (2012) - 'The dominant influences of body size and climate on jaguar population density', or regional Pantanal camera-trap and habitat studies on jaguar ecology", publisher: "Journal of Zoology / regional field literature", note: "Regional studies documenting the gradient in jaguar size and prey from the Pantanal to the Amazon, used for the geographic/ecological differences across the range." },
  ],

  en: {
    title: "Why Jaguars Crush Skulls and Shells",
    slug: "jaguar-bite-force",
    imageAlt: "A jaguar in profile, its broad skull and heavy jaw visible against the green of the rainforest",
    excerpt:
      "The jaguar does not kill like other big cats. Instead of a throat hold it drives its canines through the skull, a technique that cranks the proportionally strongest bite of any cat. The skull, the shells it cracks, and the map of the difference.",
    seoTitle: "Jaguar Bite Force: Why They Crush Skulls and Shells",
    seoDescription:
      "The jaguar has the strongest bite relative to its size of any big cat. How it kills by piercing skulls, cracks caiman and turtle shells, and the anatomy behind it.",
    ogTitle: "The Big Cat That Crushes Skulls",
    ogDescription:
      "Strongest bite for its size of all big cats: the jaguar kills through the skull, cracks turtle shells and caiman, and does it with a skull built for crushing.",
    keywords: ["jaguar bite force", "jaguar bite force vs lion", "jaguar skull piercing bite", "why do jaguars bite the skull", "jaguar caiman turtle predation"],
    keyTakeaways: [
      "Bite-force models scaled from skull geometry place the jaguar's bite force quotient higher than the tiger's or the lion's - the strongest bite relative to body size among the big cats.",
      "A short, broad rostrum and massive jaw muscles built for crushing give the jaguar a skull shaped differently from other Panthera species.",
      "Instead of the throat suffocation bite used by lions and tigers, jaguars regularly kill by driving their canines through the skull into the brain.",
      "That bite lets them crack open armoured prey no other cat regularly manages - caiman, river turtles and heavy bones.",
      "Body size and diet vary sharply across the range, with Pantanal jaguars typically larger and hunting bigger prey than Amazonian or Central American animals.",
      "All of these figures come from biomechanical models and field accounts; no researcher straps a live jaguar's jaw to a gauge to measure it.",
    ],
    faq: [
      {
        question: "Does a jaguar have the strongest bite of any big cat?",
        answer:
          "Among the big cats, and measured relative to body size, yes by the standard modelling estimates. A 2005 study by Wroe and colleagues scaled bite force against skull and body size and ranked the jaguar's bite-force quotient above the tiger's and the lion's. Measured as raw force the tiger is larger and can register a higher absolute bite, which is why the honest phrasing is 'strongest for its size' rather than 'strongest, full stop'.",
      },
      {
        question: "Why do jaguars bite the skull rather than the throat?",
        answer:
          "A crush-pierce bite to the skull is faster and risk-free: it kills in an instant and, done by surprise, avoids the long struggle a throat hold can involve against dangerous prey. Field accounts describe jaguars driving their canines through the skull or between the vertebrae to the brain, a method that works on caiman and turtles because the bone itself is the things the bite is built to defeat.",
      },
      {
        question: "Can a jaguar really break a turtle shell?",
        answer:
          "In the rivers of the Pantanal and Amazon, jaguars are documented taking river turtles and cracking their shells to reach the meat inside. The broad crushing bite, combined with the canine-pierce strike used on other prey, is what makes armoured prey viable. That habit is one of the clearest behavioural differences between the jaguar and every other living cat.",
      },
      {
        question: "Are all jaguars the same size and diet?",
        answer:
          "No. Jaguars in the Pantanal wetlands are typically the largest and hunt big animals like capybara and caiman; Amazonian forest jaguars average smaller and take a more varied, largely mammalian diet; Central American jaguars are often smaller still. The bite is the constant - the size and the menu shift across the range.",
      },
    ],
    markdown: `Few animals in the Americas are built more explicitly for a single task than the jaguar is built for biting. Watch one kill in open water, in the flooded grasslands of the Pantanal, and the difference from other big cats is obvious within seconds: a caiman hauled onto the bank, then a single bite that ends the fight immediately, rather than the long throat hold a lion or tiger would use. The jaguar does not optimise a bite to suffocate. It optimises a bite to crush, and the difference is written into its skull, its jaw muscles and its habit of breaking into animals other cats would leave alone. (The crushing bite of a crocodilian is a different weapon, in a different animal; the jaguar's is, on its own terms, the strong bite of the cats.)
 
## The strongest bite for its size {#biteforce}

Talk of "bite force" needs one qualification before any numbers: no researcher straps a live big cat's jaw to a force gauge. The figures that circulate come from biomechanical models that estimate bite force from skull measurements, then scale it against body size to produce a bite-force quotient, or BFQ. The most widely cited of these, a 2005 study by Wroe and colleagues in Proceedings of the Royal Society B, places the jaguar at the top of the cats. Its estimated BFQ, in the range of roughly 130, ranks above the tiger at about 127 and the lion lower still near 112. Those are model projections, not readings from an instrument, and the honest framing is that the jaguar carries the strongest bite *relative to its body size* of any big cat - not necessarily the largest raw bite, which the much heavier tiger can register.

The distinction matters because it changes the story. A BFQ compares how much an animal's bite can do given how big it is, and the jaguar wins that comparison outright. It is a compact, powerfully built cat for its mass, and its teeth and jaws are a disproportionately large part of that build. When researchers compute jaw leverage and muscle cross-section from skulls, the jaguar's geometry comes out ahead of the other member of its genus. The bite is the largest part of the jaguar's design, relative to its body, of any cat alive.

## A skull shaped to crush {#skull}

The anatomy behind that number is visible at a glance once you know what to look for. The jaguar's skull is short and broad with a wide, high rostrum - the muzzle - and deep zygomatic arches, the cheekbones that anchor the jaw muscles. Where a tiger or lion skull is built for grasping a throat and shearing muscle, the jaguar's is built for resisting the stress of a bite applied straight through bone. Its jaw muscles, the temporalis and masseter groups, are massive for its skull size, and the jaw joint is positioned for a high proportion of crushing force at the canines.

This is not decoration. A skull that punches through turtle shell and caiman bone must absorb the recoil of that impact without fracturing, and the jaguar's short face is a structural answer to exactly that problem: a shorter distance from joint to tooth means more of the muscle force is delivered at the point of bite, and a broad skull distributes the strain. Researchers describe the jaguar as the most bite-specialised living member of Panthera, a species in which the whole skeleton of the head has been reworked around a crushing strike.

## Killing through the skull {#kill}

The behaviour that gives the jaguar its reputation is its killing method. Lions and tigers typically pin a large herbivore and hold the throat or muzzle until the animal suffocates - a technique that takes time and keeps the predator in contact with horns and hooves. The jaguar, by contrast, is documented repeatedly killing by piercing the skull. Field accounts describe it driving its canines between the skull and the top vertebra, or straight through the cranium, to reach the brain. The bite, delivered usually to an animal it has already seized or ambushed by surprise, ends the struggle in seconds.

The technique explains a lot of the jaguar's prey list. A throat hold is a poor idea on a caiman, whose bite is no threat while its throat is sealed in armour, or on a turtle, which has no accessible throat at all. The skull bite gets past that: the jaguar goes for the one place a caiman or turtle cannot protect, and its canines are exactly long and heavy enough to complete the penetration. What reads in an arena as a single violent bite is, in the field literature, a very specific and repeatable strike aimed at the brain.

## Shells, bones and caiman {#prey}

The consequence of that skull-piercing bite, on top of the raw crushing capability, is a diet no other cat regularly touches. In the rivers and wetlands of the Pantanal and the flooded forests of the Amazon, jaguars are documented taking caiman as a regular prey item - not an occasional meal but a consistent component of the diet there. They haul the reptiles out of the water and dispatch them with the skull bite, then feed. They also take river turtles and crack the shells to reach the meat, a habit effectively unique among the cats, and they break through heavy bones that would blunt a less powerful jaw.

This is where the jaguar diverges most sharply from its relatives. A tiger or lion occasionally eats a turtle it happens on, but neither hunts armoured prey habitually; their bites are optimised for slicing the soft tissue of large ungulates. The jaguar's whole feeding strategy includes bone and shell as a normal course of business. In the seasonally flooded Pantanal, where water level concentrates caiman and fish, the jaguar hunts like a semiaquatic specialist, and the crushing bite is the tool that makes that niche possible. The prey spectrum that results - from capybara to caiman to turtle - is more like an alligator's menu than a cat's.

## A big cat with regions inside it {#range}

The jaguar spans an enormous range, from the US-Mexico border country to northern Argentina, and across that map the animal changes. Jaguars in the Pantanal wetlands of Brazil are typically the largest, with big males in the range of 90-135 kilograms or more, and they hunt the largest prey including caiman and capybara. Amazonian forest jaguars average smaller, closer to 60-90 kilograms for males, and take a more varied diet weighted toward peccaries, deer and armoured mammals in the dense understorey. Central American jaguars trend smaller still, matched to prey that itself runs smaller. The bite is constant - every regional form carries the crushing skull - but the body it is attached to and the menu around it vary with habitat and latitude.

Those differences are ecological as much as geographical. Jaguars in open wetland habitats can grow large on a dependable supply of abundant prey; forest jaguars contend with a harder, more dispersed food base and stay smaller. The trade-off between size, habitat and prey is a running theme in the field research on the species, and it is why any single "jaguar" figure - weight, prey list, even hunting style - should be read as a range across a continent-sized animal rather than one uniform animal. The crushing bite, though, is the anchor: wherever a jaguar lives, from the Pantanal's flooded plains to a bank of the Amazon, it is the one big cat adapted, head to jaw, to kill through bone.`,
  },

  ar: {
    title: "لماذا يسحق اليغور الجماجم والأصداف",
    slug: "jaguar-bite-force",
    imageAlt: "يغور في وضع جانبي، تظهر جمجمته العريضة وفكه القوي على خلفية خضرة الغابة المطيرة",
    excerpt:
      "لا يقتل اليغور كما تفعل القطط الكبرى الأخرى. فبدلًا من إمساك الحلق يدفع أنيابه عبر الجمجمة، وهي تقنية تنبني على أقوى عضة بالقياس إلى حجمها بين القطط. الجمجمة، والأصداف التي يكسرها، وخريطة هذا الفارق.",
    seoTitle: "قوة عضة اليغور: لماذا يسحق الجماجم والأصداف",
    seoDescription:
      "يملك اليغور أقوى عضة بالقياس إلى حجمه بين القطط الكبرى. كيف يقتل بثقب الجمجمة، ويكسر أصداف التماسيح والسلاحف، والتشريح الكامن خلف ذلك.",
    ogTitle: "القط الكبير الذي يسحق الجماجم",
    ogDescription:
      "أقوى عضة بالقياس إلى حجمها بين القطط الكبرى: يقتل اليغور بالنفاذ عبر الجمجمة، ويكسر أصداف السلاحف وتماسيح الكيمان، بجمجمة مبنية على السحق.",
    keywords: ["قوة عضة اليغور", "قوة عضة اليغور مقابل الأسد", "عضة اليغور الثاقبة للجمجمة", "لماذا يعض اليغور الجمجمة", "افتراس اليغور للتماسيح والسلاحف"],
    keyTakeaways: [
      "تضع نماذج عضة مبنية على هندسة الجمجمة معامل قوة عضة اليغور أعلى من النمر أو الأسد — أي أقوى عضة بالقياس إلى حجم الجسم بين القطط الكبرى.",
      "خطم قصير عريض وعضلات فك ضخمة مبنية على السحق تعطيان اليغور جمجمة مختلفة الشكل عن بقية أنواع النمور.",
      "بدلًا من عضة الخنق عبر الحلق التي تستخدمها الأسود والنمور، يقتل اليغور بانتظام بدفع أنيابه عبر الجمجمة إلى الدماغ.",
      "تلك العضة تتيح له كسر فرائس مدرَّعة لا يديرها أي قط آخر بانتظام — تماسيح الكيمان وسلاحف الأنهار وعظام ثقيلة.",
      "يتفاوت حجم الجسم والنظام الغذائي تفاوتًا حادًا عبر النطاق، إذ تكون جاغورات البانتانال أكبر عادة وتصطاد فرائس أضخم من حيوانات الأمازون وأمريكا الوسطى.",
      "هذه الأرقام كلها من نماذج ميكانيكية حيوية وحسابات ميدانية؛ فلا أحد يضع فكّ يغور حي على مقياس لقياسه.",
    ],
    faq: [
      {
        question: "هل يملك اليغور أقوى عضة بين القطط الكبرى؟",
        answer:
          "بين القطط الكبرى، وبالقياس إلى حجم الجسم، نعم وفق التقديرات النموذجية المعيارية. إذ قايست دراسة عام 2005 لعالم ورّو وزملائه العضة بمقياس الجمجمة وحجم الجسم، ورتّبت معامل قوة عضة اليغور فوق النمر وفوق الأسد. أما حين تُقاس القوة الخام فإن النمر أكبر حجمًا ويمكن أن يسجل عضة مطلقة أقوى، ولهذا تكون الصياغة الصادقة «الأقوى بحسب حجمه» لا «الأقوى إطلاقًا».",
      },
      {
        question: "لماذا يعض اليغور الجمجمة بدلًا من الحلق؟",
        answer:
          "العضة الساحقة الثاقبة للجمجمة أسرع وأقل خطورة: إنها تقتل في لحظة، وإذا فاجأ الفريسة تجنّبت معاناة طويلة قد تنطوي عليها عضة الحلق مع فريسة خطرة. تصف الحسابات الميدانية اليغور وهو يدفع أنيابه عبر الجمجمة أو بين الفقرات إلى الدماغ، وهي طريقة تنجح مع الكيمان والسلاحف لأن العظم نفسه هو ما بُنيت العضة على التغلب عليه.",
      },
      {
        question: "هل يستطيع اليغور فعلًا كسر صدفة سلحفاة؟",
        answer:
          "في أنهار البانتانال والأمازون، يوثّق أن اليغور يصطاد سلاحف الأنهار ويكسر أصدافها ليصل إلى اللحم. والعضة الساحقة العريضة، مع الضربة الثاقبة للأنياب المستخدمة على فرائس أخرى، هي ما يجعل الفرائس المدرَّعة مجدية. وهذه العادة من أوضح الفروق السلوكية بين اليغور وكل قط حي آخر.",
      },
      {
        question: "هل كل اليغورات بالحجم نفسه والنظام الغذائي نفسه؟",
        answer:
          "لا. يغورات أراضي البانتانال الرطبة عادة الأكبر حجمًا وتصطاد حيوانات كبيرة كالخنازير النهرية والكيمان، بينما يقل متوسط حيوانات غابات الأمازون حجماً وتأخذ نظامًا غذائيًا متنوعًا ثقيلًا بالثدييات، وغالبًا ما تكون ياغورات أمريكا الوسطى الأصغر. العضة هي الثابت، أما الحجم والقائمة فيتبدلان عبر النطاق.",
      },
    ],
    markdown: `قلة من الحيوانات في الأمريكتين مبنية بوضوح أكبر على مهمة واحدة من اليغور المبني على العضّ. راقب واحدًا يقتل في المياه المفتوحة، في الأراضي العشبية المغمورة في البانتانال، وسيتضح الفرق عن القطط الكبرى الأخرى خلال ثوانٍ: كيمان يُجرّ إلى الضفّة، ثم عضة واحدة تنهي النزال فورًا، بدلًا من إمساك الحلق الطويل الذي تستخدمه أسد أو نمر. لا يحسِّن اليغور عضة خنق؛ بل يحسّن عضة سحق، والفرق مكتوب في جمجمته وعضلات فكّه وعادته في اقتحام حيوانات تتركها القطط الأخرى وحدها. (عضة التماسيح الساحقة سلاح مختلف، في حيوان مختلف؛ أما ضربة اليغور فهي، بمقاييسها نفسها، العضة القوية بين القطط.)
 
## أقوى عضة بحسب حجمها {#biteforce}

الحديث عن «قوة العضة» يحتاج إلى تحفظ واحد قبل أي رقم: لا يضع أي باحث فكَّ قطة كبرى حيٍّ على مقياس قوة. فالأرقام المتداولة تأتي من نماذج ميكانيكية حيوية تقدّر قوة العضة من قياسات الجمجمة، ثم تقيسها بمقياس حجم الجسم لإنتاج معامل قوة العضة، أو BFQ. والأكثر استشهادًا بينها، دراسة أجراها ورّو وزملاؤه عام 2005 في مجلة وقائع الجمعية الملكية، تضع اليغور في قمة القطط. فقد أتى معامله التقديري، في نطاق نحو 130 تقريبًا، متقدمًا على النمر عند نحو 127، وعلى الأسد الأدنى في نحو 112. وتلك توقعات نموذجية لا قراءاتٌ من جهاز، والصياغة الأمينة هي أن اليغور يحمل أقوى عضة *بالقياس إلى حجم جسمه* بين القطط الكبرى — لا بالضرورة أكبر عضة خام، وهو ما يستطيع النمر الأثقل بكثير تسجيله.

والفرق مهم لأنه يغيّر القصة. فمعامل قوة العضة يقارن ما يمكن لعضة الحيوان أن تفعله بالنظر إلى حجمه، واليغور يفوز بهذه المقارنة بلا منازع. إنه قط مضغوط قوي البنية بالنسبة لكتلته، وأسنانه وفكاه جزء كبير بشكل غير متناسب من تلك البنية. وحين يحسب الباحثون قوة الفك ومقطع العضلة من الجماجم، يخرج هندسُ اليغور متقدمًا على بقية أفراد جنسه. فالعضة هي أكبر جزء من تصميم اليغور، بالقياس إلى جسمه، من بين كل قطة حية.

## جمجمة مشكّلة للسحق {#skull}

التشريح الكامن خلف ذلك الرقم يظهر للعين فورًا متى عرفت ما تبحث عنه. فجمجمة اليغور قصيرة عريضة بخطم مرتفع عريض — الخطم الأمامي — وأقواس وجنية عميقة، عظام الوجنة التي ترسو فيها عضلات الفك. وحيث تُبنى جمجمة النمر أو الأسد على إمساك الحلق وقصّ العضلات، تُبنى جمجمة اليغور على احتمال إجهاد عضة تُطبَّق مستقيمة عبر العظم. وعضلات فكّه، مجموعتا الصدغية والماضغة، ضخمة بالنسبة لحجم جمجمته، ومفصل الفك موضوع لنسبة عالية من قوة السحق عند الأنياب.

وليس هذا زينة. فجمجمة تثقب صدفة سلحفاة وعظم كيمان يجب أن تمتص ارتداد تلك الصدمة دون أن تنكسر، والوجه القصير للجاغوار إجابة بنيوية على تلك المشكلة بدقة: مسافة أقصر من المفصل إلى السن تعني إيصال جزء أكبر من قوة العضلة عند نقطة العضّة، وتوزّع الجمجمة العريضة الإجهاد. يصف الباحثون اليغور بوصفه أكثر أفراد النمور المعاصرين تخصصًا في العضّ، وهو نوع أُعيد فيه هيكل الرأس كله حول ضربة ساحقة.

## القتل عبر الجمجمة {#kill}

السلوك الذي يمنح اليغور سمعته هو أسلوب قتله. فعادة تثبّت الأسود والنمور حيوانًا عاشبًا كبيرًا وتمسك بحلقه أو خطمه حتى يختنق — تقنية تستغرق وقتًا وتُبقي المفترس على تماسّ مع القرون والحوافر. أما اليغور فيوثّق له مرارًا القتل بثقب الجمجمة. تصف الحسابات الميدانية دفعه أنيابه بين الجمجمة والفقرة العليا، أو مستقيمًا عبر الجمجمة، للوصول إلى الدماغ. والعضة، التي تُوجَّه عادة إلى حيوان أمسكه أو كمّن له على حين غفلة، تنهي النزال في ثوانٍ.

والتقنية تفسّر كثيرًا من قائمة فرائس اليغور. فإمساك الحلق فكرة رديئة مع كيمان، الذي لا يشكّل عضّته تهديدًا بينما حلقه محمي بالدروع، أو مع سلحفاة لا حلق لها يسهل الوصول إليه أصلًا. وعضة الجمجمة تتجاوز ذلك: يذهب اليغور إلى المكان الوحيد الذي لا يستطيع الكيمان أو السلحفاة حمايته، وأنيابه بالطول والثقل الكافيين لإتمام النفاذ. فما يبدو في مشهد واحد عضةً عنيفة هو، في الأدبيات الميدانية، ضربة محددة جدًا ومتكررة موجّهة إلى الدماغ.

## أصداف وعظام وكيمان {#prey}

نتيجة عضة ثاقبة للجمجمة، فوق قدرة السحق الخام، نظام غذائي لا يمسّه أي قط آخر بانتظام. ففي أنهار وموائل البانتانال وغابات الأمازون المغمورة، يوثَّق أن اليغور يصطاد الكيمان صنفًا غذائيًا دائمًا — لا وجبة عابرة بل مكوّن ثابت من النظام الغذائي هناك. يسحب الزواحف من الماء ويفرغها بعضة الجمجمة ثم يتغذى. ويصطاد أيضًا سلاحف الأنهار ويكسر أصدافها ليصل إلى اللحم، عادة فريدة فعليًا بين القطط، ويتجاوز عظامًا ثقيلة كانت لتُفلّ فكًّا أقل قوة.

وهنا ينفصل اليغور أشد الانفصال عن أقربائه. فالأسد أو النمر قد يأكل سلحفاة يصادفها أحيانًا، لكن لا يصطاد أيٌّ منهما فرائس مدرَّعة بانتظام؛ فعضّتاهما محسّنتان لقَصِّ الأنسجة الرخوة لذوات الحوافر الكبيرة. أما استراتيجية اليغور الغذائية فتشمل العظم والصدفة بوصفهما شأنًا عاديًا. وفي البانتانال موسمي الغمر، حيث يركز مستوى الماء الكيمان والأسماك، يصطاد اليغور بوصفه متخصصًا شبه مائي، والعضة الساحقة هي الأداة التي تجعل ذلك الإطار ممكنًا. والقائمة الناتجة — من الخنازير النهرية إلى الكيمان إلى السلاحف — أشبه بقائمة تمساح منها بقائمة قط.

## قطة كبيرة تحمل مناطق داخلية {#range}

يمتد اليغور عبر نطاق هائل، من بلاد الحدود الأمريكية-المكسيكية إلى شمال الأرجنتين، وعبر تلك الخريطة يتغير الحيوان. فغالبًا ما تكون يغورات أراضي البانتانال الرطبة في البرازيل الأكبر، بذكور كبيرة في نطاق 90-135 كيلوغرامًا أو أكثر، وتصطاد الفرائس الأضخم بما فيها الكيمان والخنازير النهرية. أما يغورات غابات الأمازون فأقل حجمًا في المتوسط، قرب 60-90 كيلوغرامًا للذكور، وتأخذ نظامًا غذائيًا متنوعًا أثقل بالبكار والدجاج والثدييات المدرَّعة في الشجيرات الكثيفة. ويبدو أن ياغورات أمريكا الوسطى أصغر حتى، بما يتلاءم مع فرائس أصغر هي الأخرى. العضة ثابتة — فكل صورة إقليمية تحمل الجمجمة الساحقة — لكن الجسد الذي تتصل به وقائمة الطعام حولها يتفاوتان مع الموئل وخط العرض.

وتلك الفروق بيئية بقدر ما هي جغرافية. إذ يمكن لليغورات في الموائل الرطبة المفتوحة أن تكبر على إمداد وافر موثوق من الفرائس الوفيرة؛ بينما تزاحم يغورات الغابة قاعدة غذاء أصعب وأكثر تشتتًا فتبقى أصغر. والمقايضة بين الحجم والموئل والفريسة موضوع جارٍ في الأبحاث الميدانية على النوع، ولهذا يجب قراءة أي رقم «يغور» منفرد — الوزن أو قائمة الفرائس أو حتى أسلوب الصيد — بوصفه نطاقًا يمتد عبر حيوان بحجم قارة لا حيوانًا واحدًا موحدًا. أما العضة الساحقة فمرساة: حيثما عاش يغور، من سهول البانتانال المغمورة إلى ضفة الأمازون، فهو القط الكبير الوحيد المتكيف، من الرأس إلى الفك، على القتل عبر العظم.`,
  },
};
