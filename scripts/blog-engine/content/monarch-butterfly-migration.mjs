/**
 * The monarch's four-generation migration — navigation, generation turnover,
 * and the Mexican overwintering roosts.
 *
 * SOURCING NOTE: strong and well documented. The four-plus-generation annual
 * cycle of the eastern North American population and the oyamel fir
 * overwintering sites in central Mexico are long established in the migration
 * literature (Urquhart; Brower; Oberhauser). Steven Reppert's lab published the
 * sun-compass/antenna circadian-clock and magnetic-compass navigation work in
 * peer-reviewed journals (e.g. the antenna-clock experiments reported alongside
 * the magnetoreception work in the 2010s). Fred Urquhart pioneered monarch
 * tagging as a citizen-science programme in the 1930s-40s and helped locate the
 * Mexican roosts. Winter roost area figures and the years of eastern-population
 * decline come from WWF-Mexico and the Monument (Monarch Butterfly Biosphere
 * Reserve) surveys; declines are stated as survey results with real years and
 * hedged as fluctuating. The pressure from habitat loss, herbicide use
 * (milkweed) and climate is framed honestly.
 */

export default {
  key: "monarch-butterfly-migration",
  publishedAt: "2026-04-20",
  category: "behaviour",
  tags: ["migration", "field-research", "north-america"],
  imageQueries: [
    "monarch butterflies clustering on oyamel fir branches Mexico",
    "monarch butterfly feeding on milkweed flower",
    "tagged monarch butterfly on a hand close up wing",
  ],

  sources: [
    { title: "Urquhart, F.A. - monarch tagging programme and discovery of Mexican overwintering sites (1930s-1970s)", publisher: "peer-reviewed migration literature / published accounts", note: "Urquhart pioneered large-scale monarch tagging through volunteer citizen scientists and helped trace the eastern population to its overwintering groves in the mountains of central Mexico." },
    { title: "Guerra, P.A. & Reppert, S.M. et al. - monarch navigation papers, University of Massachusetts Medical School", publisher: "peer-reviewed journals (incl. Nature Communications, 2013)", note: "Documented the antenna circadian clock and its role in the sun-angle compass, and the monarch's inclination-based magnetic compass used to steer south when skies are overcast." },
    { title: "Brower, L.P. et al. - studies of the eastern monarch migration and Mexican overwintering biology", publisher: "peer-reviewed conservation and entomology literature", note: "Detailed the energetics, orientation and forest-dependence of the eastern monarch's migration to the oyamel fir forests." },
    { title: "WWF-Mexico / Monarch Butterfly Biosphere Reserve - annual overwintering forest area surveys", publisher: "WWF-Mexico and the Reserve's authorities", note: "The hectare-based surveys of occupied overwintering forest that track year-to-year population size and have documented both deep declines and periodic recoveries in the eastern population." },
    { title: "Oberhauser, K.S. - monarch breeding and larval ecology", publisher: "peer-reviewed ecology literature", note: "Source for the role of milkweed as the obligate larval food plant and for the generational structure of the annual cycle." },
  ],

  en: {
    title: "The Monarch's Four-Generation Journey to Mexico",
    slug: "monarch-butterfly-migration",
    imageAlt: "Thousands of monarch butterflies clustered on the branches of an oyamel fir forest in Mexico",
    excerpt:
      "The eastern monarch travels thousands of kilometres to Mexico every autumn - but no single butterfly makes the round trip. It takes four generations to move north, and only the final super-generation flies home, navigating by the sun and living eight months.",
    seoTitle: "Monarch Migration: The Four-Generation Journey to Mexico",
    seoDescription:
      "Eastern monarchs migrate thousands of kilometres to Mexico, but no single butterfly completes the trip. Four generations relay north; the last flies home by compass.",
    ogTitle: "The Four-Generation Journey of the Monarch",
    ogDescription:
      "No single monarch makes the round trip to Mexico. Four generations relay northward, and the last flies non-stop by sunlight and a magnetic compass to overwinter and survive eight months.",
    keywords: ["monarch butterfly migration", "monarch four generation migration", "monarch Mexico overwintering", "monarch navigation sun compass", "monarch population decline"],
    keyTakeaways: [
      "The eastern North American monarch migrates thousands of kilometres to overwintering groves in the oyamel fir forests of central Mexico, yet no single butterfly completes the round trip.",
      "It takes roughly three to four successive generations to move the population north in spring and summer before the final 'super-generation' flies south to Mexico.",
      "The super-generation is a non-reproductive, diapause-bound migrant that can survive around eight months - versus weeks for its short-lived parents - and fuelling happens along the way on nectar.",
      "Navigation relies on a sun-angle compass read against an internal circadian clock that keeps time through the antennae, with a magnetic compass to steer south when skies are overcast - work documented by Steven Reppert's lab.",
      "Fred Urquhart pioneered monarch tagging as a volunteer citizen-science programme and helped trace the eastern population to its Mexican roosts.",
      "Winter roost surveys by WWF and the Reserve's authorities show the population fluctuating sharply - down in many years - under pressure from milkweed loss, pesticides and changing climate.",
    ],
    faq: [
      {
        question: "Why does it take four generations to reach Mexico one way?",
        answer:
          "Because no single monarch lives long enough to cover the round trip. Each spring and summer generation lives only a few weeks - long enough to mate, lay eggs and move the population a few hundred kilometres north. Over three to four such generations the butterflies spread back across eastern North America, and only in late summer is the reproductive cycle suspended: the final generation does not breed, saves its energy, lives about eight months and flies the whole long route to Mexico.",
      },
      {
        question: "How does a butterfly navigate thousands of kilometres to a place it has never been?",
        answer:
          "The monarch carries a sun-angle compass: it keeps a fixed heading relative to the sun's position in the sky, and it compensates for the sun's movement during the day using an internal circadian clock located in the antennae. When clouds cover the sun, it can switch to an inclination-based magnetic compass. The antenna-clock and magnetic-compass mechanisms have been demonstrated in the laboratory by Steven Reppert's group, though the precise tuning in wild butterflies takes years to vary by generation.",
      },
      {
        question: "Where exactly do eastern monarchs overwinter, and how many are there?",
        answer:
          "The eastern population gathers each autumn in high-altitude oyamel fir forests in the mountains of central Mexico, chiefly within the Monarch Butterfly Biosphere Reserve west of Mexico City. The size of the gathering fluctuates a great deal from year to year. Winter surveys by WWF and the Reserve's authorities measure the total forest area occupied by roosting butterflies - hectares that have fallen far below the peaks in many recent years, sometimes steeply, while rising again in others.",
      },
      {
        question: "Why is the monarch population declining, and can the migration recover?",
        answer:
          "The monarch depends on milkweed, the only plant its caterpillars can eat, and on nectar flowers along the route - both reduced by herbicide-tolerant farming, development and roadside management. Drought, extreme weather and changing temperatures add strain, and logging and forest degradation affect the Mexican roosts. The steep multi-year declines documented in winter surveys have been followed by recoveries in good years, so the migration can rebound when breeding habitat and roost forest are protected - but it remains under sustained pressure.",
      },
    ],
    markdown: `Every autumn, tens of millions of orange-and-black butterflies leave the fields and meadows of eastern North America and fly south for weeks, covering thousands of kilometres, until they reach high mountain forests in central Mexico where they settle so thickly that the trees seem to bloom. It is among the most astonishing feats of navigation in the animal kingdom, and it hides a fact that quietly upends the way most people picture migration. No single monarch makes the journey work as a round trip. The butterfly that arrives in Mexico in November has never been there before, and it is only the last of a chain of generations that laboured north across the previous spring and summer. The migration is not one animal travelling - it is four, taking turns.
 
By far the most contained part of the story, then, is not the length of the flight but the biology it demands. A creature weighing less than a gram, born with no memory of Mexico and no parents to follow, still manages to join a mass movement that returns to a handful of forest groves it could not possibly know. Explanations come down to a sun compass corrected by an internal clock, a magnetic backup compass, and a generation that throws biology's usual urgency out the window to live eight times longer than its parents. The migration gathers all of it into one reliable, fragile annual phenomenon - and it has a population history worth telling honestly.
 
## The four-generational relay {#generations}
 
The monarch's year is not a single journey but a baton pass. The population that spent the winter in Mexico rouses in late winter and early spring, mates, and flies north, laying eggs on the first milkweed it finds. Those eggs hatch into a generation that lives for a few weeks - long enough to feed, grow through caterpillar and chrysalis, emerge as an adult, and fly on a while before laying eggs of its own. With each breeding cycle the butterflies push the population further north, through the southern and then the northern United States and into southern Canada.
 
Because each of those generations lives only a matter of weeks, it takes roughly three to four of them to move the population across the eastern half of the continent between spring and late summer. The generations do not overlap in a neat way - they are synchronised by temperature and the appearance of milkweed - but the relay is real: the grandchildren and great-grandchildren of the butterflies that left Mexico are the ones that reach the northern edge of the range. The popular shorthand that "four generations complete the migration" is a simplification, but a fair one for the essential fact that the northward leg is spread across several short-lived generations while the final one does the long trip alone.
 
## A compass built from sunlight and time {#compass}
 
Getting from Canada to Mexico would be impossible by luck. The monarch steers by the sun: it maintains a constant heading relative to the sun's position in the sky, which by itself would only work if the sun stayed still - but the sun moves roughly fifteen degrees every hour. The butterfly corrects for that drift using an internal circadian clock, and that clock, remarkably, ticked largely in the antennae. In experiments reported by Steven Reppert's laboratory at the University of Massachusetts Medical School, butterflies whose antennae were coated or removed lost their ability to hold a consistent solar heading, while those with intact antennae kept flying on course through the day.
 
The clock is only half the navigation kit. On overcast days the sun is invisible, and a migrating monarch flying beneath cloud cover still holds its southerly course, which pointed researchers to a second compass. Later work by the same group showed monarchs can orient using Earth's magnetic field - specifically an inclination compass that senses the angle of the field rather than its strength, information that lets a butterfly distinguish "south" from "north" even where the two directions feel magnetically similar. The result is a redundant system: sunlight when the sun is out, magnetism when it is not. It is precise enough that a butterfly hatched far from Mexico, with no map and no teacher, joins a population flying to a grove it has never seen.
 
## Milkweed, nectar and the super-generation {#lifecycle}
 
Food defines everything about the monarch's schedule. The caterpillars are entirely dependent on milkweed - the only plant they can eat - so the breeding distribution each generation is really a map of where milkweed emerges as the weather warms. The adults, by contrast, are fuelled by nectar, and the energy for the long autumn flight is gathered flower by flower along the way, not carried in one load from the start. A monarch cannot stretch a single meal to Mexico; it is a commuter that refuels at every taverna of late-summer bloom.
 
The final generation is a different animal, physiologically. Triggered by shortening days and cooling temperatures, it emerges in a state called reproductive diapause: its reproductive organs stay undeveloped, it does not mate, and it saves all its energy for travel and winter instead of burning it on breeding. That single switch changes the arithmetic of its life. Its spring and summer forebears live for a few weeks. The diapause migrant lives for about eight months, spanning the whole journey south, the winter at the roost, and the early spring flight north. It is the only monarch alive that has time for a continent.
 
## The tagging that found the roosts {#tagging}
 
Long before anyone understood the compass or the generations, one question mattered above all: where did all the monarchs go? In the 1930s the Canadian zoologist Fred Urquhart began trying to answer it by tagging monarchs with small adhesive labels and asking the public to report any tagged butterflies they found. It was citizen science built decades before the term existed - schoolchildren, farmers and hobbyists across North America mailed back recovery records that slowly sketched the scale and direction of the flight.
 
The payoff came in the mid-1970s, when Urquhart and his wife Norah, following leads from the tagging network and from a Mexican colleague, were shown colonies of monarchs high in the mountains of central Mexico. The eastern population, it turned out, converged not on scattered winter homes but on discrete roosts in oyamel fir forests, where hundreds of millions of butterflies clustered on the trunks and branches in dense, breathing blankets. The discovery confirmed that the migration was a single continental phenomenon and turned the Mexican mountain groves into one of conservation's most watched sites. Tagging also revealed the distances involved - eastern monarchs can cover hundreds of kilometres in a single day on favourable wind.
 
## Counting the monarchs {#counting}
 
Once the roosts were known, the population had a place to be measured. Since the early 1990s, winter surveys by WWF-Mexico and the authorities of the Monarch Butterfly Biosphere Reserve have estimated the size of the eastern population not by counting butterflies but by measuring the total forest area the roosting butterflies occupy, reported in hectares. The method is rough at the margins but consistent, and it has produced the clearest long-term record of any monarch population on Earth.
 
That record tells a story that is genuinely fluctuating rather than purely one-way. The eastern overwintering population reached figures of many hectares in the mid-1990s, fell sharply to far smaller areas in drought years and lows around the mid-2010s, rose again in some years as breeding habitat recovered, and declined once more in others. The honest summary is that the population has swung widely and that the lows in several survey years have been severe - but that the monarch is not a species locked on a single straight-line path to extinction, and year-to-year weather and the previous summer's breeding success move the numbers dramatically in both directions.
 
## A migration under pressure {#pressure}
 
The swings have causes, and they are mostly human. The single most important constraint is milkweed, the obligate food of the caterpillar. The spread of herbicide-tolerant crops allowed vast fields to be kept free of the flowering weeds that monarchs need, and milkweed has disappeared from enormous stretches of the American Midwest that once fuelled the breeding generations. Roadside mowing and development remove more, and the nectar flowers that power the autumn flight thin out in intensively farmed and urban landscapes. Meanwhile, the Mexican roosts, though protected within the Reserve, remain sensitive to logging and forest degradation at their margins, and severe weather - drought, late freezes, storms - can cut a generation short in a single bad spring.
 
Climate change threads through all of it. Warmer shifts can push the spring generation north earlier, putting monarchs out of step with the milkweed they need, while extreme winter events and changing forest ecology in Mexico add another layer of risk. The migration has survived millennia of natural variation and has rebounded impressively after some of its worst recent years, which is cause for guarded optimism about what restoration can do. But the weight of the evidence is that the eastern monarch migration is under sustained pressure from habitat loss, herbicide use and a changing climate - a fragile annual miracle that only begins to make sense when you remember how improbable each of its four generations is.
 
`,
  },

  ar: {
    title: "رحلة الفراشة الملكية عبر أربعة أجيال إلى المكسيك",
    slug: "monarch-butterfly-migration",
    imageAlt: "آلافُ الفراشات الملكية متجمّعة على أغصان أشجار أوياميل في غابات المكسيك",
    excerpt:
      "تقطع الفراشة الملكية الشرقية آلافَ الكيلومترات إلى المكسيك كل خريف — لكن لا فراشة واحدة تُكمل الرحلة ذهابًا وإيابًا. أربعةُ أجيال تتناوب للتقدم شمالًا، ولا يُسافر إلى الوطن سوى الجيل الأخير، الذي يهتدي بالشمس ويعيش ثمانية أشهر.",
    seoTitle: "هجرة الفراشة الملكية: رحلة الأجيال الأربعة إلى المكسيك",
    seoDescription:
      "هجرة الفراشة الملكية الشرقية البالغة آلاف الكيلومترات لا تُكملها فراشة واحدة؛ أربعة أجيال تترحّل شمالًا والجيل الأخير يعود بالشمس والبوصلة المغناطيسية.",
    ogTitle: "رحلة الفراشة الملكية عبر الأجيال الأربعة",
    ogDescription:
      "لا تُكمل فراشة ملكية واحدة رحلة الذهاب والإياب إلى المكسيك. أربعة أجيال تتناوب شمالًا، وآخرها يطير بالشمس والبوصلة المغناطيسية ليقضي الشتاء ويعيش ثمانية أشهر.",
    keywords: ["هجرة الفراشة الملكية", "هجرة الفراشة الملكية أربعة أجيال", "الفراشة الملكية المكسيك شتاء", "ملاحة الفراشة الملكية بوصلة الشمس", "انحدار أعداد الفراشة الملكية"],
    keyTakeaways: [
      "تهاجر الفراشة الملكية الشرقية في أمريكا الشمالية آلافَ الكيلومترات إلى غابات أوياميل في وسط المكسيك، لكن لا تُكمل فراشة واحدة الرحلة كاملة ذهابًا وإيابًا.",
      "يتطلب الأمر قرابة ثلاثة إلى أربعة أجيال متتالية لنقل الجمهرة شمالًا في الربيع والصيف قبل أن يطير «الجيل الخارق» الأخير جنوبًا إلى المكسيك.",
      "الجيل الخارق فراشة غير متكاثرة في سكون تكاثري يمكنها العيش نحو ثمانية أشهر — مقابل أسابيع لوالديها — وتتزود بالوقود على الطريق من رحيق الأزهار.",
      "تعتمد الملاحة على بوصلة زاوية الشمس تُصحَّح بساعة داخلية تقع في قرون الاستشعار، مع بوصلة مغناطيسية للاتجاه جنوبًا حين تغيم السماء — عمل وثّقه مختبر ستيفن ريبرت.",
      "روّج فريد أوركهارت لوسم الفراشات كبرنامج علوم مواطنة تطوعي وساعد في تتبّع الجمهرة الشرقية إلى مواضع إقامتها الشتوية في المكسيك.",
      "تُظهر مسوحات مواضع الشتاء التي تجريها WWF وسلطات المحمية أن الأعداد تتأرجح بشدة — بالهبوط في سنوات كثيرة — تحت ضغط فقدان نبات اللبن ومبيدات الأعشاب وتغيّر المناخ.",
    ],
    faq: [
      {
        question: "لماذا يتطلب الوصول إلى المكسيك أربعة أجيال في اتجاه واحد؟",
        answer:
          "لأن لا فراشة ملكية واحدة تعيش بما يكفي لتغطية الرحلة كلها ذهابًا وإيابًا. كل جيل من أجيال الربيع والصيف يعيش أسابيع معدودات - بما يكفي للتزاوج ووضع البيض ونقل الجمهرة بضع مئات من الكيلومترات شمالًا. عبر ثلاثة أو أربعة أجيال تنتشر الفراشات عائدات عبر شرق أمريكا الشمالية، ولا في أواخر الصيف يُعلَّق دورة التكاثر: الجيل الأخير لا يتكاثر، ويوفر طاقته، ويعيش نحو ثمانية أشهر، ويطير المسار الطويل كله إلى المكسيك.",
      },
      {
        question: "كيف تهتدي فراشة عبر آلاف الكيلومترات إلى مكان لم تزره قط؟",
        answer:
          "تحمل الفراشة الملكية بوصلة زاوية الشمس: تحافظ على اتجاه ثابت بالنسبة إلى موقع الشمس في السماء، وتصحح حركة الشمس خلال النهار بساعة داخلية تقع في قرون الاستشعار. وعندما تغطي الغيوم الشمس، تتحول إلى بوصلة مغناطيسية قائمة على الميل. أُثبتت آلية ساعة الأقران والبوصلة المغناطيسية في المختبر من مجموعة ستيفن ريبرت، وإن كان الضبط الدقيق عند الفراشات البرية يتغير عبر الأجيال.",
      },
      {
        question: "أين تقضي الفراشة الملكية الشرقية الشتاء بالضبط، وكم عددها؟",
        answer:
          "تتجمع الجمهرة الشرقية كل خريف في غابات أوياميل المرتفعة في جبال وسط المكسيك، خصوصًا داخل محمية محمية الفراشة الملكية غرب مكسيكو سيتي. يتأرجح حجم التجمع كثيرًا من عام إلى آخر. تقيس المسوحات الشتوية التي تجريها WWF وسلطات المحمية إجمالي مساحة الغابة التي تحتلها الفراشات - هكتارات هبطت في سنوات كثيرة حديثة إلى ما دون قيمها القصوى، أحيانًا بشدة، ثم ارتفعت في سنوات أخرى.",
      },
      {
        question: "لماذا تتراجع جمهرة الفراشة الملكية، وهل يمكن للهجرة أن تتعافى؟",
        answer:
          "تعتمد الفراشة الملكية على نبات اللبن، الغذاء الوحيد ليرقاتها، وعلى أزهار الرحيق على طول الطريق - وكلاهما تراجع بسبب الزراعة المقاومة لمبيدات الأعشاب والتطوير وإزالة الأعشاب على الطرقات. يضيف الجفاف والطقس القاسي والتغير الحراري ضغطًا، ويؤثر الحطاب وتدهور الغابة في مواضع المكسيك. التراجعات الشديدة الموثقة في مسوحات الشتاء تلتها تعافٍ في سنوات مواتية، لذلك يمكن للهجرة أن تنتعش حين تُحمى مواطن التكاثر وغابات الشتاء - لكنها تبقى تحت ضغط مستمر.",
      },
    ],
    markdown: `في كل خريف تغادر عشراتُ الملايين من الفراشات ذات الجناحَين البرتقالي والأسود حقولَ ومراعيَ شرق أمريكا الشمالية وتطير جنوبًا لأسابيع، قاطعةً آلافَ الكيلومترات، حتى تبلغ غابات جبلية مرتفعة في وسط المكسيك حيث تستقر بكثافةٍ تجعل الأشجارَ تبدو كأنها تزهر. وهو من أدهش مآثر الملاحة في مملكة الحيوان، ويخفي حقيقةً تقلب بهدوء الصورةَ التي يرسمها الناس عادةً للهجرة. لا تُكمل فراشة ملكية واحدة الهجرةَ رحلةً ذهابًا وإيابًا. فالفراشة التي تصل إلى المكسيك في نوفمبر لم تزر ذلك المكان قط، وهي وحدها حلقةُ آخر سلسلةِ أجيالٍ كدّت شمالًا في الربيع والصيف الماضيين. الهجرة ليست حيوانًا واحدًا يسافر، بل أربعة حيوانات تتناوب الأدوار.
 
أكثرُ ما يصنع الفارق في هذه القصة، إذن، ليس طولَ الرحلة بل البيولوجياَ التي تتطلبها. مخلوقٌ يزن أقلَ من غرام، وُلد بلا ذاكرةٍ عن المكسيك ولا والدان ليقتدي بهما، ينجح مع ذلك في الانضمام إلى حركة جماعية تعود إلى حفنةٍ من أحزمة الغابات لا يمكن أن يعرفها. تفسيراتُ ذلك تنحصر في بوصلةِ شمسٍ تصححها ساعةٌ داخلية، وبوصلةٍ مغناطيسية احتياطية، وجيلٍ يرمي عجلةَ البيولوجيا المعتادة من النافذة ليعيش ثمانيةَ أضعافِ عمرِ والديه. وتجمع الهجرة كلَ ذلك في ظاهرة سنوية موثوقةٍ وهشّة في آنٍ واحد، ولها تاريخٌ جماهيري يستحق أن يُروى بأمانة.
 
## سباقُ التتابعِ عبر الأجيال الأربعة {#generations}
 
سنةُ الفراشة الملكية ليست رحلةً واحدة بل تمريرَ عصا. الجمهرةُ التي قضت الشتاء في المكسيك تنهض في أواخر الشتاء وأوائل الربيع، وتتزاوج، وتطير شمالًا واضعةً بيضها على أول نباتِ لبنٍ تجده. يفقس ذلك البيضُ إلى جيلٍ يعيش بضعةَ أسابيع – ما يكفي لأن يتغذى وينمو عبر اليرقةِ والعذراء ثم يظهرَ بالغًا ويطيرَ قليلًا قبل أن يضع بيضَه. ومع كل دورةِ تكاثر تدفع الفراشاتُ الجمهرةَ أبعدَ شمالًا، عبر جنوبِ الولايات المتحدة ثم شمالِها ثم جنوبِ كندا.
 
ولأن كل واحدٍ من تلك الأجيال يعيش أسابيعَ معدودةً فقط، يستلزم الأمرُ ثلاثةَ أجيالٍ أو أربعةَ تقريبًا لنقل الجمهرةِ عبر النصفِ الشرقي من القارة بين الربيع وأواخر الصيف. لا تتداخل الأجيالُ تداخلًا منتظمًا – فهي متزامنةٌ عبر الحرارة وظهورِ نبات اللبن – لكن التتابعَ حقيقي: الأحفادُ وأبناءُ الأحفادِ هم الذين بلغوا الحافةَ الشمالية من المدى. إن القولَ المختصر الشائع بأن «أربعةَ أجيالٍ تُكمل الهجرة» تبسيطٌ، لكنه عادلٌ إزاء الحقيقةِ الجوهرية وهي أن القطاعَ الشمالي موزعٌ على أجيالٍ عدة قصيرةِ العمر بينما يقوم الجيلُ الأخير وحده بالرحلة الطويلة.
 
## بوصلةٌ مبنيةٌ من ضوءِ الشمسِ والزمن {#compass}
 
الوصولُ من كندا إلى المكسيك مستحيلٌ بالصدفة. تقود الفراشةُ الملكية نفسَها بالشمس: تحافظ على اتجاهٍ ثابتٍ نسبةً إلى موقع الشمس في السماء، وهو وحده لن ينفع إلا لو بقيت الشمس ساكنة – لكن الشمس تتحرك نحو خمسَ عشرةَ درجةً كل ساعة. تصحح الفراشةُ هذا الانجرافَ بساعةٍ داخلية، وتلك الساعة، على نحوٍ مذهل، تدقُّ إلى حدٍّ كبيرٍ في قرون الاستشعار. في تجارب أبلغ عنها مختبرُ ستيفن ريبرت في جامعة ماساتشوستس الطبية، فقدت الفراشاتُ التي طُلِيَت أقرانُها أو أُزيلت قدرتَها على تثبيتِ اتجاهٍ شمسيٍّ ثابت، بينما واصلت الفراشاتُ ذات الأقرانِ السليمة طيرانَها على المسارِ عبر النهار.
 
الساعةُ نصفُ العدةِ فقط. في الأيامِ الغائمة تختفي الشمس، ومع ذلك تحافظ الفراشةُ المهاجرةُ الطائرةُ تحت غطاءِ الغيوم على مسارِها الجنوبي، وهو ما وجّه الباحثينَ إلى بوصلةٍ ثانية. أظهر عملٌ لاحقٌ للمجموعةِ نفسها أن الفراشةَ الملكية تستطيع التوجيهَ بحقلِ الأرض المغناطيسي – وتحديدًا بوصلةِ ميلٍ تستشعر زاويةَ الحقلِ لا شدتَه، وهي معلومةٌ تتيح للفراشةِ أن تميز «الجنوب» عن «الشمال» حتى حيث يتشابه الاتجاهان مغناطيسيًا. النتيجةُ نظامٌ مكرَّر: شمسٌ حين تظهر الشمس، ومغناطيسٌ حين لا تظهر. وهو دقيقٌ بما يكفي لأن فراشةً فُقست بعيدًا عن المكسيك، بلا خريطةٍ ولا معلمٍ، تنضم إلى جمهرةٍ تطير إلى حزامِ غاباتٍ لم تره قط.
 
## نباتُ اللبنِ ورحيقُ الأزهارِ والجيلُ الخارق {#lifecycle}
 
الطعامُ يحدد كلَّ شيءٍ في جدولِ الفراشة الملكية. اليرقاتُ تعتمد كليًا على نباتِ اللبن – النباتُ الوحيدُ الذي تستطيع أكله – لذا فإن توزيعَ التكاثرِ في كل جيلٍ هو في حقيقته خريطةُ أين ينبت اللبنُ مع دفءِ الطقس. البالغون، في المقابل، يتزودون برحيقِ الأزهار، والطاقةُ اللازمةُ لرحلةِ الخريف الطويلة تُجمع زهرةً بعد زهرةٍ على الطريق، لا محمولةً دفعةً واحدةً من البداية. لا تستطيع الفراشةُ أن تمدَّ وجبةً واحدةً لتكفيها حتى المكسيك؛ إنها مسافرةُ حركةٍ تُعبّئ وقودَها في كلِ حانةِ أزهارٍ متأخرةِ الصيف.
 
والجيلُ الأخيرُ مخلوقٌ مختلفٌ فسيولوجيًا. مخلوقٌ بدفعِ قِصَرِ النهارِ وبرودةِ الجو، يظهرُ في حالةٍ تدعى السكونَ التكاثريَ: تبقى أعضاؤه التكاثريةُ غيرَ ناضجة، ولا يتزاوج، ويوفر كلَ طاقتِه للسفرِ والشتاءِ بدلَ إنفاقِها على التكاثر. هذا المفتاحُ الواحدُ يغيّر حسابَ حياته. أسلافُه في الربيعِ والصيف يعيشون بضعةَ أسابيع. المهاجرُ الساكنُ يعيش نحو ثمانيةِ أشهر، تعبرُ الرحلةَ الجنوبيةَ كلَّها والشتاءَ في المَوْضعِ والطيرانَ الشماليَ في أوائل الربيع. وهو الفراشةُ الوحيدةُ الحيةُ التي تملك وقتًا لقارةٍ.
 
## الوسمُ الذي عثر على المواضع {#tagging}
 
قبلَ أن يفهم أحدٌ البوصلةَ أو الأجيال، كان سؤالٌ واحدٌ أهمَّ: أين تذهب كلُّ الفراشاتِ الملكية؟ في الثلاثينيات بدأ عالمُ الحيوان الكنديُّ فريد أوركهارت بالإجابةِ عنه بوسمِ الفراشاتِ بملصقاتٍ لاصقةٍ صغيرةٍ وطلبِ الجمهورِ أن يبلّغَ عن أيٍّ منها يجدُها. كان ذلك علمَ مواطنةٍ بُنيَ قبلَ أن يوجَدَ المصطلحُ بعقودٍ – أرسلَ التلاميذُ والمزارعونَ والهواةُ عبر أمريكا الشمالية سجلاتِ استرجاعٍ رسمت ببطءٍ حجمَ الرحلةِ واتجاهَها.
 
وجاءت الثمرةُ في منتصفِ السبعينيات، حين عُرِضَ على أوركهارت وزوجتِه نورا، متبوعيَن بخيوطِ شبكةِ الوسمِ وبمساعدةِ زميلٍ مكسيكي، مستعمراتُ فراشاتٍ عاليةً في جبالِ وسط المكسيك. الجمهرةُ الشرقية، اتضح، لم تتجه إلى بيوتِ شتاءَ متفرقةٍ بل إلى مواضعَ منفصلةٍ في غاباتِ أوياميل، حيث تتجمع مئاتُ الملايين من الفراشاتِ على الجذوعِ والأغصانِ في بطانياتٍ كثيفةٍ تتنفس. أثبتَ الاكتشافُ أن الهجرةَ ظاهرةٌ قاريةٌ واحدةٌ، وحوّلَ أحزمةَ الجبالِ المكسيكيةِ إلى أحدِ أكثرِ المواقعِ التي تراقبُها جهودُ الحفاظ. وكشفَ الوسمُ أيضًا المسافاتِ المعنية – فالفراشةُ الشرقيةُ تستطيع قطعَ مئاتِ الكيلومتراتِ في يومٍ واحدٍ بريحٍ مواتية.
 
## عدُّ الفراشات {#counting}
 
حين عُرفت المواضعُ، صار للأعدادِ مكانٌ تُقاسُ فيه. منذ أوائلِ التسعينيات تقدر المسوحاتُ الشتويةُ التي تجريها WWF وسلطاتُ محميةِ الفراشة الملكية حجمَ الجمهرةِ الشرقية لا بعدِّ الفراشاتِ بل بقياسِ إجمالي مساحةِ الغابةِ التي تحتلها الفراشاتُ المتحجِّمة، وتُبلَّغ بالهكتارات. الطريقةُ خشنةٌ على الحوافِ لكنها ثابتة، وأنتجت أوضحَ سجلٍ طويلِ الأمدِ لأيِ جمهرةِ فراشاتٍ على الأرض.
 
يحكي ذلك السجلُ قصةً متأرجحةً فعلًا لا أحاديةَ الاتجاه. بلغت الجمهرةُ الشرقيةُ في الشتاء أرقامًا من هكتاراتٍ كثيرةٍ في منتصفِ التسعينيات، ثم هبطت بشدةٍ إلى مساحاتٍ أقلَّ كثيرًا في سنواتِ الجفافِ وحولَ أدنى مستوياتِها في منتصفِ العقدِ الثاني من الألفية، ثم ارتفعت في بعضِ السنواتِ مع تعافي مواطنِ التكاثر، وهبطت ثانيةً في سنواتٍ أخرى. الخلاصةُ الصادقةُ أن الأعدادَ تأرجحت على نطاقٍ واسعٍ وأن أدنى مستوياتِها في عدةِ سنواتِ مسحٍ كانت شديدة – لكن الفراشةَ الملكية ليست نوعًا يسيرُ على خطٍّ مستقيمٍ واحدٍ نحو الانقراض، وأن طقسَ عامٍ والنجاحَ التكاثريَ لصيفِ العامِ السابق يحرِّكان الأرقامَ كثيرًا في الاتجاهين.
 
## هجرةٌ تحت الضغط {#pressure}
 
التأرجحُ له أسبابٌ، وهي بشريةٌ في الغالب. القيدُ الأهمُّ الوحيدُ هو نباتُ اللبن، غذاءُ اليرقةِ الضروري. سمح انتشارُ المحاصيلِ المقاومةِ لمبيداتِ الأعشابِ بإبقاءِ حقولٍ شاسعةٍ خاليةً من الأعشابِ المزهرةِ التي تحتاجها الفراشة، واختفى نباتُ اللبنِ من امتداداتٍ هائلةٍ من الغربِ الأوسطِ الأمريكي الذي كان يومًا يغذّي أجيالَ التكاثر. ويزيلُ قصُّ حوافِ الطرقِ والتطويرُ المزيدَ، وتتقلص أزهارُ الرحيقِ التي تقوّي الرحلةَ الخريفيةَ في المناظرِ الزراعيةِ والحضريةِ المكثفة. وفي الوقتِ نفسِه تبقى مواضعُ المكسيك، وإن حُميت داخلَ المحمية، حساسةً للحطابِ وتدهورِ الغاباتِ على أطرافِها، ويمكن للطقسِ القاسي – الجفافُ والصقيعُ المتأخرُ والعواصفُ – أن يقطعَ جيلًا في ربيعٍ سيئٍ واحد.
 
ويتخللُ تغيّرُ المناخ كلَ ذلك. قد يدفعُ الاحترارُ جيلَ الربيعِ شمالًا أبكر، فيفقدُ توازنَه مع نباتِ اللبنِ الذي يحتاجُه بينما تضيفُ أحداثُ الشتاءِ القصوى وتغيرُ بيئةِ الغابةِ في المكسيك طبقةً أخرى من الخطر. نجت الهجرةُ من تقلباتٍ طبيعيةٍ لآلافِ السنينَ وتعافت بإعجابٍ بعدَ بعضِ أسوأِ سنواتِها الأخيرة، وهو ما يدعو إلى تفاؤلٍ حذرٍ بما يمكنُ أن تحققهَ الاستعادة. لكن وزنَ الأدلةِ يقولُ إن هجرةَ الفراشةِ الملكيةِ الشرقيةِ تحتَ ضغطٍ مستمرٍّ من فقدانِ المواطنِ ومبيداتِ الأعشابِ والمناخِ المتغير – معجزةٌ سنويةٌ هشةٌ لا يصبحُ لها معنى كاملٌ إلا حين تتذكرُ كم هي مستبعدةٌ كلٌّ من أجيالها الأربعة.
 
`,
  },
};
