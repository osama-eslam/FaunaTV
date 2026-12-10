/**
 * Dian Fossey and the mountain gorillas of Karisoke.
 *
 * SOURCING NOTE: strong on method, census numbers and the poaching record;
 * deliberately hedged on Fossey's death, where the documented facts (found
 * dead in her cabin in late December 1985, killed with a machete; one
 * in-absentia conviction widely disputed) are clearly separated from the
 * contested stories around them. Population figures follow the published
 * censuses from Harcourt & Fossey (1981) through Kalpers et al. (2003) and
 * the 2018–19 Virunga/Bwindi censuses.
 */

export default {
  key: "dian-fossey-gorillas",
  publishedAt: "2026-05-24",
  category: "famous-animals",
  tags: ["primates", "africa", "poaching", "field-research", "social-structure"],
  imageQueries: [
    "mountain gorilla Virunga Volcanoes Rwanda",
    "silverback mountain gorilla family bamboo forest",
    "Gorilla beringei beringei Karisimbi Visoke",
  ],

  sources: [
    { title: "Fossey, D. (1983) — Gorillas in the Mist", publisher: "Houghton Mifflin", note: "Primary first-person account of the Karisoke study, including the habituation record, Digit's death and the anti-poaching campaign." },
    { title: "Harcourt, A.H. & Fossey, D. (1981) — 'The Virunga gorillas: decline of an island population', African Journal of Ecology 19", publisher: "Wiley-Blackwell", note: "Census analysis documenting the decline of the Virunga population during the study period." },
    { title: "Kalpers, J., Williamson, E.A., Robbins, M.M., et al. (2003) — 'Gorillas in the crossfire: population dynamics of the Virunga mountain gorillas over the past three decades', Oryx 37", publisher: "Fauna & Flora International / Cambridge University Press", note: "Peer-reviewed documentation of the transition from decline to recovery across 1960–2000." },
    { title: "Mowat, F. (1987) — Woman in the Mists: The Story of Dian Fossey and the Mountain Gorillas of Africa", publisher: "Warner Books", note: "Account of the research and of the contested circumstances of Fossey's death, written with access to the Karisoke record." },
  ],

  en: {
    title: "Dian Fossey and the Mountain Gorillas of Karisoke: A Research Record",
    slug: "dian-fossey-gorillas",
    imageAlt: "A family group of mountain gorillas among dense vegetation in the Virunga volcanoes",
    excerpt:
      "Gorillas told apart by their noses, family histories kept for years, a population counted as it fell and rose again — and a death whose record is clearer than its resolution. What the Karisoke archives established about mountain gorillas.",
    seoTitle: "Dian Fossey: The Mountain Gorilla Research Record",
    seoDescription:
      "The Karisoke record: named gorillas, the poaching crisis that killed Digit, a censused decline and recovery, and what is documented about Dian Fossey's death.",
    ogTitle: "Dian Fossey and the Mountain Gorillas of Karisoke",
    ogDescription:
      "Nose prints, names, a poaching crisis that killed Digit, and the documented climb from roughly 250 gorillas to more than a thousand.",
    keywords: ["Dian Fossey", "mountain gorilla", "Karisoke Research Centre", "Virunga gorillas", "Digit gorilla", "mountain gorilla population census"],
    keyTakeaways: [
      "Dian Fossey founded Karisoke Research Centre between Mounts Karisimbi and Visoke in September 1967 and studied mountain gorillas as individuals for the rest of her life.",
      "The method was individual identification: unique nose-print patterns let her name and follow every gorilla in her study groups, building documented life histories.",
      "The Virunga gorilla population declined through the 1970s as poaching and habitat loss grew, and contemporary censuses, including a 1981 analysis, documented the drop.",
      "Digit, a silverback she knew and named, was killed by poachers in late December 1977 and his head and hands were removed — a documented death that hardened her anti-poaching campaign.",
      "After her death, coordinated conservation programmes and regulated tourism coincided with a documented recovery from roughly 250 gorillas in the early 1980s to about 1,060 across both populations by 2018–19.",
      "The circumstances of Fossey's death remain contested: one in-absentia conviction was heavily disputed, and no account has been established from the evidence.",
    ],
    faq: [
      {
        question: "How do researchers tell mountain gorillas apart?",
        answer:
          "Each gorilla has a unique pattern of ridges around its nostrils, comparable to a human fingerprint. Photographing those nose-prints and naming every individual is what allowed Fossey to track births, deaths and transfers for years — and it has become standard practice in great-ape research.",
      },
      {
        question: "What happened to Digit?",
        answer:
          "Digit was a silverback in one of Fossey's research groups. He was killed by poachers in late December 1977, and his hands and head were cut off to be sold. His death ranks among the best-documented killings of a wild animal, and it pushed Fossey into an intensified anti-poaching campaign funded through what became the Digit Fund.",
      },
      {
        question: "How much did the mountain gorilla population change?",
        answer:
          "Coordinated censuses documented a decline to roughly 250 gorillas in the Virunga massif by the early 1980s, then a sustained climb: about 320 by 1989, about 480 by 2010, and roughly 1,060 across the Virunga massif and Bwindi combined by the 2018–19 censuses. The recovery is documented; its attribution between Fossey's campaign and later programmes remains debated.",
      },
      {
        question: "What is documented about Dian Fossey's death?",
        answer:
          "The record establishes that she was found dead in her cabin at Karisoke in late December 1985, killed by blows with a machete, and that a Rwandan court convicted a visiting American researcher in absentia — a verdict widely disputed ever since. No complete account has been established by evidence. The record establishes the killing, the date and the weapon; it does not establish the killer.",
      },
    ],
    markdown: `In September 1967, an American researcher named Dian Fossey built a small camp on a high, damp saddle of forest between two volcanoes of the Virunga range in Rwanda. She called it Karisoke, a name assembled from the mountains that framed it, Karisimbi and Visoke. From that camp — and from the notebooks and files accumulated in it over the next eighteen years — came the longest continuous, individual-by-individual record any great ape population had been kept under to that point.

That record is the subject of this piece, more than the woman. Since her death Fossey has been repackaged many times: martyr, mystic, the recluse who "became a gorilla," the scientist at war with a country and a government. Some of that packaging was her own doing; some of it was the film. But underneath the story sits the documentation she actually produced — named gorillas, dated births and deaths, family histories, census counts, and a set of field methods that later researchers copied directly. What follows follows the record.

## The move to the volcanoes {#karisoke}

Fossey came to Africa as a traveller and came back as a researcher. A first visit in 1963 included a stop at Gombe, where she met Jane Goodall, and a meeting with the palaeoanthropologist Louis Leakey, who was recruiting field observers for a specific proposition: that great apes, watched in the wild long enough, would illuminate human origins. He had already appointed Goodall for the chimpanzees, and he would later back Birute Galdikas for the orangutans. For the gorillas, he backed Fossey.

Her first camp, on the Congo side of the range, unravelled within months as the country slid into civil war; Fossey was caught up in the violence and narrowly escaped. In September 1967 she crossed into Rwanda and established Karisoke in dense forest between Karisimbi and Visoke, at roughly three thousand metres. The camp was to be laboratory, home and battleground for the rest of her life.

## A study built on names {#the-record}

The core method was individual recognition. Mountain gorillas carry unique patterns of ridges around the nostrils, nose-prints as distinctive as human fingerprints. Fossey photographed and catalogued those patterns, gave every gorilla in her study groups a name — Digit, Peanuts, Pucker, Coco, Uncle Bert among them — and thereafter maintained a running history for each one: when it was born, which family it belonged to, where it moved, how it died. She and her collaborators also carried out some of the first systematic gorilla censuses in the region.

The approach sounds routine now. In 1967 it was nearly unheard of. A sustained individual-based study of a great ape had effectively been attempted once before, at {{link:chimp-war|Gombe with the chimpanzees}}, and Fossey's study of gorillas was the second such project anywhere. Its scientific value is exactly that property: long observation of known individuals converts anecdotes about gorilla personality into population data — survival, reproduction, transfer between groups, and the actual shape of gorilla society across generations.

## What the record showed {#what-she-found}

The findings filled a large blank. Before Karisoke, nearly everything popularly "known" about gorillas came from zoos and from the myth of a raging King Kong. Fossey's record described something else: an animal that is heavily vegetarian, largely gentle, and organised into stable family groups centred on a dominant silverback male — with females that transfer between groups, males that form long-lasting coalitions, and an elaborate social life built on grooming, play and a documented repertoire of vocalisations.

She also documented the mechanics of getting there. Years went into habituation — imitating gorilla posture and feeding, uttering soft contact vocalisations, scratching, waiting — until the animals tolerated a person among them. That patient method, later adopted wholesale by research and tourism projects, is itself part of the Karisoke legacy.

## Digit and the poaching years {#digit}

The study ran inside a crisis. Through the 1970s, mountain gorillas were killed for their hands and heads, sold as trophies for ashtrays and curios; infants were trapped for the trade; snares set for antelope caught apes instead; and cattle pushed into the park's high pastures. Contemporary censuses documented a population in retreat, and Harcourt and Fossey's own analysis described an island population in decline.

The emblematic loss was Digit. A silverback in the study group, remembered for the trusting contact he allowed with observers and for well-recorded play, Digit was killed by a party of poachers in late December 1977; his head and hands were cut off to be sold. It is one of the best-documented animal deaths in primatology, and it hardened Fossey irrevocably. That a named, known individual could be butchered for curios was the argument for everything she did afterwards. The fate of another named, poached individual — {{link:satao-elephant|the tusker Satao in Kenya}} four decades later — shows how little the pattern changed.

## War on the park {#the-campaign}

Fossey responded with a campaign that was part patrol, part politics, part provocation. She organised de-snaring teams, destroyed traps and poachers' camps, burned what she found, pushed cattle out of the park, named suspected poachers publicly, offered rewards, and funded the work through what became the Digit Fund, later the Dian Fossey Gorilla Fund. Her field record documents arrests that followed some of the killings — real legal outcomes, though never outcomes proportionate to the scale of the problem.

The campaign created its own documented controversy. Conservationists then disagreed over method: some argued that confrontation was alienating the local communities and the government that controlled the park, and that poaching was better answered with patrolled protection plus the income from well-managed tourism and local engagement. Fossey was sceptical of tourism and famously difficult to work with. Whether her methods or the later programmes saved the gorillas is a debate older than her death and still unsettled.

## The population after {#the-recovery}

What is not in dispute is the number. Early censuses in the 1960s and 1970s recorded the Virunga population in the hundreds, and the trend through the following decade and a half ran downward: coordinated counts by the early 1980s recorded roughly 250 animals — near the edge for a species reduced to a single population hugging a war border.

After Fossey's death the recorded trajectory turned upward. Successive censuses: about 320 in 1989, around 380 in the early 2000s, approximately 480 by 2010, and in the 2018–19 counts roughly 1,060 gorillas across the Virunga massif and Bwindi combined. Whatever their causes, those are among the few unambiguously good conservation numbers on the continent. The programmes credited with the change — transboundary protection, regulated tourism that funds protection, veterinary intervention, community benefits — ran mostly after Fossey was gone, some of them over her objections. That they coincided with her campaign, and that her measures stopped measurable destruction, is why the attribution never resolves cleanly. The counter-example, a population that could not be saved and ended with a single last individual, is {{link:sudan-white-rhino|the northern white rhino}}.

## Her death {#her-death}

Fossey was found dead in her cabin at Karisoke in late December 1985, killed by machete blows to the head. The death is recorded as murder. There the certainties end.

A Rwandan court later convicted a visiting American researcher, Wayne McGuire, in absentia, of the killing, and sentenced him to death. He was never confronted with evidence that met a modern standard, and the verdict has been disputed ever since almost as often as it has been repeated. Alternative explanations — poachers retaliating for her de-snaring campaign, officials who resented her, personal disputes inside the camp — have all been proposed at various times by investigators, writers and acquaintances of hers; none has been established from the record. The honest summary is that the record establishes the killing, the date, the place and the weapon, and nothing beyond. Any fuller version offered elsewhere is a claim, not a documented fact.

## What the record left {#legacy}

The study did not end with its founder. The Karisoke notebooks became the seed of the long-term programme run today by the Dian Fossey Gorilla Fund, which still monitors and protects the population, and her method became the template for great-ape research — the same logic of individual identity and duration later applied with great effect to {{link:echo-elephant|the elephant archive at Amboseli}} and now fundamental to primate ecology.

For the gorillas, the record that mattered most was plain bookkeeping: documented numbers moving in a documented direction. The early counts sounded the alarm while the population could still recover, and the later counts certify the recovery. That is what a long-term research record is for — not memorabilia, but a baseline against which the health of a wild species can be argued and measured.
`,
  },

  ar: {
    title: "ديان فوسي وغوريلا الجبال في كاريسوكي: سجلّ البحث",
    slug: "dian-fossey-gorillas",
    imageAlt: "أسرة من غوريلا الجبال وسط نباتات كثيفة في براكين فيرونغا",
    excerpt:
      "غوريلات يتعرف عليها الباحثون بأنوفها، وتواريخ عائلات حُفظت لسنوات، ومجتمعٌ عُدّ وهو يهبط ثم يرتفع مجددًا — وموتٌ سجلُّه أوضح من حسمه. ما الذي أثبتته أرشيفات كاريسوكي عن غوريلا الجبال.",
    seoTitle: "ديان فوسي: سجلّ البحث عن غوريلا الجبال",
    seoDescription:
      "سجلّ كاريسوكي: غوريلات مسمّاة، وأزمة صيدٍ قتلت ديجيت، وتراجعٌ موثق ثم تعافٍ، وما هو موثق فعلًا في وفاة ديان فوسي.",
    ogTitle: "ديان فوسي وغوريلا الجبال في كاريسوكي",
    ogDescription: "بصمات أنوف وأسماء، وأزمة صيد قتلت ديجيت، والعودة الموثقة من نحو 250 غوريلا إلى أكثر من ألف.",
    keywords: ["ديان فوسي", "غوريلا الجبال", "مركز كاريسوكي للبحوث", "غوريلا فيرونغا", "ديجيت الغوريلا", "إحصاء غوريلا الجبال"],
    keyTakeaways: [
      "أسست ديان فوسي مركز كاريسوكي للبحوث بين جبلي كاريسيمبي وفيسوكي في سبتمبر 1967، ودرست غوريلا الجبال فردًا فردًا لبقية حياتها.",
      "كان الأسلوب تعرّفًا فرديًا: بصمات أنفٍ فريدة مكّنتها من تسمية كل غوريلا في مجموعات دراستها ومتابعتها، فبنَت سجلّات حياة موثقة.",
      "تراجع مجتمع غوريلا فيرونغا عبر السبعينيات مع تصاعد الصيد وفقدان الموئل، ووثّقت إحصاءات معاصرة، منها تحليل عام 1981، ذلك الانخفاض.",
      "قُتل ديجيت، ذكرٌ مهيمن عرفته وسمّته، على يد صيادين في أواخر ديسمبر 1977 وبُتر رأسه ويداه — حدثٌ موثق قسّى حملتها ضد الصيد.",
      "بعد وفاتها، تزامنت برامج حفظ منسقة وسياحة مضبوطة مع تعافٍ موثق من نحو 250 غوريلا في أوائل الثمانينيات إلى نحو 1,060 عبر المجتمعين بحلول إحصاء 2018-2019.",
      "تظل ظروف وفاة فوسي موضع خلاف: فإدانة غيابية لباحث تلقى نقضًا واسعًا، ولم تُثبت الأدلة أي رواية كاملة.",
    ],
    faq: [
      {
        question: "كيف يميّز الباحثون غوريلا الجبال بعضها عن بعض؟",
        answer:
          "لكل غوريلا نمط فريد من الخطوط والتجاعيد حول فتحتي الأنف، يُشبه بصمات الأصابع عند البشر. وتصوير تلك البصمات وتسمية كل فرد هو ما مكّن فوسي من تتبع المواليد والوفيات والانتقال بين المجموعات على مدى سنوات — وصار أسلوبًا قياسيًا في أبحاث القردة العليا.",
      },
      {
        question: "ماذا حدث لديجيت؟",
        answer:
          "كان ديجيت ذكرًا مهيمنًا في إحدى مجموعات فوسي للدراسة. قتله صيادون في أواخر ديسمبر 1977، وبُترت يداه ورأسه لبيعهما. ووفاته من أحسن وفيات الحيوانات توثيقًا في علم الرئيسيات، وهي ما دفعت فوسي إلى تكثيف حملتها ضد الصيد بتمويل من صندوق ديجيت وما تلاه.",
      },
      {
        question: "كم تغيّرت أعداد غوريلا الجبال؟",
        answer:
          "وثّقت إحصاءات منسقة تراجعًا إلى نحو 250 غوريلا في كتلة فيرونغا بحلول أوائل الثمانينيات، ثم تحولًا صاعدًا متواصلًا: نحو 320 عام 1989، ونحو 480 عام 2010، ونحو 1,060 عبر فيرونغا وبويندي معًا بحلول إحصاء 2018-2019. والتعافي موثق، أما إسناده بين حملة فوسي والبرامج اللاحقة فموضع نقاش.",
      },
      {
        question: "ما التوثيق الموثق بخصوص وفاة ديان فوسي؟",
        answer:
          "يثبت السجلّ أنها وُجدت ميتة في كوخها بكاريسوكي في أواخر ديسمبر 1985، قتلتها ضرباتٌ بالسلاح الأبيض على الرأس، وأن محكمة رواندية أدانت باحثًا أمريكيًا زائرًا غيابيًا — حكمٌ نوقش على نطاق واسع منذ ذلك الحين. ولم تُثبت الأدلة أي رواية كاملة. فالسجلّ يثبت القتل وتاريخه ومكانه وسلاحه، ولا يثبت القاتل.",
      },
    ],
    markdown: `في سبتمبر 1967، بنت باحثة أمريكية اسمها ديان فوسي معسكرًا صغيرًا على سفحٍ غابيٍّ عالٍ رطب بين بركانين من براكين فيرونغا في رواندا. أطلقت عليه اسم كاريسوكي، وهو اسم مركّب من اسمي الجبلين اللذين أحاطا به، كاريسيمبي وفيسوكي. ومن ذلك المعسكر — ومن الدفاتر والملفات التي تراكمت فيه على مدى ثمانية عشر عامًا تالية — خرج أطول سجلّ فردي متواصل وُضع تحت أي مجتمع من القردة العليا حتى ذلك الحين.

ذلك السجلّ هو موضوع هذه المقالة أكثر مما هو موضوع سيرة صاحبته. فمنذ وفاتها أُعيد تقديم فوسي عشرات المرات: شهيدةً، أو متصوِّفةً، أو منعزلةً "صارت غوريلا"، أو عالمةً في حرب مع بلد وحكومة. بعض تلك الصور صنعته بنفسها، وبعضها صنعه الفيلم الشهير. لكن تحت القصة كلها توجد الوثائق التي أنتجتها فعلًا — غوريلات مسمّاة، ومواليد ووفيات مؤرَّخة، وتواريخ عائلات، وجداول إحصاء، ومجموعةُ طرائق حقلية نقلها لاحقًا باحثون آخرون مباشرة. فسيتبع هذا النص السجلّ.

## الانتقال إلى البراكين {#karisoke}

جاءت فوسي إلى أفريقيا مسافرةً ثم عادت إليها باحثةً. شملت زيارتها الأولى عام 1963 محطةً في غومبي، حيث التقت جين غودال، ولقاءً مع عالم المستحاثات لويس ليكي، الذي كان يجمع مراقبين ميدانيين لفكرة محددة: أن القردة العليا، إذا رُصدت في البرية طويلًا بما يكفي، ستضيء شيئًا من أصول البشر. وقد كلّف غودال سابقًا بالشمبانزي، وأسنَد لاحقًا إنسان الغاب إلى بيروتيه غالديكاس. أما الغوريلا فقد أسنَدها إلى فوسي.

تفكك معسكرها الأول، على الجانب الكونغولي من السلسلة، في أشهر قليلة حين انزلق البلد إلى حرب أهلية؛ وعلقت فيه فوسي ونجت بصعوبة. وفي سبتمبر 1967 عبرت إلى رواندا وأنشأت كاريسوكي في غابة كثيفة بين كاريسيمبي وفيسوكي، على ارتفاع نحو ثلاثة آلاف متر. وصار المعسكر بعدئذٍ مختبرًا وبيتًا وساحة معركة لبقية حياتها.

## دراسة مبنية على الأسماء {#the-record}

كان الأسلوب المحوري هو التعرف الفردي. تحمل غوريلا الجبال أنماطًا فريدة من الخطوط حول فتحتي الأنف، بصمات أنفٍ مميزة كبصمات أصابع البشر. صوّرت فوسي تلك الأنماط وفهرستها، وأطلقت اسمًا على كل غوريلا في مجموعات دراستها — ديجيت، وبيّنَتس، وبَكّر، وكوكو، وعمّ بييرت بينهم — ثم حفظت لكل فرد سجلًّا جاريًا: متى وُلد، وإلى أي عائلة ينتمي، وأين انتقل، وكيف مات. كما أجرت هي وزملاؤها بعضًا من أول إحصاءات الغوريلا المنهجية في المنطقة.

يبدو هذا الأسلوب الآن مألوفًا. لكنه في عام 1967 كان غير معروف تقريبًا. لم يكن قد حُاول سابقًا إلا مرة واحدة، في دراسة الشمبانزي في {{link:chimp-war|غومبي}}، وكانت دراسة فوسي للغوريلا ثاني مشروع من نوعه في العالم. وقيمته العلمية في هذه الخاصية تحديدًا: فالمراقبة الطويلة لأفراد معروفين تحوّل حكايات عن شخصية الغوريلا إلى بيانات عن النجاة والتكاثر والانتقال بين المجموعات، وعن الشكل الفعلي لمجتمع الغوريلا عبر الأجيال.

## ما أظهره السجلّ {#what-she-found}

ملأت النتائج فراغًا كبيرًا. فقبل كاريسوكي كان كل ما "يعرفه" الناس عن الغوريلا تقريبًا آتيًا من حدائق الحيوان ومن أسطورة الكينغ كونغ الهائج. ووصف السجلّ شيئًا آخر: حيوانًا نباتيًا إلى حدٍّ كبير، وديعًا في الغالب، منظمًا في عائلات مستقرة يقودها ذكر مهيمن بظهرٍ فضي — وإناث تنتقل بين المجموعات، وذكور تُكوّن تحالفات طويلة الأمد، وحياة اجتماعية دقيقة تقوم على العناية والتلاعب وذخيرة موثقة من الأصوات.

كما وثّقت ميكانيكية الوصول إلى هذا الفهم. فقد قُضيت سنوات في التعويد — محاكاة وضعيات الغوريلا وتغذيتها، وإطلاق أصوات تواصل خفيفة، والهرش، والانتظار — حتى قبلت الحيوانات شخصًا بينها. وهذه الطريقة الصبورة، التي تبنّتها لاحقًا مشاريع البحث والسياحة كاملة، هي نفسها جزء من إرث كاريسوكي.

## ديجيت وسنوات الصيد {#digit}

دارت الدراسة داخل أزمة. فعبر السبعينيات، كانت غوريلا الجبال تُقتل من أجل يديها ورأسها، تُباع تذكاراتٍ ومنافض سجائر؛ وكان الرضّع يُختطفون للتجارة؛ ومصائد نُصبت لصيد الظباء توقع القردة بدلًا منها؛ والماشية تتوغل في المراعي العليا للمنتزه. ووثّقت الإحصاءات المعاصرة مجتمعًا في تراجع، وصار تحليل هاركورت وفوسي نفسه وصفًا لجزيرة سكانية آخذة في الانحسار.

كانت الخسارة الأبلغ هي ديجيت. ذكرٌ مهيمن في مجموعة الدراسة، عُرف بالقرب الواثق الذي سمح به للمراقبين وبالتلاعب الموثق؛ قُتل على يد جماعة من الصيادين في أواخر ديسمبر 1977، وبُتر رأسه ويداه لبيعهما. وهي من أحسن وفيات الحيوانات توثيقًا في علم الرئيسيات، وقد قسّت فوسي قسوةً لا رجعة فيها. فأن يكون فرد معروفٌ مسمّى قد ذُبح ليصنع من أجزائه تذكارات، كان الحجة الكاملة على كل ما فعلته بعده. ومصير فرد آخر مسمّى وقع فريسة الصيد — {{link:satao-elephant|الفيل ساتاو في كينيا}} بعد أربعة عقود — يُظهر أن النمط نفسه لم يتغير كثيرًا.

## الحرب على المنتزه {#the-campaign}

ردّت فوسي بحملة جمعت بين الدوريات والسياسة والاستفزاز. نظّمت فرقًا تجمع المصائد وتدمر أفخاخها ومعسكرات الصيادين، وأحرقت ما وجدت، وأخرجت الماشية من المنتزه، وفضحت أسماء المشتبه فيهم علنًا، وعرضت مكافآت، وموّلت العمل عبر ما صار صندوق ديجيت، ثم مؤسسة ديان فوسي لحماية الغوريلا. وسجلّها الميداني يوثق اعتقالاتٍ تلَت بعض جرائم الصيد — نتائج قانونية حقيقية، وإن لم تكن يومًا نتائج متناسبة مع حجم المشكلة.

وأثارت الحملة جدلًا موثقًا في حينها. اختلف المحافظون حينها على الأسلوب: فمنهم من رأى أن المواجهة نفّرت المجتمعات المحلية والحكومة القائمة على المنتزه، وأن الصيد يُردّ على أفضل وجه بحماية دورية تُضاف إليها سياحة مضبوطة ومداخيل محلية. أما فوسي فكانت متشككة في السياحة، وصعبة المراس على نحو معروف. ومسألة أنقذت الغوريلا أساليُبها أم البرامج التي جاءت بعدها جدلٌ أقدم من وفاتها وما زال قائمًا.

## المجتمع بعد ذلك {#the-recovery}

ما لا خلاف فيه هو الرقم. سجّلت إحصاءات الستينيات والسبعينيات مجتمع فيرونغا بالمئات، وكان اتجاه العقد ونصف العقد التاليين نحو الانخفاض: إذ رصدت إحصاءات منسقة بحلول أوائل الثمانينيات نحو 250 حيوانًا فقط — قربَ الحافة لنوع تقلّص إلى مجتمع واحد ملاصق لحدود حرب.

وبعد وفاة فوسي انقلب المسار المسجّل نحو الصعود. ففي إحصاءات متعاقبة: نحو 320 عام 1989، ونحو 380 في مطلع الألفية، ونحو 480 بحلول 2010، ثم نحو 1,060 غوريلا عبر كتلة فيرونغا وغابة بويندي معًا في إحصاء 2018-2019. ومهما كانت أسبابها، فهي من القصص الحفظية الصريحة النادرة الناجحة في القارة. والبرامج المنسوب إليها هذا التحول — حماية عبر الحدود، وسياحة مضبوطة تموّل الحماية، وتدخلات بيطرية، ومنافع مجتمعية — جرت غالبيتها بعد رحيل فوسي، وبعضها على رغم اعتراضها. وأنها تزامنت مع حملتها، وأن إجراءاتها أوقفت تدميرًا قابلًا للقياس، هو السبب في أن نزاع الإسناد لا يُحسم أبدًا بنظافة. والنقيض — مجتمع لم يمكن إنقاذه انتهى بفرد أخير وحيد — هو {{link:sudan-white-rhino|وحيد القرن الأبيض الشمالي}}.

## وفاتها {#her-death}

عُثر على فوسي ميتةً في كوخها في كاريسوكي في أواخر ديسمبر 1985، قتلتها ضرباتٌ بالسلاح الأبيض على الرأس. ويوثَّق الحادث بوصفه جريمة قتل. وهنا تنتهي اليقينيات.

أدانت محكمة رواندية لاحقًا باحثًا أمريكيًا زائرًا، واين مكغير، غيابيًا، بقتلها، وحكمت عليه بالإعدام. ولم يُواجه قط بأدلة تنتصب لأي معيار حديث، وطُعن في الحكم منذ ذلك الحين بقدر ما كُرِّر تقريبًا. وتفسيرات بديلة — صيادون يثأرون لحملة جمع المصائد، أو مسؤولون حقدوا عليها، أو نزاعات شخصية داخل المعسكر — اقترحها في أوقات مختلفة محققون وكتّاب ومعارف لها؛ ولم يُثبت أيٌّ منها من السجلّ. والخلاصة النزيهة أن السجلّ يثبت القتل، والتاريخ، والمكان، والسلاح، ولا شيء بعدها. فأي رواية أكمل تُقدَّم في مكان آخر ادعاءٌ، لا حقيقةٌ موثقة.

## ما تركته السجلّات {#legacy}

لم تنته الدراسة بموت مؤسستها. فدفاتر كاريسوكي صارت بذرةَ البرنامج الطويل الذي تديره اليوم مؤسسة ديان فوسي لحماية الغوريلا، وما زال يواصل مراقبة المجتمع وحمايته حتى الآن. وصارت طريقتها قالبًا لأبحاث القردة العليا — المنطق نفسُه من الهوية الفردية والمدة الطويلة الذي طُبّق لاحقًا بأثر كبير على {{link:echo-elephant|أرشيف فيلة أمبوسيلي}} وأضحى اليوم أساسًا لعلم بيئة الرئيسيات.

أما بالنسبة إلى الغوريلا، فكان السجلّ الأكثر أهميةً مجرد مسك دفاتر بسيط: أرقام موثقة تتحرك في اتجاه موثق. فالإحصاءات الأولى أطلقت الإنذار حين كان المجتمع ما زال قادرًا على التعافي، والأخيرة تثبت التعافي نفسه. وهذا هو غرضُ السجلّ البحثي الطويل المدى — لا أن يكون تذكارًا، بل خطًّا أساسيًا يُجادَل على ضوئه في صحة نوعٍ بري ويُقاس.
`,
  },
};