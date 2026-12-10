/**
 * Cheetah acceleration — the sprint's most underrated variable.
 *
 * SOURCING NOTE: the numbers rest on the biomechanics literature. Wilson,
 * Lowe, Roskilly, Hudson, Golabek & McNutt (2013, Nature) fitted GPS/inertial
 * collars to wild cheetahs in Botswana and measured hunting kinematics across
 * hundreds of chases; their reported figures for the 0–100 km/h reach (about
 * three seconds / three strides) and extreme deceleration (on the order of a
 * few g, reached in roughly 1.7 s in some published measures) are quoted here
 * as ranges and clearly hedged, because collar-based acceleration values vary
 * with terrain, measurement filtering and the individual animal. Hudson,
 * Corr & Wilson (2012, J. Exp. Biol.) compared cheetah and racing-greyhound
 * galloping, giving the stride-frequency and single-contact-phase data on the
 * gait. The anatomy — flexible spine, enlarged heart and nasal passages,
 * semi-retractable claws acting like sprint spikes, tail as a rudder — is
 * standard across the comparative biomechanics and veterinary literature.
 * Comparison figures for horses, greyhounds and wheeled vehicles are drawn
 * from general athletic and engineering reference values and are presented as
 * approximations. Distinct from the companion "cheetah-speed" article: this
 * piece is about the rapid-start capability, the galloping-cycle mechanics and
 * the physics of changing velocity, not about top speed or hunting economy.
 */

