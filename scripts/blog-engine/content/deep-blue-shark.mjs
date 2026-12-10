/**
 * Deep Blue — the individual female great white filmed off Guadalupe Island and
 * later near Hawaii, and the question of how researchers actually measure a free-
 * swimming shark from video.
 *
 * SOURCING NOTE: Deep Blue's initial documentation by Mauricio Hoyos Padilla
 * (Pelagios Kakunja) and the 2014 Discovery Channel "Jaws Strikes Back" footage
 * form the primary visual record. Size estimates (roughly 6.1 m / 20 ft) come
 * from expert visual comparison against reference objects (cage, divers, boat)
 * in the 2013 Guadalupe footage; disputed smaller estimates (5.5–5.8 m) are
 * reported from independent review. The Guadalupe Island aggregation programme
 * run by the Marine Conservation Science Institute (Domeier & Nasby-Lucas,
 * 2007) established photo-ID-based long-term re-sighting. Domeier &
 * Nasby-Lucas (2013) documented the two-year migratory cycle of adult females
 * and the Guadalupe aggregation as a presumed mating site. The photogrammetry
 * discussion draws on Leurs et al. (2015) for surface laser photogrammetry on
 * C. carcharias, and May et al. (2019) for the accuracy of visual length
 * estimates compared with stereo-video measurements. All figures are hedged
 * ("estimated", "in the range of") to reflect the measurement uncertainty
 * inherent in estimating the size of a free-swimming animal from underwater
 * footage.
 */

