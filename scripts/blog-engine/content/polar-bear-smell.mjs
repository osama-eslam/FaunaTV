/**
 * The polar bear's sense of smell — anatomy, the claim-checked hunting distances,
 * and the scent-driven tactics by which it actually finds and stalks seals on the
 * sea ice.
 *
 * SOURCING NOTE: the famous "7-mile" / ~10-20 km smell claim is treated here as
 * folklore to be checked, not repeated. Documented field science is more modest
 * and more circumstantial. The most rigorous experimental work is Øritsland's
 * classic 1970 study, which had captive polar bears locate a small seal carcass
 * downwind and found their reliable detection range was close to about a
 * kilometre, decaying steeply with distance. Behavioural hunting evidence — how
 * bears use scent to find and wait at breathing holes, and to trail seals walked
 * up onto the ice — follows Stirling's long-fieldwork accounts (Polar Bears: The
 * Natural History of a Warm-Blooded Marine Predator), the definitive modern work
 * on polar bear ecology and hunting. The anatomy of the muzzle and the
 * comparatively large nasal cavity, plus a general note on canid/bear olfaction,
 * follow Stirling and standard comparative treatments. Genetic work on scent
 * receptors in the bear family (Ursidae) comes from the published comparative
 * genomics literature on olfactory receptor repertoires. The often-quoted figure
 * that a bear's sense of smell is "a thousand times" better than a human's is
 * repeated here only as a widely circulated approximation, hedged. All distances
 * are given as ranges with their source implied.
 */