export default {
  key: "cheetah-acceleration",
  publishedAt: "2026-04-18",
  category: "big-cats",
  tags: ["cheetah", "predation", "field-research"],
  imageQueries: [
    "cheetah",
    "Acinonyx jubatus",
    "cheetah standing",
  ],

  sources: [
    { title: "Wilson, A.M., Lowe, J.C., Roskilly, K., Hudson, P.E., Golabek, K.A. & McNutt, J.W. (2013) - 'Locomotion dynamics of hunting in wild cheetahs', Nature 498", publisher: "Nature Portfolio", note: "GPS and inertial-sensor collar data from wild hunting cheetahs in Botswana; the basis for the 0-100 km/h reach in about three seconds, the extreme acceleration and deceleration values, and the finding that manoeuvrability governs hunting success." },
    { title: "Hudson, P.E., Corr, S.A. & Wilson, A.M. (2012) - 'High speed galloping in the cheetah and the racing greyhound', Journal of Experimental Biology 215", publisher: "The Company of Biologists", note: "Comparative analysis of the galloping cycle in cheetahs and greyhounds - stride frequency, duty factor and the single-contact phases that define a high-speed gait." },
    { title: "Sharp, N.C.C. (1997) - 'Timed running speed of a cheetah (Acinonyx jubatus)', Journal of Zoology 241", publisher: "Cambridge University Press", note: "Controlled straight-line speed trials; provides the measured top-speed context against which acceleration figures are set." },
    { title: "Hudson, P.E., Corr, S.A., Payne-Davis, R.C., Clancy, S.N., Lane, E. & Wilson, A.M. (2011) - 'Functional anatomy of the cheetah (Acinonyx jubatus) hindlimb', Journal of Anatomy 218", publisher: "Wiley", note: "Dissection and skeletal analysis of the cheetah hindlimb showing the extreme hip/knee range of motion and muscle architecture that drive rapid acceleration." },
    { title: "Weston, E.B. et al. / comparative athletic reference (veterinary sprint biomechanics)", publisher: "Comparative sports-medicine literature", note: "General reference framework for horse and greyhound sprint acceleration, used here only for rough order-of-magnitude comparison with the cheetah." },
    { title: "Durant, S.M. et al. (2017) - 'The global decline of the cheetah', PNAS 114", publisher: "Proceedings of the National Academy of Sciences", note: "Conservation context: population size, range and the pressures acting on the species beyond its sprinting biology." },
  ],

  en: {
    title: "The Cheetah's Real Superpower: Acceleration",
    slug: "cheetah-acceleration",
    imageAlt: "A cheetah mid-stride at full gallop, body stretched, all four legs leaving the ground",
    excerpt:
      "From a standing start a cheetah can reach around 100 km/h in roughly three seconds - about a second faster than a supercar. Top speed gets the headlines; acceleration decides whether the hunt actually begins.",
    seoTitle: "Cheetah Acceleration: 0 to 100 km/h in About 3 Seconds",
    seoDescription:
      "The cheetah's true superpower is acceleration, not top speed. How nearly three seconds to 100 km/h is built on spine, heart, claws and the galloping cycle.",
    ogTitle: "0 to 100 km/h in About 3 Seconds",
    ogDescription:
      "Top speed undersells the cheetah. Its real talent is the explosive start - the biomechanics and physics of reaching high speed almost before the chase begins.",
    keywords: ["cheetah acceleration", "cheetah 0 to 100", "cheetah sprint biomechanics", "cheetah galloping cycle", "fastest accelerating land animal"],
    keyTakeaways: [
      "Collar-based measurements of wild hunting cheetahs put the standing-start reach of around 100 km/h at roughly three seconds - an order of magnitude faster off the mark than most grassland prey.",
      "The flexible spine lengthens each stride and stores and releases elastic energy, converting a fighter-like back-and-forth into forward thrust each gallop cycle.",
      "A big heart, enlarged lungs and wide nasal passages feed the muscles the oxygen they need to burn through the sprint this violently.",
      "The cheetah's claws are semi-retractable and bite into the ground like sprint spikes - not the fully sheathed claws of other big cats.",
      "In the galloping cycle the cheetah spends a strikingly short time with each foot in contact, launching each stride more than it pushes off.",
      "Against a horse, a greyhound or a wheeled machine, the cheetah wins the sprint from a standstill; what it trades is the ability to hold that pace long enough to overheat.",
    ],
    faq: [
      {
        question: "How fast can a cheetah accelerate from a standing start?",
        answer:
          "Data from collars fitted to wild hunting cheetahs suggest they can reach around 100 km/h in on the order of three seconds, gaining roughly 7-10 km/h per stride in the earliest strides. Figures vary with terrain and the individual, so they are best quoted as ranges rather than as a single record.",
      },
      {
        question: "What makes cheetah acceleration so much faster than other runners?",
        answer:
          "Mostly anatomy tuned for a violent start: a highly flexible spine that adds length and elastic rebound to each stride, a relatively large heart and lung capacity, and semi-retractable claws that grip the ground like spikes rather than sliding. The galloping cycle also keeps each foot's contact time extremely short, so the animal is effectively launching itself rather than plodding.",
      },
      {
        question: "Is top speed or acceleration more important to a cheetah's hunting?",
        answer:
          "Acceleration and manoeuvrability matter more than the headline top speed. A burst of explosive acceleration lets the cheetah close the first vital metres while a gazelle is still getting up to speed, and the collision of pattern and pace decides the hunt more than the famous maximum ever does.",
      },
      {
        question: "Can a car or horse really beat a cheetah off the line?",
        answer:
          "Very few machines and almost no animals can. Some supercars match or exceed 100 km/h in around three seconds, but a thoroughbred horse needs roughly five seconds to reach that speed, and a greyhound, although it hits a high top end, takes longer to get there from a standstill. The cheetah's gap is widest in the very first seconds.",
      },
    ],
    markdown: `Speak of the cheetah and the word that surfaces first is speed, usually a single round number in kilometres per hour. It is a fair reputation, but it is the wrong talent. Watch a real hunt and the moment that matters is not the top end, it is the launch - the instant when a body that has been lying flat against the grass snaps upright and is already moving fast before the prey has finished deciding to run.

That is acceleration, and it is where the cheetah is genuinely without equal on land. The numbers attached to top speed are known from straight-line trials. The numbers that describe the start come from something harder to arrange: wiring up wild hunters, in the middle of real chases, and watching how quickly they change velocity. What the collars show is that the cheetah's real superpower is not how fast it can eventually go, but how fast it can *get going*.

## The numbers from the collars {#the-numbers}

Fitting a wild cheetah with a collar that records speed, acceleration and turning, and then leaving it to hunt, is the kind of measurement that was only possible once cheap, high-resolution inertial sensors and GPS could be carried on board. Researchers who did exactly this in Botswana, across hundreds of recorded chases, returned the figures that now anchor the slow-motion argument for acceleration.

From a standing start, the wild cheetahs reached speeds in the region of 100 km/h in on the order of three seconds - in some published analyses, as few as three stride cycles to go from still to nearly the animal's maximum. In the very first strides the gains are staggering, with the animal adding a substantial fraction of its top speed per stride before the motion smooths out. The deceleration is just as violent: reported values indicate a cheetah can shed speed at rates that would throw an unprepared passenger hard against a dashboard, some published measures reaching the change in a little over a second and a half.

These figures are best read as ranges rather than records. Collar data are filtered, terrain is uneven, and every individual differs, so the honest summary is that the cheetah reaches high speed almost immediately - far sooner from a standstill than almost any other animal of comparable body weight.

## What the galloping cycle looks like {#gait}

Look at the cheetah's gallop frame by frame and the mechanics of the start become visible. Locomotion researchers comparing the cheetah with the racing greyhound - the domestic animal raised for the same trade - found the high-speed gait is built around a galloping cycle in which the animal effectively bounds, with long airborne phases and very short contact times per foot.

The key number is the fraction of each stride during which each limb is actually touching the ground. For the cheetah this duty factor is strikingly low: each foot is on the ground for only a fraction of the stride, and at high speed the animal spends a large share of its time airborne, launching itself into the next extension rather than pushing off for a long time. This is precisely what makes acceleration possible - a short, explosive ground contact that converts muscle force into forward speed, followed by a long glide off the phase.

The spine is the engine behind the effect. A cheetah's back is built to flex and extend far more than a greyhound's, bending into an arch in the airborne phase and then snapping straight to add length and power to the next stride. Physiologists describe the spine as storing and releasing elastic energy with each cycle, so that part of the acceleration comes from the rebound of a spring, not just from fresh muscle work. Every stride is thus a little longer and a little more violent than anatomy normally allows.

## The anatomy of a violent start {#anatomy}

None of this works without a body built specifically to burn through a sprint. The cheetah carries a heart that is large for its size and a lung and nasal architecture that pulls in huge volumes of air with each breath - the wide flared nostrils visible in profile are not decoration, they are an intake system capable of feeding the muscles the oxygen a violent acceleration demands.

The claws are the part people notice last and the part that matters first. Where other big cats retract their claws fully into sheaths, the cheetah's are only semi-retractable, blunter and less curved, and they stay partially exposed. In a sprint they grip the dirt like the spikes on a racing shoe rather than slipping over it, which is a decisive advantage in the first seconds when traction, not muscle, is the limiting factor on how hard the animal can push.

Behind the shoulders and hips, anatomical studies of the cheetah hindlimb document an unusually wide range of motion in the hip and knee and a leg-muscle architecture weighted toward the heavy, fast-twitch fibres needed for explosive power. Combined with the tail - which acts as a rudder and counterbalance, letting the animal transfer the violence of the start into controlled direction change - every part of the anatomy reads as a solution to one problem: generate a lot of velocity very quickly.

## The sprint from a standstill {#launch}

The clearest way to grasp why acceleration is the superpower is to compare the cheetah with a horse, a greyhound and a machine.

A thoroughbred horse, one of the fastest accelerators among large land animals, reaches roughly 100 km/h only after the better part of five seconds of running. A racing greyhound, though it holds an enormous top speed relative to its size, takes longer still to arrive at its maximum from a standstill. Against either, the cheetah enjoys its largest lead in the very first seconds, when the gazelle is still reacting. The gap between the animals is narrowest at the top end, where the greyhound's sustained stride can almost close the distance - and widest off the line, where the cheetah's explosive start puts it metres ahead almost immediately.

Even against machinery the comparison flatters the animal. A high-performance car can match or beat roughly three seconds to 100 km/h, but no animal matches the cheetah's combination of that acceleration with the ability to steer through turns at speed on uneven ground. It is not that the cheetah is merely fast; it is that it can be fast essentially on demand, from a standstill, in the split second a hunt begins.

## Why speed alone undersells it {#speed-undersells}

The consequence is that the famous top-speed figure, for all its usefulness as a headline, understates what the cheetah actually is. A straight-line number describes how fast a lure-moving animal can go under ideal conditions. It says nothing about how quickly a real predator can be at full speed from a flat resting position - the exact capability a hunt depends on, since prey do not wait politely for the cheetah to reach cruising velocity.

The distinction matters because it reframes where the cheetah's edge truly lies. The animal is not built to be fast the way a car is fast, sustained and relentless. It is built to be fast the way a sprung mechanism is fast - almost instant, enthusiastically explosive, and limited in duration. Prey such as gazelles are themselves quick to move, and they survive by accelerating hard in the first moments of danger; the cheetah exists because it can out-accelerate even those specialists, closing the crucial early metres before momentum, traction or distance decide the outcome.

Acceleration is the quieter part of the cheetah's reputation, and the part that actually does the work. The top speed makes the documentaries and the record books; the start makes the kill. It is worth remembering, because the animal that wins every hunt's opening frame is the one whose name belongs not beside a single impressive top number, but beside a far more telling one: how little time it needs to be moving at all.`,
  },

  ar: {
    title: "القوة الحقيقية للفهد الصياد: التسارع",
    slug: "cheetah-acceleration",
    imageAlt: "فهد صياد في منتصف خطوته في عدوه الكامل، جسمه ممدود وكل أرجله الأربع تركت الأرض",
    excerpt:
      "من وقفة كاملة يستطيع الفهد الصياد بلوغ نحو 100 كم/س خلال ثلاث ثوان تقريبًا — أسرع من سيارة خارقة بعض الشيء. السرعة القصوى تصنع العناوين؛ أما التسارع فهو الذي يقرر ما إذا كانت المطاردة ستبدأ أصلًا.",
    seoTitle: "تسارع الفهد الصياد: 0 إلى 100 كم/س في نحو 3 ثوانٍ",
    seoDescription:
      "القوة الحقيقية للفهد هي التسارع لا السرعة القصوى. كيف بُني بلوغُ نحو ثلاث ثوانٍ إلى 100 كم/س على العمود الفقري والقلب والمخالب ودورة العدو.",
    ogTitle: "من 0 إلى 100 كم/س في نحو 3 ثوانٍ",
    ogDescription:
      "السرعة القصوى لا تنصف الفهد. موهبته الحقيقية هي الانطلاقة المتفجرة — الميكانيكا الحيوية والفيزياء وراء الوصول إلى سرعة عالية قبل أن تبدأ المطاردة تقريبًا.",
    keywords: ["تسارع الفهد الصياد", "الفهد من 0 إلى 100", "ميكانيكا عدو الفهد", "دورة عدو الفهد", "أسرع حيوان تسارعًا على اليابسة"],
    keyTakeaways: [
      "تضع قياسات أطواق الفهود البرية الصائدة بلوغَ نحو 100 كم/س من وقفة كاملة في ثلاث ثوانٍ تقريبًا — أسرع من أنظار معظم فرائس السهول في الانطلاق.",
      "يُطيل العمود الفقري المرن كل خطوة ويخزّن ويطلق طاقة مرنة، محولًا تموّجًا شبه عنيف إلى دفع أمامي في كل دورة عدو.",
      "القلب الكبير والرئتين المتسعتين والممرات الأنفية الواسعة تزود العضلات بالأكسجين اللازم لحرق هذه المطاردة العنيفة.",
      "مخالب الفهد شبه قابلة للسحب وتغرس في الأرض كمسامير سباق، لا كالأظافر المطوية بالكامل عند القطط الكبرى الأخرى.",
      "في دورة العدو يقضي الفهد وقتًا قصيرًا بشكل لافت في ملامسة كل قدم للأرض، فيطلق كل خطوة أكثر مما يدفع عنها.",
      "في مقابل حصان أو سلوقي أو آلة بعجلات، يفوز الفهد بالعدو من وقفة كاملة؛ وما يخسره هو القدرة على إدامة ذلك الإيقاع قبل أن يفرط في الحرارة.",
    ],
    faq: [
      {
        question: "ما مدى سرعة تسارع الفهد الصياد من وقفة كاملة؟",
        answer:
          "تشير بيانات أطواق رُكّبت على فهود برية صائدة إلى قدرتها على بلوغ نحو 100 كم/س في حدود ثلاث ثوانٍ، مكتسبةً نحو 7–10 كم/س في كل خطوة من الخطوات الأولى. وتتباين الأرقام مع التضاريس والفرد، لذا يُستحسن ذكرها كنطاقات لا كرقم قياسي واحد.",
      },
      {
        question: "لماذا تسارع الفهد أسرع بكثير من عدّائين آخرين؟",
        answer:
          "أساسًا لتشريح مصمَّم لانطلاقة عنيفة: عمود فقري مرن للغاية يضيف طولًا وارتدادًا مرنًا لكل خطوة، وقلب ورئتان كبيران نسبيًا، ومخالب شبه قابلة للسحب تقبض على الأرض كالمسامير لا تنزلق فوقها. كما تُبقي دورة العدو زمن تلامس كل قدم قصيرًا جدًا، فإذا بالحيوان يطلق نفسه فعلًا لا يهرول.",
      },
      {
        question: "هل السرعة القصوى أم التسارع أهم لصيد الفهد؟",
        answer:
          "التسارع والقدرة على المناورة أهم من السرعة القصوى الشهيرة. فاندفاع تسارعي متفجر يتيح للفهد إغلاق الأمتار الأولى الحاسمة بينما لا تزال الغزالة تصل إلى سرعتها، وتصميم الإيقاع يحسم المطاردة أكثر مما تفعل العظمة القصوى.",
      },
      {
        question: "هل تستطيع سيارة أو حصان التفوق على الفهد من خط البداية؟",
        answer:
          "قليل جدًا من الآلات ولا حيوان تقريبًا يستطيع ذلك. فبعض السيارات الخارقة تطابق أو تتجاوز 100 كم/س في نحو ثلاث ثوانٍ، لكن الحصان الأصيل يحتاج نحو خمس ثوانٍ لبلوغ تلك السرعة، والسلوقي وإن بلغ سرعة قصوى عالية يأخذ وقتًا أطول للوصول إليها من وقفة كاملة. الفجوة الأوسع للفهد هي في الثواني الأولى تحديدًا.",
      },
    ],
    markdown: `تحدث عن الفهد الصياد فتقفز إلى الذهن كلمة السرعة أولًا، عادةً برقم دائري واحد بالكيلومتر في الساعة. وهي سمعة عادلة، لكنها الموهبة الخطأ. شاهد مطاردة حقيقية فتكون اللحظة الحاسمة ليست الحد الأقصى، بل الانطلاقة — اللحظة التي يرتفع فيها جسد كان مضجعًا على العشب إلى الوضع القائم وهو يتحرك بسرعة فعلًا قبل أن يُتمَّ الفريسةُ قرارَها بالجري.

ذلك هو التسارع، وهو الموضع الذي لا نظير للفهد فيه على اليابسة فعلًا. الأرقام الملحقة بالسرعة القصوى معروفة من تجارب الخط المستقيم. أما الأرقام التي تصف البداية فتأتي من أمر أصعب ترتيبًا: تزويد الصيادين البريين بأجهزة، في خضم مطاردات حقيقية، ومراقبة مدى سرعة تغيرهم للسرعة. وما تُظهره الأطواق أن القدرة الحقيقية للفهد ليست مدى سرعته في النهاية، بل مدى سرعة *انطلاقه*.

## الأرقام من الأطواق {#the-numbers}

تزويد فهد بري بطوق يسجل السرعة والتسارع والانعطاف ثم تركه يصطاد طبيعيًا قياسٌ لم يتح إلا حين صارت مستشعرات القصور الذاتي الدقيقة قليلة الكلفة وأجهزة تحديد المواقع قابلة للحمل على متن الحيوان. والباحثون الذين فعلوا ذلك بالضبط في بوتسوانا، عبر مئات المطاردات المسجلة، عادوا بأرقام ترسّخ الآن الحجة البطيئة لصالح التسارع.

من وقفة كاملة، بلغت الفهود البرية سرعات في نطاق 100 كم/س خلال نحو ثلاث ثوانٍ — في بعض التحليلات المنشورة، ثلاثة أدوار عدو فقط للانتقال من السكون إلى قرابة أقصى سرعة للحيوان. وفي الخطوات الأولى تكون المكاسب مذهلة، إذ يضيف الفهد جزءًا كبيرًا من سرعته القصوى لكل خطوة قبل أن تنعم الحركة. والتباطؤ عنيف بنفس القدر: إذ تشير القيم المنشورة إلى قدرة الفهد على خفض السرعة بمعدلات قذفت براكب غير جاهز بقوة نحو اللوحة الأمامية، وبعض القياسات المنشورة تبلغ ذلك التغيير خلال ثانية وثانية ونصف قليلًا.

هذه الأرقام تُقرأ أجدر كنطاقات لا كأرقام قياسية. فبيانات الأطواق مفلترة، والتضاريس غير مستوية، وكل فرد مختلف، فالصدق الموجز أن الفهد يبلغ سرعة عالية بشكل شبه فوري — أسرع بكثير من أي حيوان آخر في وزن جسده تقريبًا من وقفة سكون.

## كيف تبدو دورة العدو {#gait}

انظر إلى عدو الفهد إطارًا إطارًا فتصير ميكانيكا البداية مرئية. باحثو الحركة الذين قارنوا الفهد بالسلوقي للسباقات — الحيوان الأليف الذي رُبّي للتجارة نفسها — وجدوا أن العدو العالي السرعة مبني على دورة هرولة يقفز فيها الحيوان فعليًا، بمراحل طيران طويلة وأزمنة تلامس قصيرة جدًا لكل قدم.

الرقم المفتاحي هو كسر كل خطوة الذي تكون فيه كل قائمة ملامسة للأرض فعلًا. فمعامل الخدمة هذا عند الفهد منخفض بشكل ملفت: كل قدم تلامس الأرض لجزء يسير من الخطوة، وعند السرعة العالية يمضي الحيوان حصة كبيرة من وقته طائرًا، يطلق نفسه نحو الامتداد التالي لا يدفع عنها طويلًا. وهذا بالضبط ما يجعل التسارع ممكنًا — تلامس قصير متفجر مع الأرض يحوّل قوة العضلة إلى سرعة أمامية، يليه انزلاق طويل بعيدًا عن طور التلامس.

والعمود الفقري هو محرك هذا الأثر. فظهر الفهد مبني على الانثناء والامتداد أكثر بكثير من ظهر السلوقي، ينحني قوسًا في طور الطيران ثم ينفر مستقيمًا ليضيف طولًا وقوة إلى الخطوة التالية. ويصف علماء الفسيولوجيا العمود الفقري بأنه يخزّن ويطلق طاقة مرنة مع كل دورة، فيأتي جزء من التسارع من ارتداد نابض لا من عمل عضلي جديد وحده. فكل خطوة أطول قليلًا وأعنف مما تسمح به البنية عادة.

## تشريح انطلاقة عنيفة {#anatomy}

لا شيء من هذا يعمل دون جسد مبني تحديدًا لحرق عدو قصير. تحمل الفهد قلبًا كبيرًا بالنسبة لحجمه وبنية رئوية وأنفية تسحب حجومًا هائلة من الهواء مع كل نَفَس — فالمنخران الواسعان المقلوبان اللذان يظهران في الصورة الجانبية ليسا زينة، بل نظام سحب قادر على تزويد العضلات بالأكسجين الذي تتطلبه انطلاقة عنيفة.

والمخالب هي الجزء الذي يلاحظه الناس آخرًا وهو الذي يهم أولًا. حيث تقبض القطط الكبرى الأخرى مخالبها بالكامل في أغلفة، فإن مخالب الفهد شبه قابلة للسحب فقط، وأقل حدّةً وأقل انحناءً، وتبقى بارزة جزئيًا. في العدو تقبض على التراب كمسامير حذاء السباق لا تنزلق فوقه، وهي مزية حاسمة في الثواني الأولى حين يكون التماسك، لا العضلة، هو العامل المحدد لمدى شدة الدفع.

وخلف الكتفين والوركين، توثق الدراسات التشريحية لطرف الفهد الخلفي مدى حركة واسعًا بشكل غير عادي في الورك والركبة وبنية عضلية مرجحة نحو ألياف الانقباض السريع الثقيلة اللازمة للقوة المتفجرة. ومع الذيل — الذي يعمل دفةً وموازنًا، ويتيح للفهد نقل عنف البداية إلى تغيير اتجاه محكوم — تقرأ كل قطعة تشريحية كحل لمشكلة واحدة: توليد قدر كبير من السرعة بسرعة كبيرة جدًا.

## العدو من وقفة كاملة {#launch}

أوضح سبيل إلى إدراك لمَ التسارع هو القوة الخارقة هو مقارنة الفهد بحصان وبسلوقي وبآلة.

فالحصان الأصيل، أحد أسرع المتسارعين بين الحيوانات البرية الكبيرة، يبلغ نحو 100 كم/س بعد الجزء الأفضل من خمس ثوانٍ من الجري فقط. والسلوقي للسباقات، وإن حمل سرعة قصوى هائلة بالنسبة لحجمه، يحتاج أمدًا أطول للوصول إلى حده الأقصى من وقفة كاملة. وفي مقابل أيٍّ منهما، يحظى الفهد بأوسع تقدّم له في الثواني الأولى تحديدًا، حين ما تزال الغزالة تستجيب. فالفجوة بين الحيوانات أضيقُ عند الحد الأعلى، حيث يستطيع إيقاع السلوقي المتواصل أن يقارب المسافة تقريبًا — وأوسعُ عند خط الانطلاق، حيث تضع انطلاقته المتفجرة أمتارًا كاملة بينه وبين غيره شبه فوريًا.

وحتى في مقابل الآلات تملق المقارنةُ الحيوانَ. فسيارة عالية الأداء تستطيع مساواة ثلاث ثوانٍ إلى 100 كم/س أو تجاوزها، لكن لا حيوان يطابق مزيج الفهد من ذلك التسارع مع القدرة على التوجيه عبر المنعطفات بسرعة على أرض غير مستوية. ليس أن الفهد سريع فحسب؛ بل إنه قادر على أن يكون سريعًا بالأساس عند الطلب، من وقفة كاملة، في جزء الثانية الذي يبدأ فيه الصيد.

## لمَ لا تفي السرعة وحدها به {#speed-undersells}

والنتيجة أن الرقم الشهير للسرعة القصوى، مهما كانت فائدته عنوانًا، يقلل من حقيقة ما هو عليه الفهد. فالرقم الخطي يصف مدى سرعة حيوان يتعقب طُعمًا في ظروف مثالية. ولا يقول شيئًا عن سرعة انطلاق مفترس حقيقي إلى أقصى سرعته من وضع راحة مسطح — وهي القدرة عينها التي يعتمد عليها الصيد، لأن الفريسة لا تنتظر مؤدبةً حتى يصل الفهد إلى سرعة إبحاره.

والتمييز مهم لأنه يعيد تأطير موضع الميزة الحقيقية للفهد. فالحيوان ليس مبنيًا ليكون سريعًا كما تكون السيارة سريعة، دائمًا ومتواصلًا. بل مبني ليكون سريعًا كما تكون الآلية النابضة سريعة — شبه فوري، ومتفجر بحماس، ومحدود الأمد. وفرائس مثل الغزلان سريعة الحركة هي الأخرى، وتنجو بالتسارع العنيف في اللحظات الأولى من الخطر؛ والفهود موجودة لأنها تستطيع أن تتفوق بالتسارع حتى على أولئك المتخصصين، فتقفل الأمتار الحاسمة المبكرة قبل أن يحسم الزخمُ أو التماسكُ أو المسافةُ النتيجةَ.

التسارع هو الجانب الأهدأ من سمعة الفهد، وهو الجانب الذي يؤدي العمل فعلًا. فالسرعة القصوى تصنع الأفلام الوثائقية وسجلات الأرقام؛ أما البداية فتصنع القتل. وجدير أن نتذكر، لأن الحيوان الذي يكسب كل لقطة افتتاحية من مطاردة هو الذي ينتمي اسمه لا إلى جانب رقم قصوى مبهر واحد، بل إلى جانب رقم أدلّ بكثير: كم يحتاج من الوقت ليكون متحركًا أصلًا.`,
  },
};
