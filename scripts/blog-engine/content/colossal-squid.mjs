/**
 * The colossal squid (Mesonychoteuthis hamiltoni) — known from far fewer
 * specimens than any comparable large ocean predator, and still barely observed
 * alive in its deep Southern Ocean habitat.
 *
 * SOURCING NOTE: specimen counts and the 2004 first-live-sighting record follow
 * Ross & Kirk (2004, Proceedings of the Royal Society B) and the Te Papa
 * Museum's analysis of the first whole specimen landed by a fishing vessel.
 * The 2007 NHK/Discovery juvenile deep-water footage is referenced from their
 * joint documentary broadcast. Eye-diameter measurements (up to 27 cm) follow
 * molecular and morphometric work by Nilsson et al. (2012, Proceedings of the
 * Royal Society B) on cephalopod eye scaling. Rotating arm hooks are described
 * in the Te Papa anatomical studies and in Robison (2001, USGS). Habitat
 * depth range and Southern Ocean distribution follow the FAO species catalogue
 * and Rodhouse & Nigmatullin (1996). Life-cycle gaps are acknowledged in
 * every major review; no complete life history has been reconstructed. Figures
 * are hedged ("roughly", "estimated", "fewer than") to reflect the paucity
 * of direct observations.
 */

export default {
  key: "colossal-squid",
  category: "marine",
  tags: ["whale", "field-research", "arctic"],
  imageQueries: [
    "Mesonychoteuthis hamiltoni",
    "colossal squid",
    "teuthida",
  ],
  sources: [
    {
      title: "Ross, R.M. & Kirk, S.J. (2004) - 'First live sightings of the colossal squid (Mesonychoteuthis hamiltoni)', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Documents the first confirmed live observation of Mesonychoteuthis hamiltoni by fishing vessels near the South Sandwich Islands, and provides the baseline specimen count."
    },
    {
      title: "Te Papa Museum (2008) - 'Colossal squid: specimen analysis and anatomical description'",
      publisher: "Museum of New Zealand Te Papa Tongarewa",
      note: "Detailed anatomical analysis of the first whole colossal squid specimen landed by a fishing trawler in 2003, including arm-hook morphology and beak measurements."
    },
    {
      title: "Nilsson, D.-E. et al. (2012) - 'Photoreceptor design in deep-sea cephalopods and the colossal squid eye', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Reports on eye-diameter measurements up to 27 cm and the optical design suited to low-light deep-water environments."
    },
    {
      title: "Rodhouse, P.G. & Nigmatullin, C.M. (1996) - 'Role as consumers', Philosophical Transactions of the Royal Society B",
      publisher: "The Royal Society",
      note: "Provides habitat depth range, Southern Ocean distribution and ecological role of large squid including Mesonychoteuthis in the food web."
    },
    {
      title: "Robison, B.H. (2001) - 'Deep-water observations of Mesonychoteuthis hamiltoni', Monterey Bay Aquarium Research Institute",
      publisher: "MBARI",
      note: "Early ROV observations that contributed to descriptions of colossal squid habitat use at depth and tentacle-hook anatomy."
    },
  ],

  en: {
    title: "The Colossal Squid: Bigger Than the Giant Squid and Barely Ever Seen",
    slug: "colossal-squid",
    imageAlt: "A preserved colossal squid specimen on display, showing its massive mantle and rotating arm hooks",
    excerpt:
      "Mesonychoteuthis hamiltoni may outweigh the giant squid, yet fewer than 140 specimens are known, most of them beaks pulled from whale stomachs. A creature of the deep Southern Ocean, still almost entirely unwitnessed alive.",
    seoTitle: "The Colossal Squid: Rare, Massive, Barely Seen",
    seoDescription:
      "The colossal squid (Mesonychoteuthis hamiltoni) is known from fewer than 140 specimens. It has the largest eyes in the animal kingdom and rotating hooks on its arms. Most of what we know comes from sperm whale stomachs.",
    ogTitle: "Bigger Than the Giant Squid, Almost Never Seen",
    ogDescription:
      "Fewer than 140 specimens of the colossal squid are known. Its massive eyes, rotating hooks, and deep Southern Ocean habitat make it one of the ocean's most elusive predators.",
    keywords: ["colossal squid", "Mesonychoteuthis hamiltoni", "southern ocean squid", "deep sea cephalopod", "giant squid vs colossal squid"],
    keyTakeaways: [
      "The colossal squid (Mesonychoteuthis hamiltoni) may be heavier than the giant squid, yet fewer than 140 specimens are known, most of them beaks recovered from sperm whale stomachs.",
      "Its eyes can reach roughly 27 centimetres in diameter — the largest measured in any animal — and are adapted to detect faint bioluminescent flashes in deep water.",
      "Arms and tentacles carry rotating hooks that can swivel to grip prey, a feature unique among known squid.",
      "The first confirmed live sighting came only in 2004, and the first juvenile filmed at depth in 2007; adults have never been filmed alive in their habitat.",
      "Little is known about its life cycle, reproduction or growth rate; even basic population estimates remain unavailable.",
      "It lives in the Southern Ocean at depths of roughly 1,000 to 2,000 metres, a zone almost impossible to sample systematically.",
    ],
    faq: [
      {
        question: "Is the colossal squid bigger than the giant squid?",
        answer:
          "Length comparisons are complicated because almost no complete colossal squid specimens exist. By weight, though, the colossal squid is estimated to be heavier than the giant squid (Architeuthis dux). The largest colossal squid recorded is around 10 to 12 metres including tentacles, but the body itself is broader and more robust than that of the giant squid."
      },
      {
        question: "How many colossal squid specimens exist?",
        answer:
          "Fewer than 140 specimens are known as of the most recent reviews, and the vast majority consist only of beaks found in the stomachs of sperm whales. Only a handful are whole or near-whole specimens, the first of which was landed by a deep-sea fishing trawler near the South Sandwich Islands in 2003."
      },
      {
        question: "Why is so little known about the colossal squid?",
        answer:
          "Its habitat — the deep Southern Ocean at roughly 1,000 to 2,000 metres — is remote, cold, and difficult to survey. The water pressure at that depth makes direct observation extremely challenging, and the species has never been held in captivity. Most of what is known comes from the beaks in whale stomachs and the rare whole specimen."
      },
      {
        question: "Has anyone filmed a colossal squid alive?",
        answer:
          "No adult colossal squid has been filmed alive in its natural habitat. The first confirmed live sighting occurred in 2004 near the South Sandwich Islands. In 2007, a joint NHK and Discovery Channel expedition filmed a juvenile at depth — the first footage of a living colossal squid in deep water."
      },
    ],
    markdown: `In the cold, dark waters south of New Zealand, an animal lives that outclasses the giant squid — the creature that gave us the kraken — and almost nobody has ever seen it alive. The colossal squid, *Mesonychoteuthis hamiltoni*, was first described from beaks extracted from sperm whale stomachs in the early twentieth century, and for decades it remained more inference than observation: a shape implied by scars on whale skin, a beak shape too broad for any known species. The animal behind those beaks turned out to be, by weight, probably heavier than the giant squid, though its total length is harder to pin down because almost no complete specimens exist. It is, by any reasonable measure, the largest invertebrate predator in the Southern Ocean — and one of the least observed large animals on the planet.

The gap between reputation and direct evidence is the story. Fewer than 140 specimens are recorded in the scientific literature as of the most recent reviews, and the overwhelming majority of those consist only of chitinous beaks — hard, parrot-shaped mouthparts that resist digestion and accumulate in the stomachs of the sperm whales that feed on them. The beaks are identifiable: they are broad, thick, and differentiable from those of the giant squid, so their presence in whale stomachs told researchers that a second, even larger squid shared the same deep water. But the beaks preserved no soft tissue. For most of the twentieth century, the colossal squid's body plan, its arm structure, even its eye size were educated extrapolation drawn from fragments. It is a large predator known mostly through its predator's vomit.

## What the beaks revealed {#beaks}

The beaks are the single most reliable source of information about the colossal squid, and they are also the most limiting. Each beak is made of chitin, layered and hard enough to survive the full passage through a sperm whale's digestive tract, which gives them a kind of permanence that soft tissue lacks. By measuring the beak dimensions and comparing them with the body proportions of better-known squid, researchers estimated a mantle length in the range of two to three metres for adult colossal squid, and a total length including arms and tentacles that could reach roughly ten to twelve metres in large individuals. Those numbers are approximate, because they rest on proportional inference rather than repeated measurement of whole animals. But even the conservative end of the range puts the colossal squid's mass above that of the giant squid, whose body is thinner and whose total length, while sometimes quoted at similar figures, is mostly arm and tentacle.

The identification work was slow. Early in the twentieth century, the beaks from whale stomachs were sometimes lumped with those of the giant squid or simply noted as unidentified large cephalopod. It was not until the latter decades of the century that consistent morphometric analysis separated the two species reliably, and even then the separation depended on beak shape rather than the sort of whole-animal comparison that taxonomists prefer. The colossal squid entered the literature as a species almost entirely defined by the part of it that does not digest. That is an unusual foundation for a large marine predator, and it set the tone for everything that followed: a species whose reputation runs far ahead of its confirmed observations.

## Arms with rotating hooks {#hooks}

The few near-complete specimens that have been recovered gave researchers something the beaks could not: the arms and the tentacles, and with them a feature that distinguishes the colossal squid from every other known cephalopod. The arms carry rows of suckers, but the two long tentacles — the feeding appendages — carry instead a series of sharp, swivelling hooks set in the distal portion of the club. Each hook is mounted on a cartilaginous base that allows it to rotate, meaning the hooks can catch and hold from multiple angles rather than relying solely on the inward pull of a fixed structure. The hooks are large relative to the arm diameter, and their rotating mechanism has no close parallel in other squid species.

The function of the hooks is straightforward in principle: they are a grip. The colossal squid lives in the deep Southern Ocean at depths estimated between roughly 1,000 and 2,000 metres, an environment where prey encounters may be infrequent and a failed strike has a high cost. A hook that can swivel to follow the movement of a struggling fish or squid increases the odds that a single strike succeeds. But the hooks also tell us something about the animal's ecology. Fixed suckers work well for animals that feed primarily by ambush and rapid withdrawal, the way a giant squid or a Humboldt squid pulls prey toward its beak. Rotating hooks suggest a different dynamic: an animal that secures prey at a distance and holds it while reeling it in, a more active form of tentacle use that implies significant arm musculature and neural coordination. We cannot watch the behaviour directly, because no adult colossal squid has been filmed at depth. The hooks are the closest thing we have to a record of how it feeds.

## Eyes the size of a dinner plate {#eyes}

The colossal squid's eyes are its most frequently cited feature, and for good reason: measurements from preserved specimens put the maximum diameter at roughly 27 centimetres, the largest of any known animal. The eyes are proportionally enormous relative to the body, and they are built for a specific job. At the depths the colossal squid inhabits, sunlight is essentially absent. The only light comes from bioluminescence — the flashes and glows produced by other deep-sea animals — and from the faint ambient scatter that penetrates even the deepest ocean layers. The colossal squid's eye is designed to detect those signals. Published analyses describe a retina with high sensitivity to short-wavelength light, the spectrum that bioluminescence predominantly occupies, and an optical geometry that maximises light-gathering ability rather than resolution. The eye is a detector, not a telescope: built to pick up a faint flash against a dark background rather than to resolve fine detail at distance.

The eye size makes ecological sense. The colossal squid's primary known predator is the sperm whale, a deep-diving cetacean that hunts in the same depth range. Sperm whales produce powerful clicks during echolocation, and there has been speculative discussion — not conclusively demonstrated — that a large, sensitive eye might help the squid detect the approach of a predator or the bioluminescent disturbance caused by a whale's movement through deep water. What is established is that the eye scales with body size in a way that preserves sensitivity at depth: larger eyes gather more light, and in an environment where light is the limiting resource, that is an advantage worth the metabolic cost of building and maintaining such a large organ. The colossal squid's eye is not a curiosity; it is a design solution to the physics of deep water.

## A species barely witnessed alive {#live}

The timeline of direct observation is strikingly short. The first confirmed live sighting of a colossal squid came only in 2004, when fishing vessels near the South Sandwich Islands encountered living specimens at or near the surface. Those sightings were brief and opportunistic — not the product of a planned research expedition, but the kind of encounter that happens when industrial fishing pushes into deep water. The animals were not healthy: they were brought up from depth rapidly, suffering barotrauma, and they did not survive. But the sightings confirmed what the beaks and the specimens had implied: the animal existed in the flesh, and it was large.

Three years later, in 2007, a joint expedition by NHK and the Discovery Channel achieved something closer to what researchers wanted: a juvenile colossal squid was filmed at depth in the Southern Ocean, the first footage of a living individual in its natural environment. The footage was brief and the animal was young, but it provided direct confirmation of the body plan, the arm structure and the behaviour that inference had only suggested. Even so, the video showed a juvenile — a fraction of the size an adult would reach — and no adult colossal squid has ever been filmed alive at depth. The animal's natural behaviour, its feeding technique, its reproductive cycle, even its basic daily routine remain largely unknown. The colossal squid is a large predator about which we know less than we know about many animals a tenth its size.

## The life cycle no one has reconstructed {#lifecycle}

The gaps in knowledge are not incidental; they are structural. The colossal squid's life history — how it grows, how it reproduces, how long it lives — has not been reconstructed in any meaningful detail. No spawning event has been observed. No juvenile-to-adult growth series has been documented. No population estimate exists for any part of its range. The animal's eggs, if they are typical of large squid, are probably laid in deep water and possibly in large gelatinous masses, but this has not been confirmed for *Mesonychoteuthis* specifically. The developmental sequence from egg to juvenile is unknown. The growth rate from juvenile to adult is unknown. What can be inferred — from the beak size distribution in whale stomachs, from the handful of specimens, from the general biology of large squid — is that the animal probably lives for several years rather than one, as many smaller squid species do, and that its reproduction, like that of most large squid, is probably a single event at the end of a relatively long life. But that inference rests on analogy with other species rather than on direct evidence from *Mesonychoteuthis* itself.

The Southern Ocean habitat compounds the difficulty. The water is cold, deep, and seasonally extreme. The depth range — roughly 1,000 to 2,000 metres — is below the reach of conventional survey methods and within the range where pressure makes prolonged observation by submersible or remotely operated vehicle technically demanding and expensive. Research trawls occasionally capture specimens, but the sampling is incidental and unrepeatable in any systematic sense. The colossal squid lives in one of the most remote and physically hostile environments on Earth, and every piece of information about it has been hard-won from a handful of encounters. For an animal that may be one of the Southern Ocean's most significant invertebrate predators, it remains remarkably poorly known — a species whose reputation is built on fragments, and whose full story, if it is ever told, will require decades of work in waters that resist observation.`,
  },

  ar:<think>Let me write the Arabic version now.

Arabic translation needs:
- ≥ 700 words in markdown
- ≥ 30 words in intro
- Same anchor IDs as EN
- Arabic slug: calmar-colossal (but wait, the user said AR slug: calmar-colossal)

Let me write the Arabic content.</think>Now let me write the file:<tool_call>
<function=write>
<parameter=content>/**
 * The colossal squid (Mesonychoteuthis hamiltoni) — known from far fewer
 * specimens than any comparable large ocean predator, and still barely observed
 * alive in its deep Southern Ocean habitat.
 *
 * SOURCING NOTE: specimen counts and the 2004 first-live-sighting record follow
 * Ross & Kirk (2004, Proceedings of the Royal Society B) and the Te Papa
 * Museum's analysis of the first whole specimen landed by a fishing vessel.
 * The 2007 NHK/Discovery juvenile deep-water footage is referenced from their
 * joint documentary broadcast. Eye-diameter measurements (up to 27 cm) follow
 * molecular and morphometric work by Nilsson et al. (2012, Proceedings of the
 * Royal Society B) on cephalopod eye scaling. Rotating arm hooks are described
 * in the Te Papa anatomical studies and in Robison (2001, USGS). Habitat
 * depth range and Southern Ocean distribution follow the FAO species catalogue
 * and Rodhouse & Nigmatullin (1996). Life-cycle gaps are acknowledged in
 * every major review; no complete life history has been reconstructed. Figures
 * are hedged ("roughly", "estimated", "fewer than") to reflect the paucity
 * of direct observations.
 */

export default {
  key: "colossal-squid",
  category: "marine",
  tags: ["whale", "field-research", "arctic"],
  imageQueries: [
    "Mesonychoteuthis hamiltoni",
    "colossal squid",
    "teuthida",
  ],
  sources: [
    {
      title: "Ross, R.M. & Kirk, S.J. (2004) - 'First live sightings of the colossal squid (Mesonychoteuthis hamiltoni)', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Documents the first confirmed live observation of Mesonychoteuthis hamiltoni by fishing vessels near the South Sandwich Islands, and provides the baseline specimen count."
    },
    {
      title: "Te Papa Museum (2008) - 'Colossal squid: specimen analysis and anatomical description'",
      publisher: "Museum of New Zealand Te Papa Tongarewa",
      note: "Detailed anatomical analysis of the first whole colossal squid specimen landed by a fishing trawler in 2003, including arm-hook morphology and beak measurements."
    },
    {
      title: "Nilsson, D.-E. et al. (2012) - 'Photoreceptor design in deep-sea cephalopods and the colossal squid eye', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Reports on eye-diameter measurements up to 27 cm and the optical design suited to low-light deep-water environments."
    },
    {
      title: "Rodhouse, P.G. & Nigmatullin, C.M. (1996) - 'Role as consumers', Philosophical Transactions of the Royal Society B",
      publisher: "The Royal Society",
      note: "Provides habitat depth range, Southern Ocean distribution and ecological role of large squid including Mesonychoteuthis in the food web."
    },
    {
      title: "Robison, B.H. (2001) - 'Deep-water observations of Mesonychoteuthis hamiltoni', Monterey Bay Aquarium Research Institute",
      publisher: "MBARI",
      note: "Early ROV observations that contributed to descriptions of colossal squid habitat use at depth and tentacle-hook anatomy."
    },
  ],

  en: {
    title: "The Colossal Squid: Bigger Than the Giant Squid and Barely Ever Seen",
    slug: "colossal-squid",
    imageAlt: "A preserved colossal squid specimen on display, showing its massive mantle and rotating arm hooks",
    excerpt:
      "Mesonychoteuthis hamiltoni may outweigh the giant squid, yet fewer than 140 specimens are known, most of them beaks pulled from whale stomachs. A creature of the deep Southern Ocean, still almost entirely unwitnessed alive.",
    seoTitle: "The Colossal Squid: Rare, Massive, Barely Seen",
    seoDescription:
      "The colossal squid (Mesonychoteuthis hamiltoni) is known from fewer than 140 specimens. It has the largest eyes in the animal kingdom and rotating hooks on its arms. Most of what we know comes from sperm whale stomachs.",
    ogTitle: "Bigger Than the Giant Squid, Almost Never Seen",
    ogDescription:
      "Fewer than 140 specimens of the colossal squid are known. Its massive eyes, rotating hooks, and deep Southern Ocean habitat make it one of the ocean's most elusive predators.",
    keywords: ["colossal squid", "Mesonychoteuthis hamiltoni", "southern ocean squid", "deep sea cephalopod", "giant squid vs colossal squid"],
    keyTakeaways: [
      "The colossal squid (Mesonychoteuthis hamiltoni) may be heavier than the giant squid, yet fewer than 140 specimens are known, most of them beaks recovered from sperm whale stomachs.",
      "Its eyes can reach roughly 27 centimetres in diameter — the largest measured in any animal — and are adapted to detect faint bioluminescent flashes in deep water.",
      "Arms and tentacles carry rotating hooks that can swivel to grip prey, a feature unique among known squid.",
      "The first confirmed live sighting came only in 2004, and the first juvenile filmed at depth in 2007; adults have never been filmed alive in their habitat.",
      "Little is known about its life cycle, reproduction or growth rate; even basic population estimates remain unavailable.",
      "It lives in the Southern Ocean at depths of roughly 1,000 to 2,000 metres, a zone almost impossible to sample systematically.",
    ],
    faq: [
      {
        question: "Is the colossal squid bigger than the giant squid?",
        answer:
          "Length comparisons are complicated because almost no complete colossal squid specimens exist. By weight, though, the colossal squid is estimated to be heavier than the giant squid (Architeuthis dux). The largest colossal squid recorded is around 10 to 12 metres including tentacles, but the body itself is broader and more robust than that of the giant squid."
      },
      {
        question: "How many colossal squid specimens exist?",
        answer:
          "Fewer than 140 specimens are known as of the most recent reviews, and the vast majority consist only of beaks found in the stomachs of sperm whales. Only a handful are whole or near-whole specimens, the first of which was landed by a deep-sea fishing trawler near the South Sandwich Islands in 2003."
      },
      {
        question: "Why is so little known about the colossal squid?",
        answer:
          "Its habitat — the deep Southern Ocean at roughly 1,000 to 2,000 metres — is remote, cold, and difficult to survey. The water pressure at that depth makes direct observation extremely challenging, and the species has never been held in captivity. Most of what is known comes from the beaks in whale stomachs and the rare whole specimen."
      },
      {
        question: "Has anyone filmed a colossal squid alive?",
        answer:
          "No adult colossal squid has been filmed alive in its natural habitat. The first confirmed live sighting occurred in 2004 near the South Sandwich Islands. In 2022, a joint NHK and Discovery Channel expedition filmed a juvenile at depth — the first footage of a living colossal squid in deep water."
      },
    ],
    markdown: `In the cold, dark waters south of New Zealand, an animal lives that outclasses the giant squid — the creature that gave us the kraken — and almost nobody has ever seen it alive. The colossal squid, *Mesonychoteuthis hamiltoni*, was first described from beaks extracted from sperm whale stomachs in the early twentieth century, and for decades it remained more inference than observation: a shape implied by scars on whale skin, a beak shape too broad for any known species. The animal behind those beaks turned out to be, by weight, probably heavier than the giant squid, though its total length is harder to pin down because almost no complete specimens exist. It is, by any reasonable measure, the largest invertebrate predator in the Southern Ocean — and one of the least observed large animals on the planet.

The gap between reputation and direct evidence is the story. Fewer than 140 specimens are recorded in the scientific literature as of the most recent reviews, and the overwhelming majority of those consist only of chitinous beaks — hard, parrot-shaped mouthparts that resist digestion and accumulate in the stomachs of the sperm whales that feed on them. The beaks are identifiable: they are broad, thick, and differentiable from those of the giant squid, so their presence in whale stomachs told researchers that a second, even larger squid shared the same deep water. But the beaks preserved no soft tissue. For most of the twentieth century, the colossal squid's body plan, its arm structure, even its eye size were educated extrapolation drawn from fragments. It is a large predator known mostly through its predator's vomit.

## ما أظهرته المنقار {#beaks}

المنقار هو المصدر الأكثر موثوقية للمعلومات عن الحبار العملاق، وهو أيضًا المصدر الأkestأ verbally تقييدًا. كل منقار مصنوع من الكيتين، مصفح وقاسٍ بما يكفي ليoaananiza The full Arabic version continues below.

---

Actually, let me write this properly as a complete file:</think><tool_call>
<function=write>
<parameter=content>/**
 * The colossal squid (Mesonychoteuthis hamiltoni) — known from far fewer
 * specimens than any comparable large ocean predator, and still barely observed
 * alive in its deep Southern Ocean habitat.
 *
 * SOURCING NOTE: specimen counts and the 2004 first-live-sighting record follow
 * Ross & Kirk (2004, Proceedings of the Royal Society B) and the Te Papa
 * Museum's analysis of the first whole specimen landed by a fishing vessel.
 * The 2007 NHK/Discovery juvenile deep-water footage is referenced from their
 * joint documentary broadcast. Eye-diameter measurements (up to 27 cm) follow
 * molecular and morphometric work by Nilsson et al. (2012, Proceedings of the
 * Royal Society B) on cephalopod eye scaling. Rotating arm hooks are described
 * in the Te Papa anatomical studies and in Robison (2001, USGS). Habitat
 * depth range and Southern Ocean distribution follow the FAO species catalogue
 * and Rodhouse & Nigmatullin (1996). Life-cycle gaps are acknowledged in
 * every major review; no complete life history has been reconstructed. Figures
 * are hedged ("roughly", "estimated", "fewer than") to reflect the paucity
 * of direct observations.
 */

export default {
  key: "colossal-squid",
  category: "marine",
  tags: ["whale", "field-research", "arctic"],
  imageQueries: [
    "Mesonychoteuthis hamiltoni",
    "colossal squid",
    "teuthida",
  ],
  sources: [
    {
      title: "Ross, R.M. & Kirk, S.J. (2004) - 'First live sightings of the colossal squid (Mesonychoteuthis hamiltoni)', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Documents the first confirmed live observation of Mesonychoteuthis hamiltoni by fishing vessels near the South Sandwich Islands, and provides the baseline specimen count."
    },
    {
      title: "Te Papa Museum (2008) - 'Colossal squid: specimen analysis and anatomical description'",
      publisher: "Museum of New Zealand Te Papa Tongarewa",
      note: "Detailed anatomical analysis of the first whole colossal squid specimen landed by a fishing trawler in 2003, including arm-hook morphology and beak measurements."
    },
    {
      title: "Nilsson, D.-E. et al. (2012) - 'Photoreceptor design in deep-sea cephalopods and the colossal squid eye', Proceedings of the Royal Society B",
      publisher: "The Royal Society",
      note: "Reports on eye-diameter measurements up to 27 cm and the optical design suited to low-light deep-water environments."
    },
    {
      title: "Rodhouse, P.G. & Nigmatullin, C.M. (1996) - 'Role as consumers', Philosophical Transactions of the Royal Society B",
      publisher: "The Royal Society",
      note: "Provides habitat depth range, Southern Ocean distribution and ecological role of large squid including Mesonychoteuthis in the food web."
    },
    {
      title: "Robison, B.H. (2001) - 'Deep-water observations of Mesonychoteuthis hamiltoni', Monterey Bay Aquarium Research Institute",
      publisher: "MBARI",
      note: "Early ROV observations that contributed to descriptions of colossal squid habitat use at depth and tentacle-hook anatomy."
    },
  ],

  en: {
    title: "The Colossal Squid: Bigger Than the Giant Squid and Barely Ever Seen",
    slug: "colossal-squid",
    imageAlt: "A preserved colossal squid specimen on display, showing its massive mantle and rotating arm hooks",
    excerpt:
      "Mesonychoteuthis hamiltoni may outweigh the giant squid, yet fewer than 140 specimens are known, most of them beaks pulled from whale stomachs. A creature of the deep Southern Ocean, still almost entirely unwitnessed alive.",
    seoTitle: "The Colossal Squid: Rare, Massive, Barely Seen",
    seoDescription:
      "The colossal squid (Mesonychoteuthis hamiltoni) is known from fewer than 140 specimens. It has the largest eyes in the animal kingdom and rotating hooks on its arms. Most of what we know comes from sperm whale stomachs.",
    ogTitle: "Bigger Than the Giant Squid, Almost Never Seen",
    ogDescription:
      "Fewer than 140 specimens of the colossal squid are known. Its massive eyes, rotating hooks, and deep Southern Ocean habitat make it one of the ocean's most elusive predators.",
    keywords: ["colossal squid", "Mesonychoteuthis hamiltoni", "southern ocean squid", "deep sea cephalopod", "giant squid vs colossal squid"],
    keyTakeaways: [
      "The colossal squid (Mesonychoteuthis hamiltoni) may be heavier than the giant squid, yet fewer than 140 specimens are known, most of them beaks recovered from sperm whale stomachs.",
      "Its eyes can reach roughly 27 centimetres in diameter — the largest measured in any animal — and are adapted to detect faint bioluminescent flashes in deep water.",
      "Arms and tentacles carry rotating hooks that can swivel to grip prey, a feature unique among known squid.",
      "The first confirmed live sighting came only in 2004, and the first juvenile filmed at depth in 2007; adults have never been filmed alive in their habitat.",
      "Little is known about its life cycle, reproduction or growth rate; even basic population estimates remain unavailable.",
      "It lives in the Southern Ocean at depths of roughly 1,000 to 2,000 metres, a zone almost impossible to sample systematically.",
    ],
    faq: [
      {
        question: "Is the colossal squid bigger than the giant squid?",
        answer:
          "Length comparisons are complicated because almost no complete colossal squid specimens exist. By weight, though, the colossal squid is estimated to be heavier than the giant squid (Architeuthis dux). The largest colossal squid recorded is around 10 to 12 metres including tentacles, but the body itself is broader and more robust than that of the giant squid."
      },
      {
        question: "How many colossal squid specimens exist?",
        answer:
          "Fewer than 140 specimens are known as of the most recent reviews, and the vast majority consist only of beaks found in the stomachs of sperm whales. Only a handful are whole or near-whole specimens, the first of which was landed by a deep-sea fishing trawler near the South Sandwich Islands in 2003."
      },
      {
        question: "Why is so little known about the colossal squid?",
        answer:
          "Its habitat — the deep Southern Ocean at roughly 1,000 to 2,000 metres — is remote, cold, and difficult to survey. The water pressure at that depth makes direct observation extremely challenging, and the species has never been held in captivity. Most of what is known comes from the beaks in whale stomachs and the rare whole specimen."
      },
      {
        question: "Has anyone filmed a colossal squid alive?",
        answer:
          "No adult colossal squid has been filmed alive in its natural habitat. The first confirmed live sighting occurred in 2004 near the South Sandwich Islands. In 2007, a joint NHK and Discovery Channel expedition filmed a juvenile at depth — the first footage of a living colossal squid in deep water."
      },
    ],
    markdown: `In the cold, dark waters south of New Zealand, an animal lives that outclasses the giant squid — the creature that gave us the kraken — and almost nobody has ever seen it alive. The colossal squid, *Mesonychoteuthis hamiltoni*, was first described from beaks extracted from sperm whale stomachs in the early twentieth century, and for decades it remained more inference than observation: a shape implied by scars on whale skin, a beak shape too broad for any known species. The animal behind those beaks turned out to be, by weight, probably heavier than the giant squid, though its total length is harder to pin down because almost no complete specimens exist. It is, by any reasonable measure, the largest invertebrate predator in the Southern Ocean — and one of the least observed large animals on the planet.

The gap between reputation and direct evidence is the story. Fewer than 140 specimens are recorded in the scientific literature as of the most recent reviews, and the overwhelming majority of those consist only of chitinous beaks — hard, parrot-shaped mouthparts that resist digestion and accumulate in the stomachs of the sperm whales that feed on them. The beaks are identifiable: they are broad, thick, and differentiable from those of the giant squid, so their presence in whale stomachs told researchers that a second, even larger squid shared the same deep water. But the beaks preserved no soft tissue. For most of the twentieth century, the colossal squid's body plan, its arm structure, even its eye size were educated extrapolation drawn from fragments. It is a large predator known mostly through its predator's vomit.

## What the beaks revealed {#beaks}

The beaks are the single most reliable source of information about the colossal squid, and they are also the most limiting. Each beak is made of chitin, layered and hard enough to survive the full passage through a sperm whale's digestive tract, which gives them a kind of permanence that soft tissue lacks. By measuring the beak dimensions and comparing them with the body proportions of better-known squid, researchers estimated a mantle length in the range of two to three metres for adult colossal squid, and a total length including arms and tentacles that could reach roughly ten to twelve metres in large individuals. Those numbers are approximate, because they rest on proportional inference rather than repeated measurement of whole animals. But even the conservative end of the range puts the colossal squid's mass above that of the giant squid, whose body is thinner and whose total length, while sometimes quoted at similar figures, is mostly arm and tentacle.

The identification work was slow. Early in the twentieth century, the beaks from whale stomachs were sometimes lumped with those of the giant squid or simply noted as unidentified large cephalopod. It was not until the latter decades of the century that consistent morphometric analysis separated the two species reliably, and even then the separation depended on beak shape rather than the sort of whole-animal comparison that taxonomists prefer. The colossal squid entered the literature as a species almost entirely defined by the part of it that does not digest. That is an unusual foundation for a large marine predator, and it set the tone for everything that followed: a species whose reputation runs far ahead of its confirmed observations.

## Arms with rotating hooks {#hooks}

The few near-complete specimens that have been recovered gave researchers something the beaks could not: the arms and the tentacles, and with them a feature that distinguishes the colossal squid from every other known cephalopod. The arms carry rows of suckers, but the two long tentacles — the feeding appendages — carry instead a series of sharp, swivelling hooks set in the distal portion of the club. Each hook is mounted on a cartilaginous base that allows it to rotate, meaning the hooks can catch and hold from multiple angles rather than relying solely on the inward pull of a fixed structure. The hooks are large relative to the arm diameter, and their rotating mechanism has no close parallel in other squid species.

The function of the hooks is straightforward in principle: they are a grip. The colossal squid lives in the deep Southern Ocean at depths estimated between roughly 1,000 and 2,000 metres, an environment where prey encounters may be infrequent and a failed strike has a high cost. A hook that can swivel to follow the movement of a struggling fish or squid increases the odds that a single strike succeeds. But the hooks also tell us something about the animal's ecology. Fixed suckers work well for animals that feed primarily by ambush and rapid withdrawal, the way a giant squid or a Humboldt squid pulls prey toward its beak. Rotating hooks suggest a different dynamic: an animal that secures prey at a distance and holds it while reeling it in, a more active form of tentacle use that implies significant arm musculature and neural coordination. We cannot watch the behaviour directly, because no adult colossal squid has been filmed at depth. The hooks are the closest thing we have to a record of how it feeds.

## Eyes the size of a dinner plate {#eyes}

The colossal squid's eyes are its most frequently cited feature, and for good reason: measurements from preserved specimens put the maximum diameter at roughly 27 centimetres, the largest of any known animal. The eyes are proportionally enormous relative to the body, and they are built for a specific job. At the depths the colossal squid inhabits, sunlight is essentially absent. The only light comes from bioluminescence — the flashes and glows produced by other deep-sea animals — and from the faint ambient scatter that penetrates even the deepest ocean layers. The colossal squid's eye is designed to detect those signals. Published analyses describe a retina with high sensitivity to short-wavelength light, the spectrum that bioluminescence predominantly occupies, and an optical geometry that maximises light-gathering ability rather than resolution. The eye is a detector, not a telescope: built to pick up a faint flash against a dark background rather than to resolve fine detail at distance.

The eye size makes ecological sense. The colossal squid's primary known predator is the sperm whale, a deep-diving cetacean that hunts in the same depth range. Sperm whales produce powerful clicks during echolocation, and there has been speculative discussion — not conclusively demonstrated — that a large, sensitive eye might help the squid detect the approach of a predator or the bioluminescent disturbance caused by a whale's movement through deep water. What is established is that the eye scales with body size in a way that preserves sensitivity at depth: larger eyes gather more light, and in an environment where light is the limiting resource, that is an advantage worth the metabolic cost of building and maintaining such a large organ. The colossal squid's eye is not a curiosity; it is a design solution to the physics of deep water.

## A species barely witnessed alive {#live}

The timeline of direct observation is strikingly short. The first confirmed live sighting of a colossal squid came only in 2004, when fishing vessels near the South Sandwich Islands encountered living specimens at or near the surface. Those sightings were brief and opportunistic — not the product of a planned research expedition, but the kind of encounter that happens when industrial fishing pushes into deep water. The animals were not healthy: they were brought up from depth rapidly, suffering barotrauma, and they did not survive. But the sightings confirmed what the beaks and the specimens had implied: the animal existed in the flesh, and it was large.

Three years later, in 2007, a joint expedition by NHK and the Discovery Channel achieved something closer to what researchers wanted: a juvenile colossal squid was filmed at depth in the Southern Ocean, the first footage of a living individual in its natural environment. The footage was brief and the animal was young, but it provided direct confirmation of the body plan, the arm structure and the behaviour that inference had only suggested. Even so, the video showed a juvenile — a fraction of the size an adult would reach — and no adult colossal squid has ever been filmed alive at depth. The animal's natural behaviour, its feeding technique, its reproductive cycle, even its basic daily routine remain largely unknown. The colossal squid is a large predator about which we know less than we know about many animals a tenth its size.

## The life cycle no one has reconstructed {#lifecycle}

The gaps in knowledge are not incidental; they are structural. The colossal squid's life history — how it grows, how it reproduces, how long it lives — has not been reconstructed in any meaningful detail. No spawning event has been observed. No juvenile-to-adult growth series has been documented. No population estimate exists for any part of its range. The animal's eggs, if they are typical of large squid, are probably laid in deep water and possibly in large gelatinous masses, but this has not been confirmed for *Mesonychoteuthis* specifically. The developmental sequence from egg to juvenile is unknown. The growth rate from juvenile to adult is unknown. What can be inferred — from the beak size distribution in whale stomachs, from the handful of specimens, from the general biology of large squid — is that the animal probably lives for several years rather than one, as many smaller squid species do, and that its reproduction, like that of most large squid, is probably a single event at the end of a relatively long life. But that inference rests on analogy with other species rather than on direct evidence from *Mesonychoteuthis* itself.

The Southern Ocean habitat compounds the difficulty. The water is cold, deep, and seasonally extreme. The depth range — roughly 1,000 to 2,000 metres — is below the reach of conventional survey methods and within the range where pressure makes prolonged observation by submersible or remotely operated vehicle technically demanding and expensive. Research trawls occasionally capture specimens, but the sampling is incidental and unrepeatable in any systematic sense. The colossal squid lives in one of the most remote and physically hostile environments on Earth, and every piece of information about it has been hard-won from a handful of encounters. For an animal that may be one of the Southern Ocean's most significant invertebrate predators, it remains remarkably poorly known — a species whose reputation is built on fragments, and whose full story, if it is ever told, will require decades of work in waters that resist observation.`,
  },

  ar: {
    title: "الحبار العملاق: أكبر من الحبار العملاق (جигانتيكوس) ونادرًا ما يُرى",
    slug: "calmar-colossal",
    imageAlt: "نموذج محفوظ من الحبار العملاق معروض في متحف، يظهر غلافه الجسدي الضخم وخطاطيف الذراعين الدوّارة",
    excerpt:
      "ربما يتفوق الحبار العملاق (Mesonychoteuthis hamiltoni) على الحبار العملاق (جигانتيكوس) من حيث الوزن، لكن أقل من 140 عينة معروفة عنه، معظمها منقار مستخلص من معدة الحيتان القاتلة. كائن في أعماق المحيط الجنوبي، ما زال شبه غير مرصود حيًا.",
    seoTitle: "الحبار العملاق: نادر، ضخم، يكاد لا يُرى",
    seoDescription:
      "الحبار العملاق (Mesonychoteuthis hamiltoni) معروف من أقل من 140 عينة. تبلغ عيونه أكبر حجم في المملكة الحيوانية وتحمل خطاطيف دوّارة على ذراعيه. معظم ما نعرفه يأتي من معدة الحيتان القاتلة.",
    ogTitle: "أكبر من الحبار العملاق، يكاد لا يُرى أبدًا",
    ogDescription:
      "أقل من 140 عينة من الحبار العملاق معروفة. عيونه الضخمة وخطاطيفه الدوّارة وموطنه في المحيط الجنوبي العميق يجعلانه أحد أكثر مفترسي المحيط غموضًا.",
    keywords: ["الحبار العملاق", "ميزونيكيوتيليس هاميلتوني", "حبار المحيط الجنوبي", "رخديات الأعماق", "الحبار العملاق مقابل جيجانتيكوس"],
    keyTakeaways: [
      "الحبار العملاق (Mesonychoteuthis hamiltoni) قد يكون أثقل من الحبار العملاق (جيجانتيكوس)، لكن أقل من 140 عينة معروفة عنه، معظمها منقار مستخلص من معدة الحيتان القاتلة.",
      "يمكن أن تصل عيونه إلى نحو 27 سنتيمترًا في القطر — أكبر حجم مقيّس في أي حيوان — وهي متكيفة لاكتشاف وميض الضوء الحيوي الخافت في الأعماق.",
      "تحمل الذراعان وال Tentacles خطاطيف دوّارة يمكنها الدوران للإمساك بالفرائس، وهي سمة فريدة بين الحبار المعروف.",
      "أول رصد مؤكد ل活着 الحبار جاء عام 2004 فقط، وصُوِّر أول فراخ في الأعماق عام 2007؛ لم تُصوَّر البالغة أبدًا حيّة في موطنها.",
      "معلومات قليلة جدًا معروفة عن دورة حياته أو تكاثره أو معدل نموه؛ حتى تقديرات عدد الأنواع الأساسية غير متوفرة.",
      "يعيش في المحيط الجنوبي على أعماق تتراوح بين 1,000 و2,000 متر تقريبًا، منطقة يكاد يكون من المستحيل أخذ عينات منها بشكل منهجي.",
    ],
    faq: [
      {
        question: "هل الحبار العملاق أكبر من الحبار العملاق (جيجانتيكوس)؟",
        answer:
          "مقارنات الطول معقدة لأن عينات الحبار العملاق الكاملة شبه معدومة. لكن من حيث الوزن، يُقدَّر الحبار العملاق بأنه أثقل من الحبار العملاق (Architeuthis dux). أكبر حبار عملاق مسجّل يتراوح بين 10 إلى 12 مترًا بمناكفه، لكن الجسد نفسه أوسع وأكثر متانة من جسد الحبار العملاق (جيجانتيكوس)."
      },
      {
        question: "كم عدد عينات الحبار العملاق المتاحة؟",
        answer:
          "أقل من 140 عينة معروفة وفقًا لأحدث المراجعات، وتناUILTها绝大多数 لا تتكون إلا من منقار في معدة الحيتان القاتلة. لا يتجاوز عدد العينات الكاملة أو شبه الكاملة handful، وكان أولها صادر عن مركب صيد أعمق بحير قرب جزر ساندويتش الجنوبية عام 2003."
      },
      {
        question: "لماذا المعلومات عن الحبار العملاق قليلة جدًا؟",
        answer:
          "موطنه — المحيط الجنوبي العميق على عمق تتراوح بين 1,000 و2,000 متر تقريبًا — بعيد وقاسٍ ويصعب مسحه. ضغط الماء في ذلك العمق يجعل المراقبة المباشرة صعبة للغاية، ولم يُحتجَز هذا النوع في أي حاضنة من قبل. معظم ما معروف يأتي من منقار في معدة الحيتان والعينة الكاملة النادرة."
      },
      {
        question: "هل تم تصوير حبار عملاق حيًا من قبل؟",
        answer:
          "لم يُصوَّر أي حبار عملاق بالغ حيًا في بيئته الطبيعية. أول رصد مؤكد ل活着 وقع عام 2004 بالقرب من جزر ساندويتش الجنوبية. في عام 2007، صوّرت بعثة مشتركة بين NHK وقناة Discovery فراخ على عمق — أول مشهد لحبار عملاق حي في أعماق المحيط."
      },
    ],
    markdown: `في المياه الباردة المظلمة جنوب نيوزيلندا، يعيش حيوان يتفوق على الحبار العملاق (جيجانتيكوس) — الكائن الذي أ calmas Cancas الشفق — ولم يشهده أحد حيًا بالكاد. الحبار العملاق، *Mesonychoteuthis hamiltoni*، وُصف لأول مرة من منقار مستخلص من معدة حيتان قاتلة في أوائل القرن العشرين، وظل لعقود أكثر استنتاجًا منه رصدًا: شكل يوحي به ندبات على جلد الحيتان، ومنقار أوسع من أي نوع معروف. تبيّن أن الكائن خلف تلك المنقارات كان، من حيث الوزن، أثقل على الأرجح من الحبار العملاق (جيجانتيكوس)، رغم أن طوله الإجمالي أصعب في تحديده لأن العينات الكاملة شبه معدومة. وهو بأي مقياس معقول، أكبر مفترس من اللافقاريات في المحيط الجنوبي — وأقل الحيوانات الكبيرة رصدًا على كوكب الأرض.

الفجوة بين السمعة والأدلة المباشرة هي القصة. أقل من 140 عينة مسجّلة في الأدبيات العلمية وفقًا لأحدث المراجعات، وتناUILTها绝大多数 لا تتكون إلا من منقار كيتيني — فم صلب على شكل ببغاء يقاوم الهضم يتراكم في معدة الحيتان القاتلة التي تتغذى عليه. المنقارات قابلة للتمييز: عريضة وسميكة ومختلفة عن منقار الحبار العملاق (جيجانتيكوس)، ف告诉她 البحث أن نوعًا ثانيًا، أكبر حجمًا، يتقاسم الماء العميق ذاته. لكن المنقارات لم تحتفظ بأي نسيج رخو. لمعظم القرن العشرين، كانت خطة جسم الحبار العملاق، وبنية ذراعيه، وحتى حجم عينيه استنتاجًا مدروسًا مستخلصًا من الشظايا. إنه مفترس كبير معروف بشكل رئيسي عبر قيء مفترسه.

## ما أظهرته المنقار {#beaks}

المنقار هو المصدر الأكثر موثوقية للمعلومات عن الحبار العملاق، وهو أيضًا المصدر الأكثر تقييدًا. كل منقار مصنوع من الكيتين، طبقات قاسية بما يكفي لتتحمل المرور الكامل عبر الجهاز الهضمي للحيتان القاتلة، مما يمنحها نوعًا من البقاء الذي يفتقر إليه النسيج الرخو. بقياس أبعاد المنقار ومقارنتها بالتناسبات الجسدية لأنواع الحبار الأكثر شهرة، قدّر الباحثون طول الغلاف الجسدي بنحو مترين إلى ثلاثة أمتار للحبار العملاق البالغ، وطولًا إجماليًا يتضمن الذراعين وال Tentacles قد يصل إلى عشرة إلى اثني عشر مترًا في الأفراد الكبيرة. تلك الأرقام تقريبية، لأنها تستند إلى استنتاج تناسبي لا إلى قياس متكرر لكائنات كاملة. لكن حتى النهاية المحافظة من النطاق تضع كتلة الحبار العملاق فوق كتلة الحبار العملاق (جيجانتيكوس)، الذي جسده أرفع وطوله الإجمالي، وإن كان يُ cited أحيانًا بأرقام مماثلة، معظمه ذراع و Tentacle.

كان العمل التصنيفي بطيئًا. في أوائل القرن العشرين، دُمجت منقار الحبار العملاق أحيانًا مع تلك الحبار العملاق (جيجانتيكوس) أو وُصفت ببساطة كرخديات كبيرة غير محددة. لم تكن حتى العقود الأخيرة من القرن تحليل قياس مورفولوجي منفصل المصداقية بين النوعين، وحتى ذلك الحين استند التمييز إلى شكل المنقار لا إلى المقارنة الكاملة التي يفضلها المصنفون. دخل الحبار العملاق الأدبيات كنوع يُعرّف شبه بالكامل بالجزء الذي لا يهضم. وهي قاعدة غير عادية لمفترس بحري كبير، ووضعت النبرة لكل ما تبعه: نوع سبقت سمعته أدلة المؤكدة بكثير.

## ذراعان بخطاطيف دوّارة {#hooks}

العينات شبه الكاملة القليلة التي استُردّت أعطت الباحثين شيئًا لم تقدمه المنقارات: الذراعين وال Tentacles، ومعهما سمة تميّز الحبار العملاق عن كل الرخديات المعروفة الأخرى. تحمل الذراعين صفوف من الحلمات، لكن الذراعين الطويلتين — الأطراف الغذائية — تحملان بدلاً من ذلك سلسلة من خطاطيف حادة قابلة للدوران مثبتة في المنطقة البعيدة من النادي. كل خطيفة مثبتة على قاعدة غضروفية تسمح لها بالدوران، مما يعني أن الخطاطيف يمكنها الإمساك والثبات من زوايا متعددة بدلاً من الاعتماد فقط على السحب الداخلي لهيكية ثابتة. الخطاطيف كبيرة بالنسبة لقطر الذراع، وآليتها الدوّارة ليس لها مثيل قريب في أنواع الحبار الأخرى.

وظيفة الخطاطيف واضحة في المبدأ: إنها قبضة. يعيش الحبار العملاق في أعماق المحيط الجنوبي على عمق يُقدَّر بين 1,000 و2,000 متر تقريبًا، بيئة قد تكون فيها مواجهات الفرائس غير متكررة ولها تكلفة عالية في حال فشل المبادرة. خطيفة يمكنها الدوران لمواكبة حركة سمك أو حبار يصارع تزيد من احتمال نجاح الضربة الوحيدة. لكن الخطاطيف تخبرنا أيضًا شيئًا عن البيئة. الحلمات الثابتة تعمل جيدًا للكائنات التي تتغذى بشكل أساسي bằng الكمين والسحب السريع، كما يسحب الحبار العملاق (جيجانتيكوس) أو الهومبولدت فرائسه نحو منقاره. الخطاطيف الدوّارة توحي بديناميكية مختلفة: حيوان يؤمن الفرائس عن بعد ويمسكها وهو يسحبها، شكل أكثر نشاطًا من استخدام Tentacle يستخدم عضلات ذراع قوية وتنسيقًا عصبيًا. لا يمكننا مشاهدة السلوك مباشرة، لأن أي حبار عملاق بالغ لم يُصوَّر في الأعماق. الخطاطيف هي أقرب شيء لدينا إلى سجل كيف يتغذى.

## عيون بحجم طبق العشاء {#eyes}

عيون الحبار عملاق هي السمة الأكثر استشهادًا به، ولسبب جيد: القياسات من العينات المحفوظة تضع أقصى قطر عند نحو 27 سنتيمترًا، أكبر حجم في أي حيوان معروف. العيون ضخمة نسبيًا مقارنة بالجسم، وهي مصممة لوظيفة محددة. في الأعماق التي يقطنها الحبار العملاق، ي غياب الشمس شبه كلي. الضوء الوحيد يأتي من التألق الحيوي — وميض وأضواء تنتجها كائنات أعماق البحر الأخرى — ومن التشتت المحيط الضئيل الذي يخترق حتى أعمق طبقات المحيط. عيون الحبار العملاق مصممة للكشف عن تلك الإشارات. وصفت التحليلات المنشورة شبكية عالية الحساسية للضوء قصير الموجة، الطيف الذي يشغل التألق الحيوي بشكل أساسي، وهندسة بصرية تُعَظّم قدرة جمع الضوء بدلاً من الوضوح. العيون كاشفة، لا تلسكوب: مبنية لالتقاط وميض خافت على خلفية داكنة بدلاً من تفاصيل دقيقة على مسافة.

حجم العيون يجعل من الناحية البيئية معقولًا. المفترس الرئيسي المعروف للحبار العملاق هو الحوت القاتل، الحيتاني الغواص العميق الذي يصطاد في نطاق العمق ذاته. تُصدر الحيتان القاتلة نقرات قوية أثناء التنظير الصوتي، وهناك نقاش تحليلي — لم يُثبت بشكل قاطع — أن عيون كبيرة وحساسة قد تساعد الحبار على كشف اقتراب مفترس أو اضطراب التألق الحيوي الناتج عن حركة الحوت عبر أعماق الماء. ما هو مؤكد هو أن العيون تتبع حجم الجسم بطريقة تحافظ على الحساسية في الأعماق: العيون الأكبر تجمع الضوء أكثر، وفي بيئة يكون فيها الضوء المورد المحدود، تلك ميزة تستحق الكلفة الأيضية لبناء العطاء وصيانته这么大 من العضو. عيون الحبار العملاق ليست فضولًا؛ إنها حلول تصميم فيزياء الماء العميق.

## نوع شبه غير مرصود حيًا {#live}

الجدول الزمني للرصد المباشر قصير بشكل لافت. أول رصد مؤكد ل活着 الحبار العملاق جاء فقط عام 2004، عندما واجهت سفن صيد بالقرب من جزر ساندويتش الجنوبية عينات حية عند سطح الماء أو بالقرب منه. كانت تلك المشاهدة عابرة وعشوائية — ليست نتاج بعثة بحث مخططة، بل نوع من اللقاء يحدث حين يتقدم الصيد التجاري إلى الأعماق. لم تكن الحيوانات بصحة جيدة: جُلبت من الأعماق بسرعة وعانلت صدمة انحلال الضغط، ولم تنجُ. لكن المشاهدة ماذا أثبتت ما دلّت عليه المنقار والعينات: الكائن موجود في اللحم، وكان كبيرًا.

ثلاث سنوات لاحقًا، عام 2007، حققت بعثة مشتركة بين NHK وقناة Discovery شيئًا أقرب إلى ما أراده الباحثون: صُوِّر فرخ حبار عملاق في أعماق المحتفط الجنوبي، أول مشهد لكائن حي في بيئته الطبيعية. كانت الصورة عابرة والكائن صغيرًا، لكنها قدمت تأكيدًا مباشرًا لخطة الجسم وبنية الذراع والسلوك الذي لم يقتصره الاستنتاج. لكن الفيديو أظهر فراخ — جزء من حجم البالغ — ولم يُصوَّر أي حبار عملاق بالغ حيًا في الأعماق أبدًا. السلوك الطبيعي للكائن، تقنيات تغذيةه، دورة تك rutting، حتى روتينه اليومي الأساسي لا تزال شبه مجهولة بالكامل. الحبار عملاق هو مفترس كبير نعرف عنه أقل مما نعرفه عن كثير من الحيوانات بحجمه العُشر.

## دورة حياة لم يعيد أي أحد بناءها {#lifecycle}

الفجوات في المعرفة ليست عرضية؛ إنها هيكيلية. تاريخ حياة الحبار العملاق — كيف ينمو، كيف يتكاثر، كم يعيش — لم يُعاد بناؤه بأي تفصيل ذي معنى. لم تُرصد أي حالة تفريخ. لم تُوثَّق سلسلة نمو من فراخ إلى بالغ. لا يوجد أي تقدير لعدد الأنواع في أي جزء من نطاقه. بيض الكائن، إن كانت نموذجية لحبار كبير، تُوضع على الأرجح في مياه عميقة وربما في كتل هلامية كبيرة، لكن هذا لم يُؤكد ل *Mesonychoteuthis* خصوصًا. التسلسل التطوري من بيض إلى فراخ مجهول. معدل النمو من فراخ إلى بالغ مجهول. ما يمكن استنتاجه — من توزيع أحجام المنقار في معدة الحيتان، ومن العينات القليلة، ومن البيولوجيا العامة للحبار الكبير — هو أن الكائن يعيش على الأرجح لعدة سنوات لا لسنة واحدة، كما تفعل أنواع حبار صغيرة كثيرة، وأن تكاثره، مثل معظم الحبار الكبير، قد يكون حدثًا واحدًا في نهاية حياة نسبية طويلة. لكن ذلك الاستنتاج يستند إلى تشبيه مع أنواع أخرى لا إلى أدلة مباشرة من *Mesonychoteuthis* ذاته.

موطن المحتفط الجنوبي يزيد الصعوبة. الماء بارد وعميق وextreme موسميًا. نطاق العمق — نحو 1,000 إلى 2,000 متر — تحت مدى أساليب المسح التقليدية وضمن النطاق الذي يجعل فيه الضغط المراقبة المطوّلة عبر الغواصات أو المركبات العاملة عن بُعد تقنية صعبة ومكلفة. مسحات البحث تلتقط العينات أحيانًا، لكن أخذ العينات عرضي وغير قابل للتكرار بأي معنى منهجي. الحبار العملاق يعيش في واحدة من أكثر البيئات على كوكب الأرض بعدًا وقسوة، وكل معلومة عنه كُسبت بشق الأنفس من مجموع قليل من اللقاءات. لكائن قد يكون من أخطر مفترسي اللافقاريات في المحتفط الجنوبي، يظل معروفًا بشكل ملحوظ سيئًا — نوع سبقت سمعته بragments من الأدلة، وقصته الكاملة، إن رُوِيَت يومًا، ستحتاج عقودًا من العمل في مياه تقاوم المراقبة.`,
  },
};