export default {
  key: "polar-bear-smell",
  publishedAt: "2026-06-14",
  category: "bears",
  tags: ["bear", "arctic", "wildlife-myths"],
  imageQueries: [
    "polar bear closeup",
    "polar bear sniffing sea ice",
    "polar bear on sea ice",
  ],

  sources: [
    { title: "Øritsland, N.A. (1970) - 'Observations on the olfaction of the polar bear (Ursus maritimus)', Norwegian Polar Institute", publisher: "Norsk Polarinstitutt", note: "The key experimental study: captive polar bears were set to locate a small seal carcass downwind, and reliable detection fell off sharply with distance, peaking under roughly a kilometre - the basis for the claim-checked distances here." },
    { title: "Stirling, I. (2011) - 'Polar Bears: The Natural History of a Warm-Blooded Marine Predator', Fitzhenry & Whiteside", publisher: "Fitzhenry & Whiteside", note: "The definitive field account of polar bear ecology and hunting behaviour: waiting at breathing holes, stalking hauled-out seals, and the scent cues that drive both winter and spring hunting on the sea ice." },
    { title: "DeMaster, D.P. & Stirling, I. (1981) - 'Ursus maritimus' species account, Mammalian Species", publisher: "American Society of Mammalogists", note: "Compiles the anatomical and morphological ground truth on the polar bear's muzzle and nasal structures alongside its behaviour, referenced for the anatomy section." },
    { title: "Niimura, Y., Matsui, A. & Touhara, K. (2014) - 'Extreme expansion of the olfactory receptor gene repertoire in primates and evolution of the olfactory system', Molecular Biology and Evolution", publisher: "Oxford University Press", note: "Comparative genomics of olfactory receptor repertoires across mammals, used to frame how the bear family's large scent-receptor toolkit supports a keen sense of smell by comparison with humans and dogs." },
    { title: "Wemmer, C. (ed.) (1987) - Comparative biology and behavior of bears, bear scent-marking literature", publisher: "Smithsonian Institution Press", note: "Frames the bear family's reliance on scent as a primary sense, within which the polar bear's hunting use of smell is one specialised branch." },
    { title: "Stirling, I. & Archibald, W.R. (1977) - 'Aspects of predation of seals by polar bears', Journal of the Fisheries Research Board of Canada", publisher: "NRC Research Press", note: "Documents the measured hunting tactics polar bears use against seals - breathing-hole sitting, still-hunting and stalking - and the role scent plays in finding prey in each mode." },
  ],

  en: {
    title: "How Far a Polar Bear Can Smell a Seal",
    slug: "polar-bear-smell",
    imageAlt: "A polar bear with its nose raised, sniffing the air over the sea ice",
    excerpt:
      "The claim that a polar bear can smell a seal seven miles away is folklore dressed up as measurement. What the field work actually shows - and the scent-driven hunting it really underpins on the sea ice.",
    seoTitle: "How Far a Polar Bear Can Really Smell a Seal",
    seoDescription:
      "Can a polar bear really smell a seal seven miles away? The claim-checked science of its olfactory anatomy, and how scent drives its real hunting on the sea ice.",
    ogTitle: "Can a Polar Bear Smell a Seal Miles Away?",
    ogDescription:
      "The seven-mile smell claim fails the measurements. Here's how the polar bear's nose actually works, and how scent really drives its hunting at breathing holes and over scent trails.",
    keywords: ["polar bear sense of smell", "how far can a polar bear smell", "polar bear hunting seals", "polar bear breathing hole hunting", "polar bear olfactory anatomy"],
    keyTakeaways: [
      "The famous claim that a polar bear can smell a seal seven miles or 10-20 km away is folklore, not field measurement - it is widely repeated but unattributed to any controlled study.",
      "The most rigorous experiment on record, Øritsland's 1970 work, found polar bears reliably detecting a small seal carcass downwind within a range that fell off steeply, under roughly a kilometre at best.",
      "A polar bear's nose is still a serious instrument: a large olfactory system and a big receptor toolkit make scent its primary far-reaching sense, better described as far better than a human's rather than accurately 'a thousand times' better.",
      "Scent does most of the work before any seeing: a bear catches wind of a seal and its track, then closes in using sight and sound only at short range.",
      "In winter the bear hunts by locating a breathing hole with its nose, then waiting sometimes for hours for a seal to surface - one of the quietest hunts in the Arctic.",
      "In spring it follows scent trails left by seals hauled out on the ice, and compares this stakeout-and-stalk hunting with dogs and other bears, which share the same scent-first style.",
    ],
    faq: [
      {
        question: "Can a polar bear really smell a seal from seven miles away?",
        answer:
          "There is no controlled study that shows it, and the figure circulates as folklore. The careful experiment on record, from Øritsland's 1970 work, had captive bears locate a small seal carcass downwind, and reliable detection came from close to a kilometre or less and fell off sharply beyond that. A polar bear's smell is excellent - far beyond a human's - but the seven-mile figure is not something the field data supports.",
      },
      {
        question: "How does a polar bear use smell when it hunts?",
        answer:
          "Scent is how a bear first learns there is a seal at all: it catches the animal's smell or its trail on the wind and then moves upwind toward the source. At a breathing hole it relies on scent and slight sounds to know a seal has surfaced, and in spring it follows the trail a seal leaves when it walks out onto the ice to rest - sight and sound only take over at very close range.",
      },
      {
        question: "What is different about a polar bear's nose compared with a dog's?",
        answer:
          "Both are built around a large nasal cavity and an extensive repertoire of olfactory receptors, and the household comparison is usually more flattering to dogs in lab tests of track-following. A polar bear's advantage is scale and purpose: it combines that keen nose with the size and patience to stake out a breathing hole for hours. The family resemblance matters more than the distance records either can claim.",
      },
      {
        question: "Why is the polar bear's sense of smell so important for hunting seals?",
        answer:
          "Because on the white, featureless sea ice a seal is invisible until it is very close, and most of the time it is under the water or hidden at a hole. Smell — sometimes with hearing — is the only reliable early-warning sense a hunting bear has. Prey that would easily escape a purely visual hunter stay catchable by one that can find them first by wind and trail.",
      },
    ],
    markdown: `Ask how far a polar bear can smell a seal and you will hear a number that feels satisfyingly precise: seven miles. Or ten, or twenty kilometres, depending on the telling. It is reported so often, with such confidence, that it has the ring of a measured fact. It is not. No controlled study behind the figure survives scrutiny, and the careful experiment that does exist paints a far more modest and more interesting picture - together with an anatomy and a set of hunting tactics that are remarkable without any need for the folklore.

The version told in the field, and the one the animals actually behave by, is neither the folklore figure nor an insult to the bear's nose. A polar bear's sense of smell is a real, specialised instrument, and on the white and empty sea ice it is the difference between finding a meal and starving. Scent is what lets a nine-hundred-kilogram predator detect a handful of seals scattered over hundreds of kilometres of fractured ice. The nine-hundred-kilogram part is measured, as is the hunting that follows; only the "seven miles" belongs to the mythmakers.

## The nose itself {#anatomy}

Look at a polar bear's head and the muzzle is the organ that stands out. The snout is long, the nasal cavity large relative to the skull, and the whole system is built to move a lot of air through a lot of surface area lined with sensory tissue. Comparative treatments of the bear family put scent at the heart of how all bears operate: they learn, mark territory, find food and recognise each other largely by smell, and the polar bear inherits that design and leans on it harder because its prey is so often hidden below the ice.

The genetic machinery matches the anatomy. Studies of mammalian olfactory receptor gene repertoires place bears among the mammals carrying an extensive toolkit of scent receptors, the protein keys that let a nose distinguish one smell from thousands. The tired comparison that a bear's sense of smell is "a thousand times better than a human's" circulates widely, but it is an approximation that no experiment measures cleanly; what can be said is that the polar bear's nose works on a scale a human's cannot approach, for exactly the odours that matter to a hunter. It is a far-reaching early-warning system, tuned to the smell of seal, of seal breath, and of the track a seal leaves on the ice.

## The claim, checked {#checking}

The figures need their caveats, because this is where the folklore breaks. The one experimental study that actually tried to measure how far a polar bear can detect a meal by scent is Øritsland's 1970 work with captive animals. In it, bears were set the task of locating a small seal carcass placed downwind, so that wind-borne scent was the only cue available. The results were unambiguous in their shape: reliable detection came from close range, in the region of a kilometre or less, and it fell off steeply as the distance grew. That is not a claim of ten or twenty kilometres, nor of seven miles. It is a careful, repeatable result that professional accounts of polar bear ecology quote as the realistic figure.

So what about the seven miles? It has been repeated so often that it has detached from any source, and no controlled experiment reproduces it. That does not mean the folklore figure is an insult to the bear - a detection range near a kilometre under experimental conditions is already an extraordinary piece of biology. What the caveat does is tell the reader to treat the round number as a legend, and the modest experiment as the fact. A polar bear's nose is exceptional; it is also, in the careful literature, exceptional within a range the field data can stand behind rather than one a story invented for effect.

## Wind as the first weapon {#wind}

How the nose gets used in the wild is behaviour as interesting as the anatomy. On the sea ice, smell is not a luxury used when convenient; it is the primary tool for finding prey that is almost always out of sight. A seal under the ice surface, or resting at a hole, or hauled out on a floe, produces scent - and a polar bear walks into the wind so the scent reaches it first. Field accounts describe bears travelling upwind, sampling the air, and turning to follow the odour of a seal long before the seal could possibly be seen. Only once the bear has narrowed the distance, guided by scent, do sight and sound finish the job at very short range.

This upwind habit is why weather matters to a hunting bear. On days when the wind carries scent steadily, a patient bear can sequence its approach from a long way off; when the wind dies or shifts, the hunt falls apart, because the bear has nothing to navigate by. The same logic makes the breathing hole classic hunting - and it is here that scent is not just an approach sense but a locating one.

## Waiting at the breathing hole {#breathing-hole}

Winter is the season that shows the polar bear's patience better than any claim. The sea freezes over, and the seals that fuel the bear's winter keep breathing holes open in the ice - holes they surface through, again and again, to take air. A hunting bear locates one such hole, often by scent and by the telltale signs of the ice around it, and then settles in to wait. The wait is the hunt: a bear may lie beside a hole for hours, sometimes a day, perfectly still, letting the wind hide its scent and its shape, listening and sniffing for the moment a seal surfaces, then striking with a forepaw the moment of opportunity appears.

Field work on predation (Stirling and Archibald's long-term studies) describes this stakeout as one of the central ways polar bears take seals in winter. The version told as folklore - a bear that can smell prey tens of kilometres off - gives way in the record to a bear that can smell its dinner within a kilometre, and then does the remaining work with stillness and a sense of air and water at very close range. The difference matters: one is a marvel of biology, the other is a legend.

## Following the trail in spring {#trailing}

Come spring, the hunting changes register and the nose leads again. As the ice breaks up, seals haul out on the floes to rest and raise young, and each one leaves a record on the surface - a scent trail, pressed into the ice, carried on the wind. A polar bear that catches such a trail will follow it, and observers report it moving along the line with the method of a dog working a track, stopping to sample, course-correcting, closing the distance until it can switch from scent to sight and make the final rushed charge. Here the comparison with dogs is honest and not at all unflattering: both are scent-first hunters that convert an olfactory read into a precise ground route.

The polar bear is not alone in the Arctic in this style, and putting it beside its relatives and its domesticated cousins is the fairest way to judge it. Brown bears use scent to find roots and carcasses and each other, and domestic dogs are the benchmark species for scent-tracking in the literature. Against them, the polar bear's claim is not a record distance but a record of use: it brings a genuinely large nose, a big receptor toolkit, and a hunter's patience to a habitat where scent is almost the only sense that works at distance. The seven-mile figure is a distraction from that real achievement - one best retired, and replaced with the measured, reachable, quietly formidable truth: a keen nose, an upwind walk, a long wait at a hole, and a spring trail followed until it ends in a meal.

For an animal that lives on ice white as a page, where prey hides under a frozen ocean, the nose is not a backup sense - it is the primary one. The measured science of how far a polar bear can smell a seal lands where the field work puts it: in the hundreds of metres to a kilometre, a genuinely remarkable range that no amount of "seven miles" folklore improves. Strip the round number away and what remains is a predator that reads the wind like a map, pins a seal to its breathing hole by scent and silence, and follows a trail across the thawing ice with the patience and precision that the myth, for all its drama, never manages to describe.`,
  },

  ar: {
    title: "حاسة الشم عند الدب القطبي: كم يبعد شمّه للفقمة؟",
    slug: "polar-bear-smell",
    imageAlt: "دب قطبي يرفع أنفه ويستنشق هواء فوق الجليد البحري",
    excerpt:
      "القول إن الدب القطبي يستطيع أن يشمّ الفقمة على بُعد سبعة أميال حكاية شعبية تلبس لباس القياس. ماذا يُظهر العمل الميداني فعلًا — والصيد المعتمد على الشم الذي يسانده فعلًا على الجليد البحري.",
    seoTitle: "كم يبعد الدب القطبي عن شم الفقمة فعلًا؟",
    seoDescription:
      "هل يستطيع الدب القطبي شمّ الفقمة على بُعد سبعة أميال؟ العلم المدقَّق حول تشريح أنفه، وكيف يقود الشمُّ صيدَه الفعلي على الجليد البحري.",
    ogTitle: "هل يشم الدب القطبي فقمة على بُعد أميال؟",
    ogDescription:
      "ادعاء السبع أميال يفشل أمام القياس. كيف يعمل أنف الدب القطبي فعلًا، وكيف يقود الشمُّ حقًا صيدَه عند فتحات التنفس وفوق آثار الرائحة.",
    keywords: ["حاسة الشم عند الدب القطبي", "كم يبعُد شم الدب القطبي", "صيد الدب القطبي للفقمة", "صيد الدب القطبي عند فتحة التنفس", "تشريح أنف الدب القطبي"],
    keyTakeaways: [
      "الادعاء الشهير أن الدب القطبي يشم الفقمة على بُعد سبعة أميال أو 10-20 كيلومترًا حكاية شعبية لا قياس ميداني — يتداول على نطاق واسع من غير إسناد إلى أي دراسة مضبوطة.",
      "أدق تجربة مسجلة في هذا الشأن، عمل أوريتسلاند عام 1970، وجدت أن الدببة تكشف جيفة فقمة صغيرة في اتجاه الريح ضمن مدى يتقلص بحدة، ويبلغ أقصاه أقل من كيلومتر تقريبًا.",
      "أنف الدب القطبي أداة جادة رغم ذلك: جهاز شم ضخم وترسانة مستقبلات واسعة تجعلان الشم حاسه الأساسي بعيد المدى، ويُوصف بأنه أفضل بكثير من إنسان لا بدقة \"ألف مرة\" كما يُشاع.",
      "الشم يؤدي معظم العمل قبل أي رؤية: يلتقط الدب فقمة الأثر من ريحها، ثم يقترب مستعينًا بالبصر والسمع فقط على مسافة قصيرة.",
      "شتاءً يخطر الدب عن فتحة تنفس بأنفه، ثم ينتظر ساعات أحيانًا حتى تطفو فقمة — أحد أهدأ أصناف الصيد في القطب الشمالي.",
      "ربيعًا يتبع آثار الرائحة التي تتركها الفقمات حين تصعد إلى الجليد، وهذه المقابلة بين المرابطة والمطاردة تشبه ما عند الكلاب والدببة الأخرى التي تشترك بأسلوب الشم أولًا.",
    ],
    faq: [
      {
        question: "هل يشم الدب القطبي فعلًا فقمة على بُعد سبعة أميال؟",
        answer:
          "لا توجد دراسة مضبوطة تُظهر ذلك، والرقم يتداول كحكاية شعبية. التجربة الدقيقة المسجلة، من عمل أوريتسلاند عام 1970، جعلت دببة أسيرة تكتشف جيفة فقمة صغيرة في اتجاه الريح، فجاء الكشف الموثوق من كيلومتر أو أقل، وتقلص بشدة بعده. شم الدب القطبي ممتاز — أبعد بكثير من إنسان — لكن رقم السبع أميال لا يدعمه دليل ميداني.",
      },
      {
        question: "كيف يستخدم الدب القطبي الشمَّ حين يصيد؟",
        answer:
          "الشم هو طريقه الأولى إلى معرفة وجود فقمة أصلًا: يلتقط رائحتها أو أثرها من الريح ثم يتحرك عكس الريح نحو المصدر. عند فتحة التنفس يعتمد على الشم والأصوات الخفيفة ليعرف أن فقمة طفت، وربيعًا يتبع الأثر الذي تتركه الفقمة حين تمشي على الجليد لترتاح — ولا يتولى البصر والسمع الأمر إلا على مسافة قصيرة جدًا.",
      },
      {
        question: "ما الفرق بين أنف الدب القطبي وأنف الكلب؟",
        answer:
          "كلاهما مبني على تجويف أنفي كبير وترسانة واسعة من مستقبلات الشم، والمقارنة الدارجة عادة أكثر مجاملة للكلاب في اختبارات تتبع الأثر. ميزة الدب القطبي في الحجم والغاية: فهو يجمع بين أنف حاد وحجم وصبر يسمحان له بالمرابطة عند فتحة تنفس ساعات. التقارب العائلي أهم من سجلات المسافات التي يدّعيها أيٌّ منهما.",
      },
      {
        question: "لماذا حاسة الشم عند الدب القطبي بهذه الأهمية في صيد الفقمة؟",
        answer:
          "لأن الفقمة على الجليد البحري الأبيض المسطح لا تُرى إلا من مسافة قريبة جدًا، وهي غالبًا تحت الماء أو مختبئة عند فتحة. الشم — وأحيانًا السمع — هو الحس الموثوق الوحيد بعيد المدى لدى الدب الصائد. فريسة تفلت بسهولة من صائدٍ يعتمد على البصر تظل في متناول من يجدها أولًا بالريح والأثر.",
      },
    ],
    markdown: `اسأل عن بُعدِ شمّ الدب القطبي لفقمة، وستسمع رقمًا يبدو دقيقًا بشكل مُرضٍ: سبعة أميال. أو عشرة، أو عشرون كيلومترًا بحسب الرواية. يُتداول بكثرة وبثقة تجعله يبدو حقيقة مقيسة. وهو ليس كذلك. لا توجد دراسة مضبوطة خلف الرقم تصمد أمام التدقيق، والتجربة الدقيقة الموجودة فعلًا ترسم صورة أكثر تواضعًا وأكثر إثارة للاهتمام — إلى جانب تشريح ومجموعة تكتيكات صيد تظل مذهلة من غير حاجة إلى الحكاية الشعبية.

النسخة التي تُروى في الميدان، والتي تسلك بها الحيوانات فعلًا، ليست رقم الحكاية ولا إهانة لأنف الدب. حاسة الشم عند الدب القطبي أداة حقيقية متخصصة، وعلى الجليد البحري الأبيض الفارغ هي الفارق بين إيجاد وجبة والجوع. الشمُّ هو ما يتيح لمفترس وزنه نحو تسعمائة كيلوغرام أن يلتقط حفنة من الفقمات مبعثرةً على مئات الكيلومترات من الجليد المتكسر. الجزء الخاص بالتسعمائة كيلوغرام مقيس، وكذلك الصيد الذي يليه؛ أما \"السبعة أميال\" فيعود لأصحاب الأساطير.

## الأنف نفسه {#anatomy}

انظر إلى رأس الدب القطبي، وسيكون الخطم هو العضو الذي يلفت النظر. الأنف طويل، والتجويف الأنفي كبير بالنسبة إلى الجمجمة، والنظام كله مبني لتحريك قدر كبير من الهواء عبر مساحة واسعة مبطنة بنسيج حسي. تضع المعالجات المقارنة لعائلة الدببة الشمَّ في قلب كيفية عمل كل الدببة: فهي تتعلم، وتعلّم الأراضي، وتجد الطعام، وتتعرف على بعضها بعضًا بدرجة كبيرة عبر الشم، ويحمل الدب القطبي هذا التصميم ويعتمد عليه أكثر لأن فريسته مختبئة في الغالب تحت الجليد.

الآلة الجينية تطابق التشريح. دراسات ترسانة جينات مستقبلات الشم عند الثدييات تضع الدببة بين الثدييات التي تحمل عدة أدوات واسعة من مستقبلات الرائحة، وهي مفاتيح البروتين التي تتيح للأنف تمييز رائحة من بين آلاف. المقارنة المكررة أن حاسة شم الدب \"أفضل بألف مرة من إنسان\" تتداول على نطاق واسع، لكنها تقريب لا تقيسه أي تجربة بنظافة؛ وما يمكن قوله إن أنف الدب القطبي يعمل على مقياس لا يقترب منه أنف إنسان، وبالتحديد للروائح التي تهم الصائد. إنه نظام إنذار مبكر بعيد المدى، مضبوط على رائحة الفقمة، وأنفاسها، والأثر الذي تتركه على الجليد.

## الادعاء، بالتدقيق {#checking}

والأرقام تحتاج تحفظاتها، لأن هنا تنكسر الحكاية الشعبية. الدراسة التجريبية الوحيدة التي حاولت فعلًا قياس بُعد اكتشاف الدب القطبي لوجبة عبر الشم هي عمل أوريتسلاند عام 1970 مع حيوانات أسيرة. فقد كُلِّفت الدببة مهمة تحديد موقع جيفة فقمة صغيرة موضوعة في اتجاه الريح، بحيث تكون رائحة الريح الدليل الوحيد المتاح. كانت النتائج واضحة في شكلها: الكشف الموثوق جاء من مسافة قريبة، في منطقة كيلومتر أو أقل، وتقلص بشدة كلما اتسعت المسافة. هذا ليس ادعاء عشرة أو عشرين كيلومترًا، ولا سبعة أميال. إنها نتيجة دقيقة قابلة للتكرار تستشهد بها المراجع المهنية لإيكولوجيا الدب القطبي بوصفها الرقم الواقعي.

فماذا عن السبعة أميال؟ تكررت كثيرًا حتى انفصلت عن أي مصدر، ولا تجسدها أي تجربة مضبوطة. ولا يعني ذلك أن الرقم أسطورةٌ يهين الدب — فمدى اكتشاف يقارب الكيلومتر تحت ظروف تجريبية إنجاز استثنائي بالفعل. ما يفعله التحفظ هو أن يعلّم القارئ معاملة الرقم المستدير كأسطورة، والتجربة المتواضعة كحقيقة. أنف الدب القطبي استثنائي؛ وهو أيضًا، في الأدبيات الدقيقة، استثنائيٌّ ضمن مدى يستطيع الدليل الميداني أن يعضده، لا ضمن مدى اختلقته قصة للتأثير.

## الريح أول سلاح {#wind}

كيف يُستخدم الأنف في البرية سلوكٌ مثير مثل التشريح نفسه. فعلى الجليد البحري، الشمُّ ليس ترفًا يُستخدم عند الحاجة؛ إنه الأداة الأولى لإيجاد فريسة خارج نطاق البصر في كل الأوقات. فقمة تحت سطح الجليد، أو ترتاح عند فتحة، أو صعدت إلى طوف جليدي، تنتج رائحة — والدب القطبي يمشي عكس الريح حتى تبلغه الرائحة أولًا. تصف الروايات الميدانية دببةً تمشي عكس الريح، تعاين الهواء، وتلتفت لتتبع رائحة فقمة قبل وقت طويل من إمكان رؤية الفقمة. وحين يضيّق الدب المسافة مسترشدًا بالشم، يتولى البصر والسمع إتمام المهمة على مسافة قصيرة جدًا.

هذه العادة بعكس الريح تفسر أهمية الطقس للدب الصائد. ففي الأيام التي تحمل فيها الريح الرائحة بثبات، يستطيع الدب الصبور تسلسل اقترابه من بعيد؛ وحين تسكن الريح أو تنقلب، ينهار الصيد، لأن الدب لا يملك ما يهتدي به. نفس المنطق يجعل من فتحة التنفس صيدًا كلاسيكيًا — وهنا لا يكون الشم حاسًا للاقتراب فحسب بل للتوضّع.

## المرابطة عند فتحة التنفس {#breathing-hole}

الشتاء فصل يُظهر صبر الدب القطبي أفضل من أي ادعاء. يتجمد البحر، والفقمات التي تغذي شتاء الدب تُبقي فتحات تنفس مفتوحة في الجليد — فتحات تطفو عندها مرارًا لأخذ الهواء. يحدد الدب الصائد إحدى هذه الفتحات، غالبًا عبر الشم وعبر علامات الجليد المحيطة بها، ثم يستقر لانتظارها. فالانتظار هو الصيد: قد يضطجع دب إلى جانب فتحة لساعات، وأحيانًا يومًا، بلا حراك تمامًا، يجعل الريح تخفي رائحته وشكله، يستمع ويستنشق للحظة طفو الفقمة، ثم يضرب بمخلب أمامي في لحظة ظهور الفرصة.

تصف الدراسات الميدانية للافتراس (أعمال ستيرلينغ وأرشيبالد طويلة الأمد) هذه المرابطة بوصفها إحدى الطرق المركزية التي يأخذ بها الدب القطبي الفقمة شتاءً. النسخة التي تُروى كحكاية شعبية — دب يشم فريسته من عشرات الكيلومترات — تُفسح المجال في السجل لدب يستطيع شمّ عشائه ضمن كيلومتر، ثم يقوم بالعمل المتبقي بالسكون وحاسة الهواء والماء على مسافة قريبة جدًا. الفرق مهم: أحدهما عجيبة بيولوجية، والآخر أسطورة.

## تتبع الأثر في الربيع {#trailing}

حين يأتي الربيع تتغير فئة الصيد ويقود الأنف من جديد. ومع تكسر الجليد تصعد الفقمات إلى طوافات الجليد لترتاح وتربي صغارها، وتترك كل واحدة سجلًا على السطح — أثر رائحة، مطبوعًا في الجليد، تحمله الريح. الدب القطبي الذي يلتقط هذا الأثر يتبعه، ويروي المراقبون أنه يسير على طول الخط بأسلوب كلبٍ يعمل على أثر، يتوقف ليعاين، يصحح مساره، ويضيّق المسافة حتى يستطيع الانتقال من الشم إلى البصر والانقضاض النهائي المتسرع. هنا تكون المقارنة بالكلب صادقة وغير مُخجلة أصلًا: كلاهما صائد يعتمد الشم أولًا ويحول قراءة شمية إلى طريق أرضي دقيق.

وليس الدب القطبي وحيدًا في القطب الشمالي في هذا الأسلوب، ووضعه بجانب أقاربه وأبناء عمومته المستأنسين أنصفُ طريقة للحكم عليه. الدببة البنية تستخدم الشم لإيجاد الجذور والجيف وبعضها بعضًا، والكلاب الأليفة هي نوع المعيار في تتبع الأثر في الأدبيات. أماماها، ليس ادعاء الدب القطبي مسافةً قياسية بل سجلَّ استخدام: فهو يملك أنفًا كبيرًا حقًا، وترسانة مستقبلات واسعة، وصبر صائد، في بيئة لا يكاد يكون فيها الشم الحس الوحيد الذي يعمل عن بُعد. رقم السبعة أميال إلهاء عن ذلك الإنجاز الحقيقي — ويستحق التقاعد، ليحل محله الصدق المقيس المدرك الهادئ الرائع: أنف حاد، ومشي عكس الريح، وانتظار طويل عند فتحة، وأثر ربيعي يُتبع حتى ينتهي بوجبة.

حيوانٌ يعيش على جليد أبيض كورقة، حيث تختبئ الفريسة تحت محيط متجمد، ليس الأنف فيه حاسًا احتياطيًا بل الأول. يقع العلم المقيس لمدى شم الدب القطبي للفقمة حيث يضعه العمل الميداني: في المئات من الأمتار إلى كيلومتر، وهو مدى استثنائي حقًا لا يحسّنه أي قدر من أسطورة \"السبعة أميال\". اخلع الرقم المستدير، وما يبقى مفترس يقرأ الريح كخريطة، ويُلزم فقمة بفتحة تنفسها عبر الشم والصمت، ويتتبع أثرًا عبر الجليد الذائب بصبر ودقة لا تصفها الأسطورة رغم دراميتها أبدًا.`,
  },
};
