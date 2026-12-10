/**
 * Brood parasitism: the common cuckoo, egg mimicry, and the host's arms race.
 *
 * SOURCING NOTE: strong. The systematic field experiments are Davies & Brooke's
 * painted model-egg work in British host nests (hosts eject eggs that differ
 * from their own, rejection rising with difference) and the experimental
 * demonstrations of the chick's eviction reflex. The gens system and its
 * female-line (W-chromosome) inheritance are documented, as is the parallel
 * great-spotted-cuckoo/magpie system in Spain. Where evolutionary story-telling
 * risks running ahead of the evidence it is hedged in the text.
 */

export default {
  key: "cuckoo-parasitism",
  publishedAt: "2026-03-29",
  category: "behaviour",
  tags: ["birds", "migration", "field-research", "history"],
  imageQueries: [
    "common cuckoo Cuculus canorus",
    "cuckoo egg reed warbler nest",
    "cuckoo chick reed warbler",
  ],

  sources: [
    { title: "Davies, N.B. & Brooke, M. de L. — 'Cuckoos versus reed warblers: adaptations and counteradaptations in the common cuckoo', Animal Behaviour", publisher: "Academic Press / Elsevier", note: "The painted model-egg field experiments in British host nests showing rejection rises with how much the foreign egg differs from the host's own." },
    { title: "Davies, N.B. (2000) — Cuckoos, Cowbirds and Other Cheats", publisher: "T & A D Poyser / Academic Press", note: "Academic monograph on brood parasitism, including the arms-race framework, host discrimination and the gentes." },
    { title: "Davies, N.B. (2015) — Cuckoo: Cheating by Nature", publisher: "Bloomsbury", note: "Davies' accessible account of the reed-bed fieldwork, the model-egg experiments and the chick's eviction behaviour." },
    { title: "Wyllie, I. (1981) — The Cuckoo", publisher: "Batsford", note: "Foundational monograph documenting laying behaviour, egg removal and the eviction of host eggs and young by the newly hatched chick." },
    { title: "Soler, M. & Soler, J.J. — brood-parasitism studies of the great spotted cuckoo and magpie in southern Spain", publisher: "Estación Experimental de Zonas Áridas (CSIC)", note: "The independent Spanish arms-race system: egg mimicry answered by magpie rejection, giving a second, separately evolved example." },
  ],

  en: {
    title: "The Cuckoo's Con: An Arms Race Written in Eggshells",
    slug: "cuckoo-parasitism",
    imageAlt: "A common cuckoo, Cuculus canorus, perched on a branch against a bright sky",
    excerpt:
      "Some birds outsource every part of parenting. A cuckoo's egg mimics the host's, the host learns to spot the fake, and the chick that evicts everything on its first days runs on a touch-triggered reflex — an arms race with no thinking animal at either end.",
    seoTitle: "Cuckoo Brood Parasitism: The Arms Race in Eggshells",
    seoDescription:
      "The common cuckoo outsources its parenting. How egg mimicry, host rejection, and Davies & Brooke's experiments reveal a running evolutionary arms race.",
    ogTitle: "Cuckoos Don't Build Nests. They Don't Need To.",
    ogDescription:
      "Eggshells as a battleground: mimicry, recognition, and a chick that throws everything out on day one.",
    keywords: ["common cuckoo brood parasitism", "cuckoo egg mimicry", "cuckoo gentes", "host rejection cuckoo eggs", "cuckoo chick eviction behaviour", "Davies Brooke reed warbler experiments"],
    keyTakeaways: [
      "The common cuckoo is an obligate brood parasite: it builds no nest and lays a single egg in a host's nest, usually removing one of the host's eggs to keep the clutch count plausible.",
      "Female cuckoos are host specialists. Lines known as gentes lay eggs matched to one host species, a specialism inherited down the female line on the W sex chromosome.",
      "Davies and Brooke's model-egg experiments are the empirical core of the arms-race story: reed warblers reject eggs that differ from their own, and rejection rises with difference.",
      "The newly hatched chick evicts host eggs and chicks by heaving them over the nest rim on its back — experiments show the motion is a touch-triggered reflex, not a plan.",
      "Hosts that accept the parasite are explained by evolutionary lag or by error management: an attempted rejection risks breaking one of your own eggs.",
      "The arms race has no endpoint: each side's adaptation raises the pressure on the other, and the systems studied sit in a running equilibrium.",
    ],
    faq: [
      {
        question: "Do cuckoos ever raise their own chicks?",
        answer:
          "No. The common cuckoo is an obligate brood parasite: females lay entirely in the nests of other species. A chick is raised by foster parents and never meets its genetic mother or father, which is exactly why everything it does is inherited instinct rather than learned behaviour.",
      },
      {
        question: "Why don't hosts always reject cuckoo eggs?",
        answer:
          "Because rejection is risky. A mistaken attempt can break one of your own eggs or drive you to desert a healthy clutch, so hosts weigh the cost. Some species, dunnocks for example, accept even obvious fakes — usually explained as evolutionary lag, or as acceptance being the cheaper error to make.",
      },
      {
        question: "How does the chick lift an egg out of the nest?",
        answer:
          "It works each remaining egg or chick into a hollow on its back, then gives a single upward heave that rolls the object over the nest rim. Experiments show the heave is released by touch: stroke the sensitive area on a newly hatched cuckoo's back and it performs the full motion even when there is nothing to push.",
      },
      {
        question: "Are all brood parasites alike?",
        answer:
          "No. The common cuckoo's chick evicts everything else in the nest, while the great spotted cuckoo's chick is raised alongside the host's own young. A honeyguide chick kills host chicks with sharp bill hooks, and most New World cowbirds rely on host inexperience with parasitic eggs rather than on mimicry. Same trade, very different tools.",
      },
    ],
    markdown: `The common cuckoo (Cuculus canorus) is the great exception among birds: it builds no nest, incubates nothing and feeds no chick. Instead it lays a single egg in another bird's nest — a nest it may have watched for days — and leaves. The foster parents do everything else. What keeps this from being a mere curiosity is what the hosts do about it. They have evolved to recognise foreign eggs and reject them; the cuckoo has evolved to defeat those defences. The result is one of the best-documented evolutionary arms races in biology, fought in a material currency no one can fake for long: the eggshell.

## The nest it never sees {#never-nesting}

For a female cuckoo, reproduction is surveillance and timing rather than building. She spends the early summer learning the territory: where the reed warblers nest, when they leave the clutch unattended, and for how long. The crime itself is quick — she drops into the nest, lays, and is gone in seconds, usually while the owner is absent.

She usually removes one of the host's own eggs first, eating it or carrying it away. The trick is a kind of inventory forgery. The returning warbler counts her eggs against the set she left; a clutch that has gained an extra egg reads as wrong, and a host that suspects a swap is likelier to desert. Remove one, lay one, and the ledger balances.

Her egg is small for a bird of her bulk — sized to sit plausibly among the host's — and its shell is measurably thicker than the eggs it imitates. That thickness is a physical counter-move: harder for an incubating bird to crack or probe, and tougher through the rough business of being rolled and inspected by a warbler's bill.

And it hatches fast. A cuckoo egg hatches after about eleven or twelve days, often a day or so ahead of the host's own, so the chick's programme begins before the competition has even emerged. The whole apparatus runs between the cuckoo's spring arrival in Europe and its departure for Africa below the Sahara each autumn.

## An egg that passes inspection {#egg-mimicry}

A cuckoo egg sitting in a reed warbler's nest is a specialist's forgery: ground colour, spotting and blotches arranged the way a warbler arranges them. But the same female would be exposed the moment she tried a pipit's nest, because different hosts lay different eggs — and different cuckoo females are not generalists with a single design. They are specialists with several.

These host-specific lines are the gentes. A reed-warbler gens, a pipit gens, a wagtail gens: each female spends her reproductive life parasitising one host species and produces eggs matched to that species alone. Specialism is not a choice; it is the only way in. A host whose eyes are tuned to its own egg pattern accepts a passable copy and destroys a poor one, so the "best egg" does not exist in nature. There is only the best egg for this host, in this reed bed, this season.

The inheritance is the elegant part. In birds the female is the sex that carries the different sex chromosome, and a cuckoo's egg characteristics appear to travel on the W chromosome she passes to her daughters. A daughter inherits her mother's egg recipe and her host specialisation together, which is why a gens does not dissolve into a bland average. Males add almost nothing: they mate promiscuously across gentes and could hardly contribute an egg pattern to an egg they never lay.

## The host strikes back {#the-arms-race}

The empirical core of the arms-race story comes from a set of deliberately simple field experiments. In the 1980s Nick Davies and Michael Brooke placed model eggs — wooden, painted — into the nests of host species across Britain, and scored what happened next.

Reed warblers rejected eggs that did not match their own, either removing them from the nest or abandoning the nest altogether. The larger the difference, the more decisive the refusal; a near-perfect match was usually accepted. The hosts were not acting on a rule about "cuckooness"; they were comparing each egg against their own learned model of what an egg should look like.

The hosts split into two camps. Reed warblers and meadow pipits reject readily. Dunnocks accept almost anything, including obvious fakes. Two explanations are usually offered, and both have evidence. "Evolutionary lag": a host that only recently became a target — or that has long been spared — has not yet evolved discrimination. "Acceptance as error management": rejection is itself dangerous, because a mistaken rejection can break one of your own eggs or empty your nest on a false alarm, so for some species the safer default is to swallow the odd egg and hope.

That is the loop in its mechanical form: hosts sharpen discrimination, cuckoos refine mimicry, hosts notice finer detail, cuckoos match it. What the model-egg work shows is that the loop is measurable — rejection rates rise and fall with the quality of the match — rather than a story told in hindsight.

## The eviction specialist {#the-chick}

Blind, naked and barely a day old, the cuckoo chick begins its career by removing the competition. One by one it manoeuvres the remaining host eggs and any newly hatched chicks into the hollow of its back and, with a single practiced heave, lifts each over the rim of the nest. Within days the nest contains exactly one bird: itself.

The behaviour is not a strategy the chick thinks its way through. Experiments suggest it is a reflex released by touch: stroke the sensitive patch on a newly hatched cuckoo's back and it performs the full heaving sequence even when there is nothing to push. A fixed action pattern on a trigger and on a schedule. It does not understand what eggs are; it merely cannot help finishing a nest furnished with them.

Then comes begging. The chick's gape is enormous and its calls loud, and a cuckoo chick raised by reed warblers gives calls shaped like a whole brood of warbler chicks, extracting feedings at a rate the parents would reserve for several of their own. The con works by excess: the parasite looks like more of a family than the family it replaced.

Different parasite species use different tools for the same end. The honeyguide chick described in {{link:honeyguide-humans|our piece on another of Africa's brood parasites}} kills the host's young outright with sharp hooks on its bill rather than evicting them; the cuckoo's method is cleaner and utterly mechanical.

## What the host loses {#the-costs}

The cost to a parasitised host is not a nibble round the edges; it is the loss of the season's reproduction. A pair of reed warblers that accepts a cuckoo egg will pour weeks of feeding into a chick that is not theirs, at a rate higher than their own brood would demand, and will fledge essentially no young of their own that year.

Mobbing is the hosts' counter-currency. A reed warbler that spots the female before she lays and drives her off has protected that clutch. Cuckoos respond in kind — they time their visits for the moments the nest is left unguarded — which is one reason the encounter so rarely looks like a confrontation.

Recognition itself is not free either. An attempted rejection can crack a host's own egg, and a false alarm can scuttle an entire clutch. These costs keep the arms race honest: a host does not reject at every opportunity, because rejection is a gamble with its own eggs as chips.

A second, independent example makes the point general. The great spotted cuckoo and its magpie hosts in southern Spain show the same dynamics — egg mimicry answered by egg rejection, then finer mimicry — evolved entirely separately from the common cuckoo's European arms race. Two systems, one set of rules, assembled on different lines.

## A sparrowhawk in the garden {#the-disguise}

There is a further layer to the con. The adult female cuckoo carries a barred breast and grey plumage that recall a small bird of prey, and a long-standing hypothesis holds that the resemblance is protective — a host that glances up and reads "sparrowhawk" hesitates or flees, and hesitation is time to lay.

The evidence is genuinely interesting and genuinely unfinished. Hosts do treat cuckoo dummies with unusual caution, and they mob a true sparrowhawk more fiercely than they mob a cuckoo. Yet the mimicry is imperfect, which suggests either that perfection costs more than it pays, or that the resemblance pulls double duty — a reminder that in an arms race, the combatant is seldom a perfect likeness of anything.

## An arms race without an ending {#arms-race-lesson}

What the whole system demonstrates is coevolution as an experimentally testable phenomenon. Davies and Brooke's model eggs are direct manipulation: paint a prediction, put it in a nest, watch the host decide. The arms race here is a documented mechanism — recognition thresholds measured in fieldwork — not a metaphor.

It also shows how local adaptation is. The gens system is as strong evidence as ornithology has that a trait can be tuned to a single interaction partner rather than to an environment at large. There is no general-purpose cuckoo egg because there is no general-purpose host. Evolution solves the problem here, now, for this species — and only for this species.

And the race has no finish line. Neither side can "win" in any terminal sense; each adaptation raises the pressure on the other, and matched pairs sit in a running equilibrium in which shell thickness, egg pattern, rejection rate and recognition threshold all shift against each other without ever settling.

The last lesson is the wry one. Not one step in the con requires a clever animal. The eviction is a touch-triggered reflex; the mimicry was assembled by selection, not designed. A cuckoo never meets its mother, inherits nothing by example and learns nothing at all — the opposite of the socially-transmitted learning that runs through everything in {{link:alex-parrot|the famous parrot studies}} and of the manufactured tools described in {{link:crow-intelligence|our examination of crows}}. The most sophisticated fraud in the bird world runs entirely on inherited machinery, and that is precisely why it has been running for millions of years without a thinking animal behind it.
`,
  },

  ar: {
    title: "خداع الوقواق: سباق سلاح مكتوب في قشر البيض",
    slug: "cuckoo-parasitism",
    imageAlt: "وقواق شائع من نوع Cuculus canorus واقفًا على غصن وسط سماء صافية",
    excerpt:
      "بعض الطيور تفوّض كل شؤون الأبوة. بيضة الوقواق تحاكي بيضة المضيف، والمضيف يتعلم كشف المزيف، والفرخ الذي يُبعد كل شيء في أيامه الأولى يعمل بمنعكس يوقظه اللمس — سباقُ سلاحٍ لا حيوانَ مفكرٍ في أي من طرفيه.",
    seoTitle: "خداع الوقواق: سباق سلاح في قشر البيض",
    seoDescription:
      "كيف يفرّغ الوقواق الشائع مسؤولية الأبوة: تقليد البيض، وتعرف المضيف على البيضة الغريبة، وتجارب ديفيز وبروك، ومنعكس إبعاد الفرخ الفقيس.",
    ogTitle: "الوقواق لا يبني عشًا... ولا يحتاج إلى ذلك",
    ogDescription: "قشر البيض ساحة معركة: تقليدٌ، وإدراكٌ، وفرخٌ يقذف كل شيء خارج العش في يومه الأول.",
    keywords: ["الوقواق الشائع", "طفيليات الحضنة", "تقليد البيض عند الوقواق", "الأجناس عند الوقواق", "رفض المضيف بيض الوقواق", "إبعاد فراخ المضيف"],
    keyTakeaways: [
      "الوقواق الشائع طفيلي حضنة إلزامي: لا يبني عشًا، ويضع بيضة واحدة في عش مضيف، وينزع غالبًا بيضة من بيض المضيف ليُبقي عدد الحضنة معقولًا.",
      "إناث الوقواق متخصصات حسب المضيف. سلالات تُعرف بالأجناس تضع بيضًا مطابقًا لنوع مضيف واحد، تخصصٌ يُورث عبر الخط الأنثوي على الكروموسوم الجنسي W.",
      "تجارب ديفيز وبروك بالبيض النموذجي هي اللب التجريبي لقصة سباق السلاح: هازجات القصب ترفض البيض الذي يختلف عن بيضها، ويزداد الرفض بازدياد الفرق.",
      "الفرخ الفقيس للتو يُبعد بيض المضيف وفراخه بقذفها فوق حافة العش على ظهره — وتُظهر التجارب أن الحركة منعكسٌ يوقظه اللمس لا خطةٌ مدبرة.",
      "المضيف الذي يقبل الطفيلي يُفسَّر بالتخلف التطوري أو بإدارة الخطأ: فمحاولة الرفض تخاطر بكسر بيضة من بيض الطائر نفسه.",
      "لا نهاية لسباق السلاح: كل تكيُّف يرفع الضغط على الآخر، والمنظومات المدروسة تعيش في توازنٍ متحرك.",
    ],
    faq: [
      {
        question: "هل يربي الوقواق صغاره بنفسه قط؟",
        answer: "لا. فالوقواق الشائع طفيلي حضنة إلزامي: الإناث تضع كل بيضها في أعشاش أنواع أخرى. يربّي الوالدان المضيفان الفرخ ولا يلقى الفرخ أمه ولا أباه قط — ولهذا بالضبط كل ما يفعله غريزةٌ موروثة لا سلوكٌ مكتسب.",
      },
      {
        question: "لماذا لا يرفض المضيفون بيض الوقواق دائمًا؟",
        answer: "لأن الرفض محفوف بالمخاطر. فالمحاولة الخاطئة قد تكسر بيضة خاصة أو تدفع الطائرَ إلى هجر حضنة سليمة، فالمضيف يزن الكلفة. وبعض الأنواع، كالدونوك مثلًا، يقبل حتى البيض الغريب الواضح — وهو ما يُفسَّر غالبًا بالتخلف التطوري، أو بأن القبول هو الخطأ الأقل كلفة.",
      },
      {
        question: "كيف يُخرج الفرخ البيضةَ من العش؟",
        answer: "يدفع كل بيضة أو فرخٍ متبقٍ إلى تجويفٍ على ظهره، ثم يعطي دفعةً صاعدة واحدة تُدحرج البيضةَ فوق حافة العش. وتُظهر التجارب أن الدفعة تُطلق باللمس: امسح البقعة الحساسة على ظهر وقواقٍ فقيس للتو فيؤدي الحركة كاملة حتى حين لا يكون ثمة ما يُدفع.",
      },
      {
        question: "هل جميع طفيليات الحضنة متشابهة؟",
        answer: "لا. فرخ الوقواق الشائع يُبعد كل ما في العش، بينما يُربَّى فرخ الوقواق المرقط الكبير إلى جوار صغار المضيف. وفرخ دليل العسل يقتل فراخ المضيف بخطافات حادة في المنقار، ومعظم طيور البقر الأمريكية تعتمد على قلة خبرة المضيف بالبيض الطفيلي لا على التقليد. التجارة نفسها، وأدوات مختلفة جدًا.",
      },
    ],
    markdown: `الوقواق الشائع (Cuculus canorus) هو الاستثناء الأكبر بين الطيور: لا يبني عشًا، ولا يحتضن بيضة، ولا يُطعم فرخًا. بدل ذلك يضع بيضة واحدة في عش طائر آخر — عش ربما ظل يراقبه أيامًا — ثم يرحل. والمضيفون يقومون بكل ما تبقى. وما ينقذ هذا السلوك من كونه مجرد فضول هو استجابة المضيفين أنفسهم: فقد تطوّروا ليتعرّفوا على البيض الغريب ويرفضوه، وتطوّر الوقواق ليكسر تلك الدفاعات كلها. والنتيجة واحدة من أفضل سباقات السلاح موثوقيةً في علم الأحياء، تُخاض بعملة مادية يصعب تزويرها طويلًا: قشر البيض.

## العش الذي لن تراه {#never-nesting}

بالنسبة لأنثى الوقواق، التكاثر مراقبةٌ وتوقيتٌ لا بناء. تقضي أول الصيف تتعلم أرضَ المنطقة: أين تبني هازجات القصب أعشاشها، ومتى تترك الحضنة دون حراسة، وإلى متى. والجريمة نفسها سريعة: تهبط في العش، وتضع بيضتها، وترحل خلال ثوانٍ، عادةً بينما المضيف غائب.

وتنزع الأنثى عادةً بيضةً من بيض المضيف أولًا، فتأكلها أو تحملها بعيدًا. والحيلة نوع من تزوير الجرد. فالمضيف العائد يعدّ بيضه مقابل ما تركه؛ والحضنة التي اكتسبت بيضةً إضافية تبدو مختلفة، والمضيف الذي يشكّ في تبديلٍ أقرب إلى هجر العش. انزعي بيضةً وضعي بيضة، فيبقى الحساب متوازنًا.

وبيضتها صغيرٌ بالنسبة إلى طائرٍ بضخامتها — بحجمٍ يجعلها معقولةً بين بيض المضيف — وقشرتها أسمك بوضوح من قشرة البيض الذي تحاكيه. وتلك السماكة ضربةٌ مضادةٌ مادية: يصعب على الطائر المحتضن كسرُها أو تفحصها، وتتحمّل قسوة التدحرج والتفقد بمنقار هازجةٍ تفحص بيضها.

وتفقس سريعًا كذلك. يفقس بيض الوقواق بعد نحو أحد عشر أو اثني عشر يومًا، غالبًا قبل بيض المضيف بيومٍ أو نحو ذلك، فيبدأ برنامج الفرخ قبل أن تخرج المنافسة أصلًا. والآلة كلها تعمل بين وصول الوقواق إلى أوروبا في الربيع ورحيله إلى أفريقيا جنوب الصحراء في الخريف.

## بيضة تجتاز الفحص {#egg-mimicry}

بيضة الوقواق في عش هازجة القصب تزويرٌ متخصص: لون الخلفية والنقط والبقع، كلها مرتبة كما ترتبها الهازجة. لكن الأنثى نفسها ستنكشف فور محاولتها عشَّ أبي تمرة، لأن المضيفين المختلفين يضعون بيضًا مختلفًا — وإناث الوقواق المختلفة ليست عامّاتٍ بتصميم واحد، بل متخصصاتٌ بعدة تصاميم.

تلك السلالات الخاصة بكل مضيف هي «الأجناس». جنسٌ لهازجة القصب، وجنسٌ لأبي تمرة المروج، وجنسٌ للذعرة: كل أنثى تمضي حياتها التناسلية طفيليةً على نوع واحد وتنتج بيضًا مطابقًا له وحده. والتخصص ليس خيارًا؛ إنه الطريق الوحيد. فالمضيف الذي عيناه مضبوطتان على نمط بيضه يقبل النسخة المقبولة ويحطّم النسخة الرديئة، فلا توجد إذن «أفضل بيضة» في الطبيعة، بل فقط أفضل بيضةٍ لهذا المضيف، في غابة القصب هذه، في هذا الموسم.

والوراثة هي الجزء الأنيق. ففي الطيور الأنثى هي الجنس الذي يحمل الكروموسوم الجنسي المختلف، وخصائص بيضة الوقواق تبدو متوارثةً على الكروموسوم W الذي تنقله إلى بناتها. فترث البنت وصفةَ بيضة أمها وتخصصَها المضيفي معًا، ولهذا لا يذوب الجنس في متوسطٍ باهت. أما الذكور فلا يضيفون شيئًا تقريبًا: فهم يتزاوجون عبر الأجناس بلا قيد، ونادرًا ما كان لذكرٍ أن يسهم بنمط بيضةٍ في بيضةٍ هو لا يضعها أصلًا.

## المضيف يرد الضربة {#the-arms-race}

اللب التجريبي لقصة سباق السلاح يأتي من سلسلة تجارب ميدانية بسيطة عمدًا. ففي ثمانينيات القرن الماضي، وضع نيك ديفيز ومايكل بروك بيضًا نموذجيًا — خشبيًا مصبوغًا — في أعشاش أنواع مضيفة عبر بريطانيا، وسجّلوا ما حدث بعدها.

هازجات القصب رفضت البيض الذي لا يطابق بيضها، إما بإلقائه من العش وإما بهجر العش كله. وكان الرفض أشد حسمًا كلما كبر الفرق، أما التطابق شبه الكامل فكان يُقبل غالبًا. فالمضيفون لم يكونوا يعملون بقاعدة عن «وقواقية» البيضة، بل يقارنون كل بيضة بنموذجهم المكتسب لما ينبغي أن تبدو عليه البيضة.

وانقسم المضيفون إلى معسكرين. هازجات القصب وأبو تمرة المروج يرفضون بيسر. أما الدونوك فيقبل أي شيء تقريبًا، بما فيه البيض الغريب بوضوح. وتُقدَّم عادةً ملاحظتان، ولكلٍ منهما دليل. «التخلف التطوري»: مضيفٌ أصبح هدفًا مؤخرًا، أو طالته الفطنة، لم يطوّر بعدُ قدرةَ التمييز. و«القبول بوصفه تدبيرَ خطأ»: الرفض نفسه خطير، لأن رفضًا مخطئًا قد يكسر بيضتك الخاصة أو يفرغ عشك على إنذارٍ كاذب، فالأصل الأسلم لبعض الأنواع أن تبتلع البيضة الشاذة وتأمل بالأفضل.

تلك هي الحلقةُ في صورتها الميكانيكية: يحصّن المضيف تمييزَه، فيحسّن الوقواق تقليدَه، ويلتقط المضيف تفاصيل أدق، فيطابق الوقواق تفاصيل أدق. وما يثبته عمل البيض النموذجي أن الحلقة قابلة للقياس — معدلاتُ الرفض ترتفع وتنخفض مع جودة المطابقة — لا أنها قصةٌ تُروى بعد فوات الأوان.

## متخصص الإبعاد {#the-chick}

أعمى وعاريًا، وفي يومه الأول تقريبًا، يبدأ فرخ الوقواق مسيرته بإبعاد المنافسة. بيضةً بيضةً، يدفع فرخُ الوقواق فراخَ المضيف المتبقية وأي بيضٍ تبقى إلى التجويف على ظهره، ثم برفعةٍ واحدة متقنة يقذف بها كلًا فوق حافة العش. فلا تلبث أيامٌ حتى لا يعود في العش إلا طائرٌ واحد: هو.

والسلوك ليس استراتيجية يفكرها الفرخ. فالتجارب تشير إلى أنه منعكسٌ يوقظه اللمس: امسح البقعة الحساسة على ظهر وقواقٍ فقيس للتو، فيؤدي الفرخ تسلسلَ الرفع كاملًا حتى حين لا يكون ثمة ما يُرفع. نمطٌ حركي ثابت، ومفتاحٌ يضغط، وجدولٌ يوقّت. إنه لا يفهم ما البيضة؛ بل يعجز ببساطة عن ترك عشٍ مؤثثٍ بها دون أن يفرّغه.

ثم يأتي التسول. ففم الفرخ واسعٌ ونداءاته صاخبة، والفرخ الذي تربيه هازجات القصب يطلق نداءاتِ توَسُّلٍ مشكّلةً كأنها حضنةٌ كاملة من فراخ الهازجة، فيستخلص وجباتٍ بمعدلٍ كان الوالدان ليدّخرانه لعدة فراخ من نسلهما. والخداع الأوسع يعمل بالزيادة: الطفيلي يبدو أكثر عائلةً من العائلة التي حلّ مكانها.

وتستخدم أنواع الطفيليات المختلفة أدواتٍ مختلفة للغاية نفسها. فرخُ دليل العسل الموصوف في {{link:honeyguide-humans|مقالنا عن طفيلي حضنةٍ أفريقيٍ آخر}} يقتل صغار المضيف مباشرةً بخطافاتٍ حادةٍ في المنقار بدل إبعادهم؛ أما طريقة الوقواق فأنظف وأكثر آليةً تمامًا.

## ماذا يخسر المضيف {#the-costs}

كلفةُ التطفل على المضيف ليست قضمًا على الأطراف؛ إنها فقدانُ تكاثر الموسم كله. فزوجٌ من هازجات القصب يقبل بيضة الوقواق سينفق أسابيعَ في إطعام فرخٍ ليس منه، بمعدلٍ يفوق ما كانت حضنته ستطلبه، ولن يُفرخ أصلًا صغارًا من نسله ذلك العام.

والتجمهر للطرد هو العملة المضادة عند المضيفين. فهازجةٌ ترصد الأنثى قبل أن تضع وتطردها تحمي حضنتها. والوقواق يرد بالمثل — يوقّت زياراته للّحظات التي يُترك فيها العش بلا حراسة — وهو أحد الأسباب التي تجعل المواجهة نادرًا ما تبدو مواجهةً.

والتمييز نفسه ليس مجانيًا. فمحاولةُ رفضٍ قد تكسر بيضةَ الطائرِ الخاصة، والإنذار الكاذب قد يُسقط الحضنة كلها. وهذه الكلف هي ما يُبقي سباق السلاح صادقًا: فالمضيف لا يرفض في كل فرصة، لأن الرفض مقامرةٌ رهانُها بيضُه نفسه.

ومثالٌ ثانٍ مستقل يجعل الأمر عامًّا. فالوقواق المرقط الكبير ومضيفُه العقعق في جنوب إسبانيا يُظهران الديناميكا نفسها — تقليدٌ بيضيٌّ يقابله رفضُ البيض، ثم تقليدٌ أدق — وقد تطورت منفصلةً تمامًا عن سباق السلاح الأوروبي عند الوقواق الشائع. منظومتان، وقواعدُ واحدة، اكتملتا على خطين مختلفين.

## باشق في الحديقة {#the-disguise}

ثمة طبقة أخرى من الخداع. فأنثى الوقواق البالغة تحمل صدرًا مخططًا وريشًا رماديًا يذكّر بطائر جارحٍ صغير، وفكرةٌ قديمة تقول إن هذا الشبه وقائي: فالمضيف الذي يُلقي نظرةً فيقرأ «باشق» يتردد أو يفر، والتردد وقتُ وضع البيضة.

والدليل مثير للاهتمام فعلًا وغير محسوم. فالمضيفون يعاملون دمى الوقواق بحذرٍ غير معتاد، ويطاردون الباشق الحقيقي أشرسَ من مطاردتهم الوقواق. لكن التقليد ناقص، وهو ما يوحي إما بأن الكمال يكلف أكثر مما يدفع، وإما بأن الشبه يؤدي غرضين معًا — تذكيرٌ بأن مُلبس سباق السلاح نادرًا ما يكون صورةً مطابقةً لأي شيء.

## سباق سلاح بلا نهاية {#arms-race-lesson}

ما يثبته النظام كله أن التطورَ المشترك ظاهرةٌ قابلة للاختبار التجريبي. بيضُ ديفيز وبروك النموذجي تلاعبٌ مباشر: ارسم توقعًا، وضَعْه في عش، وشاهد قرار المضيف. فسباق السلاح هنا آليةٌ موثقة — عتباتُ إدراكٍ تُقاس في الميدان — لا استعارةً.

ويبيّن كذلك كم المحليةَ في التكيف. فنظام الأجناس أقوى دليلٍ في علم الطيور على أن صفةً يمكن ضبطها على شريكٍ تفاعلي واحد لا على بيئةٍ عامة. ليس ثمة بيضةُ وقواقٍ للأغراض العامة، لأن ليس ثمة مضيفٌ للأغراض العامة. فالتطور يحل المشكلة هنا، والآن، لهذا النوع — ولهذا النوع وحده.

ولا خطَّ نهاية للسباق. فليس لأي طرف أن «يفوز» فوزًا نهائيًا؛ كل تكيُّفٍ يرفع الضغط على الآخر، والزوجان المتلازمان يعيشان توازنًا متحركًا تتقاذف فيه سماكةُ القشرة ونمطُ البيضة ومعدلُ الرفض وعتبةُ الإدراك بعضُها بعضًا، دون أن يستقر شيء.

والدرس الأخير هو الطريف. فلا خطوة في الخداع تتطلب حيوانًا ذكيًا. الإبعاد منعكسٌ يوقظه اللمس، والتقليد جمّعه الانتقاء لا صممه مصممٌ. والوقواق لا يلقى أمه قط، ولا يرث شيئًا بالقدوة، ولا يتعلم شيئًا البتة — نقيضُ التعلّم المنقولِ اجتماعيًا الذي ترويه {{link:alex-parrot|دراسات الببغاء الشهيرة}}، ونقيضُ الأدوات المصنّعة الموصوفة في {{link:crow-intelligence|فحصنا لذكاء الغربان}}. وأذكى خداعٍ في عالم الطيور يعمل كله بآليةٍ موروثة، ولهذا بالضبط يعمل منذ ملايين السنين دون حيوانٍ مفكرٍ يقف خلفه.
`,
  },

};

// meta: EN 1756 words / AR 1332 words / 7 H2 sections / 3 links (honeyguide-humans, alex-parrot, crow-intelligence)