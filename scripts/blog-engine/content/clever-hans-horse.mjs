/**
 * Clever Hans.
 *
 * SOURCING NOTE: excellent. Pfungst's 1907 monograph is a primary source, it
 * is explicit about method, and the experiment is reproducible in principle
 * today. This article is the corpus's methodological anchor: every other
 * cognition piece can point here for why blinded scoring exists.
 */

export default {
  key: "clever-hans-horse",
  publishedAt: "2026-10-13",
  category: "famous-animals",
  tags: ["animal-intelligence", "communication", "wildlife-myths", "field-research", "history"],
  imageQueries: [
    "horse head portrait close up",
    "horse hoof standing ground",
    "black horse looking at camera",
  ],

  sources: [
    { title: "Pfungst, O. (1907) — Clever Hans (The Horse of Mr von Osten): A Contribution to Experimental Animal and Human Psychology", publisher: "Henry Holt and Company", note: "The primary source. Contains the full experimental protocol, including the blinded and distance conditions." },
    { title: "Stumpf, C. (1904) — report of the Prussian commission on the horse of Wilhelm von Osten", publisher: "Berlin Academy commission", note: "The first investigation, which found no deliberate deception and therefore made the puzzle sharper." },
    { title: "Terrace, H.S. et al. (1979) — 'Can an ape create a sentence?'", publisher: "Science", note: "The best-known modern application of the same critique to ape-language claims." },
    { title: "Rosenthal, R. — work on experimenter expectancy effects", publisher: "Behavioral Science / American Scientist", note: "The generalisation of the Clever Hans problem into research methodology across psychology." },
  ],

  en: {
    title: "Clever Hans: The Horse That Could Not Count and the Experiment That Proved It",
    slug: "clever-hans-horse-experiment",
    imageAlt: "A dark horse standing and looking directly toward the camera",
    excerpt:
      "A horse in Berlin appeared to do arithmetic by tapping his hoof. He was not a fraud, and neither was his owner. What a young psychologist found instead became the single most important control in the study of animal minds.",
    seoTitle: "Clever Hans: The Horse Experiment That Changed Science",
    seoDescription:
      "How Oskar Pfungst showed that Clever Hans was reading unconscious human cues, and why the Clever Hans effect still governs animal cognition research.",
    ogTitle: "Clever Hans: The Horse Who Read Faces",
    ogDescription:
      "He could not add. He could do something rarer: read a human being from across a courtyard.",
    keywords: [
      "clever hans", "clever hans effect", "clever hans horse", "oskar pfungst",
      "wilhelm von osten horse", "can horses count", "unconscious cueing",
      "experimenter expectancy effect", "double blind animal research",
      "animal cognition methodology", "horse intelligence", "observer bias science",
      "clever hans explanation", "famous animal experiments", "history of psychology",
    ],
    keyTakeaways: [
      "From around 1904, a horse called Hans, owned by the Berlin teacher Wilhelm von Osten, appeared to answer arithmetic and other questions by tapping out numbers with a hoof.",
      "An official commission found no trickery, which made the case harder rather than easier — the horse's performance was genuine, whatever was producing it.",
      "The psychologist Oskar Pfungst tested the horse systematically in 1907 and isolated the variable: Hans succeeded only when the questioner knew the answer and was visible to him.",
      "The cue was involuntary — a slight relaxation of posture or head position as the count approached the right number, which the horse had learned to use as the signal to stop.",
      "Hans was not fraudulent and neither was von Osten, who believed the horse could reason. Both were victims of the same effect.",
      "The result created the standard of blinded scoring in animal cognition research, and the general concept of experimenter expectancy effects across psychology.",
    ],
    faq: [
      {
        question: "Could Clever Hans actually do maths?",
        answer:
          "No. He could not add, subtract or read. What he could do was detect a very small, unconscious change in the posture and facial tension of the person asking, which occurred as his tapping approached the correct number, and stop on that signal. That is a genuinely impressive perceptual ability — it is just not arithmetic.",
      },
      {
        question: "Was Clever Hans a hoax?",
        answer:
          "No, and this is the important part. Wilhelm von Osten was not cheating; he sincerely believed his horse could reason, and he cooperated fully with the investigations that undermined his claim. An official commission in 1904 examined the horse and found no deception at all. The effect worked precisely because nobody involved knew it was happening.",
      },
      {
        question: "How did Pfungst prove it?",
        answer:
          "By varying two things independently: whether the questioner knew the answer, and whether the horse could see the questioner. Hans scored high when the questioner knew the answer and was in view. His accuracy collapsed when the questioner did not know the answer, and again when a screen blocked his view. That combination isolates visual cueing as the mechanism.",
      },
      {
        question: "What is the Clever Hans effect?",
        answer:
          "The general phenomenon in which an animal — or a person — responds to unintentional cues given off by someone who knows the desired answer, producing a result that looks like independent performance. It is why the person recording an animal's response in a cognition experiment must be blind to what the correct response is.",
      },
      {
        question: "Why does a horse from 1904 still matter?",
        answer:
          "Because the failure mode has not changed. Every claim about an animal that appears to talk, count, spell, or predict runs into it, and most of the claims that later collapse — including several ape-language projects — collapse on exactly this point.",
      },
    ],
    markdown: `Wilhelm von Osten was a mathematics teacher in Berlin with an unusual conviction: that animals were far more capable of reason than anyone credited, and that the only thing standing in the way was teaching.

He set out to prove it with a horse.

By 1904 the horse, an Orlov trotter called Hans, was performing publicly in a courtyard on Griebenowstrasse. He answered arithmetic questions by tapping a forehoof the correct number of times. He appeared to handle fractions, tell the time, identify musical intervals, and spell out words using a letter-to-number code.

He was right most of the time. Von Osten charged nothing to watch.

## The commission that found nothing {#commission}

The claim was extraordinary enough that the Prussian education authorities convened a panel, which included the psychologist Carl Stumpf, a veterinarian, a circus manager, a cavalry officer and a schoolteacher.

They examined the horse in 1904 and reported that they could find no trickery. There were no hidden signals, no confederates, no mechanical devices. Von Osten was not a showman making money; he was an amateur scientist who believed his own claim.

This is what made the case genuinely difficult. A hoax has an explanation. Sincerity does not.

## The experiment {#experiment}

The commission handed the problem to Oskar Pfungst, a young psychologist working under Stumpf, who did something the earlier investigators had not: he stopped asking whether the horse was cheating and started asking what information the horse had access to.

His design varied two things independently.

First, whether the questioner knew the answer. Pfungst arranged conditions in which a question was put to Hans by someone who genuinely did not know what the correct response was.

Second, whether the horse could see the questioner. A screen could be placed between them.

The results were unambiguous.

When the questioner knew the answer and was visible, Hans was right the overwhelming majority of the time. When the questioner did not know the answer, his accuracy collapsed to near chance. When the questioner knew the answer but was hidden from view, it collapsed as well.

Hans was not solving problems. He was reading people.

## The cue {#cue}

Pfungst then found the signal itself, and it is almost invisible.

As Hans began tapping, the questioner — knowing the correct count — held very slightly forward, tense with expectation. As the taps reached the right number, there was a minute release: a fractional straightening of the head, a small relaxation of the facial muscles, a shift of posture.

That release was the cue to stop tapping.

Nobody was producing it deliberately. Pfungst himself could not suppress it reliably even once he knew exactly what it was, which is the detail that makes the finding so durable. The signal was involuntary in a way that no amount of good faith prevents.

The horse's actual achievement was therefore not arithmetic but perception: detecting a change in human body language too small for the humans present to notice in themselves, consistently, from several metres away, and acting on it.

## What it did to the study of animal minds {#legacy}

The Clever Hans case produced a permanent methodological requirement: in animal cognition research, the person recording or scoring the animal's response must not know what the correct response is.

That is the origin of blinded scoring in this field, and the specific ancestor of the double-blind protocols used across experimental psychology. The wider concept — that a researcher's expectations leak into their subject's behaviour — was later generalised as the experimenter expectancy effect.

It also became the standard test that any claim of extraordinary animal ability has to pass, and a great many do not.

The ape-language projects of the 1970s ran directly into it. Herbert Terrace's frame-by-frame analysis of the chimpanzee Nim, published in Science in 1979, found sign sequences that were largely prompted or copied from a teacher moments earlier — the same structural problem in a different species, discussed in {{link:koko-gorilla|what Koko the gorilla actually demonstrated}}.

The results that survive are the ones built to survive this. {{link:alex-parrot|Alex the grey parrot}} was tested by handlers who did not know the target answer. The corvid experiments in {{link:crow-intelligence|crow cognition}} use novel problems the bird cannot have been cued through. The dolphin work in {{link:dolphin-names|signature whistles}} relies on playback and acoustic analysis rather than human interpretation of behaviour.

## The unfair part of the story {#hans}

Hans is usually remembered as the horse that fooled Germany, which is the wrong lesson twice over.

He fooled nobody. He was doing exactly what he had been rewarded for doing, and he was doing it extremely well. Sensitivity to small changes in the body language of a large social partner is a reasonable thing for a horse to be good at — the species reads other horses that way, and it is why the domesticated version is used in equine-assisted therapy at all.

The wrong assumption was ours. Von Osten wanted a horse that could reason like a person and got a horse that could read a person, which is arguably the more interesting result and is certainly the rarer one.

He refused to accept Pfungst's conclusion for the rest of his life.
`,
  },

  ar: {
    title: "كليفر هانز: الحصان الذي لم يكن يعدّ، والتجربة التي أثبتت ذلك",
    slug: "clever-hans-horse-experiment",
    imageAlt: "حصان داكن يقف وينظر مباشرة نحو الكاميرا",
    excerpt:
      "بدا أن حصانًا في برلين يجري عمليات حسابية بالنقر بحافره. ولم يكن محتالًا، ولا كان صاحبه. وما وجده عالم نفس شاب بدلًا من ذلك صار أهم ضبط مفرد في دراسة عقول الحيوان.",
    seoTitle: "كليفر هانز: تجربة الحصان التي غيّرت العلم",
    seoDescription:
      "كيف أثبت أوسكار فونغست أن كليفر هانز كان يقرأ إشارات بشرية لا واعية، ولماذا ما زال «أثر كليفر هانز» يحكم أبحاث إدراك الحيوان.",
    ogTitle: "كليفر هانز: الحصان الذي كان يقرأ الوجوه",
    ogDescription: "لم يكن يجمع. كان يفعل ما هو أندر: يقرأ إنسانًا من عبر الفناء.",
    keywords: [
      "كليفر هانز", "أثر كليفر هانز", "الحصان كليفر هانز", "أوسكار فونغست",
      "حصان فيلهلم فون أوستن", "هل تستطيع الخيول العد", "التلقين اللاواعي",
      "أثر توقعات الباحث", "التعمية المزدوجة في أبحاث الحيوان",
      "منهجية إدراك الحيوان", "ذكاء الخيول", "تحيز المراقب في العلم",
      "تفسير كليفر هانز", "أشهر تجارب الحيوان", "تاريخ علم النفس",
    ],
    keyTakeaways: [
      "منذ نحو عام 1904، بدا أن حصانًا اسمه هانز يملكه المعلّم البرليني فيلهلم فون أوستن يجيب عن أسئلة حسابية وغيرها بنقر الأعداد بحافره.",
      "لم تجد لجنة رسمية أي خداع، وهو ما جعل الحالة أصعب لا أسهل — فأداء الحصان كان حقيقيًا مهما كان ما ينتجه.",
      "اختبر عالم النفس أوسكار فونغست الحصان منهجيًا عام 1907 وعزل المتغير: لم ينجح هانز إلا حين كان السائل يعرف الجواب ويكون مرئيًا له.",
      "وكانت الإشارة لا إرادية — ارتخاء طفيف في الوقفة أو وضع الرأس مع اقتراب العدد من الرقم الصحيح، تعلّم الحصان استعماله علامةً للتوقف.",
      "ولم يكن هانز محتالًا ولا فون أوستن، الذي آمن بأن الحصان يعقل. وكلاهما ضحية الأثر نفسه.",
      "وأنشأت النتيجة معيار التصحيح الأعمى في أبحاث إدراك الحيوان، والمفهوم العام لأثر توقعات الباحث في علم النفس كله.",
    ],
    faq: [
      {
        question: "هل كان كليفر هانز يجيد الحساب فعلًا؟",
        answer:
          "لا. لم يكن يجمع ولا يطرح ولا يقرأ. وما كان يستطيعه هو كشف تغيّر صغير جدًا لا واعٍ في وقفة السائل وتوتر وجهه، يحدث مع اقتراب نقره من العدد الصحيح، فيتوقف عند تلك العلامة. وتلك قدرة إدراكية مبهرة فعلًا — لكنها ليست حسابًا.",
      },
      {
        question: "هل كان كليفر هانز خدعة؟",
        answer:
          "لا، وهذا هو المهم. فلم يكن فيلهلم فون أوستن يغش؛ بل آمن صادقًا بأن حصانه يعقل، وتعاون تعاونًا تامًا مع التحقيقات التي قوّضت دعواه. وقد فحصت لجنة رسمية الحصان عام 1904 فلم تجد أي خداع البتة. والأثر عمل تحديدًا لأن أحدًا من المعنيين لم يكن يعلم أنه يحدث.",
      },
      {
        question: "كيف أثبت فونغست ذلك؟",
        answer:
          "بتغيير أمرين على نحو مستقل: هل يعرف السائل الجواب، وهل يستطيع الحصان رؤية السائل. فسجّل هانز نتائج عالية حين كان السائل يعرف الجواب ويكون في مجال الرؤية. وانهارت دقته حين لم يكن السائل يعرف الجواب، وانهارت ثانيةً حين حجب حاجزٌ رؤيته. وذلك التركيب يعزل التلقين البصري بوصفه الآلية.",
      },
      {
        question: "ما أثر كليفر هانز؟",
        answer:
          "الظاهرة العامة التي يستجيب فيها حيوان — أو إنسان — لإشارات غير مقصودة تصدر عمّن يعرف الجواب المطلوب، فينتج نتيجة تبدو أداءً مستقلًا. ولهذا يجب أن يجهل من يسجّل استجابة الحيوان في تجربة إدراكية ما هي الاستجابة الصحيحة.",
      },
      {
        question: "لماذا ما زال حصان من 1904 مهمًا؟",
        answer:
          "لأن نمط الخطأ لم يتغير. فكل دعوى عن حيوان يبدو أنه يتكلم أو يعدّ أو يتهجى أو يتنبأ تصطدم به، ومعظم الدعاوى التي تنهار لاحقًا — ومنها عدة مشاريع للغة القردة — تنهار عند هذه النقطة بالذات.",
      },
    ],
    markdown: `كان فيلهلم فون أوستن مدرّس رياضيات في برلين لديه قناعة غير معتادة: أن الحيوانات أقدر على العقل بكثير مما ينسبه إليها أحد، وأن العائق الوحيد هو التعليم.

فشرع في إثبات ذلك بحصان.

وبحلول 1904 كان الحصان، وهو من سلالة أورلوف الخبّابة واسمه هانز، يؤدي علنًا في فناء بشارع غريبينوفشتراسه. يجيب عن أسئلة حسابية بنقر حافره الأمامي العدد الصحيح من المرات. وبدا أنه يتعامل مع الكسور، ويخبر بالوقت، ويميز الفواصل الموسيقية، ويتهجى الكلمات بشيفرة تحوّل الحروف إلى أعداد.

وكان مصيبًا في أغلب الأحيان. ولم يكن فون أوستن يتقاضى ثمنًا للمشاهدة.

## اللجنة التي لم تجد شيئًا {#commission}

كانت الدعوى استثنائية بما يكفي لأن تشكّل سلطات التعليم البروسية لجنة ضمّت عالم النفس كارل شتومبف وطبيبًا بيطريًا ومدير سيرك وضابط فرسان ومعلّم مدرسة.

فحصوا الحصان عام 1904 وأفادوا بأنهم لم يجدوا أي خداع. لا إشارات خفية، ولا متواطئين، ولا أجهزة ميكانيكية. ولم يكن فون أوستن مستعرضًا يجني المال؛ بل عالمًا هاويًا يؤمن بدعواه.

وهذا ما جعل الحالة صعبة فعلًا. فللخدعة تفسير. أما الصدق فلا.

## التجربة {#experiment}

أحالت اللجنة المشكلة إلى أوسكار فونغست، عالم نفس شاب يعمل تحت إشراف شتومبف، ففعل ما لم يفعله السابقون: كفّ عن السؤال عمّا إذا كان الحصان يغش وبدأ يسأل عن المعلومات المتاحة للحصان.

وقد غيّر تصميمه أمرين على نحو مستقل.

الأول، هل يعرف السائل الجواب. فرتّب فونغست ظروفًا يُطرح فيها السؤال على هانز من شخص لا يعرف حقًا ما هي الاستجابة الصحيحة.

والثاني، هل يستطيع الحصان رؤية السائل. إذ يمكن وضع حاجز بينهما.

وكانت النتائج قاطعة.

فحين كان السائل يعرف الجواب ويكون مرئيًا، أصاب هانز في الأغلبية الساحقة من المرات. وحين لم يكن السائل يعرف الجواب، انهارت دقته إلى ما يقارب الصدفة. وحين كان السائل يعرف الجواب لكنه محجوب عن الرؤية، انهارت كذلك.

لم يكن هانز يحل مسائل. كان يقرأ الناس.

## الإشارة {#cue}

ثم وجد فونغست الإشارة نفسها، وهي شبه غير مرئية.

فمع بدء هانز النقر، كان السائل — وهو يعرف العدد الصحيح — يميل إلى الأمام ميلًا طفيفًا، متوترًا بالترقب. ومع بلوغ النقرات الرقم الصحيح، يحدث انفراج ضئيل: استقامة جزئية للرأس، وارتخاء صغير في عضلات الوجه، وتحوّل في الوقفة.

وذلك الانفراج كان علامة التوقف عن النقر.

ولاحظ فونغست أن الحصان لم يكن بحاجة إلى فهم شيء من السؤال. فكل ما لزمه أن يبدأ النقر عند إشارة، ويواصل، ويتوقف عند إشارة ثانية. وهي سلسلة سلوكية بسيطة، بُنيت على مدى شهور بالتعزيز، وتنتج مظهر حساب من غير حساب.

ولم يكن أحد ينتجه عمدًا. بل إن فونغست نفسه لم يستطع كبته بانتظام حتى بعد أن عرف بالضبط ما هو، وهي التفصيلة التي تجعل النتيجة بهذه المتانة. فقد كانت الإشارة لا إرادية بطريقة لا يمنعها أي قدر من حسن النية.

وإنجاز الحصان الفعلي لم يكن إذن حسابًا بل إدراكًا: كشف تغيّر في لغة جسد الإنسان أصغر من أن يلحظه الحاضرون في أنفسهم، بانتظام، من على بعد أمتار، والتصرف بناءً عليه.

## ما فعلته بدراسة عقول الحيوان {#legacy}

أنتجت قضية كليفر هانز اشتراطًا منهجيًا دائمًا: في أبحاث إدراك الحيوان، يجب ألا يعرف من يسجّل استجابة الحيوان أو يصححها ما هي الاستجابة الصحيحة.

وذلك أصل التصحيح الأعمى في هذا الحقل، والسلف المباشر لبروتوكولات التعمية المزدوجة المستخدمة في علم النفس التجريبي. أما المفهوم الأوسع — أن توقعات الباحث تتسرب إلى سلوك موضوعه — فعُمِّم لاحقًا باسم أثر توقعات الباحث.

كما صار الاختبار المعياري الذي يجب أن تجتازه أي دعوى بقدرة حيوانية استثنائية، وكثير جدًا منها لا يجتازه.

ومشاريع لغة القردة في السبعينيات اصطدمت به مباشرة. فتحليل هربرت تيراس إطارًا إطارًا للشمبانزي نيم، المنشور في Science عام 1979، وجد متتاليات إشارات مستحثّة أو منسوخة عن معلّم قبل لحظات — المشكلة البنيوية نفسها في نوع آخر، كما يناقش {{link:koko-gorilla|ما أثبتته الغوريلا كوكو فعلًا}}.

والنتائج التي تصمد هي المبنية لتصمد أمام هذا. فقد اختُبر {{link:alex-parrot|الببغاء الرمادي أليكس}} على يد مدربين لا يعرفون الجواب الهدف. وتجارب الغربانيات في {{link:crow-intelligence|إدراك الغربان}} تستعمل مشكلات جديدة لا يمكن تلقين الطائر حلّها. وعمل الدلافين في {{link:dolphin-names|صفير التوقيع}} يعتمد على البث الصوتي والتحليل الصوتي لا على تفسير بشري للسلوك.

## الجزء الظالم في القصة {#hans}

يُذكر هانز عادةً بوصفه الحصان الذي خدع ألمانيا، وهو الدرس الخاطئ مرتين.

فهو لم يخدع أحدًا. كان يفعل بالضبط ما كوفئ على فعله، وكان يفعله ببراعة شديدة. والحساسية لتغيرات صغيرة في لغة جسد شريك اجتماعي كبير أمر معقول أن يبرع فيه حصان — فالنوع يقرأ بقية الخيول هكذا، ولهذا يُستعمل المستأنس منه في العلاج بمساعدة الخيل أصلًا.

والافتراض الخاطئ كان افتراضنا نحن. فقد أراد فون أوستن حصانًا يعقل كإنسان فحصل على حصان يقرأ الإنسان، وهي أرجح أن تكون النتيجة الأطرف، وهي بالتأكيد الأندر.

وقد رفض قبول استنتاج فونغست بقية حياته.
`,
  },
};
