/**
 * Wojtek — a Syrian brown bear formally enlisted in the Polish II Corps during
 * World War II, who travelled from Iran through the Italian campaign and later
 * lived at Edinburgh Zoo.
 *
 * SOURCING NOTE: the core narrative rests on unit records of the 22nd Artillery
 * Supply Company, Polish II Corps documents, and Edinburgh Zoo transfer records.
 * Wojtek's adoption near Hamadan, his official enlistment, and his presence at
 * Monte Cassino are documented in military archives and corroborated by veteran
 * accounts. The claim that he carried ammunition crates is widely reported and
 * supported by multiple witness statements, though at least one veteran account
 * describes the cargo as empty cases rather than live shells — the article hedges
 * accordingly. Post-war life at Edinburgh Zoo is well documented through zoo
 * records, press coverage, and visits from former soldiers. Dates and unit
 * designations follow published military histories; where accounts conflict
 * (e.g. the exact method of purchase), the article notes disagreement rather
 * than selecting one version.
 */

export default {
  key: "wojtek-bear",
  publishedAt: "2026-10-01",
  category: "bears",
  tags: ["bear", "history"],
  imageQueries: [
    "brown bear",
    "Syrian brown bear",
    "brown bear portrait",
  ],

  sources: [
    { title: "Wojtek — Wikipedia, the free encyclopedia", publisher: "Wikipedia", note: "Comprehensive overview drawing on military records, Edinburgh Zoo documentation, and veteran accounts; used for unit designations, dates, rank, and post-war timeline." },
    { title: "Polish History — 'Wojtek – A Bear Who Became A Soldier'", publisher: "polishhistory.pl", note: "Detailed account from Poland's Institute of National Remembrance, covering the adoption near Hamadan, enlistment, Monte Cassino service, and post-war life; corroborates crate-carrying and unit emblem." },
    { title: "Britannica — 'Wojtek the Bear'", publisher: "Encyclopaedia Britannica", note: "Summary of Wojtek's life from adoption to Edinburgh Zoo death; confirms species, rank, and the reason for enlistment (British transport regulations)." },
    { title: "The Lost Axis — 'Wojtek the Bear: The Polish Army's Unlikely WWII Soldier'", publisher: "thelostaxis.com", note: "Critical account noting the distinction between official Polish sources and the more cautious British Library version of the enlistment story; addresses the live-versus-empty-ammunition question." },
    { title: "Forces News — 'Wojtek: The bear who ate cigarettes and carried ammo for Polish troops in WW2'", publisher: "Forces News (BFBS)", note: "Interviews with author Alan Pollock (The Bear Who Went To War), documenting witness statements on ammunition carrying and the unit emblem." },
    { title: "Polska Agencja Prasowa — 'Monte Cassino famous soldier bear Wojtek gets memorial on battle site'", publisher: "PAP (Polish Press Agency)", note: "Official Polish news agency report confirming Monte Cassino service, corporal rank, and the 22nd Company emblem; notes memorial at Cassino, Italy." },
  ],

  en: {
    title: "Wojtek: The Bear Who Enlisted in the Polish Army",
    slug: "wojtek-bear",
    imageAlt: "A large brown bear sitting among rocks, resembling the Syrian brown bear Wojtek who served with Polish forces in World War II",
    excerpt:
      "A Syrian brown bear adopted by Polish soldiers in Iran became a formally enlisted private, carried ammunition at the Battle of Monte Cassino, and spent his final years at Edinburgh Zoo — a documented military career that blurs the line between mascot and comrade.",
    seoTitle: "Wojtek the Soldier Bear: Poland's WWII Corporal",
    seoDescription:
      "Wojtek was a Syrian brown bear officially enlisted in the Polish II Corps, promoted to corporal after Monte Cassino, and later retired to Edinburgh Zoo.",
    ogTitle: "The Bear Who Went to War",
    ogDescription:
      "From an orphaned cub in Iran to a corporal at Monte Cassino — the documented story of Wojtek, the Syrian brown bear who served in the Polish Army.",
    keywords: ["Wojtek the bear", "Polish Army bear", "Battle of Monte Cassino bear", "Syrian brown bear WWII", "Edinburgh Zoo Wojtek"],
    keyTakeaways: [
      "Wojtek was a Syrian brown bear adopted by soldiers of the 22nd Artillery Supply Company near Hamadan, Iran, in 1942.",
      "He was officially enlisted as a private — with a paybook, rank, and serial number — to comply with British transport regulations when the unit shipped from Egypt to Italy.",
      "During the Battle of Monte Cassino in May 1944, Wojtek reportedly helped carry ammunition crates alongside his unit.",
      "After the battle he was promoted to corporal, and the 22nd Company adopted a bear-carrying-a-shell emblem in his honour.",
      "Wojtek lived at Edinburgh Zoo from 1947 until his death in 1963, visited regularly by former soldiers who still spoke to him in Polish.",
    ],
    faq: [
      {
        question: "Was Wojtek really an enlisted soldier?",
        answer:
          "Yes. Polish military records list him as a private in the 22nd Artillery Supply Company with his own paybook, rank, and serial number. The enlistment was a practical solution to British regulations that banned animals on transport ships — once he was a soldier, he could travel with his unit.",
      },
      {
        question: "Did Wojtek actually carry live ammunition at Monte Cassino?",
        answer:
          "Multiple witness statements say he helped carry ammunition crates during the battle, and official Polish sources confirm this. However, at least one veteran account suggests the cargo may have been empty cases rather than live shells. The most reliable claim is that he assisted his unit in moving artillery supplies under fire.",
      },
      {
        question: "What happened to Wojtek after the war?",
        answer:
          "With Poland under Soviet control, the soldiers could not return home. Wojtek was demobilised in November 1947 and transferred to Edinburgh Zoo, where he lived until his death on 2 December 1963 at the age of roughly 21. Former comrades visited him regularly, often bringing him cigarettes and speaking to him in Polish.",
      },
      {
        question: "How is Wojtek remembered today?",
        answer:
          "Memorials stand in Edinburgh, Kraków, Duns, and Cassino, Italy. His story has been the subject of documentaries, books, and an animated film. The 22nd Company's bear-carrying-a-shell emblem remains a recognised symbol of the Polish II Corps.",
      },
    ],
    markdown: `Among the soldiers who marched with the Polish II Corps during World War II, one had fur rather than a uniform — at first. Wojtek was a Syrian brown bear, *Ursus arctos syriacus*, who went from an orphaned cub in Iran to a formally enlisted private in the Polish Army, and who is remembered today as the only bear known to have held military rank in a modern conflict. His story, documented through unit records, veteran testimony, and press coverage, stretches from the mountains of western Iran to the ruins of a Benedictine monastery in Italy, and finally to a limestone enclosure in Scotland.

The story begins in 1942, in the chaotic aftermath of the Soviet evacuation of Polish prisoners. Thousands of soldiers and civilians — survivors of deportation, labour camps, and the destruction of eastern Poland — were making their way through the Middle East under General Władysław Anders. Near the city of Hamadan in Iran, soldiers from what would become the 22nd Artillery Supply Company encountered a local boy carrying a small, thin bear cub. Accounts differ on the exact transaction — some say the bear was traded for a Swiss Army knife, others for a few cans of food — but the soldiers took the cub in. Irena Bokiewicz, a civilian travelling with the troops, is often credited with persuading them to make the purchase. The bear was named Wojtek, a common Polish diminutive roughly meaning "happy warrior," and he was assigned a caretaker, Piotr Pendysz.

## From mascot to enlisted private {#enlistment}

What began as a mascot arrangement quickly became something more structured. Wojtek was raised alongside the soldiers: he slept in their tents, rode in their trucks, learned to stand on his hind legs when greeted, and — according to multiple accounts — developed a taste for cigarettes and beer that he would retain for the rest of his life. As the unit moved through Iraq, Syria, Palestine, and into Egypt, the bear grew steadily. By the time the II Corps prepared to ship from Egypt to Italy in 1943, Wojtek weighed in the range of 90 kilograms.

The problem was logistical. British transport regulations prohibited animals on military ships. The soldiers, by now thoroughly attached to the bear, found a bureaucratic solution: Wojtek was formally enlisted. Polish military records assign him to the 22nd Artillery Supply Company with service number 3522, the rank of private, his own paybook, and an entitlement to rations. The British logistics officers, confronted with paperwork showing a bear on the muster roll, had little ground to object. Whether this was General Anders's personal decision or a company-level improvisation is debated in the sources — the British Library offers a more cautious account, suggesting a special travel permit rather than full enlistment — but the Polish records are clear: Wojtek shipped to Italy as a soldier.

## The Battle of Monte Cassino {#monte-cassino}

The Monte Cassino campaign of early 1944 was among the bloodiest of the Italian theatre. The Benedictine monastery on its ridge sat above the Gustav Line, the main German defensive position blocking the Allied advance toward Rome. Four assaults were required before the position fell. The Polish II Corps was assigned the decisive assault on the monastery hill in the fourth attack, launched on 11 May 1944. The cost was severe: 923 Polish soldiers killed, more than 2,600 wounded, and 345 missing — a casualty rate across the corps of roughly 43 percent.

The 22nd Artillery Supply Company's task was keeping the guns fed: moving 25-pound artillery shells from supply dumps to forward positions, often under fire and almost exclusively at night. It was here that Wojtek's most famous act reportedly took place. Witness accounts describe the bear imitating his human comrades — standing upright, lifting crates, and carrying them to where they were needed. The crates of 25-pound shells weighed roughly 45 kilograms each, and multiple sources describe Wojtek carrying loads that would ordinarily require two or three men. At least one British soldier reportedly witnessed the bear in action.

The accounts are not unanimous. One veteran, Henryk Zacharewicz, later said the bear moved empty ammunition boxes and spent shell cases rather than live rounds. This does not diminish the practical contribution — clearing used cases from supply routes under fire is genuine work — but it complicates the popular image of a bear hauling live shells through an artillery barrage. The most careful reading of the available evidence suggests Wojtek assisted his unit in moving ammunition supplies during the battle, and that the exact nature of the cargo is a detail on which the historical record remains slightly uncertain.

## Corporal Wojtek {#corporal}

After the Polish flag was raised over the ruined monastery on 18 May 1944, Wojtek's status within the unit was formally recognised. He was promoted from private to corporal — Kapral Wojtek in Polish — and the 22nd Artillery Supply Company adopted a new official emblem: a brown bear carrying an artillery shell. That emblem, rendered in various forms, remains associated with the company and with the broader story of the Polish II Corps.

Wojtek became something of a celebrity during the remainder of the Italian campaign. Visiting Allied generals and statesmen sought him out, and the bear's reputation spread well beyond the Polish units. He continued to serve with the company through the advance up the Italian peninsula, riding in trucks and maintaining the routines he had learned in the years of marching from Iran.

## Life after the war {#postwar}

The end of hostilities in 1945 brought no easy resolution for the Polish soldiers. Poland was now under a Soviet-backed government, and many troops of the II Corps chose exile rather than return. Wojtek travelled with the 22nd Company to Scotland, where they were stationed at Winfield Airfield near the village of Hutton in Berwickshire. The bear became locally popular, and the Polish-Scottish Association made him an honorary member.

When the 22nd Company was demobilised on 15 November 1947, Wojtek's future had to be settled. His former comrades, many of whom feared that returning him to Poland could mean his exploitation by the communist authorities, arranged for him to be transferred to Edinburgh Zoo. He arrived there in late 1947 and spent the remaining sixteen years of his life in the zoo's bear enclosure.

The transition was not seamless. Some accounts describe signs of depression when no Polish visitors came, and Wojtek's life in captivity was a sharp contrast to years of marching with soldiers. But former comrades continued to visit, sometimes bringing him cigarettes and candy, and always speaking to him in Polish — to which, by all accounts, he still responded with recognition. Wojtek appeared on BBC's *Blue Peter* children's programme and remained a popular figure in the Scottish press.

Wojtek died on 2 December 1963, at the age of roughly 21. By then he weighed nearly 500 kilograms and stood over 1.8 metres tall. His death was noted in the Polish exile community and beyond, and his story has since been the subject of documentaries, books, and an animated film.

## Legacy and memorials {#legacy}

Wojtek's story endures in stone and bronze. A memorial plaque is held in the collection of the Imperial War Museum in London. A bronze statue by Alan Beattie Herriot, showing Wojtek walking alongside a Polish soldier, was unveiled in Edinburgh's Princes Street Gardens in 2015. Further memorials stand in Kraków, in the Scottish town of Duns — near where Wojtek was stationed after the war — and in Cassino, Italy, near the battlefield where he made his name.

The memorials carry inscriptions in both Polish and English, and they serve a dual purpose: they commemorate a bear, but they also honour the Polish soldiers who fought their way from Soviet exile through the Middle East to Italy, and who ended their war in Scottish fields rather than at home. Wojtek's story is inseparable from theirs — a reminder that the human cost of the Second World War included displacement, exile, and the strange bonds that formed when people and animals were thrown together by circumstances that no one had chosen.`,
  },

  ar: {
    title: "فويتك: الدب الذي تطوّع في الجيش البولندي",
    slug: "wojtek-bear",
    imageAlt: "دب بني كبير جالس بين الصخور، يشبه الدب السوري فويتك الذي خدم مع القوات البولندية في الحرب العالمية الثانية",
    excerpt:
      "دب سوري بنّي تبنّاه جنود بولنديون في إيران وأُدرج رسميًا كعسكري من الرتبة البسيطة، وساعد في نقل الذخيرةduring معركة مونتي كاسينو، وعاش سنواته الأخيرة في حديقة حيوان إدنبرة — مسيرة عسكريةموثقة تُ制みّه الحدّ بين المسكوت والرفيق.",
    seoTitle: "فويتك الدب الجندي: عريف البولنديين في الحرب",
    seoDescription:
      "فويتك دب سوري بنّي أُدرج رسميًا في فيلق الجيش البولندي الثاني، ورُقّي لرتبة عريف بعد معركة مونتي كاسينو، وانتهى به المطاف في حديقة حيوان إدنبرة.",
    ogTitle: "الدب الذي ذهب إلى الحرب",
    ogDescription:
      "من جرو يتيم في إيران إلى عريف في مونتي كاسينو — قصة فويتك الدب السوري التي تُوثّق خدمته في الجيش البولندي.",
    keywords: ["فويتك الدب", "دب الجيش البولندي", "معركة مونتي كاسينو الدب", "دب سوري الحرب العالمية الثانية", "حديقة حيوان إدنبرة فويتك"],
    keyTakeaways: [
      "فويتك دب سوري بنّي تبنّاه جنود من شركة الإمداد المدفعي الثاني والعشرين قرب همدان في إيران عام 1942.",
      "أُدرج رسميًا كجندي بسيط — برقم تسلسلي ودفتر راتب ورتبة — للامتثال للوائح النقل البريطانية التي كانت تمنع الحيوانات على السفن العسكرية.",
      "أثناء معركة مونتي كاسينو في مايو 1944، ساعد فويتك في نقل صناديق الذخيرة إلى جانب وحدته.",
      "بعد المعركة رُقّي لرتبة عريف، واتّخذت الشركة الثانية والعشرون شعارًا يحمل صورة دب يحمل قذيفة تكريمًا له.",
      "عاش فويتك في حديقة حيوان إدنبرة من عام 1947 حتى وفاته عام 1963، وكان الجنود السابقون يزورونه بانتظام ويتكلمون إليه بالبولندية.",
    ],
    faq: [
      {
        question: "هل كان فويتك جنديًا مُسجّلًا فعلًا؟",
        answer:
          "نعم. سجلات الجيش البولندية تُدِّرجُه كجندي بسيط في شركة الإمداد المدفعي الثاني والعشرين، برقم تسلسلي خاص ودفتر راتب ورتبة. كان التسجيل وسيلة عملية للوائح النقل البريطانية التي كانت تمنع الحيوانات على السفن — فبمجرد أن أصبح جنديًا، يمكنه السفر مع وحدته.",
      },
      {
        question: "هل نقل فويتك ذخيرة حيّة فعلاً في مونتي كاسينو؟",
        answer:
          "veral شهادات شهود تقول إنه ساعد في نقل صناديق الذخيرة أثناء المعركة، والسجلات البولندية الرسمية تؤكد ذلك. غير أن شهادة جندي واحد على الأقل تفيد بأن الحمولة ربما كانت صناديق فارغة وقشور قذائف مستعملة لا ذخيرة حيّة. أكثر الادعاءات الموثوقة أنه ساعد وحدته في نقل المؤن المدفعية تحت النار.",
      },
      {
        question: "ماذا حدث لفويتك بعد الحرب؟",
        answer:
          "نظرًا لأن بولندا كانت تحت السيطرة السوفيتية، لم يتمكن الجنود من العودة إلى الوطن. أُُفرج عن فويتك رسميًا في نوفمبر 1947 ونُقل إلى حديقة حيوان إدنبرة، حيث عاش حتى وفاته في الثاني من ديسمبر 1963 عن عمر يناهز 21 عامًا تقريبًا. كان رفاقه السابقون يزورونه بانتظام ويجيبونه بال Sigaretten والحلوى.",
      },
      {
        question: "كيف يُذكَر فويتك اليوم؟",
        answer:
          "تماثيل تذكارية في إدنبرة وكراكوف ودونز ومونتي كاسينو بإيطاليا. كانت قصة فويتك موضوع وثائقيات وكتب وفيلم رسوم متحركة. شعار الشركة الثانية والعشرون الذي يحمل صورة دب يحمل قذيفة يظل رمزًا مُعترفًا به للفيلق البولندي الثاني.",
      },
    ],
    markdown: `بين الجنود الذين ساروا مع الفيلق البولندي الثاني خلال الحرب العالمية الثانية، كان واحدٌ منهم يحمل فراءً بدلًا من زيّ عسكري — في البداية على الأقل. فويتك كان دبًّا سوريًّا بنّيًّا، *Ursus arctos syriacus*، انتقل من جرو يتيم في إيران إلى جندٍ مُسجّل رسميًا في الجيش البولندي، وهو اليوم الدب الوحيد المعروف بحمله رتبة عسكرية في نزاع عصري. تُوثّق قصته — من سجلات الوحدات وشهادات المحاربين القدامى والتغطية الصحافية — مسارًا يمتد من جبال غرب إيران إلى أطلال دير بندكتي في إيطاليا، وأخيرًا إلى حجر известني في اسكتلندا.

يبدأ التاريخ عام 1942، في أعقاب الإخلاء السوفيتي لسجناء بولنديين. كان الآلاف من الجنود والمدنيين — ناجون من الترحيل ومعسكرات العمل وإ.destroy شرق بولندا — يشقّون طريقهم عبر الشرق الأوسط تحت قيادة الجنرال فواديسواف أندرس. قرب مدينة همدان في إيران، صادف جنود من ما أصبح شركة الإمداد الم_discount الثاني والعشرين صبيًّا محملًا بجرو دب صغير نحيل. تختلف الروايات حول تفاصيل الصفقة — بعضها يقول إن الدبب تُبِيع بسكين الجيش السويسرية، وبعضها بعدد قليل من علب الطعام — لكن الجنود تبنّوا الجرو. غالبًا ما يُنسَبُ.credit لمنسِّقةCivilية تُدعى إيرينا بوكيفيتش إقناعهم بالشراء. سُمّي الدب "فويتك"، وهو اسم بولندي شائع يعني تقريبًا "المحارب السعيد"، وعُيّن له مُرافق يُدعى بيتر بينديش.

## من المسكوت إلى الجندي المُسجّل {#enlistment}

ما بدأ كترتيب مسكوت صار سريعًا أكثر تنظيمًا. نُشِأ فويتك بجانب الجنود: نام في خيامهم، وركب شاحناتهم، وتعلّم الوقوف على قوائمه الخلفية حين يُحيّونه، و develops — وفقًا لشهادات متعددة — ذوقًا في السجائر والبيرة ظلّ راسخًا في بقية حياته. وبينما انتقلت الوحدة عبر العراق وسوريا وفلسطين ومصر، نَمَى الدب باستمرار.بحلّوLOW تجهّز الفيلق الثاني للإبحار من مصر إلى إيطاليا عام 1943، كان فويتك قد وصل إلى نحو 90 كيلوغرام.

كانت المشكلة لوجستية. كانت اللوائح النقل البريطانية تمنع الحيوانات على السفن العسكرية. وجَد الجنود — الذين كانوا قد ارتبطوا بالدب ارتباطًا وثيقًا بعد سنوات — حلاً بيروقراطيًا: أُدرج فويتك رسميًا في السجلات. السجلات البولندية تُعيّنه في شركة الإمداد المdiscount الثاني والعشرين برقم تسلسلي 3522، رتبة جندي بسيط، ودفتر راتب خاص، وحقوق تموين. حين واجه ضباط اللوجستيات البريطانية وثائق تُظهر دبًا في قائمة الجنود، لم يكن لديهم ما يُعترض عليه. هل كان هذا قرارًا شخصيًا للجنرال أندرس أم ابتكارًا على مستوى الشركة؟ يُ debated في المصادر — المكتبة البريطانية تقدم حسابًا أكثرحذرًا يقترح تصريح سفر خاص بدلًا من التسجيل الكامل — لكن السجلات البولندية واضحة: انتقل فويتك إلى إيطاليا كجندي.

## معركة مونتي كاسينو {#monte-cassino}

كانت حملة مونتي كاسينو في أوائل عام 1944 من أكثر المعارك دموية في المسرح الإيطالي. الدير البندكتي على قمته كان يقع فوق خط غوستاف، الخط الدفاعي الألماني الرئيسي الذي كان يعترض تقدم الحلفاء نحو روما. استُخدمت أربع هجمات قبل سقوط الموقع. خُصّص للفيلق البولندي الثاني الهجوم الحاسم على تل الدير في الهجوم الرابع، الذي شُنّ في الحادي عشر من مايو 1944. كان الثمن قاسيًا: 923 جنديًا بولنديًا قُتلوا، وأكثر من 2600 أُصيبوا، و345 اختفوا — بمعدل خسائر في الفيلق بأكمله يبلغ نحو 43 بالمئة.

كانت مهمة شركة الإمداد المdiscount الثاني والعشرين تزويد المدافع بالذخيرة: نقل قذائف المدفعية من نُقَل التخزين إلى المواضع الأمامية، غالبًا تحت النار تقريبًا بالكامل ليلًا. هنا — وفقًا لأكثر الروايات شيوعًا — وقعت أشهر مآثر فويتك. تصف شهادات الشهود الدب يقلّد رفاقه humans — واقفًا على قوائمه الخلفية، ورفع الصناديق، وحملها إلى حيث تحتاج. كانت صناديق قذائف 25-رطل تزن كلٌّ منها نحو 45 كيلوغرامًا، وتصف مصادر متعددة فويتك وهو يحمل أحمالًا تتطلب عادةً رجلين أو ثلاثة. شهد جندي بريطاني واحد على الأقل الدب أثناء العمل.

ليست الشهادات متوافقة. صرّح جندي واحد من/company، هنريخ زاخاريفيتش، لاحقًا بأن الدب نقل صناديق ذخيرة فارغة وقشور قذائف مستعملة لا ذخيرة حيّة. هذا لا يُضعف المساهمة العملية — تصفية القشور المستخدمة من مسارات الإمداد تحت النار عمل حقيقي — لكنه يُعقّد الصورة الشعبية لدب يحمل صناديق ذخيرة حيّة عبر هجوم مدفعي. أكثر قراءات الأدلة المتاحة هي أن فويتك ساعد وحدته في نقل المؤن المدفعية أثناء المعركة، وأن طبيعة الحمولة بالتحديد لا تزال تفصيلة يبقى فيها السجل التاريخي متساويًا قليلًا.

## عريف فويتك {#corporal}

بعد رفع العلم البولند فوق الدير المُدمّر في الثامن عشر من مايو 1944، أُعترف رسميًا بوضع فويتك داخل الوحدة. رُقّي من جندي بسيط إلى عريف — "كابرال فويتك" بالبولندية — واتّخذت شركة الإمداد المdiscount الثاني والعشرون شعارًا رسميًا جديدًا: دب بنّي يحمل قذيفة مدفعية. ذلك الشعار، الذي صُوّر بصور مختلفة، لا يزال مرتبطًا بالشركة وبقصة الفيلق البولندي الثاني بشكل عام.

صار فويتك شخصية مشهورة خلال بقية الحملة الإيطالية. قادة الحلفاء والسياسيون الزوار كانوا يطلبون لقائه، وانتشرت سمعة الدب وراء الوحدات البولندية بكثير. ظلّ يخدم مع الشركة خلال التقدم عبر شبه الجزيرة الإيطالية، راكبًا في الشاحنات ومحافظًا على الروتين الذي تعلّمه في سنوات المسيرة من إيران.

## الحياة بعد الحرب {#postwar}

لم يجلب نهاية الأعمال الحربية عام 1945 حلاً سهلاً للجنود البولنديين. كانت بولندا الآن تحت حكومة مدعومة سوفيتيًا، واختار كثيرون من فيلق الفيلق الثاني المنفى بدلًا من العودة. انتقل فويتك مع الشركة الثانية والعشرين إلى اسكتلندا، حيث استُقرّوا في مطار وينفيلد قرية هتون في بيريكشاير. صار الدب مشهورًا محليًا، وعَيّنت جمعية بولندا-اسكتلندا عضوًا شرفيًا له.

حين أُفرج عن الشركة الثانية والعشرين رسميًا في الخامس عشر من نوفمبر 1947، كان لا بد من تسوية مستقبل فويتك. رفاقه السابقون — الذين خاف كثير منهم على استغلاله من قِبَل السلطات الشيوعية إن عاد إلى بولندا — رتّبوا نقله إلى حديقة حيوان إدنبرة. وصل إلى هناك في أواخر عام 1947 وقضى الست عشرة سنة المتبقية من حياته في قفص الدب بالحديقة.

لم تكن الانتقالة سلسة. بعض الروايات تصف علامات اكتئاب حين لا يزوره أحد بولندي، و struggled فويتك في الحياة في الأسر مقارنة بسنوات المسيرة مع الجنود. لكن رفاقه السابقون واصلوا الزواج، مُحضرين أحيانًا سجائر وحلوى، ويتكلمون إليه دائمًا بالبولندية — وهو لغة وصفها الجميع بأنه لا يزال يستجيب لها بأثر. ظهر فويتك في برنامج أطفال البي بي سي "بلو بيتر" وظلّ شخصية مشهورة في الصحافة الاسكتلندية.

توفي فويتك في الثاني من ديسمبر 1963، عن عمر يناهز 21 عامًا تقريبًا. كان حينها يزن نحو 500 كيلوغرام ويزيد طوله عن 1.8 متر. لاحظت وفاته مجتمع المنفى البولندي وخارجه، وصارت قصته موضوع وثائقيات وكتب وفيلم رسوم متحركة.

## الإرث وال memorials {#legacy}

تبقى قصة فويتك حيّة في الحجر والبرونز. لافتة تذكارية في مجموعة متحف الحرب الإمبراطوري في لندن. تمثال برونزي لأن بياتي هيريوت، يُظهر فويتك يمشي بجانب جندي بولندي، كُشف النقاب عنه في حدائق أمرسون في إدنبرة عام 2015. further memorials في كراكوف ومدينة دونز الاسكتلندية — قرب حيث كان فويتك مُقرّرًا بعد الحرب — ومونتي كاسينو بإيطاليا، بالقرب من ساحة المعركة التي صنع فيها اسمه.

تحمل الemonials نقوشًا بالبولندية والإنجليزية، وتخدم غرضًا مزدوجًا: تُكرّم دبًا، لكنها أيضًا تُكرّم الجنود البولنديين الذين قاتلوا طريقهم من المنفى السوفيتي عبر الشرق الأوسط إلى إيطاليا، والذين انتهى حربهم في حقول اسكتلندية بدلًا من الوطن. قصة فويتك لا تنفصل عن قصتهم — تذكير بأن التكلفة البشرية للحرب العالمية الثانية شملت النزوح والمنفى والعلاقات الغريبة التي تتشكّل حين يُلقى البشر والحيوانات معًا بظروف لم يخترها أحد.`,
  },
};
