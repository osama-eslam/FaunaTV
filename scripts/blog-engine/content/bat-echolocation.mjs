/**
 * How bats see with sound.
 *
 * SOURCING NOTE: strong. Griffin's discovery of echolocation, Schnitzler's
 * Doppler-compensation work on horseshoe bats, and the moths-hear-bats thread
 * (Roeder, Fullard) are established. "Jamming avoidance" is a documented
 * research thread (e.g., on some molossid bats in convoys); it is hedged as
 * an active research area rather than settled consensus.
 */

export default {
  key: "bat-echolocation",
  publishedAt: "2026-10-14",
  category: "behaviour",
  tags: ["animal-intelligence", "communication", "predation", "field-research", "history"],
  imageQueries: [
    "brown long-eared bat",
    "greater mouse-eared bat"
  ],

  sources: [
    { title: "Griffin, D.R. — 'Listening in the Dark' and the discovery of bat echolocation", publisher: "Yale University Press", note: "The foundational work that demonstrated bats navigate by reflected sound, not vision." },
    { title: "Schnitzler, H.-U. & Kalko, E.K.V. — 'Echolocation by Insect-Eating Bats', BioScience", publisher: "Oxford University Press", note: "Modern synthesis distinguishing frequency-modulated and constant-frequency calls and Doppler-compensation behaviour in horseshoe bats." },
    { title: "Roeder, K.D. — 'Nerve Cells and Insect Behavior', and the moth-hearing studies", publisher: "Harvard University Press", note: "Classic experiments showing certain moths hear bat calls and take evasive flight, launching the study of predator–prey jamming." },
    { title: "Fullard, J.H. — research on insect hearing and bat counter-strategies", publisher: "University of Toronto / J. Exp. Biol.", note: "Evidence that echolocation is a constant evolutionary arms race, including calls that exploit the limits of moth hearing." },
  ],

  en: {
    title: "How Bats See With Sound: The Physics of Echolocation",
    slug: "bat-echolocation",
    imageAlt: "A horseshoe bat flying at night against a dark sky, echolocating",
    excerpt:
      "Bats do not merely shout into the dark and listen. They tune the frequency, compensate for their own motion, and dodge moths that are actively listening back and dodging them. The underseen engineering of perception in darkness.",
    seoTitle: "How Bats See With Sound: Echolation Physics Explained",
    seoDescription:
      "How bats reconstruct the world from echoes: high-frequency calls, FM vs constant-frequency signals, Doppler compensation, and the arms race with hearing moths.",
    ogTitle: "How Bats See With Sound",
    ogDescription:
      "Vision by echo timing, calls tuned to the millimetre, and a predator that listens for the sound of its own hunter.",
    keywords: ["how do bats echolocate", "bat echolocation physics", "Doppler shift compensation bats", "do moths hear bats", "bat call frequency modulation"],
    keyTakeaways: [
      "Bats build a spatial picture from the timing of reflected sound, not from their eyes — echolocation is active sonar in miniature.",
      "Frequency-modulated calls trade range for detail by sweeping downward; constant-frequency calls trade detail for the hunt for motion.",
      "Horseshoe bats compensate for the Doppler shift their own flight creates, locking onto a target's echo as a fixed reference tone.",
      "Some bats raise or shift call output in dense 'clutter' to separate returning echoes from background, and some appear to avoid jamming each other in flight.",
      "Many moths hear bat calls and respond with evasive flight; bats reply with quieter, higher-frequency or irregular calls — an ongoing evolutionary arms race.",
      "Clutter constrains where bats hunt: open-air hawkers, edge foragers, and static forest gleaners all echolocate to fit their habitat.",
    ],
    faq: [
      {
        question: "How does bat echolocation actually work?",
        answer:
          "A bat emits short, very high-frequency calls and measures the tiny delay until the sound returns off an object. Because sound travels at a known speed, that delay gives distance; comparing the two ears gives direction, and the quality of the echo gives texture and motion. It is active sonar operating on the same principle ships use, scaled to the size of a flying mammal.",
      },
      {
        question: "What is the difference between FM and CF bat calls?",
        answer:
          "Frequency-modulated (FM) calls sweep downward in pitch; the broad sweep returns detail suited to locating and identifying objects. Constant-frequency (CF) calls hold a single pitch, which makes them poor at fine detail but excellent at detecting something moving, because any motion causes a Doppler shift in the returning tone. Many bats combine both in a single call to get a measure of each.",
      },
      {
        question: "Do moths really hear bats?",
        answer:
          "Some do. Many moths carry hearing organs tuned to the frequencies of bat calls, and on hearing one they dive, veer erratically, or drop — often before the bat is close. This is well documented, and it has pushed some bats to hunt with calls too faint or too high-frequency for moth ears, or to stop calling and listen for the moth instead.",
      },
      {
        question: "Why do some bats hunt in open air and others in forests?",
        answer:
          "Because clutter changes what a call can accomplish. In open air a call travels far and returns a clean echo, favouring fast, high-flying hawkers. Dense vegetation buries echoes in 'clutter', forcing bats to hunt close and use softer, higher-pitched calls whose echoes resolve even at short range. The habitat is, in effect, written into the call.",
      },
    ],
    markdown: `Ask most people how a bat navigates at night and they will say it uses sound. That is true and completely unhelpful, because it conceals the actual strangeness: a bat is not listening for prey in the way a dog listens for a whistle. It is building a picture of the world out of the timing of echoes, in the dark, while moving fast. The animal is doing astronomy in reverse — projecting a signal outward and reading the universe's answer to it.

This is sensory biology, not social behaviour. It is about how a flying mammal turns the physics of compressed air into an image of a moth, a twig, another bat, all without a single photon of light. And at every stage of the story, the neat picture of "call, echo, catch" breaks down into something more adversarial.

## The signal {#the-signal}

Echolocation is high-frequency sonar. The calls are pitched above most of what even human-tuned ears can hear, many beginning where our own hearing ends, near twenty thousand hertz and climbing into the ultrasonic range.

Frequency matters for a physical reason. Sound reflects well off objects of size comparable to its wavelength, and poorly off things much smaller. A short wavelength — the product of a high frequency — can "see" small prey, thin twigs, and subtle surfaces. A bat hunting a moth needs fine detail, so it needs a high pitch.

This is the principle established by Donald Griffin, whose work on capturing bats in darkened rooms, releasing them, and watching them weave around invisible wires demonstrated that they were not seeing. Thick as the research thread is now, Griffin's demonstration that a flying mammal reconstructs the world from reflected sound remains the foundation of the field.

The trade-off is range. Higher frequencies attenuate faster in air — the signal is scrubbed out over distance. So a bat chooses its pitch partly by how far ahead it wants to know about things and partly by how small the things are that it cares about.

## Frequency-modulated vs constant-frequency calls {#fm-vs-cf}

Bats use two broad kinds of calls, and the difference is closer to switching between a flashlight and a motion detector than many people realise.

A frequency-modulated (FM) call sweeps downward in pitch — a long "chirp" falling across a wide band of frequencies. Because each frequency in the sweep is affected differently by reflection, the returning sweep carries a great deal of information about the shape and texture of what it struck. FM calls are good at locating and identifying an object. Their weakness is that they are comparatively poor at picking out something that is moving within a mess of returns.

A constant-frequency (CF) call holds a single pitch, held steady. It returns a single, clean tone with little fine detail. But that is exactly what makes it a superb motion detector: any object moving relative to the bat shifts the pitch of the returning tone by the Doppler effect — the same effect that makes a car horn drop in pitch as it passes. If the bat holds a steady note, then a return that is suddenly higher or lower in pitch is a return from something moving. You cannot get the "is it moving?" answer cheaply from an FM sweep; the CF call hands it to you.

The best insect-hunting bats combine the two, bolting a constant-frequency core onto a frequency-modulated tail within a single call — a long-drawn tone for motion, capped by a sweep for detail. It is one call, doing two jobs.

## Staying locked on a moving target {#doppler}

Here the engineering becomes genuinely strange. A hunting bat is itself moving, often fast. That means its own flight compresses or stretches its outgoing calls and every echo it receives. If it did nothing about this, the reference tone it uses to judge motion would drift with every wingbeat, and its "is it moving?" signal would be contaminated by its own motion.

Horseshoe bats, widely studied for this, solve the problem with a behaviour that has a clean name: Doppler-shift compensation. As the bat flies, it adjusts the frequency of its calls in flight so that the echo returning from its target, shifted by its own speed, always arrives at the same reference frequency. The bat is re-tuning its own instrument mid-sentence so that the note it is actually hearing stays constant.

What this buys is astonishing sensitivity. The bat's hearing is locked onto a narrow range around that reference tone, and the ear is so finely tuned there that it can detect the flutter of a moth's wings — the periodic Doppler shift caused by beating wings — at remarkably low signal levels. It is not detecting prey. It is detecting the tremor of the prey's wings from the change in pitch they induce. That is the difference between hearing a piano and hearing the wobble in a single note that tells you the player has a nervous hand.

## Separating echoes, and jamming {#jamming}

Now the second problem: everything returns an echo. The bat's target sits inside a landscape of vegetation, ground, and — in a colony or a feeding aggregation — dozens of other bats, each also calling.

The standard solution to what researchers call "clutter" is one of tactics. A bat hunting near clutter — leaves, branches, grass — switches to calls that are shorter, softer, and higher in frequency, so that the outgoing energy is concentrated close in and the faint echo of the immediate object can be separated from the muddle behind it. Open-air hawkers, by contrast, use loud, low, long-range calls because there is nothing to get in the way.

What is much more contested is what happens when bats calling at similar frequencies share the same airspace. If the returns from one bat's call can be confused with another's, the whole architecture of echo-timing collapses. A documented research thread looks at what is sometimes called "jamming avoidance" — bats that appear to shift their call frequency, or time their calls so they do not overlap a neighbour's, keeping their private channel clear.

This thread is real but genuinely unresolved in places. The honest summary is that bats routinely hunt near other bats, and laboratory and field studies have shown forms of frequency- and time-division that look like avoidance of interference, but the extent to which this is deliberate strategy, passive tolerance, or a by-product of other constraints is still being worked out. Hedge, as the evidence demands: the machinery of mutual avoidance exists, and its degree of intent is debated.

## The moths bite back {#moths}

The neatest twist is that the prey does not just sit there being "seen."

A great many moths carry hearing organs tuned roughly to the frequencies of the bat calls most common in their region. The practical effect is that the moth hears the predator coming — often before the predator is close enough to commit — and takes evasive flight. Many dive toward the ground or away from the sound; some drop into a spiral that is difficult for a steering bat to follow. The classic experiments here, from Roeder onward, demonstrated the moth's reflex response to recordings of bat calls, and the research thread has been extended ever since, showing moths selecting evasive behaviour based on call intensity and distance.

So the bat faces a listening, dodging prey. And it replies in kind. Some bats manage this by hunting with calls too faint for the moth's ears to register until it is too late, at the cost of working within a very short range. Others switch to higher frequencies that the moth's tympanum hears poorly. Still others fall back on the oldest trick in the book: stop calling, and use passive hearing to home in on the sound of the moth's own fluttering wings.

The result, as Fullard's work on insect hearing and its consequences underscored, is a genuine arms race encoded in the physics of sound. A different but illuminating comparison is the chorus of the oceans, where animals broadcast for entirely different reasons, documented in {{link:52-hertz-whale|the strange story of a whale}} singing alone at a frequency no one answers. Moths and bats are the opposite: a channel so contested that both sides evolved to exploit and resist the same vibrations.

## Hunting where the sound allows {#hunting-places}

All of this constrains where a bat can hunt, and the constraint is written directly into the call.

In open air, above canopy, over water, a call travels unimpeded and returns a clean, distant echo. This is the habitat of the fast hawkers — bats that fly high, call far, and intercept prey on the wing in open space. Their echolocation is built for range.

At the forest edge, where clutter begins but is still partial, an intermediate group forages on the boundary, using calls of moderate range and steering around the worst of the vegetation.

And inside dense vegetation, everything changes. Clutter buries echoes. The bat must hunt close, using calls that are short and high in frequency so that range shrinks deliberately and the echo of the nearest object is not lost in a fog of foliage. These "gleaners" often also use hearing and vision in ways that break the stereotype of the pure echolocator.

The same physical logic explains a broader pattern. Bats are not interchangeable flying objects; they are a guild sorted by acoustics, with each species' call matched to the habitat it can actually hunt in. But habitat is not the only thing that sorts out who hunts where, much as it sorts the acoustically very different world of elephants, where deep infrasound carries for kilometres in a way no bat call could, as explored in {{link:elephant-infrasound|how elephants communicate below our hearing}}.

## The sound of perception {#sound}

Strip away the jargon and what remains is remarkable. A bat does not see with its ears in the sense of hearing things loudly. It emits energy and reads the echo — a self-generated signal returned by the world, turned into distance, detail, direction, and motion. It re-tunes its calls in mid-flight to keep a moving target at a fixed pitch. It adjusts its output to thread through clutter. And it does all of this against prey that are listening for it and against neighbours that are calling on the same channel.

Griffin called hearing "the bat's eye." It is a good phrase and an understatement. It is less that a bat sees with sound than that it has built vision from sound — an image assembled from timing, composed in darkness, and contested at every step by everything else that is listening.
`,

  },

  ar: {
    title: "كيف ترى الخفافيش بالصوت: فيزياء تحديد الموقع بالصدى",
    slug: "bat-echolocation",
    imageAlt: "خفاش حدوة حصان يحلّق ليلًا في سماء مظلمة وهو يحدد موقعه بالصدى",
    excerpt:
      "لا تقتصر الخفافيش على الصياح في الظلام والإنصات. فهي تضبط التردد، وتعوّض حركتها الخاصة، وتتفادى فراشًا يسمعها فعلًا ويراوغها. الهندسة الخفية للإدراك في العتمة.",
    seoTitle: "كيف ترى الخفافيش بالصوت؟ فيزياء تحديد الموقع بالصدى",
    seoDescription:
      "كيف تعيد الخفافيش بناء العالم من الصدى: نداءات عالية التردد، ونداءات محوّرة التردد وثابتة التردد، وتعويض دوبلر، وسباق التسلح مع الفراش السامع.",
    ogTitle: "كيف ترى الخفافيش بالصوت",
    ogDescription: "رؤية بتوقيت الصدى، ونداءات مضبوطة على المليمتر، ومفترس يستمع إلى صوت صائده.",
    keywords: ["كيف تحدد الخفافيش موقعها بالصدى", "فيزياء تحديد الموقع بالصدى", "تعويض انزياح دوبلر عند الخفافيش", "هل يسمع الفراش الخفافيش", "نداءات الخفافيش"],
    keyTakeaways: [
      "تبني الخفافيش صورة مكانية من توقيت الصوت المنعكس لا من أعينها — تحديد الموقع بالصدى سونار نشط في صيغة مصغرة.",
      "نداءات محوّرة التردد تقايض المدى بالتفصيل بالمسح نحو الانخفاض، ونداءات ثابتة التردد تقايض التفصيل باصطياد الحركة.",
      "تعوّض خفافيش حدوة الحصان انزياح دوبلر الذي تحدثه طيرانها، فتثبّت صدى الهدف على نغمة مرجعية ثابتة.",
      "بعض الخفافيش ترفع أو تغيّر مخرجات ندائها في «الضجيج» الكثيف لفصل الأصداء المتعودة، وبعضها يبدو متجنبًا التشويش على غيره أثناء الطيران.",
      "العديد من الفراشات تسمع نداءات الخفافيش وترد بتحليق مراوغ، والخفافيش تقابل ذلك بنداءات أخفت أو أعلى ترددًا وغير منتظمة — سباق تسلح متواصل.",
      "الضجيج يقيد أين تصطاد الخفافيش: فالخاطفة الطليقة، والملتقطة عند الحواف، والملتقطة ثابتة القلب في الغابات، كلّها تحدد موقعها بما يناسب موئلها.",
    ],
    faq: [
      {
        question: "كيف يعمل تحديد الموقع بالصدى عند الخفافيش فعلًا؟",
        answer:
          "تطلق الخفافة نداءات قصيرة عالية التردد جدًا وتقيس التأخير الدقيق حتى يعود الصوت من الجسم. وبما أن سرعة الصوت معلومة، فإن ذلك التأخير يعطي المسافة، ومقارنة الأذنين تعطي الاتجاه، ونوعية الصدى تعطي الملمس والحركة. إنه سونار نشط على المبدأ نفسه الذي تستخدمه السفن، مصغّرًا إلى حجم خفّاش طائر.",
      },
      {
        question: "ما الفرق بين نداءات التردد الموجي ونداءات التردد الثابت عند الخفافيش؟",
        answer:
          "نداءات التردد الموجي (FM) تنحدر في طبقتها، والمسح الواسع يعيد تفصيلًا مناسبًا لتحديد موقع الأشياء وتمييزها. أما نداءات التردد الثابت فتحافظ على طبقة واحدة، وهي ضعيفة في التفصيل الدقيق لكنها ممتازة في رصد الحركة، لأن أي حركة تسبب انزياح دوبلر في النغمة العائدة. وتجمع خفافيش كثيرة بينهما في نداء واحد للحصول على مقياس من كلٍّ.",
      },
      {
        question: "هل يسمع الفراش الخفافيش فعلًا؟",
        answer:
          "بعضه نعم. فكثير من الفراشات يحمل أعضاء سمع مضبوطة على ترددات نداءات الخفافيش، وحين يسمع أحدها يهبط أو يناور عشوائيًا أو ينسدل — غالبًا قبل أن يقترب الخفاش. وهذا موثق جيدًا، وقد دفع ذلك بعض الخفافيش إلى الصيد بنداءات أخفت من أن تلتقطها آذان الفراش أو أعلى ترددًا منها، أو إلى التوقف عن النداء والإنصات إلى صوته.",
      },
      {
        question: "لماذا تصطاد بعض الخفافيش في الهواء الطليق وأخرى في الغابات؟",
        answer:
          "لأن الضجيج يغيّر ما يمكن أن يحققه النداء. ففي الهواء الطليق يقطع النداء مسافة بعيدة ويعود بصدى نظيف، وهذا يفضّل خاطفة سريعة عالية التحليق. أما النبات الكثيف فيدفن الأصداء في «ضجيج»، فيجبر الخفاش على الصيد عن كثب باستعمال نداءات أخف وأعلى ترددًا تحل أصداؤها حتى على مدًى قصير. فالموئل، عمليًا، مكتوب في النداء.",
      },
    ],
    markdown: `اسأل أغلب الناس كيف يطوف خفاش ليلًا فيجيبون: بالصوت. وهذا صحيح وغير مفيد إطلاقًا، لأنه يخفي الغرابة الحقيقية: فليس الخفاش مستمعًا إلى فريسة ككلب يستمع إلى صفير. إنه يبني صورةً للعالم من توقيت الأصداء، في الظلام، وهو يتحرك بسرعة. إنه حيوان يفعل علمَ فلكٍ معكوسًا — يطلق إشارة إلى الخارج ثم يقرأ جوابَ الكون لها.

هذه بيولوجيا حسية لا سلوك اجتماعي. تدور حول كيف يحوّل ثدييٌّ طائر فيزياء الهواء المضغوط إلى صورةٍ لعثةٍ أو غصنٍ أو خفاشٍ آخر، دون فوتون ضوء واحد. وفي كل مرحلة من القصة ينهار المشهد المرتّب القائل «نداء، صدى، اصطياد» إلى شيء أكثر عدائية.

## الإشارة {#the-signal}

تحديد الموقع بالصدى سونارٌ عالي التردد. والنداءات طبقتها أعلى مما يلتقطه أكثر ما يلتقطه أذن بشرية، وكثير منها يبدأ حيث ينتهي سمعنا نحن، قرب عشرين ألف هرتز ثم يصعد إلى مدى الموجات فوق الصوتية.

والتردد مهم لسبب فيزيائي. فالصوت ينعكس جيدًا عن الأجسام التي يقارب حجمها طولَ موجته، وينعكس بضعفٍ عن الأصغر منها كثيرًا. والطول الموجي القصير — محصلةُ ترددٍ عالٍ — يستطيع «رؤية» فريسة صغيرة وأغصانٍ رفيعة وأسطحٍ دقيقة. والخفاش الذي يطارد عثة يحتاج تفصيلًا دقيقًا، فيحتاج طبقةً عالية.

وهذا المبدأ أسسه دونالد غريفين؛ فعملُه في إمساك الخفافيش في غرف مظلمة، وإطلاقها، ومراقبتها وهي تتعرج بين أسلاك غير مرئية، أثبت أنها لا ترى. وكثيفٌ كما هو خيطُ البحث الآن، فإن إثبات غريفين أن ثدييًّا طائرًا يعيد بناءَ العالم من الصوت المنعكس يظل حجر أساس هذا الحقل.

والمقايضة هي المدى. فالترددات الأعلى تتلاشى في الهواء أسرع — تُصفى الإشارة على المسافة. لذا يختار الخفاش طبقتَه جزئيًا حسب كم يريد أن يعرف عن الأشياء أمامه، وجزئيًا حسب صِغر الأشياء التي تهمه.

## نداءات محوّرة التردد ونداءات ثابتة التردد {#fm-vs-cf}

تستخدم الخفافيش نوعين عريضين من النداءات، والفرق بينهما أقرب إلى التبديل بين مصباحٍ يدوي ومستشعر حركة مما يتخيله كثيرون.

النداء محوَّر التردد (FM) ينحدر في طبقتِه — «زقزقة» طويلة تنحدر عبر حزمة واسعة من الترددات. ولأن كل تردد في المسح يتأثر بالانعكاس على نحو مختلف، فإن المسح العائد يحمل قدرًا كبيرًا من المعلومات عن شكل ما اصطدم به وملمسه. ونداءات محوّرة التردد جيدة في تحديد موقع شيء ما وتمييزه. وضعفُها أنها ضعيفة نسبيًا في رصد شيء متحرك داخل غثاءٍ من العائدات.

أما نداء التردد الثابت (CF) فيمسك طبقة واحدة ثابتة. ويعيد نغمة واحدة نظيفة بلا تفصيل دقيق. لكن ذلك بالضبط ما يجعله راصدَ حركةٍ فائقًا: فأي جسم متحرك نسبةً إلى الخفاش يغيّر طبقةَ النغمة العائدة بانزياح دوبلر — الأثر نفسه الذي يجعل بوقَ سيارةٍ منخفضًا وهي تمر. فإذا أمسك الخفاش نغمة ثابتة، فإن العائد الأعلى أو الأدنى طبقةً فجأة هو عائدٌ من شيء متحرك. لا تحصل على إجابة «هل يتحرك؟» بثمن رخيص من مسح محوَّر؛ ونداء التردد الثابت يسلمك إياها.

وأفضل الخفافيش الصيادة تجمع بينهما، فتُثبت نواةً ثابتةَ التردد على ذيل محوَّر التردد في نداء واحد — نغمةٌ مطوّلة للحركة، تُتوَّج بمسحٍ للتفصيل. نداءٌ واحد يؤدي عملين.

## البقاء مقفلًا على هدفٍ متحرك {#doppler}

هنا تصبح الهندسة غريبةً فعلًا. فالخفاش الصياد يتحرك بنفسه، غالبًا بسرعة. وهذا يعني أن طيرانه يضغط نداءاته الصادرة وكل صدى يستقبله أو يمدده. ولو لم يفعل شيئًا حيال ذلك، لانجرفت النغمة المرجعية التي يستعملها للحكم على الحركة مع كل ضربة جناح، ولُلُوِّثت إشارةُ «هل يتحرك؟» بحركته الخاصة.

تحل خفافيش حدوة الحصان، المدروسة على نطاق واسع في هذا، المشكلة بسلوكٍ اسمُه نظيف: تعويض انزياح دوبلر. فبينما يطير الخفاش، يضبط تردد نداءاته أثناء الطيران بحيث يصل الصدى العائد من هدفه، منزاحًا بسرعته، دائمًا إلى التردد المرجعي نفسه. فالخفاش يعيد ضبط آلته في منتصف الجملة لتبقى النغمة التي يسمعها فعلًا ثابتة.

وما يشتريه هذا مذهل الحساسية. فسمعُ الخفاش مقفل على نطاق ضيق حول تلك النغمة المرجعية، والأذن مضبوطة هناك بدقة تسمح له برصد رفرفة أجنحة عثة — انزياح دوبلر الدوري الذي تحدثه الأجنحة المضطربة — عند مستويات إشارة متدنية على نحو ملفت. إنه لا يرصد فريسة. إنه يرصد ارتعاش أجنحة الفريسة من تغير الطبقة الذي يستحدثه. هذا فرقٌ بين أن تسمع بيانو وأن تسمع تمايل نغمة واحدة يخبرك أن يد العازف مرتبكة.

## فصل الأصداء، والتشويش {#jamming}

الآن المشكلة الثانية: كل شيء يعيد صدى. هدفُ الخفاش يقع داخل مشهد من النباتات والأرض، وفي مستعمرة أو تجمّع غذاء، عشرات الخفافيش الأخرى، كلٌّ منها يُطلق نداءه.

والحل المعياري لما يسميه الباحثون «الضجيج» حلٌّ تكتيكي. فالخفاش الذي يصطاد قرب الضجيج — أوراق وأغصان وعشب — ينتقل إلى نداءاتٍ أقصر وأخفت وأعلى ترددًا، بحيث يتركّز الإطلاق قريبًا ويعزل صدى الجسم المباشر الخافت عن الفوضى خلفه. أما الخاطفة الطليقة فتقابل ذلك بنداءاتٍ عاليةٍ منخفضةٍ بعيدة المدى، لأن لا شيء في الطريق.

وما هو أكثر إثارة للجدل يقع حين تتقاسم خفافيش تنادي بترددات متقاربة الفضاءَ الجوي نفسه. فإذا أمكن الخلط بين عائدات نداءٍ ونداءٍ آخر، انهارت بنية توقيت الصدى كلها. ويبحث خيطٌ موثقٌ في ما يسمى أحيانًا «تجنّب التشويش» — خفافيش تبدو أنها تنقل تردد نداءها أو توقّت نداءاتها كي لا تتداخل مع نداء جارها، فيبقى قناتها الخاصة صافية.

لكن هذا الخيط حقيقي وغير محسوم في مواضع فعلًا. فالحكم الصادق أن الخفافيش تصطاد عادةً قرب خفافيش أخرى، وأظهرت دراسات مخبرية وميدانية أشكالًا من تقسيم التردد والوقت تبدو كتجنبٍ للتداخل، لكن مدى كون هذا استراتيجيةً مقصودة أو تسامحًا سلبيًا أو أثرًا جانبيًا لقيود أخرى ما يزال قيد البحث. فنحن نحتاط، كما يقتضي الدليل: آلةُ التجنب المتبادل موجودة، ومدى قصديتها موضع جدل.

## الفراش يرد الضربة {#moths}

أجمل الالتواءات أن الفريسة لا تجلس «تُرى» فقط.

العديدُ الكبير من الفراشات يحمل أعضاءَ سمعٍ مضبوطة تقريبًا على ترددات نداءات الخفافيش الأكثر شيوعًا في منطقتها. والنتيجة العملية أن الفراشة تسمع المفترس قادمًا — غالبًا قبل أن يقترب بما يكفي ليلتزم — وتتخذ تحليقًا مراوغًا. وكثير منها يهبط نحو الأرض أو بعيدًا عن الصوت، وبعضها ينزلق في دوامة يصعب على خفاشٍ متحكّم بمقوده تتبعها. والتجارب الكلاسيكية هنا، بدءًا من ريدر فما بعده، أظهرت استجابةَ الفراشة المنعكسةَ لتسجيلات نداءات الخفافيش، وخُدِمَ الخيطُ البحثي منذ ذلك الحين، فأظهر فراشاتٍ تختار سلوكًا مراوغًا بحسب شدة النداء ومسافته.

فالخفاش إذًا يواجه فريسةً تسمع وتراوغ. ويُجيب على نحو مماثل. فبعض الخفافيش تصطاد بنداءاتٍ أخفت من أن تسجّلها آذان الفراشة حتى الأوان، على ثمنَ العمل داخل مدًى قصير جدًا. وأخرى تنتقل إلى تردداتٍ أعلى يسمعها غشاء الفراش السمعي باضطرابٍ أقل. وأخرى تلجأ إلى أقدم الحيل: أن تتوقف عن النداء وتستخدم السمعَ السلبي لتحدد موضع الفراشة من صوت أجنحتها المرتففة.

والنتيجة، كما أكد عمل فولارد على سماع الحشرات وعواقبه، سباقُ تسلح حقيقي مشفَّر في فيزياء الصوت. ومقارنةٌ مضيئة أخرى هي جوقة المحيطات، حيث يبث حيوانات لأسباب مختلفة كليًا، موثقة في {{link:52-hertz-whale|قصة الحوت الغريبة}} الذي يغني وحيدًا بترددٍ لا يجيبه أحد. أما الفراش والخفافيش فنقيضُ ذلك: قناةٌ متنازع عليها لدرجة أن الطرفين طوّرا ليستغلّا الاهتزاز نفسه ويقاوما معًا.

## اصطياد حيث يسمح الصوت {#hunting-places}

كل هذا يقيّد أين يمكن أن يصطاد الخفاش، والقيد مكتوب مباشرةً في النداء.

ففي الهواء الطليق، فوق الظلة، فوق الماء، ينتقل النداء بلا عائق ويعود بصدى نظيفٍ بعيد. وهذا موئلُ الخاطفة السريعة — خفافيش تحلّق عاليًا، وتنادي بعيدًا، وتقترض الفريسة أثناء تحليقها في فضاء طليق. وتحديدُ موقعها بالصدى مبنيٌّ على المدى.

وعند حافة الغابة، حيث يبدأ الضجيج لكنه ما يزال جزئيًا، يرعى فريقٌ وسيطٌ على الحد، مستخدمًا نداءاتٍ متوسطة المدى ومتحاورًا حول أشدِّ النبات كثافة.

وفي قلب النبات الكثيف يتغير كل شيء. فالضجيج يدفن الأصداء. وعلى الخفاش أن يصطاد عن قرب، مستخدمًا نداءاتٍ قصيرة عالية التردد بحيث يتقلص المدى عمدًا ولا يضيع صدى الجسم الأقرب في ضبابٍ من الأوراق. وهؤلاء «الملتقطون» كثيرًا ما يستخدمون السمعَ والبصرَ أيضًا، بكسر لصورة الخفاش الصافي محدِّدِ الموقع بالصدى.

والمنطق الفيزيائي نفسه يفسر نمطًا أوسع. فالخفافيش ليست أجسامًا طائرة متبادلةَ الوظيفة؛ إنها جماعةٌ تُصنَّف صوتيًّا، ونداءُ كل نوعٍ مقترنٌ بالموئل الذي يستطيع أن يصطاد فيه فعلًا. لكن الموئل ليس الشيء الوحيد الذي يفرز من يصطاد أين، كما يفرزُ العالمَ الصوتي البالغ الاختلاف عند الفيلة، حيث يحمل الموجاتُ دون الصوتية العميقةُ أثرَها لكيلومتراتٍ بأسلوبٍ لا يستطيعه أي نداء خفاش، كما يُستكشف في {{link:elephant-infrasound|كيف تتواصل الفيلة دون حدودِ سمعنا}}.

## صوت الإدراك {#sound}

انزع المصطلحات فما يتبقى مذهل. فليس الخفاش يرى بأذنيه بمعنى أن يسمع الأشياء عالية. إنه يبعث طاقةً ويقرأ الصدى — إشارةً ولّدها بنفسه أرسلتها إليه العالم، تحوّلت إلى مسافةٍ وتفصيلٍ واتجاهٍ وحركة. وهو يعيد ضبط نداءاته في منتصف الطيران ليبقي هدفًا متحركًا على طبقةٍ ثابتة. وهو يكيّف مخرجه ليخترق الضجيج. ويفعل هذا كله في مواجهة فرائس تسمعه وفي مواجهة جيرانٍ ينادون على القناة نفسها.

وصف غريفين السمعَ بأنه «عين الخفاش». وهي عبارة جيدة وتبخيسٌ للشأن. فإن الأمر أقلُّ من أن الخفاش يرى بالصوت مما هو أنه بنى من الصوت رؤيةً — صورةً تألفها من التوقيت، مؤلَّفةً في العتمة، متنازعةً عليها في كل خطوة كلُّ ما يسمع.
`,
  },
};
