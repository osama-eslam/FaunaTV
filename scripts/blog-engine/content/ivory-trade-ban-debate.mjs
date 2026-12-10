/**
 * The 1989 CITES ivory-trade ban and the unresolved argument over whether it
 * works.
 *
 * SOURCING NOTE: this debate is anchored on the 1989 CITES Appendix I listing of
 * the African elephant, the three one-off regulated ivory sales granted by the
 * Conference of the Parties (1997/1999 for Botswana, Namibia and Zimbabwe; 2008
 * for those plus South Africa, when stockpiles were sold to China and Japan),
 * the Great Elephant Census (2014–16) continental estimate, and the CITES
 * MIKE/ETIS seizure and poaching datasets. The figures are contentious on all
 * sides and are hedged accordingly.
 */

export default {
  key: "ivory-trade-ban-debate",
  publishedAt: "2026-03-19",
  category: "elephants",
  tags: ["elephant", "poaching", "africa"],
  imageQueries: [
    "confiscated ivory tusks",
    "elephant carcass with cut tusks",
    "ivory stockpile",
  ],

  sources: [
    { title: "Great Elephant Census (2014–16) — aerial survey of 18 countries", publisher: "Paul G. Allen / Vulcan Inc.", url: "https://www.greatelephantcensus.com/", note: "Estimated roughly a 30% decline in savanna elephant numbers across surveyed ranges over about a decade." },
    { title: "CITES MIKE and ETIS — Monitoring the Illegal Killing of Elephants and Elephant Trade Information System", publisher: "Convention on International Trade in Endangered Species", url: "https://cites.org/eng/prog/mike", note: "Records poaching levels and ivory seizure volumes; used by both sides of the debate." },
    { title: "CITES Conference of the Parties decisions on one-off ivory sales (1997, 1999, 2008)", publisher: "Convention on International Trade in Endangered Species", note: "The three regulated, one-off sales of registered stockpiles, including the 2008 sale of roughly 100+ tonnes to China and Japan." },
    { title: "China's 2017 closure of its domestic ivory trade", publisher: "State Council of the People's Republic of China", note: "Announced end-2016, fully in force by end-2017; the demand-reduction measure cited by ban supporters, with mixed subsequent evidence." },
  ],

  en: {
    title: "The Ivory Trade Ban: Four Decades of a Debate That Refuses to End",
    slug: "ivory-trade-ban-debate",
    imageAlt: "A stockpile of confiscated elephant tusks laid out on the ground",
    excerpt:
      "In 1989 the world banned the international ivory trade. Nearly four decades on, savanna elephant populations in the south held or grew while forest elephants collapsed, and the two sides read the same data in opposite ways.",
    seoTitle: "The Ivory Trade Ban: Does It Work? Four Decades of the Debate",
    seoDescription:
      "The 1989 CITES ivory ban has been called both a success and a failure. Census data, one-off sales and seizure records fuel a debate that still refuses to end.",
    ogTitle: "The Ivory Trade Ban: A Debate That Refuses to End",
    ogDescription:
      "Record seizures, a shaky census and three contested sales. Two camps, one set of data.",
    keywords: ["ivory trade ban", "CITES appendix I", "elephant poaching", "ivory sale 2008", "great elephant census", "ivory stockpile"],
    keyTakeaways: [
      "The 1989 CITES Appendix I listing banned international ivory trade, making it the pivot of the modern elephant conservation debate.",
      "One-off regulated sales were granted in 1997/1999 and again in 2008, when roughly 100+ tonnes of stockpiled tusks were sold to China and Japan.",
      "The Great Elephant Census (2014–16) estimated roughly a 30% decline in savanna elephants across surveyed ranges over about a decade.",
      "Forest elephants across the Congo basin and parts of East Africa collapsed over the same period, while some southern African populations grew.",
      "CITES MIKE/ETIS data show poaching-driven mortality and seizures peaking around 2011 and remaining at record volumes since.",
      "China closed its domestic ivory trade in 2017, a demand-reduction step ban supporters cite, though its measurable effect is still debated.",
    ],
    faq: [
      {
        question: "What did the 1989 CITES listing actually do?",
        answer:
          "In 1989 the African elephant was placed in Appendix I of the Convention on International Trade in Endangered Species, which effectively banned international ivory trade. Some southern African range states later had their populations transferred to Appendix II to allow one-off regulated sales of registered stockpiles in 1997/1999 and again in 2008.",
      },
      {
        question: "Did the ban work?",
        answer:
          "It depends on who is reading the data. Supporters point to southern African populations that held or grew and note that seizures remain at record volumes, meaning the ban stopped legal laundering but not poaching. Critics reply that poaching-driven mortality actually peaked around 2011 and that the ban criminalises a commodity while starving range states of conservation revenue.",
      },
      {
        question: "What were the three one-off ivory sales?",
        answer:
          "The Conference of the Parties approved one-off regulated sales of registered stockpiles in 1997/1999 for Botswana, Namibia and Zimbabwe, and again in 2008 for those states plus South Africa. The 2008 sale involved roughly 100+ tonnes of tusks sold to China and Japan, under conditions meant to keep the money in conservation.",
      },
      {
        question: "Why is the elephant census figure itself contested?",
        answer:
          "The Great Elephant Census covered savanna elephant ranges in 18 countries and estimated roughly a 30% decline over about a decade, but it did not truly count forest elephants or all habitats, and some range states dispute aspects of the methodology. That is partly why both sides can quote from the same project.",
      },
    ],
    markdown: `In October 1989 the international community took a step it had never taken before: it moved the African elephant into Appendix I of CITES, the Convention on International Trade in Endangered Species, effectively banning the international ivory trade. Nearly four decades later that single decision still divides the conservation world, and both sides can recite the same numbers and reach opposite conclusions.

The background to the ban is not hard to grasp. Across the 1970s and 1980s poaching had devastated elephant populations, and for a moment the idea of a trade ban offered a simple, internationally legible answer. The problem is that the record since 1989 runs in two directions at once, and nobody has yet found a way to make it point one way only.

## The 1989 ban and what followed {#the-ban}

The Appendix I listing built on a blunt but effective mechanism: if international trade in a species is illegal, then ivory cannot legally cross borders, and a legal market cannot serve as a laundering channel for poached tusks. In the years after 1989 many range states reported recoveries, and the ban was widely celebrated as proof that law could protect wildlife.

Yet the celebratory version has always had a counter-reading. Southern African populations recovered so strongly that Botswana, Namibia and Zimbabwe repeatedly asked the Conference of the Parties for permission to sell. The first such one-off regulated sales were granted in 1997 and 1999, allowing those states to move registered stockpiles into legal commerce. Then, in 2008, the members went further, authorising a sale from those states plus South Africa. Around 100 or more tonnes of stockpiled tusks were sold that year to China and Japan, with the proceeds nominally earmarked for conservation.

No country dramatised the ban harder than Kenya, which burned its stockpiles twice, twelve tonnes of tusks in the 1989 bonfire under Richard Leakey and far more in 2016, making the destruction of ivory a global symbol; {{link:ivory-bonfire-kenya|Kenya's ivory bonfires}} carry the details.

## Two regions, two very different stories {#two-regions}

What makes the whole debate so unstable is that the record diverges sharply by region. In the south, the best-surveyed savanna populations held or grew. In the north and the forested centre, the story is far grimmer. Forest elephants across the Congo basin collapsed, and parts of East Africa followed, as poaching networks that were supposed to have been crippled by the ban instead reorganised.

The single most-quoted piece of evidence came from the Great Elephant Census, an ambitious aerial survey of 18 countries run between 2014 and 2016. According to that project, savanna elephant numbers across surveyed ranges fell by roughly 30 percent over about a decade. Poaching-driven mortality is generally held to have peaked around 2011. The census did not cover every habitat, and some governments dispute parts of the methodology, but the scale of the loss is not in serious dispute. It is the interpretation that is.

Sometimes the loss wears a name. Satao, a giant tusker the world knew, was found dead in Tsavo East in 2014 with an arrow wound and his famous tusks gone, a personal version of a toll the records reduce to statistics; {{link:satao-elephant|Satao, the tusker Kenya lost to poachers}} tells his story.

## The ban-first reading {#ban-first}

For the camp that wants the ban kept, the logic is straightforward. CITES MIKE and ETIS data show that poaching and ivory seizures remain at record volumes; in other words the ban has not actually stopped the killing. But, the argument continues, the ban is exactly what has kept matters from being worse. A legal market, they insist, would be a laundering machine: ivory from poached elephants would be disguised as legal stock, prices would rise with demand, and corrupt officials would profit at the border.

Demand reduction is the real remedy on this reading, and its champions point to China. In 2016 Beijing announced it would close its domestic ivory trade, and by the end of 2017 the closure was largely in force. The United States has moved only partially and the European Union continues to debate its position. For the ban-first camp, the China closure, whatever its imperfections, is the model.

## The regulated-trade reading {#regulated-trade}

The other camp, which includes most southern African range states and a number of economists, reads the same facts as a cautionary tale about prohibition. In their telling the ban criminalised a commodity without ending demand for it. It starved the states that actually look after elephants of millions of dollars in conservation revenue, pushed prices upward and invited corruption on a larger scale than regulated legal trade ever would.

Their proposed alternative is a strictly monitored legal supply: certified stock from registered stockpiles, sold through a narrow window, with the money demonstrably ploughed back into protection and anti-poaching. They note that the 2008 sale generated real revenue, and they point out that China's 2017 closure has produced mixed demand evidence — prices and seizures do not yet tell a clear story about whether the trade truly shrank or simply moved.

## Why the argument will not resolve {#why-it-wont-resolve}

The difficulty is that both sides are asking a different question. The ban-first camp asks whether ending legal trade reduces poaching overall; the regulated-trade camp asks whether the existing system has in fact protected elephants in the places where most of them live. Those are not the same question, and no single dataset settles either.

There are real, defensible comparisons between the two positions. Supporters of the ban point to the declines recorded by the census and ask where things would be without a prohibition. Critics of the ban point to the same declines and ask what the feared legal market could have done worse. There is a wider political dimension too, since decisions about ivory flow through a treaty in which range states and consumer states do not always share priorities.

What is genuinely settled is narrower. Poaching remains a serious problem, concentrated in specific regions. Elephant numbers are not uniform, and a continental average hides enormous local variation. Demand reduction has begun in earnest, through the China closure and related steps, but its effects are still being measured. None of this tells you whether the 1989 ban was right; it tells you that the argument about it is not decorative, because real animals and real money sit on both sides. The comparison with other fights over wildlife value is instructive: questions about what a particular form of use contributes to protection, like those raised around {{link:trophy-hunting-conservation|trophy hunting as conservation}}, run into the same stubborn uncertainty.

In the end the ivory debate endures because it is not really about ivory alone. It is about whether coercion or commerce defends an animal best, and the same pages of data will keep feeding both answers for as long as the question stays open.
`,
  },

  ar: {
    title: "حظر تجارة العاج: أربعة عقود من جدل لا يريد أن ينتهي",
    slug: "ivory-trade-ban-debate",
    imageAlt: "كومة من أنياب الفيلة المصادرة مرصوصة على الأرض",
    excerpt:
      "في 1989 حظر العالم تجارة العاج الدولية. وبعد نحو أربعة عقود، ثبتت أعداد فيلة السافانا الجنوبية أو نمت بينما انهارت فيلة الغابات، ويقرأ الفريقان البيانات نفسها بمعنيين متعاكسين.",
    seoTitle: "حظر تجارة العاج: هل نجح؟ أربعة عقود من الجدل",
    seoDescription:
      "حظر العاج الصادر عن CITES عام 1989 يُسمى تارة نجاحًا وتارة فشلًا. بيانات الإحصاء والبيع الوحيد والمصادرات تغذي جدلًا ما زال يرفض الانتهاء.",
    ogTitle: "حظر تجارة العاج: جدل يرفض النهاية",
    ogDescription: "مصادرات قياسية، وإحصاء متعثر، وثلاث عمليات بيع متنازع عليها، وفريقان وبيانات واحدة.",
    keywords: ["حظر تجارة العاج", "اتفاقية CITES الملحق الأول", "صيد الفيلة", "بيع العاج 2008", "الإحصاء الكبير للفيلة", "مخزون العاج"],
    keyTakeaways: [
      "إدراج الفيل الأفريقي في الملحق الأول باتفاقية CITES عام 1989 حظر تجارة العاج الدولية وجعله محور جدل الحفاظ الحديث على الفيلة.",
      "وُضعت عمليات بيع منتظمة لمرة واحدة عامي 1997/1999 ومرة أخرى عام 2008، حين بِيعت نحو 100 طن أو أكثر من الأنياب المخزنة للصين واليابان.",
      "قدّر الإحصاء الكبير للفيلة (2014–2016) انخفاضًا بنحو 30% في أعداد فيلة السافانا عبر النطاقات المسحوبة على مدى عقد تقريبًا.",
      "انهارت فيلة الغابات عبر حوض الكونغو وأجزاء من شرق أفريقيا في الفترة ذاتها بينما نمت بعض أعداد الجنوب.",
      "تُظهر بيانات MIKE/ETIS التابعة لـCITES أن الوفيات الناتجة عن الصيد والمصادرات بلغت ذروتها نحو 2011 وبقيت عند أحجام قياسية بعدها.",
      "أغلقت الصين تجارتها المحلية في العاج عام 2017، وهي خطوة استشهد بها داعمو الحظر، وإن كان أثرها القابل للقياس ما زال محل نقاش.",
    ],
    faq: [
      {
        question: "ماذا فعل إدراج CITES لعام 1989 فعلًا؟",
        answer:
          "عام 1989 أُدرج الفيل الأفريقي في الملحق الأول من اتفاقية التجارة الدولية بالأنواع المهددة (CITES)، وهو ما حظر تجارة العاج الدولية فعليًا. ونُقلت بعض دول الجنوب الأفريقي لاحقًا إلى الملحق الثاني للسماح ببيع مخزونات مسجلة بشكل منتظم لمرة واحدة عامي 1997/1999 ومرة أخرى عام 2008.",
      },
      {
        question: "هل نجح الحظر؟",
        answer:
          "يعتمد الأمر على من يقرأ البيانات. يشير الداعمون إلى أعداد الجنوب التي ثبتت أو نمت ويلاحظون أن المصادرات بقيت عند أحجام قياسية، أي أن الحظر أوقف غسيل العاج القانوني لا الصيد ذاته. ويرد الناقدون بأن الوفيات الناتجة عن الصيد بلغت ذروتها نحو 2011 وأن الحظر جرّم سلعة وحرم دول النطاق من إيرادات الحفاظ.",
      },
      {
        question: "ماذا كانت عمليات بيع العاج الثلاث لمرة واحدة؟",
        answer:
          "وافقت مؤتمر الأطراف على عمليات بيع منتظمة لمرة واحدة لمخزونات مسجلة عامي 1997/1999 لبوتسوانا وناميبيا وزيمبابوي، ومرة أخرى عام 2008 لهذه الدول مع جنوب أفريقيا. واشتملت عملية 2008 على بيع نحو 100 طن من الأنياب أو أكثر للصين واليابان بشروط قُصد بها توجيه العائد إلى الحفاظ.",
      },
      {
        question: "لماذا ثمة خلاف على رقم إحصاء الفيلة نفسه؟",
        answer:
          "غطّى الإحصاء الكبير للفيلة نطاقات فيلة السافانا في 18 دولة وقدّر انخفاضًا بنحو 30% على مدى عقد تقريبًا، لكنه لم يعدّ فيلة الغابات أو كل الموائل فعلًا، وتعترض بعض دول النطاق على جوانب من منهجيته. ولهذا يستطيع الجانبان الاقتباس من المشروع نفسه.",
      },
    ],
    markdown: `في أكتوبر 1989 أقدم المجتمع الدولي على خطوة لم يسبقها إليها أحد: نقل الفيل الأفريقي إلى الملحق الأول من اتفاقية CITES، وهي الاتفاقية المعنية بالتجارة الدولية بالأنواع المهددة، فحظر بذلك تجارة العاج الدولية فعليًا. وبعد نحو أربعة عقود ما زال ذلك القرار الواحد يقسم عالم الحفاظ، ويمكن للجانبين أن يتلووا الأرقام ذاتها ويوصلا إلى استنتاجين متعاكسين.

خلفية الحظر ليست عسيرة الفهم. فخلال السبعينيات والثمانينيات دمّر الصيد أعداد الفيلة، وفي تلك اللحظة بدا فرض حظر تجاري حلاً بسيطًا مقروءًا دوليًا. غير أن المشكلة أن سجل ما بعد 1989 يجري في اتجاهين معًا، ولم يجد أحد بعدُ طريقة تجعله يشير إلى اتجاه واحد.

## حظر 1989 وما تلاه {#the-ban}

قام الإدراج في الملحق الأول على آلية حادة الطرف لكنها فعّالة: إذا كانت التجارة الدولية في نوع ما غير قانونية، فلا يستطيع العاج عبور الحدود قانونًا، ولا يبقى سوق قانوني يعمل قناة لغسيل الأنياب المسروقة. وفي السنوات بعد 1989 سجّلت دول نطاق عديدة تعافيًا، واحتُفل بالحظر على نطاق واسع بوصفه دليلًا على أن القانون يستطيع حماية الحياة البرية.

غير أن للنسخة الاحتفالية دائمًا قراءة معاكسة. فقد تعافت أعداد الجنوب الأفريقي بقوة حتى إن بوتسوانا وناميبيا وزيمبابوي طلبت مرارًا من مؤتمر الأطراف إذنًا بالبيع. وأُجيزت أولى عمليات البيع المنتظمة لمرة واحدة في 1997 و1999، لتسمح لتلك الدول بنقل مخزونات مسجلة إلى تجارة قانونية. ثم في 2008 مضى الأعضاء أبعد، فأذنوا ببيع من تلك الدول مع جنوب أفريقيا. بِيع نحو 100 طن أو أكثر من الأنياب المخزنة تلك السنة إلى الصين واليابان، بعائد خُصص اسميًا للحفاظ.

ولم يجسّد أي بلد الحظر أبلغ من كينيا، التي أحرقت مخزوناتها مرتين، اثني عشر طنًا من الأنياب في حريق 1989 تحت إشراف ريتشارد ليكي ومزيدًا كبيرًا عام 2016، محوِّلة إحراق العاج إلى رمز عالمي؛ و{{link:ivory-bonfire-kenya|حرائق العاج في كينيا}} تحمل التفاصيل.

## منطقتان وقصتان مختلفتان جدًا {#two-regions}

ما يجعل الجدل كله متزعزعًا أن السجل ينقسم بشدة حسب المنطقة. في الجنوب ثبتت أعداد السافانا الأفضل مسحًا أو نمت. أما في الشمال وفي الوسط الحرجي فالقصة أشد قتامة بكثير. انهارت فيلة الغابات عبر حوض الكونغو، وتلتها أجزاء من شرق أفريقيا، فيما كانت شبكات الصيد التي كان يفترض أن الحظر قد أصابها بالشلل تعيد تنظيم صفوفها.

والمصدر الأكثر اقتباسًا من الأدلة جاء من الإحصاء الكبير للفيلة، وهو مسح جوي طموح لثماني عشرة دولة أُجري بين 2014 و2016. ووفقًا لذلك المشروع انخفضت أعداد فيلة السافانا عبر النطاقات المسحوبة بنحو 30% على مدى عقد تقريبًا. ويُعدّ أن الوفيات الناتجة عن الصيد بلغت ذروتها نحو 2011. لم يغطِّ الإحصاء كل الموائل، وتنازع بعض الحكومات جوانب من منهجيته، غير أن حجم الخسارة ليس محل نزاع جدي. المتنازع فيه هو التفسير.

وتحمل الخسارة أحيانًا اسمًا. فساتاو، الفيل العملاق الذي عرفه العالم، وُجد ميتًا في شرق تسافو عام 2014 بسهم وأنيابه الشهيرة قد رُحلت، في صورة شخصية لحصيلة تحولها السجلات إلى أرقام؛ و{{link:satao-elephant|ساتاو، الفيل صاحب الأنياب الذي خسرته كينيا أمام الصيادين}} يحكي قصته.

## قراءة الحظر أولًا {#ban-first}

أما بالنسبة للمعسكر الذي يريد الإبقاء على الحظر فالمسار المنطق واضح. تُظهر بيانات MIKE/ETIS التابعة لـCITES أن الصيد ومصادرات العاج بقيا عند أحجام قياسية، أي أن الحظر لم يوقف القتل فعلًا. لكن الحجة تستأنف بأن الحظر هو بالضبط ما حال دون أن تكون الأمور أسوأ. فالسوق القانونية، على قولهم، ستكون آلة غسيل: عاج من فيلة مصادة سيُقنَّع بوصفه مخزونًا قانونيًا، وستشتد الأسعار مع الطلب، وسيستفيد الفاسدون عند الحدود.

وخفض الطلب هو العلاج الحقيقي على هذه القراءة، ويشير داعموها إلى الصين. في 2016 أعلنت بكين أنها ستغلق تجارتها المحلية في العاج، وبحلول نهاية 2017 كان الإغلاق ساريًا إلى حد كبير. وتحركت الولايات المتحدة جزئيًا فقط ولا يزال الاتحاد الأوروبي يناقش موقفه. فإغلاق الصين، لدى معسكر الحظر أولًا، مهما كانت نواقصه، هو النموذج.

## قراءة التجارة المنظمة {#regulated-trade}

أما المعسكر الآخر، الذي يضم معظم دول نطاق الجنوب الأفريقي وعددًا من الاقتصاديين، فيقرأ الحقائق نفسها بوصفها درسًا في آثار المنع. فهم يرون أن الحظر جرّم سلعة دون أن ينهي الطلب عليها، وحرم الدول التي ترعى الفيلة فعلًا من ملايين الدولارات من إيرادات الحفاظ، ورفع الأسعار ودعا الفساد على نطاق أوسع مما كانت التجارة القانونية المنظمة ستستدعيه يومًا.

وبديلهم المقترح هو إمداد قانوني خاضع لرقابة صارمة: مخزون معتمد من مخزونات مسجلة، يُباع عبر نافذة ضيقة، مع إثبات أن العائد يُعاد استثماره في الحماية ومكافحة الصيد. ويشيرون إلى أن بيع 2008 ولّد إيرادًا حقيقيًا، ويلاحظون أن إغلاق الصين لعام 2017 أنتج دليل طلب مختلطًا — فالأسعار والمصادرات لا تحكي بعد قصة واضحة عما إذا كانت التجارة تقلصت فعلًا أم انتقلت مكانًا.

## لماذا لن يحسم الجدل {#why-it-wont-resolve}

الصعوبة أن كل جانب يسأل سؤالًا مختلفًا. يسأل معسكر الحظر أولًا عما إذا كان إنهاء التجارة القانونية يقلل الصيد الإجمالي؛ ويسأل معسكر التجارة المنظمة عما إذا كان النظام القائم حماية الفيلة فعلًا في الأماكن التي يعيش معظمها فيها. ليسا السؤال نفسه، ولا تستطيع مجموعة بيانات واحدة أن تحسم أيًا منهما.

ثمة مقارنات حقيقية قابلة للدفاع بين الموقفين. يشير داعمو الحظر إلى الانحدارات التي سجلها الإحصاء ويسألون أين كنا بلا حظر. وينتقدهم خصومهم بالإشارة إلى الانحدارات نفسها والقول إن السوق القانونية المخوّفة ما كانت لتفاقم الموقف أكثر مما هو. وهناك أيضًا بُعد سياسي أوسع، إذ تمر قرارات العاج عبر معاهدة لا تشارك فيها دول النطاق ودول الاستهلاك الأولويات ذاتها دائمًا.

وما هو مسوّى فعلًا أضيق. يبقى الصيد مشكلة جدية، تتركز في مناطق محددة. أعداد الفيلة ليست موحدة، والمتوسط القاري يخفي تباينًا محليًا هائلًا. وقد بدأ خفض الطلب بجدية، عبر إغلاق الصين وخطوات مشابهة، لكن آثاره ما زالت قيد القياس. شيء من هذا لا يخبرك إن كان حظر 1989 صوابًا؛ إنه يخبرك أن الجدل حوله ليس زخرفيًا، لأن حيوانات حقيقية ومالًا حقيقيًا يقفان على الجانبين معًا. والجدل حول أشكال الاستخدام الأخرى وما تسهم به في الحماية — من قبيل النقاش الدائر حول {{link:trophy-hunting-conservation|صيد الجوائز بوصفه حفاظًا}} — يصطدم باليقين العنيد نفسه.

وفي النهاية يدوم جدل العاج لأنه ليس عن العاج وحده في الحقيقة. إنه عن أيّهما أدافع عن الحيوان: الإكراه أم التجارة؟ وستظل صفحات البيانات ذاتها تغذي الجوابين معًا ما دام السؤال مفتوحًا.
`,
  },
};
