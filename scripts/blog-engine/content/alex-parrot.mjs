/**
 * Alex the African grey parrot.
 *
 * SOURCING NOTE: exceptionally strong for an animal-cognition topic. Irene
 * Pepperberg's work spans three decades of peer-reviewed publication, and the
 * protocols were explicitly designed to exclude the Clever Hans effect — which
 * is what separates this from most talking-animal claims.
 */

export default {
  key: "alex-parrot",
  publishedAt: "2026-08-08",
  category: "behaviour",
  tags: ["birds", "animal-intelligence", "communication", "field-research"],
  imageQueries: [
    "African grey parrot Psittacus erithacus",
    "African grey parrot portrait",
    "grey parrot bird close up",
  ],

  sources: [
    { title: "Pepperberg, I.M. (1999) — The Alex Studies: Cognitive and Communicative Abilities of Grey Parrots", publisher: "Harvard University Press", note: "Book-length synthesis of the research programme, its methods and results." },
    { title: "Pepperberg, I.M. (1987) — 'Acquisition of the same/different concept by an African Grey parrot', Animal Learning & Behavior 15", publisher: "Psychonomic Society", note: "Demonstration of abstract categorical judgement rather than trained association." },
    { title: "Pepperberg, I.M. & Gordon, J.D. (2005) — 'Number comprehension by a grey parrot, including a zero-like concept', Journal of Comparative Psychology 119", publisher: "American Psychological Association", note: "Numerical competence including a concept of absence." },
    { title: "Pfungst, O. (1911) — Clever Hans (The Horse of Mr. von Osten)", publisher: "Henry Holt", note: "The classic case that established why unintentional cueing must be controlled for; the reason Alex's protocols were designed as they were." },
  ],

  en: {
    title: "Alex the Parrot: The Bird That Forced Science to Redefine 'Bird Brain'",
    slug: "alex-the-parrot",
    imageAlt: "An African grey parrot looking directly at the camera",
    excerpt:
      "A parrot bought from a pet shop spent thirty years in a laboratory answering questions about colour, shape and number — under protocols specifically built to prove he was not simply reading his trainer.",
    seoTitle: "Alex the Parrot: What 30 Years of Research Actually Proved",
    seoDescription:
      "Alex the African grey parrot could identify colours, shapes, materials and quantities, and grasped a concept of zero. The experiments and their controls.",
    ogTitle: "Alex the Parrot",
    ogDescription:
      "Thirty years of experiments designed to rule out the one explanation that had ruined every previous case.",
    keywords: ["alex the parrot", "african grey parrot intelligence", "irene pepperberg", "can parrots understand words", "animal cognition"],
    keyTakeaways: [
      "Alex was an African grey parrot studied by Irene Pepperberg from 1977 until his death in 2007.",
      "He could identify around 50 objects, seven colours, five shapes, and quantities up to six.",
      "He answered abstract questions — for example, which of two objects was different, and in what respect.",
      "He demonstrated a concept resembling zero, spontaneously using 'none' when no object matched a question.",
      "The protocols were designed to exclude unintentional cueing, the flaw that discredited the Clever Hans case.",
      "The research shifted the mainstream position on whether birds could handle abstract categories at all.",
    ],
    faq: [
      {
        question: "Did Alex the parrot actually understand what he was saying?",
        answer:
          "He demonstrably did more than repeat. He answered novel questions about objects he had not been trained on in that combination — naming the colour of an object he had never been asked about, or identifying which of two items differed and in what respect. That requires applying a category, not reproducing a memorised response.",
      },
      {
        question: "How many words did Alex know?",
        answer:
          "He had labels for roughly 50 objects, seven colours, five shapes, and quantities up to six, plus concepts including same, different, bigger, smaller and none. The count matters less than what he could do with them — combining labels to answer questions he had not encountered before.",
      },
      {
        question: "What was the Clever Hans problem and how was it avoided?",
        answer:
          "Clever Hans was a horse that appeared to do arithmetic but was actually reading unconscious cues from the person asking. It is the standard failure mode for animal-cognition claims. Alex's protocols used questioners who did not know the correct answer, varied who asked, and used novel combinations — so cueing could not produce the results.",
      },
      {
        question: "What did Alex say at the end?",
        answer:
          "The reported last words to Pepperberg were the same phrase he said every evening: 'You be good. I love you. See you tomorrow.' It is widely quoted and worth flagging as a routine phrase from a nightly exchange rather than an unusual final statement — which is how it is often presented.",
      },
    ],
    markdown: `In 1977 a graduate student bought an African grey parrot from a Chicago pet shop. She did not select him for aptitude; the shop chose the bird, specifically so that nobody could later claim she had picked an exceptional individual.

She called him Alex — an acronym for Avian Learning EXperiment.

He worked with her for thirty years.

## The problem the research had to solve {#the-problem}

To understand why the protocols were built the way they were, you need the case that haunts this entire field.

In early twentieth-century Berlin, a horse called Hans appeared to perform arithmetic, tapping out answers with his hoof. Investigation established that Hans could not do arithmetic. He was reading minute, unconscious changes in the posture and expression of the person asking — tension building as the count approached the right number, and releasing when he reached it.

The horse was doing something genuinely impressive. It was not the thing everyone thought.

Since then, any claim about animal cognition has had to demonstrate that the animal is not simply reading the human. Most popular claims about talking animals fail exactly here.

So Alex's protocols were built around it. Questions were asked by people who did not know the answer. The questioner varied. Objects and combinations were novel, so a memorised response could not produce a correct answer. Trials were recorded and scored by people who had not been present.

That design is the reason the results carry weight.

## What he could do {#capabilities}

Alex acquired labels for roughly fifty objects, seven colours, five shapes, and quantities up to six, along with concepts including *same*, *different*, *bigger*, *smaller*, and *none*.

The count is less interesting than the combination.

Shown a tray of objects he had not seen arranged that way, and asked "what colour is the wood?", he would answer correctly — requiring him to identify the material category, locate the object in that category, and report a different attribute of it.

Asked "how many blue block?", he would give the number, ignoring the other objects.

Shown two objects and asked "what's different?", he would answer with the relevant dimension — colour, shape or material. This is an abstract judgement: the answer is not a property of either object but a relation between them.

That last capability was, at the time, widely believed to be beyond birds.

## The zero {#zero}

The most-cited moment came unprompted.

Alex was being asked about a set of objects and the question concerned a category with no members — for example, how many objects of a particular colour were present, when none were.

He said "none".

He had not been trained to produce it in that context. He had encountered the word in a different setting and applied it to the absence of a quantity.

That is a concept of zero, or something close to it. Zero is cognitively unusual: it is not a property you can point at. Human mathematics took a long time to formalise it, and young children acquire it later than the counting numbers.

Subsequent work tested this systematically rather than resting on the spontaneous instance, and found the numerical competence held up.

## Why African greys {#why-parrots}

The choice of species was not arbitrary.

Parrots are among the few animals capable of producing human speech sounds, which removes an enormous methodological obstacle. Most animal-cognition research has to infer understanding from button presses, symbol boards or gaze direction. A parrot can be asked a question in English and answer in English.

That is not evidence of intelligence in itself — vocal mimicry is a separate ability from comprehension. But it means that if the animal does understand, the understanding can be expressed directly.

The cognitive architecture is the other half. Bird brains pack neurons far more densely than mammalian cortex, so small absolute brain size does not imply few neurons. Parrots and corvids both show cognitive performance comparable to primates on several tasks, along an evolutionary path that separated from ours around three hundred million years ago.

And cognition in birds is not confined to the laboratory. {{link:honeyguide-humans|The greater honeyguide}} learns which human signal to respond to and leads people to bees' nests — a bird acquiring a convention shared with another species entirely, in the wild, with no training.

## The limits {#limits}

Pepperberg was consistently careful about what the work did and did not show, and it is worth preserving that care.

**Supported:** that Alex used labels referentially, applied abstract categories, answered novel questions, and handled small quantities including a concept of absence.

**Not claimed:** that he had language. Alex did not use grammar, did not produce novel sentences, and did not discuss anything beyond the immediate situation. Human language does all of those things, and the research never asserted otherwise.

The distinction matters because the popular version tends to collapse it. "A parrot that could talk" is not the finding. "A parrot that could apply abstract categories and answer questions about them" is, and it is a more interesting result.

The same discipline separates solid work from overreach elsewhere in this field — in {{link:elephant-mourning|research on elephant responses to death}}, and in the claims that circulate about {{link:octopus-intelligence|octopus consciousness}}.

## What it changed {#legacy}

Before this work, the mainstream position was that abstract categorical reasoning was largely restricted to primates and perhaps a few other mammals. Birds were held to be capable of impressive association but not of the underlying concepts.

Alex made that position untenable. Not by one dramatic demonstration, but by three decades of controlled trials that critics could examine and did.

He died in 2007, at thirty-one — young for an African grey, which can live several decades longer.

The last words reported to Pepperberg were the phrase he said every night when she left: *You be good. I love you. See you tomorrow.* It is quoted everywhere, usually as though it were a final message. It was a nightly routine, which is arguably more affecting and is certainly more accurate.

The research continued with other parrots. But the specific value of Alex was cumulative: thirty years of one individual, tested repeatedly under controls designed by someone who expected to be doubted, which is why the results survived the doubt.
`,
  },

  ar: {
    title: "الببغاء أليكس: الطائر الذي أجبر العلم على إعادة تعريف «دماغ الطائر»",
    slug: "alex-the-parrot",
    imageAlt: "ببغاء رمادي أفريقي ينظر مباشرة إلى الكاميرا",
    excerpt:
      "ببغاء اشتُري من متجر حيوانات أليفة قضى ثلاثين عامًا في مختبر يجيب عن أسئلة في اللون والشكل والعدد — بموجب بروتوكولات صُممت خصيصًا لإثبات أنه لا يقرأ مدربته ببساطة.",
    seoTitle: "الببغاء أليكس: ما أثبتته ثلاثون عامًا من البحث فعلًا",
    seoDescription:
      "استطاع الببغاء الرمادي أليكس تمييز الألوان والأشكال والمواد والكميات، وأدرك مفهومًا للصفر. التجارب وضوابطها.",
    ogTitle: "الببغاء أليكس",
    ogDescription: "ثلاثون عامًا من التجارب صُممت لاستبعاد التفسير الوحيد الذي أفسد كل حالة سابقة.",
    keywords: ["الببغاء أليكس", "ذكاء الببغاء الرمادي", "إيرين بيبربيرغ", "هل تفهم الببغاوات الكلمات", "إدراك الحيوان"],
    keyTakeaways: [
      "كان أليكس ببغاءً رماديًا أفريقيًا درسته إيرين بيبربيرغ من 1977 حتى موته عام 2007.",
      "استطاع تمييز نحو 50 شيئًا وسبعة ألوان وخمسة أشكال وكميات حتى ستة.",
      "أجاب عن أسئلة مجردة — مثلًا أي من شيئين مختلف، وفي أي وجه.",
      "أبدى مفهومًا يشبه الصفر، فاستخدم تلقائيًا كلمة «لا شيء» حين لم يطابق أي شيء السؤال.",
      "صُممت البروتوكولات لاستبعاد الإيحاء غير المقصود، وهو الخلل الذي أسقط قضية «هانز الذكي».",
      "أزاح البحث الموقف السائد بشأن قدرة الطيور على التعامل مع الفئات المجردة أصلًا.",
    ],
    faq: [
      {
        question: "هل كان أليكس يفهم فعلًا ما يقوله؟",
        answer:
          "كان يفعل على نحو ظاهر أكثر من التكرار. فقد أجاب عن أسئلة جديدة حول أشياء لم يُدرَّب عليها بذلك التركيب — كتسمية لون شيء لم يُسأل عنه قط، أو تحديد أي شيئين اختلف وفي أي وجه. وهذا يتطلب تطبيق فئة لا استرجاع استجابة محفوظة.",
      },
      {
        question: "كم كلمة كان أليكس يعرف؟",
        answer:
          "كانت لديه تسميات لنحو 50 شيئًا وسبعة ألوان وخمسة أشكال وكميات حتى ستة، إضافة إلى مفاهيم منها «نفسه» و«مختلف» و«أكبر» و«أصغر» و«لا شيء». والعدد أقل أهمية مما كان يستطيع فعله بها — أي تركيب التسميات للإجابة عن أسئلة لم يصادفها من قبل.",
      },
      {
        question: "ما مشكلة «هانز الذكي» وكيف تُفوديت؟",
        answer:
          "كان هانز حصانًا بدا يجري حسابًا بينما كان في الحقيقة يقرأ إشارات لاواعية من السائل. وهي وضع الفشل المعياري لدعاوى إدراك الحيوان. وقد استخدمت بروتوكولات أليكس سائلين لا يعرفون الجواب الصحيح، ونوّعت من يسأل، واستعملت تركيبات جديدة — فلم يكن الإيحاء ليُنتج النتائج.",
      },
      {
        question: "ماذا قال أليكس في النهاية؟",
        answer:
          "الكلمات الأخيرة المذكورة لبيبربيرغ هي العبارة نفسها التي كان يقولها كل مساء: «كن طيبًا. أحبك. أراك غدًا». وهي مقتبسة على نطاق واسع، ويجدر التنبيه إلى أنها عبارة روتينية من تبادل ليلي لا تصريحًا أخيرًا غير معتاد — وهو ما تُقدَّم به غالبًا.",
      },
    ],
    markdown: `في عام 1977 اشترت طالبة دراسات عليا ببغاءً رماديًا أفريقيًا من متجر حيوانات أليفة في شيكاغو. ولم تختره لنجابته؛ بل اختار المتجر الطائر، تحديدًا حتى لا يزعم أحد لاحقًا أنها انتقت فردًا استثنائيًا.

وسمّته أليكس — وهو اختصار لـ«تجربة التعلم الطيري».

وعمل معها ثلاثين عامًا.

## المشكلة التي كان على البحث حلّها {#the-problem}

لفهم سبب بناء البروتوكولات على النحو الذي بُنيت به، تحتاج إلى القضية التي تطارد هذا الحقل كله.

ففي برلين مطلع القرن العشرين، بدا حصان اسمه هانز يجري عمليات حسابية، فيدقّ الإجابات بحافره. وأثبت التحقيق أن هانز لا يستطيع الحساب، بل كان يقرأ تغيرات دقيقة لاواعية في وضعية السائل وتعبيره — توترًا يتصاعد مع اقتراب العدّ من الرقم الصحيح، ويرتخي حين يبلغه.

كان الحصان يفعل شيئًا مبهرًا فعلًا. لكنه لم يكن الشيء الذي ظنه الجميع.

ومنذ ذلك الحين، صار على أي دعوى بشأن إدراك الحيوان أن تبرهن أن الحيوان لا يقرأ الإنسان ببساطة. وأغلب الدعاوى الشائعة عن الحيوانات المتكلمة تفشل هنا بالضبط.

فبُنيت بروتوكولات أليكس حول ذلك. فكان يسأل أشخاص لا يعرفون الجواب. وكان السائل يتنوع. وكانت الأشياء والتركيبات جديدة، فلا تستطيع استجابة محفوظة إنتاج جواب صحيح. وكانت المحاولات تُسجَّل ويُصححها من لم يكونوا حاضرين.

وذلك التصميم هو سبب ثقل النتائج.

## ماذا كان يستطيع {#capabilities}

اكتسب أليكس تسميات لنحو خمسين شيئًا وسبعة ألوان وخمسة أشكال وكميات حتى ستة، إلى جانب مفاهيم منها *نفسه* و*مختلف* و*أكبر* و*أصغر* و*لا شيء*.

والعدد أقل إثارة للاهتمام من التركيب.

فحين يُعرض عليه صينية أشياء لم يرها مرتبة بذلك الشكل، ويُسأل «ما لون الخشب؟»، كان يجيب صوابًا — وهذا يتطلب منه تحديد فئة المادة، وتحديد الشيء داخل تلك الفئة، والإبلاغ عن صفة أخرى له.

وحين يُسأل «كم مكعبًا أزرق؟»، كان يعطي العدد، متجاهلًا الأشياء الأخرى.

وحين يُعرض عليه شيئان ويُسأل «ما المختلف؟»، كان يجيب بالبُعد ذي الصلة — لونًا أو شكلًا أو مادة. وهذا حكم مجرد: فالجواب ليس صفة في أي من الشيئين بل علاقة بينهما.

وتلك القدرة الأخيرة كانت حينها يُعتقد على نطاق واسع أنها فوق طاقة الطيور.

## الصفر {#zero}

جاءت أكثر اللحظات استشهادًا دون إيعاز.

فقد كان أليكس يُسأل عن مجموعة أشياء والسؤال يخص فئة بلا أعضاء — مثلًا كم شيئًا بلون بعينه موجود، حين لا يوجد أي منها.

فقال «لا شيء».

ولم يكن قد دُرِّب على إنتاجها في ذلك السياق. بل صادف الكلمة في موضع مختلف وطبّقها على غياب كمية.

وذلك مفهوم للصفر، أو قريب منه. والصفر غير معتاد إدراكيًا: فهو ليس خاصية يمكن الإشارة إليها. وقد استغرقت الرياضيات البشرية زمنًا طويلًا لصياغته، ويكتسبه الأطفال الصغار بعد أعداد العدّ.

وقد اختبرت أعمال لاحقة هذا منهجيًا بدل الاتكاء على الواقعة التلقائية، فوجدت أن الكفاءة العددية صمدت.

## لماذا الببغاوات الرمادية {#why-parrots}

لم يكن اختيار النوع اعتباطيًا.

فالببغاوات من الحيوانات القليلة القادرة على إنتاج أصوات الكلام البشري، وهذا يزيل عقبة منهجية هائلة. إذ يضطر أغلب بحث إدراك الحيوان إلى استنتاج الفهم من ضغطات أزرار أو لوحات رموز أو اتجاه النظر. أما الببغاء فيمكن أن يُسأل بالإنجليزية ويجيب بالإنجليزية.

وليس ذلك دليلًا على الذكاء في ذاته — فالمحاكاة الصوتية قدرة منفصلة عن الفهم. لكنه يعني أنه إن كان الحيوان يفهم فعلًا، أمكن التعبير عن الفهم مباشرة.

والبنية الإدراكية هي النصف الآخر. فأدمغة الطيور الخلايا العصبية بكثافة تفوق القشرة الثديية بكثير، فصغر حجم الدماغ المطلق لا يعني قلة الخلايا. وتُظهر الببغاوات والغرابيات معًا أداءً إدراكيًا يقارن بالرئيسيات في عدة مهام، عبر مسار تطوري انفصل عن مسارنا قبل نحو ثلاثمئة مليون سنة.

والإدراك عند الطيور ليس محصورًا في المختبر. فـ{{link:honeyguide-humans|طائر دليل العسل الكبير}} يتعلم أي إشارة بشرية يستجيب لها ويقود الناس إلى أعشاش النحل — طائرٌ يكتسب عرفًا مشتركًا مع نوع آخر تمامًا، في البرية، بلا تدريب.

## الحدود {#limits}

كانت بيبربيرغ حريصة باستمرار على ما أظهره العمل وما لم يظهره، ويجدر حفظ ذلك الحرص.

**مسنود:** أن أليكس استخدم التسميات إشاريًا، وطبّق فئات مجردة، وأجاب عن أسئلة جديدة، وتعامل مع كميات صغيرة بما فيها مفهوم للغياب.

**غير مزعوم:** أنه امتلك لغة. فأليكس لم يستخدم قواعد نحوية، ولم ينتج جملًا جديدة، ولم يتحدث عن شيء يتجاوز الموقف المباشر. واللغة البشرية تفعل ذلك كله، ولم يزعم البحث قط خلاف ذلك.

والتمييز مهم لأن النسخة الشائعة تميل إلى طيّه. فـ«ببغاء يستطيع الكلام» ليست النتيجة. بل «ببغاء يستطيع تطبيق فئات مجردة والإجابة عن أسئلة عنها»، وهي نتيجة أكثر إثارة للاهتمام.

والانضباط نفسه يفصل العمل المتين عن المبالغة في مواضع أخرى من هذا الحقل — في {{link:elephant-mourning|أبحاث استجابات الفيلة للموت}}، وفي الدعاوى المتداولة عن {{link:octopus-intelligence|وعي الأخطبوط}}.

## ماذا غيّر {#legacy}

قبل هذا العمل، كان الموقف السائد أن الاستدلال الفئوي المجرد مقصور إلى حد بعيد على الرئيسيات وربما قليل من الثدييات الأخرى. وكانت الطيور تُعد قادرة على ارتباط مبهر لا على المفاهيم الكامنة.

فجعل أليكس ذلك الموقف غير قابل للدفاع. لا ببرهان درامي واحد، بل بثلاثة عقود من المحاولات المضبوطة التي استطاع النقاد فحصها وفعلوا.

مات عام 2007 عن إحدى وثلاثين سنة — وهو عمر صغير لببغاء رمادي أفريقي قد يعيش عقودًا أخرى.

والكلمات الأخيرة المذكورة لبيبربيرغ هي العبارة التي كان يقولها كل ليلة حين تغادر: *كن طيبًا. أحبك. أراك غدًا.* وهي مقتبسة في كل مكان، وغالبًا كأنها رسالة أخيرة. وقد كانت روتينًا ليليًا، وهو أدعى للتأثر ويقينًا أدق.

واستمر البحث مع ببغاوات أخرى. لكن القيمة الخاصة لأليكس كانت تراكمية: ثلاثون عامًا من فرد واحد، اختُبر مرارًا بضوابط صممتها امرأة كانت تتوقع أن يُشكَّك فيها، ولهذا نجت النتائج من التشكيك.
`,
  },
};
