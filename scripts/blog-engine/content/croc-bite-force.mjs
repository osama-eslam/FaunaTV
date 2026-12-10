/**
 * Crocodile bite force: the strongest bite ever measured.
 *
 * SOURCING NOTE: strong. Erickson et al. (2012, PLOS ONE) directly measured
 * bite force in 83 crocodilians across 15 species with a custom transducer —
 * the ~16,000 N region record belongs to a large saltwater crocodile. Figures
 * for sharks, orcas and extinct forms (T. rex, megalodon) are computer-model
 * estimates and are labelled as such throughout.
 */

export default {
  key: "croc-bite-force",
  publishedAt: "2026-07-11",
  category: "reptiles",
  tags: ["crocodile", "field-research", "predation", "wildlife-myths"],
  imageQueries: [
    "saltwater crocodile",
    "Nile crocodile"
  ],

  sources: [
    { title: "Erickson, G.M. et al. (2012) — 'Insights into the ecology and evolutionary success of crocodilians revealed through bite-force and tooth-pressure experimentation', PLOS ONE 7(3): e31781", publisher: "PLOS", note: "The direct-measurement study: 83 individuals across 15 crocodilian species recorded on a custom bite-force transducer, including the largest bite force ever measured from a living animal." },
    { title: "Erickson, G.M., Lappin, A.K. & Vliet, K.A. (2003) — 'The ontogeny of bite-force performance in American alligator (Alligator mississippiensis)', Journal of Zoology 260: 317-327", publisher: "Cambridge University Press", note: "Earlier direct instrumentation work showing how alligator bite force scales with size across age classes." },
    { title: "Bates, K.T. & Falkingham, P.L. (2012) — 'Estimating maximum bite performance in Tyrannosaurus rex using multi-body dynamics', Biology Letters 8(4): 660-664", publisher: "The Royal Society", note: "Modelling-based estimates of tyrannosaur bite force — the source of the tens-of-thousands-of-newtons figures, estimates rather than measurements." },
    { title: "Wroe, S., Huber, D.R., Lowry, M., McHenry, C. et al. (2008) — 'Three-dimensional computer analysis of white shark jaw mechanics: how hard can a great white bite?', Journal of Zoology 276(4): 336-342", publisher: "Cambridge University Press", note: "The computer model behind the ~18,000-newton-region great white shark figure, frequently miscited as a measurement." },
  ],

  en: {
    title: "The Strongest Bite Ever Measured Belongs to a Crocodile",
    slug: "croc-bite-force",
    imageAlt: "A saltwater crocodile's head in profile with the jaws open, showing the conical teeth",
    excerpt:
      "The strongest bite ever directly measured is not a shark's and not a model: a saltwater crocodile produced in the region of 16,000 newtons on a purpose-built sensor. Inside the one-way jaw, the death roll, and how the record compares with every famous bite you have heard of.",
    seoTitle: "The Strongest Bite Ever Measured Is a Crocodile's — The Numbers",
    seoDescription:
      "A recorded 16,000-newton bite makes crocodilians the strongest-biters ever measured. How the 2012 study caught the figure, and why a crocodile jaw opens so weakly.",
    ogTitle: "The Strongest Bite Ever Measured Belongs to a Crocodile",
    ogDescription:
      "16,000 newtons, measured on a live animal — and the jaws are a one-way system.",
    keywords: ["crocodile bite force", "saltwater crocodile bite newtons", "crocodile jaw anatomy", "crocodile death roll", "strongest bite ever measured", "T. rex bite force estimate"],
    keyTakeaways: [
      "Direct measurement rather than modelling: a 2012 study recorded bite force across 15 crocodilian species with a custom force transducer.",
      "The largest recording — a large male saltwater crocodile — was in the region of 16,000 newtons, the strongest bite ever measured from a living animal.",
      "Crocodilian jaws close with enormous force and open with very little: huge closing muscles versus small openers, which is why tape holds a captured crocodile's jaws shut.",
      "Crocodilian teeth grip rather than cut; the death roll uses the bite as an anchor for rotating the body to tear sections free.",
      "Most famous bite-force figures — for great white sharks, orcas and T. rex — are computer-modelled estimates, not measurements, and should be read as such.",
      "Bite force scales up faster than body size in crocodilians, so the largest individuals are dramatically stronger than medium-sized ones.",
    ],
    faq: [
      {
        question: "Is it true that a crocodile has the strongest bite of any animal?",
        answer:
          "Among directly measured bites, yes. The ~16,000-newton recording from a large saltwater crocodile is the highest bite force any study has recorded from a living animal. Shark and orca figures that are often quoted as higher come from computer models, not measurements, and every figure for extinct animals like T. rex is an estimate.",
      },
      {
        question: "Why can a crocodile's jaws be held shut so easily?",
        answer:
          "Because the muscles that close the jaws are enormous while the muscles that open them are small — the jaw is a one-way system. That is why a captured crocodile's jaws are held shut with modest amounts of tape. The fact only applies to a restrained animal; it says nothing about handling a free crocodile.",
      },
      {
        question: "What is the strongest bite in history if estimates count?",
        answer:
          "Estimates for Tyrannosaurus rex run from roughly 35,000 to 57,000 newtons depending on the model, and some reconstructions of megatooth sharks run higher still. Those are careful model-based estimates, not measurements; among animals actually measured, the crocodilian record stands alone.",
      },
      {
        question: "How does a crocodile kill if it cannot slice?",
        answer:
          "It holds and it torques. The teeth grip rather than cut, so the animal clamps onto a limb or the muzzle and rotates its whole body — the death roll — twisting a section free or drowning prey that is still fighting. The bite's job is to anchor that body rotation.",
      },
    ],
    markdown: `The strongest bite ever measured on a living animal belongs to a crocodile. That sentence reads like the kind of claim wildlife writing drowns in — but this one has an advantage most such records lack. It was not estimated from skull dimensions or borrowed from a computer model. It was recorded directly, on a live animal, by an instrument designed for exactly that job.

And the figure on the recording, in the region of 16,000 newtons (about 3,700 lbf), is the largest bite force any research team has measured from any living animal. Here is how they caught it, and what the number does and does not tell you.

## A number you can stand on {#measured}

In 2012, a team led by Gregory Erickson of Florida State University published a study in PLOS ONE built on 83 individual crocodilians from 15 of the world's 23 living species. The sessions took place at the St. Augustine Alligator Farm Zoological Park in Florida.

The instrument the researchers used was a custom bite-force transducer: a sensor mounted between two bite plates, presented to each animal so that it gripped and pressed of its own accord. Because the crocodile's own jaw muscles loaded the sensor, the output was a direct record of the force generated — no skull-proportions model, no extrapolation from muscle scars, no conversion tables in between.

The largest single recording came from a large male saltwater crocodile, an animal measuring just over four and a half metres. Its bite came in at roughly 16,000 newtons — the equivalent of a tonne and a half of weight clamped between the teeth, about 3,700 lbf. That is the highest bite force ever directly measured in any living animal.

Read the figure as a range, though. This is one very large individual's strongest recorded bite, not a species average. The same instrument logged large Nile crocodiles in the several-thousand-newton range and large American alligators pushing toward 10,000 newtons. The honest takeaway is not a single magic number; it is the region — crocodilians sit at the top of every directly measured list.

## Built to close, not to open {#asymmetry}

What makes the jaws so fearsome in one direction and so feeble in the other is the way the muscles are arranged.

The muscles that slam the jaws shut — the adductor and pterygoid groups — crowd the rear of the skull in broad sheets running from the region of the eyes to the back of the head. They are enormous. The skull shape multiplies their effect: the jaw joint sits at the rear, the teeth well forward, and a wide, rigid skull keeps the whole structure from flexing while force concentrates at the tooth row.

The muscles that open the jaws again are, by comparison, small. A crocodilian's jaw opener is a modest strap of muscle behind the joint. The result is the asymmetry every handling video shows: a captured crocodile's jaws can be held shut with a surprisingly modest amount of tape — jaws that took thousands of newtons to open against. And a serious caveat follows the fact wherever it is printed: it applies to a restrained animal, and seizing the mouth of a free crocodile is not a technique anyone should attempt.

Bite force also grows faster than body size in crocodilians — the 2012 analysis found steeper force scaling than in mammals. Force in mammals rises roughly in step with bulk; in crocodilians it accelerates, which is precisely why the biggest individuals produce such extreme readings.

## Teeth that hold, then torque {#death-roll}

A crocodilian's teeth would be the wrong tools for cutting. They are conical, un-serrated and blunt-tipped, built to grip and to survive the stress of a large, violent animal pulling in the opposite direction.

The 2012 study went further and computed tooth pressure — the bite force delivered through each tooth — and here the adaptive signature shows. Species that take hard-shelled or violently struggling prey, the alligators and the big crocodiles above all, generated far higher pressures than slender-snouted specialists; the gharial, a fish-eater, delivered the weakest bites in the entire sample.

The point of those teeth is not to slice. It is to anchor the second stage: the death roll. A crocodile cannot chew, and cannot bite a piece free the way a big cat can. So it grips a limb or the muzzle and rotates its entire body on its own axis, twisting a section free or drowning and disorienting prey that is still fighting. The bite's job in a hunt is not to cut but to hold with a force the prey cannot break while body weight does the tearing — the same grip-and-roll mechanics that play out at the Mara River crossings where Nile crocodiles gather ({{link:nile-croc-behaviour|described in the Nile crocodile piece}}), and the same tool assumed to be still more devastating in giants of Lolong's class, animals larger than anything in the measured sample ({{link:lolong-crocodile|Lolong's story}}).

## Against the famous bites {#comparisons}

Bite-force numbers circulate the way celebrity records do, and they deserve the same scepticism. Here is the measured landscape.

Human molar bites sit in the high hundreds of newtons. Measured mammal bites among the big carnivores — where teams have managed instruments rather than models — run into the low thousands, with lion and hyena figures mostly estimated in the 2,000-to-5,000-newton zone. The figure you will hear quoted for great white sharks, in the neighbourhood of 18,000 newtons, is not a measurement: it comes from a computer model of jaw mechanics and is an estimate. Orca figures, higher still, are modelled rather than measured.

Then there are the species no instrument has touched. Estimates for Tyrannosaurus rex, based on jaw models and muscle reconstructions, run from roughly 35,000 to 57,000 newtons depending on the study; megalodon reconstructions run higher again, into the tens of thousands. Every one of those is a well-argued estimate and remains an estimate: a model, not a measurement. The one directly measured record behind them all belongs to a crocodilian.

It is also worth contrasting the weapon with the other famous lizard bite. A Komodo dragon's bite is not a crushing tool at all — it is a slashing wound that an arsenal of venom compounds keeps bleeding, a different evolutionary answer to the same problem ({{link:komodo-dragon-venom|a bite designed to cut rather than crush}}).

## What the number does not mean {#caveats}

Peak bite force is a laboratory figure, and its limits deserve plain statement.

The animals were captive, in a managed park, trained to bite an instrument. They were not killing anything, and a wild bite aimed at struggling prey is a different event. The 16,000-newton reading is one very large individual's best effort — an outlier record, not an average. And the maximum is a closed-jaw squeeze; a crocodile does not routinely apply peak force, and in hunting its bite is chiefly a holding force deployed while the body rolls and the prey drowns. Bone-crushing is real work for the largest crocodilians, but the jaws are fundamentally a restraint system with crushing capacity attached.

Finally, the measured sample stopped short of the giants. Saltwater crocodiles a metre or more beyond the study's largest animals exist, and none was ever wired to a transducer. Extrapolating the force-scaling line suggests such individuals bite considerably harder still — which, in exactly the pattern this article has been setting out, is an estimate. Not a measurement.

## Why the record matters {#meaning}

Put the number in its proper place and it becomes more interesting, not less.

A crocodile is an ambush predator. It does not chase. It waits, then converts a single moment of contact into immobilised prey. That strategy is written in the machinery above: a jaw that locks shut by the tonne of force, teeth built to hold whatever pulls against them, and a body that does the tearing afterwards. The species that owns the record, the saltwater crocodile, is also the one that rides ocean currents between islands — a patient animal in every sense of the word ({{link:saltwater-croc-vs-shark|how saltwater crocodiles cross the sea}}).

So the strongest bite ever measured does not belong to the fastest, the largest or the most aggressive animal. It belongs to the most patient one. In one line of reptiles, patience was engineered into a weapon — and a force sensor, once, put a number on it.
`,
  },

  ar: {
    title: "أقوى عضة قيست على الإطلاق تعود إلى تمساح",
    slug: "croc-bite-force",
    imageAlt: "رأس تمساح مياه مالحة في صورة جانبية والفك مفتوح تظهر الأسنان المخروطية",
    excerpt:
      "أقوى عضة قيست مباشرةً ليست عضة قرش ولا وليد نموذج: عضة تمساح مياه مالحة بلغت رتبة 16,000 نيوتن على حساس مخصص. داخل الفك أحادي الاتجاه والدحرجة القاتلة، وكيف يقارن السجل بكل عضة مشهورة سمعت بها.",
    seoTitle: "أقوى عضة قيست على الإطلاق تعود إلى تمساح: الأرقام",
    seoDescription:
      "قياس مباشر لا نموذج: عضة قياسها نحو 16,000 نيوتن تجعل التمساحيات أقوى العاضّات على الإطلاق. كيف التقطت دراسة 2012 الرقم، ولماذا يطبّق فك التمساح بقوة ويفتح بوهن.",
    ogTitle: "أقوى عضة قيست على الإطلاق تعود إلى تمساح",
    ogDescription: "16,000 نيوتن قيست على حيوان حي — والفكان نظام أحادي الاتجاه.",
    keywords: ["قوة عضة التمساح", "عضة تمساح المياه المالحة", "عضلات فك التمساح", "الدحرجة القاتلة", "أقوى عضة قيست", "تقديرات قوة عضة الديناصورات"],
    keyTakeaways: [
      "قياس مباشر لا نمذجة: سجلت دراسة في عام 2012 قوة العضة عبر 15 نوعًا من التمساحيات بأداة تحويل قوة مصنوعة خصيصًا.",
      "أكبر تسجيل — لذكر ضخم من تمساح المياه المالحة — بلغ رتبة 16,000 نيوتن، وهو أقوى قياس مباشر لعضة من أي حيوان حي.",
      "فكوك التمساحيات تطبق بقوة هائلة وتفتح بقوة ضئيلة: عضلات إطباق ضخمة وعضلات فتح صغيرة، ولهذا يمسك الشريط اللاصق فكي التمساح المأسور.",
      "أسنان التمساحيات تمسك ولا تقطع؛ وتعتمد الدحرجة القاتلة على العضة بوصفها مرساة يدور حولها الجسد لتمزيق قطعة.",
      "أشهر أرقام قوة العضة — عند القرش الأبيض والحوت القاتل وتي ركس — تقديرات نمذجية لا قياسات، وينبغي قراءتها كذلك.",
      "تنمو قوة العضة عند التمساحيات أسرع من نمو الجسد، لذا تكون الأفراد الأضخم أقوى بكثير من المتوسطة.",
    ],
    faq: [
      {
        question: "هل صحيح أن عضة التمساح هي الأقوى بين جميع الحيوانات؟",
        answer:
          "نعم بين العضات المقاسة مباشرةً. فالتسجيل الذي بلغ نحو 16,000 نيوتن من ذكر ضخم من تمساح المياه المالحة هو أعلى قوة عضة سجلتها أي دراسة من حيوان حي. أما أرقام القروش والحيتان القاتلة الأعلى التي قد تُستشهد بها فوليدة نماذج حاسوبية لا قياسات، وكل رقم للمنقرضات كتي ركس تقدير.",
      },
      {
        question: "لماذا يمكن الإمساك بفكي التمساح بسهولة؟",
        answer:
          "لأن عضلات الإطباق هائلة بينما عضلات الفتح صغيرة — فالفك نظام أحادي الاتجاه. ولهذا تُمسك فكوك التمساح المأسور بشريط لاصق متواضع. لكن الحقيقة تنطبق على حيوان مقيد فقط، وهي لا تعني شيئًا بشأن التعامل مع تمساح حر.",
      },
      {
        question: "ما أقوى عضة في التاريخ إن اعتُبرت التقديرات؟",
        answer:
          "تقديرات تي ركس تتراوح بين نحو 35,000 و57,000 نيوتن بحسب النموذج، وبعض إعادة بناء أسماك القرش المسننة هائلة الأسنان ترتفع أكثر. وتلك تقديرات نموذجية مدققة، لا قياسات؛ فبين الحيوانات المقيسة فعلًا يظل سجل التمساحيات وحيدًا.",
      },
      {
        question: "كيف يقتل التمساح إذا لم يستطع القطع؟",
        answer:
          "يمسك ويلوي. فالأسنان تمسك ولا تقطع، فيطبّق على طرف أو خطم ثم يدير جسمه كله — الدحرجة القاتلة — ملوّيًا قطعة حرة أو مغرقًا فريسة ما زالت تقاوم. وعمل العضة هو تثبيت مرساة ذلك الدوران.",
      },
    ],
    markdown: `إن إطلاق لقب «أقوى عضة قيست على الإطلاق» على تمساح يبدو من ذلك الصنف من العناوين التي تغرق فيها الكتابة عن الحياة البرية، غير أن لهذا الرقم ما ينقص أكثر الأرقام الشهيرة في هذا الباب: لم يُستنسخ من قياسات للجماجم ولا استُعير من نموذج، بل سُجل قياسًا مباشرًا على حيوان حي، بأداة صُنعت لهذا الغرض بالذات.

والرقم المسجل — من رتبة 16,000 نيوتن تقريبًا، أي نحو 3,700 رطل من القوة — هو أكبر قوة عضة قاسها أي فريق بحث على أي حيوان حي على الإطلاق. وفيما يلي كيف التُقط هذا الرقم، وما يعنيه وما لا يعنيه.

## رقم يمكن أن تقف عليه {#measured}

في عام 2012 نشر فريق بقيادة غريغوري إريكسون من جامعة فلوريدا الحكومية دراسة في دورية PLOS ONE بُنيت على 83 فردًا من التمساحيات تنتمي إلى 15 نوعًا من أصل 23 نوعًا حيًا. وجرت جلسات القياس في متنزه سانت أوغسطين للتماسيح في فلوريدا.

وكانت الأداة محول قوة مصنوعًا خصيصًا: حساس مركب بين صفيحتين للعض، يُقدَّم إلى كل حيوان فيطبّق فكيه عليه طوعًا. ولأن عضلات الفك عند التمساح نفسها هي التي تضغط على الحساس، كان الناتج تسجيلًا مباشرًا للقوة المولدة — لا نموذجًا يستنبط من أبعاد الجمجمة، ولا استيفاءً من ندوب العضلات، ولا جداول تحويل في المنتصف.

وجاء أكبر تسجيل منفرد من ذكر ضخم من تمساح المياه المالحة، يجاوز طوله أربعة أمتار ونصفًا بقليل. فبلغت عضته نحو 16,000 نيوتن — أي ما يعادل وزنًا يزيد على طن ونصف مطبقًا بين الفكين، نحو 3,700 رطل. وهو أعلى سجل مباشر لعضة في أي حيوان حي على الإطلاق.

وينبغي قراءة الرقم بوصفه مدى لا نقطة. فالقيمة عضة أقوى فرد ضخم، لا متوسط لنوع بأكمله. وسجلت الأداة عينها تماسيح نيلية كبيرة في نطاق بضعة آلاف من النيوتنات، وقاطورات أمريكية كبيرة تزحف نحو عشرة آلاف. فالخلاصة الأمينة ليست رقمًا سحريًا واحدًا بل منطقة: التمساحيات تحتل قمة كل قائمة قائمة على قياس مباشر.

## صُمم للانطباق لا للانفتاح {#asymmetry}

ما يجعل الفكين بهذه القوة في اتجاه وتلك الوهنة في الاتجاه المعاكس هو ترتيب العضلات.

فالعضلات التي تطبق الفكين إطباقًا — مجموعة المقربة والجناحية — تحتشد في مؤخرة الجمجمة في صفائح عريضة تمتد من منطقة العين إلى خلف الرأس. وهي هائلة. وشكل الجمجمة يضاعف أثرها: مفصل الفك في الخلف، والأسنان في الأمام، وجمجمة عريضة جامدة تمنع الالتواء بينما تتركز القوة في صف الأسنان.

أما العضلات التي تعيد فتح الفكين فصغيرة بحسب المقارنة. فخافضة فك التمساح حزمة عضلية متواضعة خلف المفصل. والنتيجة ذلك التفاوت الذي تظهره كل مقاطع التعامل مع التماسيح: فكوك حيوان مأسور تُقيَّد بشريط لاصق متواضع — فكوك كانت تتطلب آلاف النيوتنات لمقاومة انطباقها. وتأتي التحذيرة الجادة مع الحقيقة في كل موضع تُذكر فيه: هي تنطبق على حيوان سبق تقييده، ومسك فم تمساح حر باليد ليس تقنية يمكن أن يراهن عليها أحد.

وتنمو قوة العضة عند التمساحيات أسرع من نمو الجسد؛ فقد وجد تحليل عام 2012 أن القوة تنمو عند التمساحيات بميل أشد مما عند الثدييات. فعند الثدييات تتقدم القوة تقريبًا بنفس خطوة الكتلة؛ أما عند التمساحيات فتتسارع، وهذا بالضبط سبب بلوغ الأفراد الأضخم أرقامًا متطرفة.

## أسنان تمسك ثم تلوي {#death-roll}

أسنان التمساحيات هي الأدوات الخطأ إذا كان المقصود هو القطع. فهي مخروطية غير مسننة، بليدة الأطراف، مبنية للإمساك ولتحمل إجهاد كائن كبير عنيف يجذبها في الاتجاه المعاكس.

ومضى بحث عام 2012 خطوة أبعد فحسب ضغط السن — أي قوة العضة الممررة عبر كل سن — وهنا تظهر البصمة التكيفية. فالأنواع التي تفترس فريسة قاسية القشرة أو بالغة المقاومة، القاطورات والتماسيح الكبيرة في الطليعة، تولّد ضغوطًا أعلى بكثير من المتخصصات ضيقة الخطم؛ فالجافيال آكل السمك سجل أضعف العضات في العينة كلها.

فليست مهمة تلك الأسنان أن تقطع، بل أن تكون مرساة للمرحلة الثانية: الدحرجة القاتلة. فالتمساح لا يمضغ ولا يستطيع أن يقتطع قطعة كما تفعل السنوريات الكبيرة، فيمسك بطرف أو بالخطم ثم يدير جسمه كله حول محوره، ملويًا قطعة حرة أو مغرقًا فريسة ما زالت تقاوم. وعمل العضة في الصيد ليس القطع بل الإمساك بقوة تعجز الفريسة عن فكها بينما يؤدي ثقل الجسد التمزيق — الآلية نفسها التي تتجلى في عبور نهر المارا حيث تتهيأ التماسيح النيلية ({{link:nile-croc-behaviour|كما يُروى في سلوك تمساح النيل}})، والأداة نفسها التي من المتوقع أن تكون أفتك عند عمالقة من طينة لولونغ، وهي أكبر حجمًا من كل ما في عينة القياس ({{link:lolong-crocodile|قصة لولونغ}}).

## بالمقارنة مع العضات المشهورة {#comparisons}

تتردد أرقام قوة العضة في الإعلام البيئي كما تتردد أخبار المشاهير، وهي تستحق الدرجة نفسها من الشك. وإليك شكل المشهد المقيس فعلًا.

فعضات الأضراس عند الإنسان تحتل نطاق المئات الوسطى من النيوتنات. وأقوى ما قيس من عضات الثدييات المفترسة الكبيرة — حيث تمكنت الفرق من تركيب أجهزة لا نماذج — يصل إلى بضعة آلاف، على أن أرقام الأسود والضباع تقديرات في نطاق ألفين إلى خمسة آلاف نيوتن غالبًا. وأما رقم القرش الأبيض الذي قد تراه يُستشهد به، في جوار 18,000 نيوتن، فليس قياسًا؛ إنه وليد نموذج حاسوبي لآليات الفك، أي تقدير. وأرقام الحوت القاتل، الأعلى نسبيًا، نماذج هي الأخرى لا قياسات.

ثم هناك الأنواع التي لم يلمسها جهاز قط. فتقديرات تي ركس، المبنية على نماذج فكية وإعادة بناء للعضلات، تتراوح بين نحو 35,000 و57,000 نيوتن بحسب الدراسة؛ وإعادة بناء الميغالودون تصعد أبعد، إلى عشرات آلاف. وكل أولئك تقديرات رصينة تبقى تقديرات: نماذج لا قياسات. والسجل الوحيد المقيس الماثل خلفها جميعًا يعود إلى التمساحيات.

ويجدر أيضًا مقابلة السلاح بعضة الزواحف الشهيرة الأخرى. فعضة تنين كومودو ليست أداة سحق إطلاقًا؛ إنها جرح تقطيع تظل مركبات سمومه تنزفه دماً، أي إجابة تطورية مختلفة للمشكلة نفسها ({{link:komodo-dragon-venom|عضة صُممت للقطع لا للسحق}}).

## ما لا يعنيه الرقم {#caveats}

قوة العضة القصوى رقم مخبري، وحدوده تستحق قولًا واضحًا.

فالحيوانات كانت أسيرة في متنزه مدار، مدرَّبة على عض أداة. لم تكن تقتل شيئًا، والعضة البرية الموجهة إلى فريسة تتنازع حدث من نوع آخر. وقيمة 16,000 نيوتن جهد أفضل فرد ضخم — سجل خارج عن المألوف لا متوسط. والقيمة القصوى قبضة مقفلة؛ فالتمساح لا يطبّق القوة القصوى في العادة، وعضته في الصيد قوة إمساك بالأساس تُبذل بينما يدور الجسد وتغرق الفريسة. وتكسير العظام عمل حقيقي لأضخم التمساحيات، لكن الفكين في جوهرهما نظام تقييد أُلحقت به قدرة سحق.

وأخيرًا، توقفت عينة القياس دون العمالقة. فهناك تماسيح مياه مالحة أطول بمتر أو أكثر من أضخم حيوانات الدراسة، ولم يُحمَّل أي منها يومًا محول قوة. واستيفاء خط نمو القوة يوحي بأن أفرادًا مثلها تعض بقوة أكبر بكثير — وهو، على النمط الذي أقامت عليه هذه المقالة كلامها، تقدير لا قياس.

## لماذا يهم الرقم أصلًا {#meaning}

ضع الرقم في موضعه الصحيح يصبح أكثر إثارةً لا أقل.

فالتمساح مفترس كمين لا يطارد؛ ينتظر، ثم يحوّل لحظة تلامس واحدة إلى فريسة مشلولة. وتلك الاستراتيجية بأسرها مكتوبة في الآلة الموصوفة أعلاه: فك ينطبق بقوة تزن أطنانًا، وأسنان مبنية على إمساك كل ما يجذبها للخلف، وجسد يؤدي التمزيق فيما بعد. والنوع صاحب السجل، تمساح المياه المالحة، هو نفسه الذي يعبر الفجوات البحرية ركوبًا للتيارات بين الجزر — حيوان صبور بكل معنى الكلمة ({{link:saltwater-croc-vs-shark|كيف تعبر تماسيح المياه المالحة البحر}}).

فأقوى عضة قيست لا تعود إلى الأسرع ولا إلى الأضخم ولا إلى الأكثر عدوانية، بل إلى الأكثر صبرًا. ففي سلالة من الزواحف، صُيّرت الانتظار سلاحًا — وأحد حساسات القوة، مرة واحدة، وضع عليها رقمًا.
`,
  },
};