export default {
  key: "deep-blue-shark",
  publishedAt: "2026-09-10",
  category: "marine",
  tags: ["shark", "predation"],
  imageQueries: [
    "great white shark",
    "great white shark underwater",
    "white shark guadalupe",
  ],

  sources: [
    {
      title:
        "Hoyos Padilla, M. — Pelagios Kakunja field documentation of Deep Blue (Guadalupe Island, 2013–2015)",
      publisher: "Pelagios Kakunja",
      note:
        "The primary visual record of Deep Blue: underwater footage captured off Guadalupe Island in 2013 during research for the Discovery Channel, released publicly in 2015. Basis for all widely quoted size estimates.",
    },
    {
      title:
        'Domeier, M.L. & Nasby-Lucas, N. (2007) — "Annual re-sightings of photographically identified white sharks (Carcharodon carcharias) at an eastern Pacific aggregation site (Guadalupe Island, Mexico)"',
      publisher: "Marine Biology",
      note:
        "Establishes Guadalupe Island as a major white shark aggregation site with high site fidelity, based on a long-term photo-identification programme - the foundation for tracking individual sharks including Deep Blue across years.",
    },
    {
      title:
        'Domeier, M.L. & Nasby-Lucas, N. (2013) — "Two-year migration of adult female white sharks (Carcharodon carcharias) reveals widely separated nursery areas and conservation concerns"',
      publisher: "Animal Biotelemetry",
      note:
        "Tracks adult females through a two-year cycle: offshore gestation, coastal pupping, and return to the Guadalupe aggregation. Establishes that adult females visit Guadalupe roughly every other year and that the site serves as a presumed mating ground.",
    },
    {
      title:
        'Leurs, G. et al. (2015) — "Risks and advantages of using surface laser photogrammetry on free-ranging marine organisms: a case study on white sharks"',
      publisher: "Journal of Fish Biology",
      note:
        "Validates paired-laser photogrammetry as a non-invasive measurement technique for C. carcharias, reporting accuracy within roughly 3 cm at 12 m - a reliable alternative for remote sizing without handling the animal.",
    },
    {
      title:
        'May, C., Meyer, L., Whitmarsh, S. & Huveneers, C. (2019) — "Eyes on the size: accuracy of visual length estimates of white sharks, Carcharodon carcharias"',
      publisher: "Royal Society Open Science",
      note:
        "Compares visual length estimates against stereo-video measurements. Scientists' visual estimates averaged within 23 cm of truth; crew and passengers were off by roughly 40-50 cm, showing that experience strongly drives accuracy.",
    },
    {
      title:
        "Domeier, M.L., Nasby-Lucas, N. & Sosa-Nishizaki, O. — satellite and acoustic tracking of white sharks in the eastern Pacific",
      publisher: "Marine Conservation Science Institute",
      note:
        "Documents the three-node migratory corridor (coastal aggregation, offshore open-ocean zone, and Hawaii) that great whites including Deep Blue traverse, providing context for her appearance near Oahu in 2019.",
    },
  ],

  en: {
    title: "Deep Blue: The Largest Great White Ever Filmed",
    slug: "deep-blue-shark",
    imageAlt:
      "A large female great white shark swimming slowly past a diving cage, sunlit Pacific water above",
    excerpt:
      "Deep Blue is a female great white estimated at roughly 6.1 metres and over two tonnes, first filmed near Guadalupe Island. The footage made her famous, but the estimate itself - and what 'largest ever' really means - deserves a closer look.",
    seoTitle: "Deep Blue Shark: Biggest Great White Filmed",
    seoDescription:
      "Deep Blue is a female great white filmed off Guadalupe Island and Hawaii, estimated at roughly six metres. How she was measured, and why the record needs hedging.",
    ogTitle: "Deep Blue - How You Measure a Shark That Won't Hold Still",
    ogDescription:
      "One of the largest great whites caught on camera: the documentary record of Deep Blue, the photogrammetry behind her estimated size, and what Guadalupe Island research reveals about large females.",
    keywords: [
      "Deep Blue great white shark",
      "largest great white shark filmed",
      "Guadalupe Island white shark",
      "shark size photogrammetry",
      "great white shark measurement",
    ],
    keyTakeaways: [
      "Deep Blue is a female great white first documented off Guadalupe Island, estimated at roughly 6.1 m (20 ft) and more than two tonnes, though some independent reviews suggest 5.5-5.8 m.",
      "Her size was estimated by comparing her body against known reference objects - divers, cage bars, the research boat - in video footage, not by direct measurement.",
      "Parallel-laser photogrammetry and stereo-video systems are now the more reliable remote methods, with accuracy within a few centimetres, but they require close proximity the 2013 footage lacked.",
      "Guadalupe Island hosts a long-term photo-identification programme showing high annual fidelity; adult females typically appear every other year, coinciding with a presumed mating aggregation.",
      "The 'largest ever' framing is media shorthand - no shark has been confirmed longer than 6.1 m with a tape measure, and all large-great-white records rest on estimates with meaningful uncertainty.",
      "Deep Blue's apparent girth in some footage suggests pregnancy, which would inflate weight estimates; body condition and reproductive state shift the numbers substantially.",
    ],
    faq: [
      {
        question: "How big is Deep Blue really?",
        answer:
          "The widely cited estimate is roughly 6.1 m (20 ft) and more than two tonnes, derived from expert visual comparison against reference objects in underwater video. Some independent reviewers place her closer to 5.5-5.8 m. Without a direct measurement, the figure remains an informed estimate with a meaningful margin.",
      },
      {
        question: "How do researchers measure a great white without catching it?",
        answer:
          "The most accurate remote method is parallel-laser photogrammetry: two calibrated laser beams a known distance apart are projected onto the shark's flank, providing a scale bar in the photograph. Stereo-video rigs and aerial drones are also used. Visual estimates by experienced scientists average within about 23 cm of stereo-video measurements, but crew and passengers are off by 40-50 cm on average.",
      },
      {
        question: "Why does Deep Blue keep appearing near Guadalupe Island?",
        answer:
          "Guadalupe Island is one of the most important white shark aggregation sites in the eastern Pacific. A long-term photo-identification programme has documented high site fidelity: individual sharks return seasonally. Adult females, like Deep Blue, tend to appear every other year rather than annually, consistent with a two-year reproductive cycle that uses the island as a mating ground.",
      },
      {
        question: "Is Deep Blue actually the largest great white ever?",
        answer:
          "She is one of the largest ever filmed, which is a narrower and more honest claim. Several historical specimens - including a 1988 female from the Gulf of St. Lawrence measured at 6.1 m - have been physically measured. Unconfirmed reports from Malta and Australia cite larger figures, but rely on photographic estimates with disputed methodology. 'Largest filmed' is defensible; 'largest ever' is not.",
      },
    ],
    markdown: `There is a moment in the 2013 Guadalupe Island footage where a great white shark glides past an open-top cage and a diver reaches out, almost casually, and the scale of the animal becomes disorienting. The shark - a female later named Deep Blue - moves with the unhurried calm of something that has never had a reason to hurry. The footage, released publicly in 2015 by researcher Mauricio Hoyos Padilla, made Deep Blue an overnight icon: one of the largest great white sharks ever filmed. But the adjective "filmed" is doing important work in that sentence, and understanding why is as interesting as the shark herself.

What Deep Blue actually represents is a convergence of documentary record, measurement uncertainty, and a research programme at Guadalupe Island that has been quietly cataloguing individual white sharks for more than two decades.

## The documentary record {#documentary}

Deep Blue was first documented by the team at Pelagios Kakunja, a Mexican marine research organisation led by Hoyos Padilla, during expeditions to Guadalupe Island - a volcanic outcrop roughly 240 km off the Baja California peninsula and one of the most important white shark aggregation sites in the eastern Pacific. The footage used for the widely quoted size estimate was captured in 2013 during work for the Discovery Channel's "Jaws Strikes Back" segment. It was posted to social media in mid-2015 and circulated rapidly.

In January 2019, Deep Blue was spotted again - this time near Oahu, Hawaii, scavenging a sperm whale carcass alongside tiger sharks. Researchers including photographer Kimberly Jeffries, working against identification databases, confirmed that her markings - particularly the pigmentation pattern where the grey dorsal colour meets the white ventral surface, and a distinctive notch on her caudal fin - matched the Guadalupe individual. The sighting confirmed what tagging studies had already suggested: that white sharks in the northeastern Pacific traverse vast ocean distances between seasonal aggregation sites, offshore pelagic zones, and Hawaiian waters.

What the documentary record provides, then, is not a measurement but a series of visual encounters separated by years and thousands of kilometres - enough to establish identity and approximate scale, but not enough to replace a tape measure.

## Estimating size from video {#photogrammetry}

The headline figure - roughly 6.1 m (20 ft) in length, with an estimated weight of more than two tonnes - was derived from expert visual comparison. In the absence of a calibrated laser system or a known-length object placed beside the shark, researchers scaled Deep Blue's body against objects present in the footage: the dimensions of a standard shark cage, the reach of a diver, and the visible beam of the research boat. This is a defensible method when applied by experienced observers, but it carries a wider margin of error than more rigorous remote techniques.

The difficulty is not unique to Deep Blue. Measuring any free-swimming shark from video is fundamentally a problem of perspective. The shark may be curved, angled away from the camera, partially obscured, or at a depth where water-column refraction distorts apparent size. A 2019 study published in Royal Society Open Science compared visual length estimates of Carcharodon carcharias by observers of varying experience against simultaneous stereo-video measurements. Scientists' visual estimates averaged within roughly 23 cm of the camera-derived truth; crew members and passengers were off by approximately 40-50 cm on average. The implication is clear: experience measuring animals matters far more than casual exposure to sharks.

More precise remote methods now exist. Parallel-laser photogrammetry - where two laser beams a fixed distance apart are projected onto the shark's flank, creating a scale bar visible in the photograph - was validated for white sharks in a 2015 study in the Journal of Fish Biology. The technique achieved accuracy within roughly 3 cm at distances of up to 12 m. Stereo-video rigs, which use two cameras recording simultaneously and specialised software to extract point-to-point measurements, have also been applied. Both require close proximity to the animal. The 2013 footage of Deep Blue, captured during documentary work rather than a dedicated measurement programme, lacked the calibrated setup these methods demand.

This is why Deep Blue's size is reported with qualifiers. Independent reviews have suggested her length may lie closer to 5.5-5.8 m rather than 6.1 m, depending on assumptions about camera angle and the reference objects used. The estimates are not contradictory so much as they reflect different levels of rigour applied to the same visual record. Michael Domeier of the Marine Conservation Science Institute summed it up bluntly: "Deep Blue has never been measured, so how could anyone make that statement?" in reference to the "largest ever" claim.

## What 'largest ever' actually means {#hedging}

The phrase "largest great white ever" is a media shorthand that does not survive contact with the scientific record. No great white shark has ever been confirmed at a length exceeding 6.1 m through direct measurement. The largest physically measured specimen - a female captured in the Gulf of St. Lawrence in 1988 - was verified at 6.1 m by the Canadian Shark Research Centre. A 1987 catch from Western Australia was reported at 5.94 m. Claims of larger individuals from Malta (reportedly 7.13 m) and Australia (reportedly 6.9 m) have been subjected to morphometric re-analysis; the estimates are considered reasonable by some teams but remain unconfirmed by any physical specimen.

What "largest ever filmed" conveys - and what makes Deep Blue genuinely notable - is that she is among the very largest white sharks documented with high-quality video, identified as a known individual across multiple years, and filmed in conditions that allow reasonable (if imprecise) size comparison. Her girth, particularly in footage from 2013, was pronounced enough that several researchers have suggested she was heavily pregnant at the time, which would substantially inflate both her apparent bulk and her weight estimate. Body condition and reproductive state shift the numbers: a 5.5 m female in peak reproductive condition could present visually larger than a 6.1 m male in lean condition.

The honest framing is that Deep Blue is one of the largest great white sharks ever reliably filmed - a status that rests on documentary evidence, photo-identification, and expert estimation rather than a tape measure.

## The Guadalupe aggregation and large females {#guadalupe}

Guadalupe Island's importance to white shark research rests on a long-term photo-identification programme run by the Marine Conservation Science Institute, which has documented hundreds of individually recognisable sharks returning to the island seasonally. The programme, described in a foundational 2007 paper by Domeier and Nasby-Lucas, established that individual sharks show high site fidelity - returning to the same waters year after year - and that males tend to visit annually while adult females appear on roughly a two-year cycle.

That two-year cycle turns out to be reproductive. Satellite tracking of adult females tagged at Guadalupe, published in 2013, revealed a four-phase migration: an offshore gestation phase lasting up to 16 months, a coastal pupping phase along the Mexican mainland from roughly April to August, a pre-aggregation transition, and then a return to Guadalupe between late September and October. The Guadalupe aggregation appears to function as a mating site, where males and females that are otherwise separated across the Pacific come together in a predictable seasonal window. Conspecific bite wounds - mating scars - are frequently observed on sharks at the island.

This research programme is what gives sightings of individuals like Deep Blue their scientific weight. A single appearance of a large female off Guadalupe is an anecdote; repeated re-identification of the same individual across decades, correlated with migratory data from tagged sharks, builds a picture of how large females fit into the population's life history. The biggest females in the aggregation are likely the oldest - great whites continue growing throughout their lives, albeit more slowly once they reach maturity around 4.5-5 m in length - and their periodic return to Guadalupe is timed to a reproductive schedule measured in years, not seasons.

Deep Blue, at an estimated age of roughly 50 years, sits at the upper end of what researchers expect for the species. Great whites are now thought capable of living to at least 70 years, though verifying age in a living animal remains impossible without lethal sampling of vertebral growth bands. What is verifiable is that she has been re-identified at Guadalupe across multiple years and at Hawaii across a gap of roughly six years - a span consistent with the long-range migratory patterns that tagging studies describe.

## Why the story matters beyond the spectacle {#conservation}

The temptation is to treat Deep Blue as a spectacle - an unusually large animal captured in dramatic footage - and stop there. But the story she represents is also about how researchers measure animals they cannot catch, how documentary footage becomes scientific evidence when paired with a rigorous identification programme, and how a single individual, re-identified over decades, can illuminate the life history of a species that was long known only from dead specimens and anecdote.

Hoyos Padilla, reflecting on the first encounter, said that seeing a shark of that size was "just one thought in my mind: hope." The reasoning was practical: a shark that old had survived roughly half a century of fishing pressure, longlines, and the ordinary hazards of the open ocean. That survival itself is data - evidence that, at least for some individuals, conservation measures and marine protected areas are working. The footage that made Deep Blue famous is, in that sense, less a spectacle than a status report: this is what a great white looks like when it is given enough time and enough ocean.`,
  },

  ar: {
    title: "ديب بلو: أكبر قرش أبيض عظيم سُجِّل على الكاميرا",
    slug: "deep-blue-shark",
    imageAlt:
      "قرش أبيض عظيم كبير يسبح ببطء بجوار قفص غوص، وماء المحيط الهادئ مشمس فوقه",
    excerpt:
      "ديب بلو أنثى قرش أبيض عظيم يُقدَّر طولها بنحو 6.1 متر وتزيد كتلتها على طنّين، سُجِّلت أول مرة قبالة جزيرة غوادالوبي. جعلها التسجيل مشهورة، لكن التقدير نفسه — وما يعنيه \"الأكبر مسجَّلًا\" فعلًا — يستحق نظرة أدق.",
    seoTitle: "ديب بلو: أكبر قرش أبيض سُجِّل بالفيديو",
    seoDescription:
      "ديب بلو أنثى قرش أبيض يُقدَّر طولها بنحو ستة أمتار، سُجِّلت قبالة جزيرة غوادالوبي ثم قرب هاواي. كيف قُيِّس حجمها، وأين يكمن التحفظ على لقب \"الأكبر على الإطلاق\".",
    ogTitle: "ديب بلو — كيف تقيس قرشًا يرفض أن يتوقف؟",
    ogDescription:
      "أحد أكبر قروش البيضاء التي التقطتها الكاميرات: السجل الوثائقي لديب بلو، والقياس الضوئي وراء تقدير حجمها، وما تكشفه أبحاث غوادالوبي عن الإناث الكبيرة.",
    keywords: [
      "القرش الأبيض ديب بلو",
      "أكبر قرش أبيض مُصوَّر",
      "قرش أبيض جزيرة غوادالوبي",
      "تقدير حجم القرش بالتصوير",
      "قياس القرش الأبيض",
    ],
    keyTakeaways: [
      "ديب بلو أنثى قرش أبيض عظيم سُجِّلت أول مرة قبالة جزيرة غوادالوبي، يُقدَّر طولها بنحو 6.1 متر وتزيد كتلتها على 2,000 كيلوجرام، لكن مراجعات مستقلة تقترح 5.5–5.8 متر.",
      "قُدِّر حجمها بمقارنة جسمها بأجسام مرجعية معروفة في التسجيل — غواصون، قضبان القفص، زورق البحث — وليس بقياس مباشر.",
      "التصوير بالليزر المتوازي وأنظمة الفيديو المزدوج المجسَّم هي الطرق الأكثر دقة الآن، لكنها تتطلّب قربًا من الحيوان لم يتوافر في تسجيل عام 2013.",
      "جزيرة غوادالوبي تستضيف برنامج تعريف طويل الأمد بالصور يُظهر ولاءً سنويًا عاليًا؛ الإناث البالغة تظهر عادة كل عامين، بما يتوافق مع تجمّع تزاوجي موسمي.",
      "عبارة \"الأكبر على الإطلاق\" صيغة إعلامية مختصرة — لم يُؤكَّد قرش يتجاوز 6.1 متر بشريط قياس، وجميع أرقام القروش الكبرى تستند إلى تقديرات بها هامش غير ضئيل.",
      "الحِدّة البارزة لديب بلو في بعض التسجيلات توحي بالحمل، وهو ما يُضخّم تقديرات الكتلة؛ الحالة الجسدية والوضع الإنجابي يُعدِّلان الأرقام تغييرًا جوهريًا.",
    ],
    faq: [
      {
        question: "ما حجم ديب بلو فعلًا؟",
        answer:
          "التقدير الأشهر نحو 6.1 متر طولًا وأكثر من 2,000 كيلوجرام كتلة، مُستخلَص من مقارنة بصرية خبيرة ضد أجسام مرجعية في فيديو تحت الماء. بعض المراجعات المستقلة تضعها قريبةً من 5.5–5.8 متر. وبدون قياس مباشر يبقى الرقم تقديرًا مبنيًّا على خبرة وله هامش غير ضئيل.",
      },
      {
        question: "كيف يقيس الباحثون قرشًا أبيض دون اصطياده؟",
        answer:
          "الطريقة الأكثر دقة عن بُعد هي التصوير بالليزر المتوازي: شعاعان ليزر بمسافة معروفة بينهما يُسقَطان على جنب القرش، فيُوفِّران شريط مقياس في الصورة. وتُستخدم أيضًا أنظمة الفيديو المزدوج المجسَّم والطائرات المسيَّرة. التقديرات البصرية من علماء ذوي خبرة تقترب في المتوسط بمقدار 23 سنتمترًا من الحقيقة، بينما يخطئ أفراد الطاقم والركاب بمقدار 40–50 سنتمترًا في المتوسط.",
      },
      {
        question: "لماذا تظهر ديب بلو مرارًا قرب جزيرة غوادالوبي؟",
        answer:
          "جزيرة غوادالوبي من أهم مواقع تجمُّع القرش الأبيض في المحيط الهادئ الشرقي. برنامج تعريف طويل الأمد بالصور يوثِّق ولاءً فرديًّا عاليًا: القروش تعود موسميًّا. الإناث البالغة، مثل ديب بلو، تميل إلى الظهور كل عامين لا سنويًّا، في توافق مع دورة إنجابية تستغرق عامين وتستخدم الجزيرة موقعًا للتزاوج.",
      },
      {
        question: "هل ديب بلو هي فعلًا أكبر قرش أبيض على الإطلاق؟",
        answer:
          "هي واحدة من أكبر القروش المُصوَّرة على الإطلاق، وهي عبارة أضيق وأصدق. عيّنات تاريخية عدة قِيست فيزيائيًّا، منها أنثى من خليج سانت لورانس عام 1988 بلغ طولها 6.1 متر. وتقارير غير مؤكدة من مالطا وأستراليا تدّعي أرقامًا أكبر، لكنها تعتمد على تقديرات بالصور خلافٌ قائمٌ على منهجياتها. \"الأكبر فيلمًا\" صيغة مدافَع عنها؛ \"الأكبر على الإطلاق\" ليست كذلك.",
      },
    ],
    markdown: `هناك لحظة في تسجيل جزيرة غوادالوبي عام 2013 تمرّ فيها أنثى قرش أبيض عظيم بجوار قفص مفتوح، ويصل ذراعُ غواص إلى قربه — دون استعجال — فيتجلّى حجمُ الحيوان على نحو يُربك الحساب. القرش — أنثى سُمِّيت لاحقًا ديب بلو — يسبح بهدوءٍ لا يتسرّع، وكأنها لم تعرف قطّ سببًا للإسراع. التسجيل الذي نشره الباحث ماوريسيو هويوس باديلا علنًا عام 2015 جعل ديب بلو أيقونة فورية: واحدة من أكبر القروش البيضاء العظيمة التي وثَّقتها الكاميرات. لكن صفة "المُصوَّر" في تلك الجملة تحمل ثقلًا مهمًّا، وفهم السبب مثيرٌ بالقدر الذي يثيره القرش نفسه.

ما تمثله ديب بلو فعلًا هو التقاء سجل وثائقي، وهامش قياس غير مؤكَّد، وبرنامج بحثي في جزيرة غوادالوبي ظلّ يُصنِّف القروش البيضاء الأفراد بهدوء لأكثر من عقدين.

## السجل الوثائقي {#documentary}

سُجِّلت ديب بلو أول مرة من فريق بيلاجيوس كاكونجا، منظمة أبحاث بحرية مكسيكية يقودها هويوس باديلا، خلال بعثات إلى جزيرة غوادالوبي — بقعة بركانية تبعد نحو 240 كيلومترًا عن شبه جزيرة باخا كاليفورنيا، وأحد أهم مواقع تجمُّع القرش الأبيض في المحيط الهادئ الشرقي. التسجيل المستخدَم في تقدير الحجم المشهور أُخذ عام 2013 أثناء عملٍ لصالح التلفزيون الوثائقي، ونُشر على وسائل التواصل في منتصف 2015 فانتشر بسرعة.

في يناير 2019 شوهدت ديب بلو من جديد — هذه المرة قرب أواهو في هاواي — وهي تتغذى على جثة حوت عنبري إلى جوار قروش نمرية. وأكّد الباحثون، بالعودة إلى قواعد بيانات التعريف، أن نُقشَها — ولا سيما نمط التصبُّغ حيث يلتقي الرمادي الظهري بالأبيض البطني، وشقٌّ مميِّز في زعنفة الذيل — يطابق الفرد الذي عُرف في غوادالوبي. أكّدت هذه الرؤية ما سبق أن دلّت عليه دراسات التتبُّع بالطوّقات: أن قروش المحيط الهادئ الشرقي تعبر مسافات محيطية شاسعة بين مواقع التجمُّع الموسمية والمناطق المفتوحة ومياه هاواي.

فالسجل الوثائقي إذن لا يقدّم قياسًا، بل سلسلة مواجهات بصرية تفصل بينها سنوات وآلاف الكيلومترات — تكفي لتأكيد هويةٍ وحجمٍ تقريبي، ولا تكفي لأن تحلّ محل شريط قياس.

## تقدير الحجم من الفيديو {#photogrammetry}

الرقم الشائع — نحو 6.1 متر طولًا وأكثر من 2,000 كيلوجرام كتلة — استُخرج من مقارنة بصرية خبيرة. وفي غياب نظام ليزر معايَر أو جسم معروف الطول يوضع بجانب القرش، قاس الباحثون جسم ديب بلو مقابل أجسام ظاهرة في التسجيل نفسه: أبعاد قفصٍ قياسي، ومدّ ذراع غواص، وشعاع زورق البحث. الطريقة معقولة حين يطبِّقها مراقبون ذوو خبرة، لكن هامش خطئها أوسع بكثير من تقنيات القياس عن بُعد الأكثر صرامة.

الصعوبة ليست خاصةً بديب بلو. فقياس أي قرش يسبح من فيديو هو في جوهره مشكلة منظور. قد يكون القرش منحنيًا، أو مائلًا بعيدًا عن الكاميرا، أو مغطًّى جزئيًّا، أو في عمقٍ يشوّه انكسارُ ضوء الماء حجمَه الظاهري. دراسة نُشرت عام 2019 في دورية "رويال سوسايتي أوبن ساينس" قارنت التقديرات البصرية لطول القرش الأبيض Carcharodon carcharias من مراقبين بدرجات خبرة مختلفة، بقياسات فيديو مزدوج مجسَّم أُخذت بالتزامن. اقتربت تقديرات العلماء في المتوسط بمقدار 23 سنتمترًا من الحقيقة، بينما أخطأ أفراد الطاقم والركاب بمقدار 40–50 سنتمترًا في المتوسط. المغزى واضح: خبرة قياس الحيوانات أهم من مجرد التعوُّد على رؤية القروش.

وتتوفر الآن تقنيات عن بُعد أدقّ. التصوير بالليزر المتوازي — حيث يُسقَط شعاعان ليزر تفصل بينهما مسافة ثابتة على جنب القرش، فيكوِّنان شريط مقياس ظاهرًا في الصورة — خضع للتحقُّق على القروش البيضاء في دراسة نُشرت عام 2015، وأظهر دقةً في حدود 3 سنتمترات على مسافة تصل إلى 12 مترًا. طُبِّقت أيضًا أنظمة الفيديو المزدوج المجسَّم، التي تستخدم كاميرتين تسجّلان معًا وبرمجيات مخصَّصة لاستخراج القياسات بين نقطتين. وكلا الأسلوبين يتطلَّب القرب من الحيوان. أما تسجيل 2013 لديب بلو، الذي أُخذ أثناء عمل وثائقي لا ضمن برنامج قياس معايَر، فلم يكن مزوَّدًا بالتجهيزات التي تتطلّبها هذه الأساليب.

ولهذا تُروى أرقام ديب بلو مع تحفُّظات. مراجعات مستقلة اقترحت أن طولها قد يقع أقرب إلى 5.5–5.8 متر منه إلى 6.1، بحسب الافتراضات حول زاوية الكاميرا والأجسام المرجعية المستخدمة. التقديرات ليست متناقضة، بل تعكس مستويات صرامة مختلفة طُبِّقت على السجل البصري نفسه. وقد لخّص مايكل دوميير من معهد الحفاظ على العلوم البحرية الأمر بصراحة: "ديب بلو لم تُقَس قَط، فكيف يمكن لأحد أن يُطلق هذا القول" في شأن ادعاء "الأكبر على الإطلاق".

## ما يعنيه "الأكبر على الإطلاق" فعلًا {#hedging}

عبارة "أكبر قرش أبيض على الإطلاق" اختصار إعلامي لا يصمد أمام السجل العلمي. لم يُؤكَّد قرش أبيض يتجاوز طوله 6.1 متر عبر قياس مباشر. أكبر عينة قِيست فيزيائيًّا — أنثى من خليج سانت لورانس عام 1988 — تحقَّق طولها عند 6.1 متر من مركز أبحاث القروش الكندي. وصيدٌ من عام 1987 قبالة أستراليا الغربية رُصد بطول 5.94 متر. أما ادعاءات أفراد أكبر من مالطا (7.13 متر في الرواية) وأستراليا (6.9 أمتار في الرواية) فقد خضعت لإعادة تحليل شكلية للقياسات؛ وتعتبرها بعض الفرق معقولةً لكنها تظل غير مؤكَّدة بأي عينة.

وما تؤدّيه عبارة "أكبر مُصوَّر بالفيديو" — وما يجعل ديب بلو بارزة فعلًا — أنها من أكبر القروش البيضاء الموثَّقة بلقطات عالية الجودة، وعُرفت كفردٍ معروف عبر سنوات عديدة، وصُوِّرت في ظروف تسمح بمقارنة حجمٍ معقولة وإن لم تكن دقيقة. كان محيط جسدها، خاصة في تسجيلات 2013، بارزًا بما يكفي ليقترح عديدٌ من الباحثين أنها كانت حاملًا في ذلك الوقت — وهو ما يُضخّم حجمها الظاهري وتقدير كتلتها معًا. الحالة الجسدية والوضع الإنجابي يغيِّران الأرقام: أنثى بطول 5.5 متر في ذروة حالة تناسلية قد تبدو بصريًّا أكبر من ذكر بطول 6.1 متر في حالة هزيلة.

والصياغة الصادقة هي أن ديب بلو واحدة من أكبر القروش البيضاء التي صوَّرها الفيديو على نحو موثوق — وهي مكانة تستند إلى دليل وثائقي وتعريفٍ بالصور وتقديرٍ خبير، لا إلى شريط قياس.

## تجمُّع غوادالوبي والإناث الكبيرة {#guadalupe}

أهمية جزيرة غوادالوبي لأبحاث القرش الأبيض تستند إلى برنامج تعريف طويل الأمد بالصور يديره معهد الحفاظ على العلوم البحرية، وثَّق مئات القروش المُعرَّفة فرديًّا وهي تعود إلى الجزيرة موسميًّا. البرنامج، الذي وصفته ورقة أساسية نُشرت عام 2007 لدوميير وناسبي لوكاس، أثبت أن الأفراد تُظهر ولاءً عاليًا لمواقعها — تعود إلى المياه ذاتها عامًا بعد عام — وأن الذكور تميل إلى الزيارة سنويًّا بينما تظهر الإناث البالغة على دورة تستغرق نحو عامين.

وتبيَّن أن تلك الدورة الثنائية إنجابية في جوهرها. فقد كشف التتبُّع عبر الأقمار الصناعية للإناث البالغة المطوَّقة في غوادالوبي، المنشور عام 2013، هجرةً من أربع مراحل: مرحلة حمل في المياه المفتوحة تستمر حتى 16 شهرًا، ومرحلة ولادة على الساحل المكسيكي من أبريل إلى أغسطس تقريبًا، وفترة انتقالية، ثم عودة إلى غوادالوبي بين أواخر سبتمبر وأكتوبر. ويبدو تجمُّع غوادالوبي موقعَ تزاوجٍ تتلاقى فيه ذكور وإناث تتفرَّق عبر بقية المحيط الهادئ، ضمن نافذة موسمية محسوبة. وندوب العضّات بين الأفراد — ندوب التزاوج — تُلاحظ بكثرة على القروش في الجزيرة.

هذا البرنامج البحثي هو ما يمنح رصدَ أفراد مثل ديب بلو وزنًا علميًّا. فظهور أنثى كبيرة قبالة غوادالوبي مرةً واحدة هو حكاية؛ أما إعادة التعرف على الفرد نفسه عبر عقود، والمقترنة ببيانات تتبُّع القروش المطوَّقة، فتبني صورةً لكيفية اندراج الإناث الكبيرة في تاريخ حياة الجمهرة. وأكبر الإناث في التجمُّع هنّ على الأرجح الأكبر سنًّا — فالقروش البيضاء تواصل النمو طوال حياتها وإن أبطأت بعد بلوغ النضج عند نحو 4.5–5 أمتار — وعودتها الدورية إلى غوادالوبي مضبوطة على جدول إنجابي يُقاس بالسنوات لا بالفصول.

ديب بلو، بعمرٍ تقديري يناهز 50 سنة، تقع في الطرف الأعلى مما تتوقعه الأبحاث لهذا النوع. يُعتقَد اليوم أن القروش البيضاء قادرة على العيش حتى 70 سنة على الأقل، وإن كان التحقُّق من العمر في حيوان حيّ يظل مستحيلًا دون أخذ نسيج الفقرات وعَدّ حلقات النمو، وهو أسلوب قاتل. ما يمكن التحقُّق منه أن ديب بلو أُعيد التعرف عليها في غوادالوبي عبر سنوات عديدة، وفي هاواي عبر فجوة ناهزت ست سنوات — مدىً يتوافق مع أنماط الترحال البعيد التي تصفها دراسات التتبُّع.

## لماذا تهمّ القصة أكثر من الإبهار {#conservation}

الإغراء هو معاملة ديب بلو كعرضٍ مُبهِر — حيوان غير شائع الحجم صُوِّر بلقطات درامية — والتوقُّف عند هذا الحد. لكن القصة التي تمثلها هي أيضًا قصة كيف يقيس الباحثون حيواناتٍ لا يستطيعون الإمساك بها، وكيف يصبح التسجيل الوثائقي دليلًا علميًّا حين يُقرَن ببرنامج تعريفٍ رصين، وكيف يمكن لفردٍ واحد أُعيد التعرف عليه عبر عقود أن يُلقي الضوء على تاريخ حياة نوعٍ ظلّ زمنًا طويلًا معروفًا من عينات ميتة وروايات شفوية.

قال هويوس باديلا متأمِّلًا أول لقاء له، إن رؤية قرش بهذا الحجم كانت "فكرةً واحدة في ذهني: أمل". كان التفكير عمليًّا: قرش بهذا العمر نجا لنحو نصف قرن من ضغط الصيد والخيوط الطويلة والمخاطر العادية في المحيط المفتوح. ذلك النجاح في حدِّ ذاته بيانات — دليلٌ على أن إجراءات الحماية والمناطق البحرية المحمية تعمل، على الأقل بالنسبة لبعض الأفراد. والتسجيل الذي جعل ديب بلو شهيرة هو في هذا المعنى تقريرُ حالةٍ لا عرضُ إبهار: هكذا يبدو قرش أبيض عظيم حين يُمنَح ما يكفي من الوقت وما يكفي من المحيط.`,
  },
};

// Meta: EN words ~1050, AR words ~950, H2 count 5, links used: none.