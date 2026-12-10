/**
 * The 52-hertz whale.
 *
 * SOURCING NOTE: strong on the acoustics — Watkins et al. (2004) published
 * twelve years of detections from the US Navy SOSUS arrays. The "loneliest
 * whale" framing is popular interpretation, not a finding, and the article
 * separates the two carefully. A 2010 detection of similar calls on widely
 * separated hydrophones argues against a single individual.
 */

export default {
  key: "52-hertz-whale",
  publishedAt: "2026-06-28",
  category: "famous-animals",
  tags: ["whale", "communication", "field-research", "wildlife-myths"],
  imageQueries: [
    "blue whale ocean surface",
    "fin whale Balaenoptera",
    "whale tail ocean",
  ],

  sources: [
    { title: "Watkins, W.A. et al. (2004) — 'Twelve years of tracking 52-Hz whale calls from a unique source in the North Pacific', Deep Sea Research Part I 51", publisher: "Elsevier", note: "The primary publication: detections from 1992 to 2004, seasonal movement, and the gradual decline in call frequency over time." },
    { title: "US Navy SOSUS hydrophone array data, declassified for scientific use", publisher: "US Navy / Woods Hole Oceanographic Institution", note: "The Cold War infrastructure that made the detections possible." },
    { title: "Detections of similar calls on multiple widely separated sensors, reported 2010", publisher: "Reported via Woods Hole and subsequent coverage", note: "Evidence arguing against a single individual as the source." },
    { title: "Payne, R. & McVay, S. (1971) — 'Songs of humpback whales', Science 173", publisher: "AAAS", note: "Context for whale bioacoustics and species-typical call frequencies." },
  ],

  en: {
    title: "The 52-Hertz Whale: What the 'Loneliest Whale' Recording Really Shows",
    slug: "52-hertz-whale",
    imageAlt: "A large whale surfacing in open ocean",
    excerpt:
      "A whale calling at a frequency no other whale uses, tracked for over a decade across the North Pacific, apparently never answered. It became one of the internet's most-shared sad stories. Most of the sadness was added afterwards.",
    seoTitle: "The 52-Hertz Whale: The Real Story Behind the Loneliest Whale",
    seoDescription:
      "The 52-hertz whale calls at a frequency unlike any known species. What the acoustic record actually shows, and why the 'loneliest whale' framing goes beyond the evidence.",
    ogTitle: "The 52-Hertz Whale",
    ogDescription:
      "Twelve years of recordings, one unmatched frequency, and a story mostly written by us.",
    keywords: ["52 hertz whale", "loneliest whale", "whale calls", "whale bioacoustics", "sosus hydrophone"],
    keyTakeaways: [
      "A whale calling at around 52 hertz was tracked in the North Pacific from 1992, using declassified US Navy hydrophone arrays.",
      "Blue whales typically call near 10–20 hertz and fin whales around 20 hertz, so 52 Hz is well outside both.",
      "The calls follow seasonal movement patterns broadly consistent with baleen whale migration.",
      "The call frequency has drifted downward over the years, consistent with an animal ageing.",
      "In 2010, similar calls were detected on widely separated sensors at the same time — which one animal cannot produce.",
      "No 'loneliness' has ever been demonstrated; that framing is interpretation layered onto an acoustic record.",
    ],
    faq: [
      {
        question: "What is the 52-hertz whale?",
        answer:
          "A whale, or possibly more than one, that produces calls at around 52 hertz — a frequency well above what blue and fin whales use. It has been detected in the North Pacific since the late 1980s and was tracked systematically from 1992, using hydrophone arrays originally built by the US Navy to listen for submarines.",
      },
      {
        question: "Is the 52-hertz whale really lonely?",
        answer:
          "There is no evidence for it. What the record shows is a call at an unusual frequency that has not been recorded being answered. That is not the same as an animal being isolated. Whales communicate in ways other than long-range calls, other whales can hear a 52 Hz call even if they do not produce one, and no observation of the animal's social situation exists at all.",
      },
      {
        question: "Why does it call at that frequency?",
        answer:
          "Nobody knows. Proposed explanations include a hybrid between two species, a developmental or anatomical difference affecting sound production, or a malformation. None has been confirmed, because the animal has never been seen — everything known about it comes from sound.",
      },
      {
        question: "Is it still alive?",
        answer:
          "Calls at that frequency have continued to be detected, with the pitch drifting gradually lower over the years — consistent with an ageing animal. But the 2010 detection of similar calls on widely separated sensors simultaneously suggests more than one source, which complicates the question of whether 'it' is a single individual at all.",
      },
    ],
    markdown: `In the North Pacific there is a sound.

It is a whale call at around 52 hertz — low by human standards, but high compared with the calls of the great baleen whales. Blue whales typically produce calls near 10 to 20 hertz. Fin whales sit around 20. Nothing else known produces a 52 Hz call in this pattern.

It has been tracked for decades. And somewhere along the way it became one of the most widely shared sad stories on the internet: the loneliest whale in the world, singing at a frequency no other whale can hear, forever unanswered.

Almost none of that is in the data.

## What is actually recorded {#the-record}

The detections come from an unlikely source: the US Navy's SOSUS arrays, hydrophone networks laid across ocean floors during the Cold War to listen for Soviet submarines.

Those arrays are extraordinarily sensitive to low-frequency sound, which is precisely the range large whales use. After partial declassification, marine biologists gained access to a listening infrastructure of a scale nobody could have funded for whale research.

Researchers tracked the 52 Hz calls systematically from 1992 and published an analysis covering twelve years.

What that analysis established:

The calls occur at around 52 hertz, a frequency not matching any known species' typical call.

They follow seasonal movement patterns, appearing in different parts of the North Pacific at different times of year, broadly consistent with baleen whale migration.

The call structure resembles blue whale calls in duration and repetition pattern, but at a much higher frequency.

And the frequency has drifted downward over the years — from around 52 Hz toward the high 40s. That is consistent with an animal growing older and larger, since call frequency in large whales tends to decrease with size.

## What is not recorded {#not-recorded}

Here is the important part.

The animal has never been seen. Not once. Everything known about it comes from sound. Its species is unknown. Its size is unknown. Whether it is one animal or several is unknown.

No response call at 52 Hz has been recorded. This is the observation that generated the entire "loneliest whale" narrative — and it does not support the weight placed on it.

Three problems with the inference.

**Hearing is not the same as producing.** Other whales can almost certainly hear a 52 Hz call. Baleen whale hearing covers a broad low-frequency range; the fact that they do not produce that frequency does not mean they cannot detect it. An unanswered call is not necessarily an unheard one.

**Long-range calls are not the whole of communication.** Whales interact at close range through other sounds, physical contact and behaviour. A whale that gets no reply to a distance call may still be encountering other whales.

**Absence of recorded response is weak evidence.** The hydrophones detect what passes near them, not everything in the ocean. A response might occur outside coverage.

## The 2010 problem {#the-complication}

In 2010, similar calls were detected on widely separated sensors at the same time.

One animal cannot be in two places at once.

That finding complicates the entire framing. It suggests either more than one animal producing similar calls, or that whatever causes the 52 Hz call is a condition rather than a singular anomaly.

If there is more than one, the loneliest whale is not lonely, and possibly never was.

This has not slowed the story down at all, which is itself the interesting part.

## Why the frequency might be unusual {#explanations}

Several hypotheses exist, none confirmed.

**A hybrid.** Blue and fin whales do hybridise, and hybrids are documented. An animal with mixed ancestry might produce calls unlike either parent species.

**An anatomical difference.** Sound production in baleen whales involves structures in the larynx and associated air spaces. A malformation or unusual development could shift the frequency without affecting the animal's health.

**A deaf or partially deaf whale.** Sometimes proposed, though the calls are consistent and structured, which does not obviously suggest an animal unable to hear itself.

The honest position is that we do not know, and that without seeing the animal — or obtaining a genetic sample — we probably cannot.

## Why the story spread {#why-it-spread}

Worth examining, because the mechanism is general.

The story has a perfect emotional shape: a solitary creature calling into the dark, unheard, forever. It is a metaphor for isolation that people apply to themselves, and that is a far more powerful transmission mechanism than any fact about acoustics.

It is also unfalsifiable in casual conversation. Nobody has seen the whale, so nobody can produce a photograph of it surrounded by companions.

And it fills a gap. The actual finding — an unusual call frequency of unknown origin, detected on Cold War military hardware — is genuinely interesting but does not resolve into a feeling. The lonely whale does.

The same dynamic drives {{link:trophic-cascade-myth|the Yellowstone rivers story}} and the numbers attached to {{link:mapogo-lions|the Mapogo lions}}: a narratively satisfying version outruns a more careful one and becomes the version people know.

## What it is actually good for {#significance}

The case has real scientific value once the mythology is set aside.

It demonstrated that individual animals can be acoustically tracked across an ocean basin for years — which is now standard in marine bioacoustics and underpins work on population identity and movement, including the ecotype distinctions described in {{link:orca-culture|orca ecotypes}}.

It showed that military infrastructure could be repurposed for ecology, an unusually productive example of dual use.

And it produced a genuine puzzle that remains open, which is not a failure. Most of what is known about large whale populations comes from sound rather than sight, because these are animals that spend almost all their lives out of view.

There is a whale in the Pacific calling at the wrong frequency. Nobody knows why. That is the story, and it did not need improving.
`,
  },

  ar: {
    title: "حوت الاثنين والخمسين هرتزًا: ما يُظهره تسجيل «أوحد الحيتان» فعلًا",
    slug: "52-hertz-whale",
    imageAlt: "حوت كبير يطفو في محيط مفتوح",
    excerpt:
      "حوت ينادي بتردد لا يستخدمه أي حوت آخر، تُوبع أكثر من عقد عبر شمال المحيط الهادئ، ولم يُجَب فيما يبدو. فصار من أكثر القصص الحزينة تداولًا على الإنترنت. وأغلب الحزن أُضيف لاحقًا.",
    seoTitle: "حوت 52 هرتزًا: القصة الحقيقية وراء «أوحد الحيتان»",
    seoDescription:
      "ينادي حوت 52 هرتزًا بتردد لا يشبه أي نوع معروف. ما يُظهره السجل الصوتي فعلًا، ولماذا يتجاوز تأطير «أوحد الحيتان» الأدلة.",
    ogTitle: "حوت الاثنين والخمسين هرتزًا",
    ogDescription: "اثنا عشر عامًا من التسجيلات، وتردد لا نظير له، وقصة كتبناها نحن في معظمها.",
    keywords: ["حوت 52 هرتز", "أوحد الحيتان", "نداءات الحيتان", "علم صوتيات الحيتان", "شبكة سوسوس"],
    keyTakeaways: [
      "تُوبع حوت ينادي عند نحو 52 هرتزًا في شمال المحيط الهادئ منذ 1992، باستخدام شبكات هيدروفون بحرية أُزيلت عنها السرية.",
      "الحيتان الزرقاء تنادي عادةً عند 10–20 هرتزًا وحيتان الزعنفة عند نحو 20، فـ52 خارج كليهما بوضوح.",
      "تتبع النداءات أنماط حركة موسمية تتسق عمومًا مع هجرة الحيتان البالينية.",
      "انزلق تردد النداء نزولًا عبر السنين، بما يتسق مع حيوان يتقدم في العمر.",
      "في 2010 رُصدت نداءات مشابهة على مستشعرات متباعدة في الوقت نفسه — وهو ما لا يستطيع حيوان واحد إنتاجه.",
      "لم تُبرهن أي «وحدة» قط؛ فذلك التأطير تأويل أُضيف على سجل صوتي.",
    ],
    faq: [
      {
        question: "ما هو حوت 52 هرتزًا؟",
        answer:
          "حوت، أو ربما أكثر من واحد، يُصدر نداءات عند نحو 52 هرتزًا — وهو تردد أعلى بكثير مما تستخدمه الحيتان الزرقاء وحيتان الزعنفة. وقد رُصد في شمال المحيط الهادئ منذ أواخر الثمانينيات وتُوبع منهجيًا منذ 1992، باستخدام شبكات هيدروفون بنتها البحرية الأمريكية أصلًا للإصغاء إلى الغواصات.",
      },
      {
        question: "هل حوت 52 هرتزًا وحيد فعلًا؟",
        answer:
          "لا دليل على ذلك. فما يُظهره السجل نداءٌ بتردد غير معتاد لم يُسجَّل أنه أُجيب. وليس ذلك مثل كون الحيوان معزولًا. فالحيتان تتواصل بطرق غير النداءات بعيدة المدى، والحيتان الأخرى تستطيع سماع نداء 52 هرتزًا حتى لو لم تنتجه، ولا يوجد أي رصد لوضع الحيوان الاجتماعي إطلاقًا.",
      },
      {
        question: "لماذا ينادي بذلك التردد؟",
        answer:
          "لا أحد يعرف. ومن التفسيرات المقترحة أن يكون هجينًا بين نوعين، أو أن ثمة اختلافًا نمائيًا أو تشريحيًا يؤثر في إنتاج الصوت، أو تشوهًا. ولم يُؤكَّد أي منها، لأن الحيوان لم يُرَ قط — فكل ما يُعرف عنه يأتي من الصوت.",
      },
      {
        question: "هل لا يزال حيًا؟",
        answer:
          "استمر رصد نداءات بذلك التردد، مع انزلاق النغمة تدريجيًا إلى أدنى عبر السنين — بما يتسق مع حيوان يشيخ. لكن رصد نداءات مشابهة عام 2010 على مستشعرات متباعدة في آن يشير إلى أكثر من مصدر، وهذا يعقّد مسألة هل «هو» فرد واحد أصلًا.",
      },
    ],
    markdown: `في شمال المحيط الهادئ ثمة صوت.

إنه نداء حوت عند نحو 52 هرتزًا — منخفض بالمقاييس البشرية، لكنه مرتفع مقارنةً بنداءات الحيتان البالينية العظيمة. فالحيتان الزرقاء تنتج عادةً نداءات قرب 10 إلى 20 هرتزًا. وحيتان الزعنفة عند نحو 20. ولا شيء آخر معروف ينتج نداءً عند 52 هرتزًا بهذا النمط.

وقد تُوبع عقودًا. وفي مكان ما على الطريق صار من أكثر القصص الحزينة تداولًا على الإنترنت: أوحد حوت في العالم، يغني بتردد لا يستطيع أي حوت آخر سماعه، بلا جواب إلى الأبد.

ولا شيء من ذلك تقريبًا في البيانات.

## ما هو مسجَّل فعلًا {#the-record}

تأتي عمليات الرصد من مصدر غير متوقع: شبكات «سوسوس» التابعة للبحرية الأمريكية، وهي شبكات هيدروفون مُدّت عبر قيعان المحيطات خلال الحرب الباردة للإصغاء إلى الغواصات السوفييتية.

وتلك الشبكات بالغة الحساسية للصوت منخفض التردد، وهو بالضبط النطاق الذي تستخدمه الحيتان الكبيرة. وبعد رفع السرية جزئيًا، نال علماء أحياء البحار وصولًا إلى بنية إصغاء بحجم ما كان أحد ليموّله لأبحاث الحيتان.

وتابع الباحثون نداءات 52 هرتزًا منهجيًا منذ 1992 ونشروا تحليلًا يغطي اثني عشر عامًا.

وما أثبته ذلك التحليل:

أن النداءات تقع عند نحو 52 هرتزًا، وهو تردد لا يطابق النداء المعتاد لأي نوع معروف.

وأنها تتبع أنماط حركة موسمية، فتظهر في أجزاء مختلفة من شمال المحيط الهادئ في أوقات مختلفة من السنة، بما يتسق عمومًا مع هجرة الحيتان البالينية.

وأن بنية النداء تشبه نداءات الحوت الأزرق في المدة ونمط التكرار، لكن بتردد أعلى بكثير.

وأن التردد انزلق نزولًا عبر السنين — من نحو 52 هرتزًا نحو أواخر الأربعينيات. وذلك يتسق مع حيوان يكبر سنًا وحجمًا، إذ يميل تردد النداء في الحيتان الكبيرة إلى الانخفاض مع الحجم.

## ما ليس مسجَّلًا {#not-recorded}

وهنا الجزء المهم.

فالحيوان لم يُرَ قط. ولا مرة. وكل ما يُعرف عنه يأتي من الصوت. ونوعه مجهول. وحجمه مجهول. وهل هو حيوان واحد أم عدة مجهول.

ولم يُسجَّل أي نداء استجابة عند 52 هرتزًا. وهذا هو الرصد الذي ولّد سردية «أوحد الحيتان» كلها — وهو لا يحتمل الثقل الموضوع عليه.

وثمة ثلاث مشكلات في الاستنتاج.

**السمع ليس الإنتاج.** فالحيتان الأخرى تستطيع شبه المؤكد سماع نداء 52 هرتزًا. إذ يغطي سمع الحيتان البالينية نطاقًا عريضًا منخفض التردد؛ وكونها لا تنتج ذلك التردد لا يعني أنها لا تستطيع رصده. فالنداء غير المجاب ليس بالضرورة غير مسموع.

**النداءات بعيدة المدى ليست كل التواصل.** فالحيتان تتفاعل عن قرب بأصوات أخرى وتلامس بدني وسلوك. والحوت الذي لا يتلقى ردًا على نداء بعيد قد يظل يصادف حيتانًا أخرى.

**غياب استجابة مسجلة دليل ضعيف.** فالهيدروفونات ترصد ما يمر قربها لا كل ما في المحيط. وقد تقع استجابة خارج التغطية.

## مشكلة 2010 {#the-complication}

في 2010 رُصدت نداءات مشابهة على مستشعرات متباعدة في الوقت نفسه.

والحيوان الواحد لا يكون في مكانين في آن.

وتلك النتيجة تعقّد التأطير كله. فهي تشير إلى أكثر من حيوان ينتج نداءات مشابهة، أو إلى أن ما يسبب نداء 52 هرتزًا حالة لا شذوذ فريد.

وإن كان ثمة أكثر من واحد، فأوحد الحيتان ليس وحيدًا، وربما لم يكن كذلك قط.

ولم يبطئ هذا القصة إطلاقًا، وذلك في ذاته هو الجزء المثير للاهتمام.

## لماذا قد يكون التردد غير معتاد {#explanations}

ثمة فرضيات عدة، لم تُؤكَّد أي منها.

**هجين.** فالحيتان الزرقاء وحيتان الزعنفة تتهجّن فعلًا، والهجائن موثّقة. والحيوان ذو النسب المختلط قد ينتج نداءات لا تشبه أيًا من نوعي والديه.

**اختلاف تشريحي.** فإنتاج الصوت في الحيتان البالينية يتضمن بنى في الحنجرة وفراغات هوائية مرتبطة. وقد يزيح تشوه أو نمو غير معتاد التردد دون أن يؤثر في صحة الحيوان.

**حوت أصم أو ضعيف السمع.** ويُقترح أحيانًا، وإن كانت النداءات متسقة ومنظمة، وهو ما لا يوحي بوضوح بحيوان عاجز عن سماع نفسه.

والموقف الأمين أننا لا نعرف، وأننا على الأرجح لن نعرف دون رؤية الحيوان أو الحصول على عينة جينية.

## لماذا انتشرت القصة {#why-it-spread}

يستحق الفحص، لأن الآلية عامة.

فللقصة هيئة عاطفية مثالية: مخلوق منفرد ينادي في الظلام، بلا سامع، إلى الأبد. وهي استعارة للعزلة يطبقها الناس على أنفسهم، وذلك آلية انتقال أقوى بكثير من أي حقيقة عن الصوتيات.

وهي كذلك غير قابلة للتفنيد في حديث عابر. فلم يرَ أحد الحوت، فلا يستطيع أحد إبراز صورة له محاطًا برفاق.

وهي تملأ فراغًا. فالنتيجة الفعلية — تردد نداء غير معتاد مجهول المنشأ، مرصود على عتاد عسكري من الحرب الباردة — مثيرة للاهتمام فعلًا لكنها لا تنحل إلى شعور. أما الحوت الوحيد فينحل.

والدينامية نفسها تحرّك {{link:trophic-cascade-myth|قصة أنهار يلوستون}} والأرقام الملحقة بـ{{link:mapogo-lions|أسود الماپوغو}}: فالنسخة المُرضية سرديًا تسبق الأدق وتصير النسخة التي يعرفها الناس.

## فيمَ ينفع فعلًا {#significance}

للحالة قيمة علمية حقيقية متى نُحّيت الأساطير.

فقد برهنت على إمكان تتبع حيوانات فردية صوتيًا عبر حوض محيطي سنوات — وهو اليوم معياري في صوتيات البحار الحيوية وتقوم عليه أعمال هوية المجتمعات وحركتها، بما فيها تمييزات الأنماط الموصوفة في {{link:orca-culture|أنماط الأوركا البيئية}}.

وأظهرت أن البنية العسكرية يمكن إعادة توظيفها للبيئة، وهو مثال مثمر على نحو غير معتاد للاستخدام المزدوج.

وأنتجت لغزًا حقيقيًا لا يزال مفتوحًا، وليس ذلك فشلًا. فأغلب ما يُعرف عن مجتمعات الحيتان الكبيرة يأتي من الصوت لا من الرؤية، لأن هذه حيوانات تقضي حياتها كلها تقريبًا بعيدًا عن الأنظار.

ثمة حوت في المحيط الهادئ ينادي بالتردد الخطأ. ولا أحد يعرف لماذا. تلك هي القصة، ولم تكن بحاجة إلى تحسين.
`,
  },
};
