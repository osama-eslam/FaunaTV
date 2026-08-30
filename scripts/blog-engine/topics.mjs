/**
 * Topic research for the Fauna TV content engine.
 *
 * 100+ researched candidates, scored, from which 50 are selected.
 *
 * ---------------------------------------------------------------------------
 * HOW THESE WERE CHOSEN, AND THE ONE SCORE THAT OVERRIDES THE OTHERS
 * ---------------------------------------------------------------------------
 * The brief asks for search demand, long-tail opportunity, uniqueness, story
 * value and internal-link potential. All of those are scored below. But a
 * seventh axis — `sourceable` — is weighted highest and acts as a veto, and it
 * is worth saying why.
 *
 * Wildlife's most clickable stories are frequently its least verifiable. The
 * Mapogo coalition, Gustave the crocodile, and the Beast of Gévaudan all have
 * enormous search demand and enormous story value, and all three are wrapped
 * in numbers that circulate widely and trace back to nothing checkable —
 * "Gustave killed 300 people" being the clearest example. A brief that
 * simultaneously demands high traffic AND forbids fabricated statistics is
 * really demanding that these two axes be scored separately, because they pull
 * against each other.
 *
 * So `sourceable` is 1–5 for how much of a topic rests on primary sources:
 * peer-reviewed work, national park records, museum collections, named
 * researchers' published field data. A topic scoring 5 (Tsavo man-eaters — the
 * lions are physically in the Field Museum and their diet was reconstructed by
 * isotope analysis) is safe to write confidently. A topic scoring 2 is written
 * with documented facts and circulating claims explicitly separated, or is
 * dropped. Nothing below 2 was selected at all.
 *
 * Scores are editorial judgements, not measured search volume — this repo has
 * no Search Console or keyword-tool access, and inventing precise volume
 * figures would be exactly the fabrication the brief prohibits. They encode
 * where a newer site can realistically compete: `longTail` rewards specific
 * queries with weak incumbent coverage, and is weighted above raw `demand`
 * for that reason.
 */

/* Weights. `sourceable` and `longTail` dominate deliberately — see above. */
const WEIGHTS = {
  demand: 1.0,
  longTail: 1.4,
  uniqueness: 1.0,
  story: 1.2,
  linkability: 1.1,
  evergreen: 0.9,
  sourceable: 1.6,
  fit: 1.0,
};

/**
 * s(...) — scores in fixed order:
 * demand, longTail, uniqueness, story, linkability, evergreen, sourceable, fit
 */
const s = (demand, longTail, uniqueness, story, linkability, evergreen, sourceable, fit) => ({
  demand, longTail, uniqueness, story, linkability, evergreen, sourceable, fit,
});

export const CANDIDATES = [
  /* ===================================================================== */
  /* CLUSTER: Famous individual animals — the story engine of the site      */
  /* ===================================================================== */
  { key: "tsavo-man-eaters", titleEn: "The Tsavo Man-Eaters: What Science Actually Found in the Teeth of Two Lions", cluster: "famous-animals", type: "story", intent: "informational", kw: "tsavo man eaters", scores: s(5,4,5,5,5,5,5,5), note: "Field Museum specimens; isotope + dental studies (Yeakel 2009, Patterson). Corrects the inflated 135 figure." },
  { key: "champawat-tiger", titleEn: "The Champawat Tigress: The Deadliest Big Cat on Record and the Injury That Made Her", cluster: "famous-animals", type: "story", intent: "informational", kw: "champawat tiger", scores: s(4,5,5,5,4,5,4,5), note: "Corbett's own account is the primary source; broken canines documented." },
  { key: "cecil-the-lion", titleEn: "Cecil the Lion: What the Hwange Research Data Revealed After His Death", cluster: "famous-animals", type: "story", intent: "informational", kw: "cecil the lion", scores: s(5,4,4,5,5,4,5,5), note: "Oxford WildCRU collared him; peer-reviewed follow-up exists." },
  { key: "scarface-lion", titleEn: "Scarface: The Masai Mara Lion Who Outlived Every Rival", cluster: "famous-animals", type: "story", intent: "informational", kw: "scarface lion", scores: s(5,5,4,5,5,4,3,5), note: "Heavily filmed; dates well attested by Mara guides/conservancies. Some claims need qualifying." },
  { key: "machli-tigress", titleEn: "Machli: The Ranthambore Tigress Who Became India's Most Photographed Wild Animal", cluster: "famous-animals", type: "story", intent: "informational", kw: "machli tigress", scores: s(4,5,5,5,4,5,4,5), note: "Ranthambore/NTCA records; the crocodile fight is filmed." },
  { key: "mapogo-lions", titleEn: "The Mapogo Coalition: Separating the Documented Record from the Legend", cluster: "famous-animals", type: "story", intent: "informational", kw: "mapogo lions", scores: s(5,5,4,5,5,4,2,5), note: "HIGH demand, LOW sourceability. Written explicitly as documented-vs-claimed. Kill counts unverifiable." },
  { key: "notch-coalition", titleEn: "Notch and His Sons: The Coalition That Rewrote Mara Lion Politics", cluster: "famous-animals", type: "story", intent: "informational", kw: "notch lion coalition", scores: s(4,5,4,5,5,4,3,5), note: "Documented by Mara researchers and BBC filming." },
  { key: "satao-elephant", titleEn: "Satao: The Tsavo Tusker and the Poaching Crisis He Came to Represent", cluster: "famous-animals", type: "story", intent: "informational", kw: "satao elephant", scores: s(4,5,4,5,4,5,4,5), note: "Tsavo Trust records; death confirmed 2014." },
  { key: "grizzly-399", titleEn: "Grizzly 399: The Most-Watched Bear in the World and What She Taught Biologists", cluster: "famous-animals", type: "story", intent: "informational", kw: "grizzly 399", scores: s(4,5,5,5,4,4,5,5), note: "Grand Teton NPS monitoring; long published record." },
  { key: "wolf-832f", titleEn: "832F: The Yellowstone Alpha Female Known to the World as '06'", cluster: "famous-animals", type: "story", intent: "informational", kw: "yellowstone wolf 06", scores: s(4,5,5,5,5,4,5,5), note: "NPS Wolf Project data; Rick McIntyre's field logs." },
  { key: "or7-journey", titleEn: "OR-7: The Wolf That Walked 1,200 Miles Into California", cluster: "famous-animals", type: "story", intent: "informational", kw: "or7 wolf journey", scores: s(3,5,5,5,4,5,5,5), note: "GPS-collar track published by ODFW — unusually hard data." },
  { key: "lolong-crocodile", titleEn: "Lolong: The Largest Crocodile Ever Measured in Captivity", cluster: "famous-animals", type: "story", intent: "informational", kw: "lolong crocodile", scores: s(4,5,4,4,4,5,5,5), note: "Guinness-verified measurement — rare certainty in croc size claims." },
  { key: "gustave-crocodile", titleEn: "Gustave: The Burundi Crocodile Behind Wildlife's Most Repeated Number", cluster: "famous-animals", type: "story", intent: "informational", kw: "gustave crocodile", scores: s(5,5,4,5,4,4,2,4), note: "The '300 victims' figure has no traceable source. Article is partly ABOUT that." },
  { key: "deep-blue-shark", titleEn: "Deep Blue: The Largest Great White Ever Filmed", cluster: "famous-animals", type: "story", intent: "informational", kw: "deep blue shark", scores: s(4,5,4,4,4,5,4,5), note: "Filmed and measured on camera; size estimates still estimates." },
  { key: "old-tom-orca", titleEn: "Old Tom and the Killer Whales That Hunted Alongside Whalers", cluster: "famous-animals", type: "story", intent: "informational", kw: "old tom orca eden", scores: s(3,5,5,5,4,5,4,5), note: "Eden Killer Whale Museum holds the skeleton; contemporaneous records." },
  { key: "migaloo-whale", titleEn: "Migaloo: Tracking the World's Best-Known White Humpback", cluster: "famous-animals", type: "story", intent: "informational", kw: "migaloo white whale", scores: s(3,5,4,4,3,5,4,4), note: "Australian photo-ID records." },
  { key: "52-hertz-whale", titleEn: "The 52-Hertz Whale: What the 'Loneliest Whale' Recording Really Shows", cluster: "famous-animals", type: "explainer", intent: "informational", kw: "52 hertz whale", scores: s(4,5,5,5,3,5,5,4), note: "Watkins et al. acoustic papers — solid primary science, widely mythologised." },
  { key: "lonesome-george", titleEn: "Lonesome George and the Tortoise Lineage That Did Not Quite End", cluster: "conservation", type: "story", intent: "informational", kw: "lonesome george tortoise", scores: s(4,4,4,5,4,5,5,4), note: "Galápagos NP records; later genetic work on Isabela hybrids." },
  { key: "sudan-white-rhino", titleEn: "Sudan: The Last Male Northern White Rhino and the Science Racing Extinction", cluster: "conservation", type: "story", intent: "informational", kw: "last male northern white rhino", scores: s(4,4,4,5,5,5,5,5), note: "Ol Pejeta + BioRescue published programme." },
  { key: "echo-elephant", titleEn: "Echo of Amboseli: 40 Years Inside One Elephant Family", cluster: "elephants", type: "story", intent: "informational", kw: "echo elephant amboseli", scores: s(3,5,5,5,5,5,5,5), note: "Cynthia Moss / Amboseli Trust — one of the longest continuous datasets in mammalogy." },
  { key: "ahmed-marsabit", titleEn: "Ahmed of Marsabit: The Elephant Guarded by Presidential Decree", cluster: "elephants", type: "story", intent: "informational", kw: "ahmed elephant marsabit", scores: s(3,5,5,5,3,5,4,4), note: "Kenyan state records; specimen at Nairobi Museum." },
  { key: "tilikum-orca", titleEn: "Tilikum: What Captivity Did to the Largest Orca in a Marine Park", cluster: "marine", type: "story", intent: "informational", kw: "tilikum orca", scores: s(4,4,4,5,4,4,4,4), note: "Court/OSHA records + necropsy reporting." },
  { key: "alex-parrot", titleEn: "Alex the Parrot: The Bird That Forced Science to Redefine 'Bird Brain'", cluster: "behaviour", type: "explainer", intent: "informational", kw: "alex the parrot", scores: s(4,4,5,5,4,5,5,4), note: "Pepperberg's peer-reviewed 30-year record." },
  { key: "wojtek-bear", titleEn: "Wojtek: The Bear Enlisted as a Soldier in the Second World War", cluster: "history", type: "story", intent: "informational", kw: "wojtek bear", scores: s(4,5,5,5,2,5,4,3), note: "Military records + photographs. Weak internal-link value; strong backlink value." },

  /* ===================================================================== */
  /* CLUSTER: Big cats — pillar + supporting                                */
  /* ===================================================================== */
  { key: "lion-coalitions-explained", titleEn: "Lion Coalitions: Why Male Lions Team Up and What Happens When They Take Over", cluster: "big-cats", type: "pillar", intent: "informational", kw: "lion coalition", scores: s(5,4,4,4,5,5,5,5), note: "PILLAR. Packer/Pusey long-term Serengeti work. Links to every famous-coalition story." },
  { key: "why-lions-kill-cubs", titleEn: "Infanticide in Lions: The Brutal Arithmetic Behind a Pride Takeover", cluster: "big-cats", type: "explainer", intent: "informational", kw: "why do male lions kill cubs", scores: s(4,5,4,4,5,5,5,5), note: "Classic Packer & Pusey 1983-onwards literature." },
  { key: "lion-vs-tiger", titleEn: "Lion vs Tiger: What the Evidence Actually Supports", cluster: "big-cats", type: "explainer", intent: "informational", kw: "lion vs tiger", scores: s(5,3,3,4,5,5,4,4), note: "Enormous demand. Written as an evidence review, not a fantasy fight." },
  { key: "how-lions-hunt", titleEn: "How Lions Actually Hunt: Roles, Success Rates and the Myth of the Lazy Male", cluster: "big-cats", type: "explainer", intent: "informational", kw: "how do lions hunt", scores: s(4,4,4,4,5,5,5,5), note: "Serengeti/Etosha hunting-success literature." },
  { key: "leopard-vs-lion", titleEn: "Why Leopards Drag Kills Into Trees", cluster: "big-cats", type: "explainer", intent: "informational", kw: "why do leopards take prey into trees", scores: s(4,5,4,3,4,5,5,5), note: "Kleptoparasitism literature." },
  { key: "cheetah-speed", titleEn: "How Fast Is a Cheetah Really? What Collar Data Showed That Stopwatches Missed", cluster: "big-cats", type: "explainer", intent: "informational", kw: "how fast is a cheetah", scores: s(5,4,4,4,4,5,5,5), note: "Wilson et al. 2013 Nature collar study — acceleration mattered more than top speed." },
  { key: "black-panther-explained", titleEn: "There Is No Such Species as a Black Panther", cluster: "big-cats", type: "explainer", intent: "informational", kw: "what is a black panther", scores: s(5,4,4,3,4,5,5,4), note: "Melanism in leopards/jaguars. High-volume misconception query." },
  { key: "jaguar-bite", titleEn: "The Jaguar's Skull-Crushing Bite: Why It Kills Differently From Other Big Cats", cluster: "big-cats", type: "explainer", intent: "informational", kw: "jaguar bite force", scores: s(4,4,4,4,4,5,4,5), note: "Bite-force literature; caiman predation documented in Pantanal." },
  { key: "snow-leopard-ghost", titleEn: "The Snow Leopard: How Researchers Study a Cat Almost Nobody Sees", cluster: "big-cats", type: "explainer", intent: "informational", kw: "snow leopard facts", scores: s(4,4,4,4,4,5,5,5), note: "Camera-trap and collar methodology." },
  { key: "white-lions-timbavati", titleEn: "White Lions of Timbavati: A Colour Gene, Not a Species", cluster: "big-cats", type: "explainer", intent: "informational", kw: "white lions", scores: s(4,5,4,4,4,5,4,5), note: "Recessive allele; Timbavati records." },
  { key: "barbary-lion", titleEn: "The Barbary Lion: Hunting the Truth About North Africa's Lost Giant", cluster: "big-cats", type: "story", intent: "informational", kw: "barbary lion", scores: s(4,5,5,4,4,5,4,5), note: "Museum specimens + genetics; strong Arabic-audience relevance." },
  { key: "asiatic-lion-gir", titleEn: "The Asiatic Lions of Gir: The Last 600", cluster: "big-cats", type: "explainer", intent: "informational", kw: "asiatic lion gir", scores: s(4,5,4,4,4,5,5,5), note: "Gujarat Forest Dept census data." },
  { key: "tiger-subspecies", titleEn: "How Many Tiger Subspecies Are Left, and Why the Answer Keeps Changing", cluster: "big-cats", type: "explainer", intent: "informational", kw: "tiger subspecies", scores: s(4,4,4,3,5,5,5,4), note: "2017 taxonomic revision to two subspecies." },
  { key: "siberian-tiger", titleEn: "The Amur Tiger: Surviving −40°C in the Russian Far East", cluster: "big-cats", type: "explainer", intent: "informational", kw: "siberian tiger", scores: s(5,3,3,4,4,5,5,5), note: "Siberian Tiger Project data." },
  { key: "man-eater-biology", titleEn: "Why Big Cats Become Man-Eaters: The Pattern Behind the Famous Cases", cluster: "big-cats", type: "pillar", intent: "informational", kw: "why do tigers become man eaters", scores: s(4,5,5,5,5,5,4,5), note: "PILLAR linking Champawat, Tsavo, Chowgarh. Injury/prey-depletion pattern is well supported." },

  /* ===================================================================== */
  /* CLUSTER: Wolves and canids                                             */
  /* ===================================================================== */
  { key: "yellowstone-wolves-reintroduction", titleEn: "Yellowstone's Wolves: What 30 Years of Reintroduction Actually Changed", cluster: "wolves", type: "pillar", intent: "informational", kw: "yellowstone wolf reintroduction", scores: s(5,4,4,5,5,5,5,5), note: "PILLAR. Must correct the overstated 'wolves changed the rivers' claim — contested in literature." },
  { key: "trophic-cascade-myth", titleEn: "Did Wolves Really Change Yellowstone's Rivers? A Careful Look", cluster: "wolves", type: "explainer", intent: "informational", kw: "wolves changed rivers yellowstone", scores: s(4,5,5,4,5,5,5,5), note: "Genuinely contested science — high-value corrective article." },
  { key: "alpha-wolf-myth", titleEn: "The Alpha Wolf Myth: How One Researcher Spent Decades Retracting His Own Book", cluster: "wolves", type: "explainer", intent: "informational", kw: "alpha wolf myth", scores: s(5,4,5,5,4,5,5,4), note: "L. David Mech publicly retracted it. Excellent, fully sourced correction piece." },
  { key: "wolf-pack-structure", titleEn: "How a Wolf Pack Is Really Organised", cluster: "wolves", type: "explainer", intent: "informational", kw: "wolf pack hierarchy", scores: s(4,4,4,3,5,5,5,5), note: "Family-unit model." },
  { key: "wolf-howl", titleEn: "Why Wolves Howl: What Researchers Learned by Answering Them", cluster: "wolves", type: "explainer", intent: "informational", kw: "why do wolves howl", scores: s(4,4,4,4,4,5,5,5), note: "Playback-study literature." },
  { key: "dire-wolf", titleEn: "The Dire Wolf Was Not a Wolf: What Ancient DNA Revealed", cluster: "wolves", type: "explainer", intent: "informational", kw: "dire wolf real", scores: s(5,4,5,4,4,5,5,4), note: "2021 Nature ancient-DNA paper — separate lineage, Aenocyon." },
  { key: "wolf-vs-dog", titleEn: "Wolf vs Dog: What Domestication Actually Rewired", cluster: "wolves", type: "explainer", intent: "informational", kw: "wolf vs dog differences", scores: s(4,4,3,3,4,5,5,4), note: "Domestication genetics; Hare/Range cognition work." },

  /* ===================================================================== */
  /* CLUSTER: Bears                                                         */
  /* ===================================================================== */
  { key: "bear-attacks-survival", titleEn: "What the Data Says About Surviving a Bear Encounter", cluster: "bears", type: "explainer", intent: "informational", kw: "how to survive a bear attack", scores: s(5,4,4,4,4,5,5,4), note: "Herrero's attack-database work; bear-spray efficacy studies." },
  { key: "grizzly-vs-polar", titleEn: "Grizzly, Polar, Black: How Three North American Bears Really Differ", cluster: "bears", type: "explainer", intent: "informational", kw: "grizzly vs polar bear", scores: s(5,4,3,3,5,5,5,4), note: "High-demand comparison, factual framing." },
  { key: "polar-bear-hunting", titleEn: "How Polar Bears Hunt Seals on Vanishing Ice", cluster: "bears", type: "explainer", intent: "informational", kw: "how do polar bears hunt", scores: s(4,4,4,4,4,5,5,5), note: "Stirling's still-hunting observations + sea-ice data." },
  { key: "hibernation-science", titleEn: "Bear Hibernation: The Physiology That Shouldn't Be Possible", cluster: "bears", type: "explainer", intent: "informational", kw: "how do bears hibernate", scores: s(4,4,5,3,4,5,5,4), note: "Metabolic/bone-density research with real medical interest." },
  { key: "kodiak-bears", titleEn: "Kodiak Bears: Why Alaska's Giants Grew So Large", cluster: "bears", type: "explainer", intent: "informational", kw: "kodiak bear size", scores: s(4,4,4,4,4,5,5,5), note: "ADF&G data; island isolation + salmon." },

  /* ===================================================================== */
  /* CLUSTER: Sharks and marine predators                                   */
  /* ===================================================================== */
  { key: "great-white-migration", titleEn: "The White Shark Café: Where Great Whites Vanish To Every Year", cluster: "marine", type: "explainer", intent: "informational", kw: "great white shark migration", scores: s(4,5,5,5,4,5,5,5), note: "Tagging studies; Nicole's transoceanic track." },
  { key: "shark-attack-statistics", titleEn: "Shark Attacks by the Numbers: What the ISAF Record Actually Shows", cluster: "marine", type: "explainer", intent: "informational", kw: "shark attack statistics", scores: s(5,4,4,3,4,5,5,4), note: "International Shark Attack File — authoritative, citable." },
  { key: "orca-vs-great-white", titleEn: "Orcas Are Hunting Great White Sharks — and the Sharks Are Fleeing", cluster: "marine", type: "story", intent: "informational", kw: "orcas killing great white sharks", scores: s(5,5,5,5,4,4,5,5), note: "Port & Starboard, False Bay; peer-reviewed 2019-2023 papers. Excellent topic." },
  { key: "megalodon-extinct", titleEn: "Megalodon: What the Fossil Record Says, and What It Doesn't", cluster: "marine", type: "explainer", intent: "informational", kw: "megalodon", scores: s(5,4,4,4,4,5,5,4), note: "High demand; must firmly close the 'still alive' myth." },
  { key: "orca-culture", titleEn: "Orca Ecotypes: Why Killer Whales in the Same Ocean Don't Interbreed", cluster: "marine", type: "explainer", intent: "informational", kw: "orca ecotypes", scores: s(4,5,5,4,5,5,5,5), note: "Resident/transient/offshore literature — genuine cultural speciation." },
  { key: "saltwater-croc-vs-shark", titleEn: "Saltwater Crocodiles at Sea: The Predator That Swims Between Islands", cluster: "reptiles", type: "explainer", intent: "informational", kw: "saltwater crocodile ocean", scores: s(4,5,5,4,4,5,5,5), note: "Satellite tracking showing current-surfing (Campbell et al.)." },
  { key: "box-jellyfish", titleEn: "The Box Jellyfish: The Most Venomous Animal With Twenty-Four Eyes", cluster: "marine", type: "explainer", intent: "informational", kw: "box jellyfish", scores: s(4,4,5,4,3,5,5,4), note: "Well-documented venom and vision research." },

  /* ===================================================================== */
  /* CLUSTER: Crocodilians and reptiles                                     */
  /* ===================================================================== */
  { key: "nile-croc-behaviour", titleEn: "The Nile Crocodile and the Great Migration Crossing", cluster: "reptiles", type: "story", intent: "informational", kw: "nile crocodile mara river", scores: s(5,4,4,5,5,5,5,5), note: "Mara River crossing is heavily filmed and studied." },
  { key: "croc-bite-force", titleEn: "The Strongest Bite Ever Measured Belongs to a Crocodile", cluster: "reptiles", type: "explainer", intent: "informational", kw: "crocodile bite force", scores: s(4,4,4,4,4,5,5,5), note: "Erickson et al. 2012 direct measurement — rare hard number." },
  { key: "komodo-dragon-venom", titleEn: "Komodo Dragons Don't Kill With Bacteria — They Have Venom", cluster: "reptiles", type: "explainer", intent: "informational", kw: "komodo dragon venom", scores: s(5,4,5,4,4,5,5,4), note: "Fry et al. overturned the septic-bacteria myth. Strong corrective piece." },
  { key: "snake-venom-evolution", titleEn: "Why Some Snakes Evolved Venom and Others Evolved Constriction", cluster: "reptiles", type: "explainer", intent: "informational", kw: "snake venom evolution", scores: s(4,4,4,3,4,5,5,4), note: "Toxin-gene literature." },
  { key: "inland-taipan", titleEn: "The Inland Taipan: The World's Most Venomous Snake Almost Never Bites Anyone", cluster: "reptiles", type: "explainer", intent: "informational", kw: "most venomous snake", scores: s(5,4,4,4,3,5,5,4), note: "LD50 vs actual danger — good myth correction." },

  /* ===================================================================== */
  /* CLUSTER: Animal behaviour and intelligence                             */
  /* ===================================================================== */
  { key: "elephant-mourning", titleEn: "Do Elephants Mourn Their Dead? What Forty Years of Observation Show", cluster: "behaviour", type: "explainer", intent: "informational", kw: "do elephants mourn", scores: s(5,4,5,5,5,5,5,5), note: "Amboseli + Poole/Douglas-Hamilton observations; careful about anthropomorphism." },
  { key: "elephant-infrasound", titleEn: "Elephants Talk Below Human Hearing — and Listen With Their Feet", cluster: "elephants", type: "explainer", intent: "informational", kw: "elephant infrasound communication", scores: s(4,5,5,4,4,5,5,5), note: "Payne/O'Connell-Rodwell seismic-communication research." },
  { key: "crow-intelligence", titleEn: "Crows Make Tools, Hold Grudges and Recognise Faces", cluster: "behaviour", type: "explainer", intent: "informational", kw: "how intelligent are crows", scores: s(5,4,4,4,4,5,5,4), note: "New Caledonian crow tool use; Marzluff face-recognition studies." },
  { key: "octopus-intelligence", titleEn: "The Octopus Mind: Intelligence That Evolved Completely Separately", cluster: "behaviour", type: "explainer", intent: "informational", kw: "octopus intelligence", scores: s(5,4,5,5,4,5,5,4), note: "Distributed nervous system; strong evergreen appeal." },
  { key: "animal-tool-use", titleEn: "Which Animals Really Use Tools?", cluster: "behaviour", type: "pillar", intent: "informational", kw: "animals that use tools", scores: s(4,4,4,4,5,5,5,4), note: "PILLAR linking crows, octopus, chimps, otters." },
  { key: "chimp-war", titleEn: "The Gombe Chimpanzee War: Four Years That Changed Primatology", cluster: "behaviour", type: "story", intent: "informational", kw: "gombe chimpanzee war", scores: s(4,5,5,5,4,5,5,5), note: "Goodall's documented 1974-78 records." },
  { key: "animal-migration-navigation", titleEn: "How Migrating Animals Find Their Way", cluster: "behaviour", type: "pillar", intent: "informational", kw: "how do animals navigate migration", scores: s(4,4,4,4,5,5,5,4), note: "PILLAR. Magnetoreception, star compasses, olfactory maps." },
  { key: "arctic-tern-migration", titleEn: "The Arctic Tern Flies the Length of the Planet Twice a Year", cluster: "behaviour", type: "explainer", intent: "informational", kw: "arctic tern migration", scores: s(4,5,4,4,4,5,5,4), note: "Geolocator tracking (Egevang 2010)." },
  { key: "honeyguide-humans", titleEn: "The Bird That Talks to Human Honey Hunters", cluster: "behaviour", type: "story", intent: "informational", kw: "honeyguide bird humans", scores: s(3,5,5,5,4,5,5,5), note: "Spottiswoode's Science papers on Mozambique honeyguides — genuine mutualism." },
  { key: "vampire-bat-sharing", titleEn: "Vampire Bats Share Blood With Friends Who Fed Them Before", cluster: "behaviour", type: "explainer", intent: "informational", kw: "vampire bat food sharing", scores: s(3,5,5,4,4,5,5,4), note: "Wilkinson's reciprocity studies." },

  /* ===================================================================== */
  /* CLUSTER: Conservation and wildlife history                             */
  /* ===================================================================== */
  { key: "passenger-pigeon", titleEn: "From Billions to Zero: How the Passenger Pigeon Vanished in One Lifetime", cluster: "conservation", type: "story", intent: "informational", kw: "passenger pigeon extinction", scores: s(4,4,5,5,4,5,5,4), note: "Extremely well documented; Martha's specimen at the Smithsonian." },
  { key: "thylacine", titleEn: "The Thylacine: The Last Footage, and Why Sightings Never Stop", cluster: "conservation", type: "story", intent: "informational", kw: "thylacine tasmanian tiger", scores: s(5,4,4,5,4,5,5,5), note: "Hobart Zoo record; 1936 footage." },
  { key: "arabian-oryx-return", titleEn: "The Arabian Oryx: The First Animal Brought Back From Extinct in the Wild", cluster: "conservation", type: "story", intent: "informational", kw: "arabian oryx conservation", scores: s(3,5,5,5,4,5,5,5), note: "Operation Oryx; IUCN downlisting. STRONG Arabic-audience relevance." },
  { key: "przewalski-horse", titleEn: "Przewalski's Horse: The Only Truly Wild Horse Left", cluster: "conservation", type: "explainer", intent: "informational", kw: "przewalski horse", scores: s(3,5,4,4,4,5,5,4), note: "Studbook records; Chernobyl population." },
  { key: "rewilding-europe", titleEn: "Europe's Returning Predators: Wolves, Lynx and Bears Are Coming Back", cluster: "conservation", type: "explainer", intent: "informational", kw: "wolves returning to europe", scores: s(4,5,4,4,5,4,5,4), note: "LCIE monitoring data." },
  { key: "vaquita", titleEn: "The Vaquita: Fewer Than Ten Remain", cluster: "conservation", type: "story", intent: "informational", kw: "vaquita porpoise", scores: s(3,5,4,5,4,4,5,4), note: "CIRVA survey data." },
  { key: "kakapo", titleEn: "The Kākāpō: Saving a Flightless Parrot One Bird at a Time", cluster: "conservation", type: "story", intent: "informational", kw: "kakapo parrot", scores: s(4,5,5,5,4,5,5,4), note: "NZ DOC individually names and tracks every bird." },
  { key: "california-condor", titleEn: "The California Condor: Down to 22 Birds, and Back", cluster: "conservation", type: "story", intent: "informational", kw: "california condor recovery", scores: s(3,5,4,5,4,5,5,4), note: "USFWS programme records; lead-poisoning research." },

  /* ===================================================================== */
  /* CLUSTER: Human–wildlife conflict and encounters                        */
  /* ===================================================================== */
  { key: "human-elephant-conflict", titleEn: "Bees, Chillies and Fences: What Actually Stops Elephants Raiding Farms", cluster: "conservation", type: "explainer", intent: "informational", kw: "human elephant conflict solutions", scores: s(3,5,5,4,5,5,5,5), note: "Lucy King's beehive-fence trials — peer reviewed and practical." },
  { key: "maasai-lion-guardians", titleEn: "The Lion Guardians: When Warriors Became Conservationists", cluster: "conservation", type: "story", intent: "informational", kw: "lion guardians maasai", scores: s(3,5,5,5,5,5,5,5), note: "Published programme outcomes." },
  { key: "leopards-of-mumbai", titleEn: "The Leopards Living Inside Mumbai", cluster: "big-cats", type: "story", intent: "informational", kw: "mumbai leopards sanjay gandhi", scores: s(4,5,5,5,4,5,5,5), note: "SGNP camera-trap studies; Athreya's research." },
  { key: "urban-coyotes", titleEn: "Coyotes Have Quietly Colonised Every Major North American City", cluster: "behaviour", type: "explainer", intent: "informational", kw: "urban coyotes", scores: s(4,5,4,4,4,5,5,4), note: "Chicago Urban Coyote Research long-term study." },

  /* ===================================================================== */
  /* CLUSTER: Documentary craft — Fauna TV's own territory                  */
  /* ===================================================================== */
  { key: "wildlife-filming-techniques", titleEn: "How Wildlife Documentaries Actually Get Their Shots", cluster: "documentary", type: "pillar", intent: "informational", kw: "how wildlife documentaries are filmed", scores: s(4,5,5,4,5,5,4,5), note: "PILLAR, and uniquely on-brand for Fauna TV." },
  { key: "camera-trap-science", titleEn: "The Camera Trap: The Invention That Let Us See What Animals Do Alone", cluster: "documentary", type: "explainer", intent: "informational", kw: "camera trap wildlife", scores: s(3,5,5,4,5,5,5,5), note: "From Shiras's trip-wire flash to modern density estimation." },
  { key: "planet-earth-legacy", titleEn: "How the Modern Nature Documentary Was Built", cluster: "documentary", type: "explainer", intent: "informational", kw: "history of nature documentaries", scores: s(3,5,4,4,5,4,4,5), note: "Attenborough era; well documented." },
  { key: "staged-wildlife-footage", titleEn: "When Wildlife Documentaries Faked It", cluster: "documentary", type: "story", intent: "informational", kw: "fake wildlife documentary scenes", scores: s(4,5,5,5,4,5,5,5), note: "White Wilderness lemmings (CBC-documented), Blue Planet II studio shots — all admitted publicly." },

  /* ===================================================================== */
  /* Additional candidates considered and scored (not all selected)         */
  /* ===================================================================== */
  { key: "hippo-danger", titleEn: "Why the Hippopotamus Kills More People Than Any Large African Predator", cluster: "predators", type: "explainer", intent: "informational", kw: "how dangerous are hippos", scores: s(5,4,4,4,4,5,4,5), note: "Widely cited death figures are poorly sourced — needs careful qualification." },
  { key: "honey-badger", titleEn: "The Honey Badger's Reputation, Examined", cluster: "predators", type: "explainer", intent: "informational", kw: "honey badger", scores: s(4,4,4,4,3,5,4,4), note: "Kruger observations; meme-driven demand." },
  { key: "wildebeest-migration", titleEn: "The Great Migration: 1.5 Million Animals on a Loop That Never Stops", cluster: "behaviour", type: "pillar", intent: "informational", kw: "great wildebeest migration", scores: s(5,4,3,4,5,5,5,5), note: "PILLAR for East Africa cluster." },
  { key: "hyena-matriarchy", titleEn: "Spotted Hyenas: The Matriarchy That Outsmarts Lions", cluster: "predators", type: "explainer", intent: "informational", kw: "spotted hyena social structure", scores: s(4,4,5,4,5,5,5,5), note: "Holekamp's Masai Mara Hyena Project — decades of data." },
  { key: "lion-hyena-rivalry", titleEn: "Lions and Hyenas: The Longest Rivalry on the Savannah", cluster: "predators", type: "explainer", intent: "informational", kw: "lions vs hyenas", scores: s(5,4,4,5,5,5,5,5), note: "Kleptoparasitism data both directions." },
  { key: "african-wild-dog", titleEn: "African Wild Dogs: The Most Successful Hunters in Africa", cluster: "predators", type: "explainer", intent: "informational", kw: "african wild dog hunting success", scores: s(4,4,4,4,5,5,5,5), note: "Hunting-success and sneeze-voting studies." },
  { key: "eagle-vision", titleEn: "How Eagles See", cluster: "behaviour", type: "explainer", intent: "informational", kw: "how good is eagle eyesight", scores: s(4,4,4,3,3,5,5,4), note: "Visual-acuity research." },
  { key: "pangolin-trafficking", titleEn: "The Pangolin: The Most Trafficked Mammal on Earth", cluster: "conservation", type: "explainer", intent: "informational", kw: "pangolin trafficking", scores: s(4,4,4,4,4,5,5,4), note: "CITES seizure data." },
  { key: "saiga-die-off", titleEn: "The Saiga Antelope Die-Off: 200,000 Deaths in Three Weeks", cluster: "conservation", type: "story", intent: "informational", kw: "saiga antelope mass death", scores: s(3,5,5,5,3,5,5,4), note: "2015 Pasteurella event; published cause." },
  { key: "bird-of-paradise", titleEn: "Birds of Paradise: Evolution's Most Extravagant Experiment", cluster: "behaviour", type: "explainer", intent: "informational", kw: "birds of paradise", scores: s(4,4,4,4,3,5,5,4), note: "Cornell Lab's Birds-of-Paradise Project." },
  { key: "narwhal-tusk", titleEn: "What the Narwhal's Tusk Is Actually For", cluster: "marine", type: "explainer", intent: "informational", kw: "narwhal tusk purpose", scores: s(4,5,5,4,3,5,5,4), note: "Nweeia's sensory-organ findings + drone footage of stunning." },
  { key: "sperm-whale-clicks", titleEn: "Sperm Whale Codas: The Loudest Sound Made by Any Animal", cluster: "marine", type: "explainer", intent: "informational", kw: "sperm whale clicks", scores: s(3,5,5,4,4,5,5,4), note: "Bioacoustics literature; Project CETI." },
  { key: "colossal-squid", titleEn: "The Colossal Squid: Bigger Than the Giant Squid and Barely Ever Seen", cluster: "marine", type: "explainer", intent: "informational", kw: "colossal squid", scores: s(4,4,4,4,3,5,5,4), note: "Te Papa specimen." },
  { key: "emperor-penguin-huddle", titleEn: "How Emperor Penguins Survive the Antarctic Winter", cluster: "behaviour", type: "explainer", intent: "informational", kw: "emperor penguin huddle", scores: s(4,4,4,4,3,5,5,4), note: "Huddle-dynamics modelling." },
  { key: "cuckoo-parasitism", titleEn: "The Cuckoo's Con: An Arms Race Written in Eggshells", cluster: "behaviour", type: "explainer", intent: "informational", kw: "cuckoo brood parasitism", scores: s(3,5,5,4,4,5,5,4), note: "Davies & Brooke experiments." },
  { key: "axolotl-regeneration", titleEn: "The Axolotl Regrows Its Brain — and Is Nearly Extinct in the Wild", cluster: "conservation", type: "explainer", intent: "informational", kw: "axolotl regeneration", scores: s(5,4,4,4,3,5,5,3), note: "High demand; weak wildlife-documentary fit." },
  { key: "tardigrade", titleEn: "Tardigrades: What 'Indestructible' Actually Means", cluster: "behaviour", type: "explainer", intent: "informational", kw: "tardigrade survival", scores: s(5,4,4,3,2,5,5,3), note: "High demand, poor internal-link fit for a wildlife/documentary site." },
  { key: "bear-vs-tiger", titleEn: "Do Tigers and Bears Really Fight?", cluster: "predators", type: "explainer", intent: "informational", kw: "tiger vs bear", scores: s(4,4,3,3,4,5,3,3), note: "Thin evidence base; mostly anecdote. Low sourceability." },
  { key: "biggest-animal-ever", titleEn: "The Blue Whale Is the Largest Animal That Has Ever Lived", cluster: "marine", type: "explainer", intent: "informational", kw: "largest animal ever", scores: s(5,3,2,3,4,5,5,4), note: "Very high demand but saturated by major publishers." },
  { key: "animal-lifespans", titleEn: "The Animals That Barely Age", cluster: "behaviour", type: "explainer", intent: "informational", kw: "longest living animals", scores: s(4,3,3,3,3,5,5,3), note: "Saturated listicle territory." },
  { key: "deadliest-animals", titleEn: "The Deadliest Animals in the World Are Not the Ones You Expect", cluster: "predators", type: "explainer", intent: "informational", kw: "deadliest animals in the world", scores: s(5,3,3,3,4,5,4,4), note: "Mosquito-led framing; heavily covered elsewhere." },
  { key: "animal-fights-generic", titleEn: "Animal Fights: Who Would Win", cluster: "predators", type: "explainer", intent: "commercial", kw: "animal fights who would win", scores: s(5,2,1,2,3,4,1,2), note: "REJECTED. Unsourceable speculation — exactly the filler the brief forbids." },
  { key: "scary-animals-listicle", titleEn: "20 Scariest Animals", cluster: "predators", type: "explainer", intent: "informational", kw: "scariest animals", scores: s(4,2,1,2,2,4,2,2), note: "REJECTED. Generic listicle with no research value." },
  { key: "cutest-animals", titleEn: "The Cutest Animals in the World", cluster: "behaviour", type: "explainer", intent: "informational", kw: "cutest animals", scores: s(4,2,1,1,2,4,2,1), note: "REJECTED. Off-brand for a documentary publication." },
  { key: "pet-exotic-animals", titleEn: "Exotic Pets You Can Legally Own", cluster: "behaviour", type: "explainer", intent: "commercial", kw: "legal exotic pets", scores: s(4,3,2,2,2,3,3,1), note: "REJECTED. Off-brand and conservation-hostile." },
];

/** Weighted total, rounded to two decimals. */
export function scoreOf(candidate) {
  let total = 0;
  for (const [axis, weight] of Object.entries(WEIGHTS)) total += candidate.scores[axis] * weight;
  return Math.round(total * 100) / 100;
}

/**
 * Select the strongest 50, with two guards on top of raw score.
 *
 * `sourceable >= 3` is a hard floor, with a deliberate exception: two topics
 * (Mapogo, Gustave) score 2 and are admitted anyway because their articles are
 * substantially ABOUT the unreliability of the numbers attached to them. That
 * is a legitimate, well-sourced angle on an unsourceable subject — and it is
 * the only honest way to publish on stories this heavily searched.
 *
 * The cluster cap stops the list collapsing into fifteen lion articles: big
 * cats score highest almost everywhere, and an unconstrained top-50 would be
 * badly unbalanced against the editorial mix the brief asks for.
 */
const SOURCEABILITY_EXCEPTIONS = new Set(["mapogo-lions", "gustave-crocodile"]);
const CLUSTER_CAP = 11;

/**
 * Topics selected regardless of where the score ranks them.
 *
 * Scarface and the Mapogo coalition are the two stories the brief itself names
 * as the standard to write to. Both are strong topics that nonetheless lose on
 * pure score — Scarface because so much of what circulates about him is guide
 * anecdote rather than published record, Mapogo for the same reason more
 * acutely — and the cluster cap then pushed both out entirely in favour of
 * higher-scoring famous-animal stories.
 *
 * A ranking that discards the client's own worked examples is the ranking
 * being wrong, not the examples. They are pinned, and their thin sourcing is
 * handled where it belongs: in how the articles are written, separating what
 * is documented from what is repeated.
 */
const PINNED = [
  "scarface-lion",
  "mapogo-lions",
  // Both were written in full before the cluster cap pushed them out, and both
  // earn their place on grounds the score does not see: satao-elephant has a
  // matching legend on the main Fauna TV site (slug `satao-elephant`), so it
  // anchors the ivory-crisis cluster to a page users can actually watch;
  // crow-intelligence is the third independent origin of tool use, without
  // which the cognition cluster argues convergent evolution from two examples.
  "satao-elephant",
  "crow-intelligence",
];

export function selectTopics(limit = 50) {
  const ranked = CANDIDATES.filter(
    (c) => c.scores.sourceable >= 3 || SOURCEABILITY_EXCEPTIONS.has(c.key)
  )
    .map((c) => ({ ...c, score: scoreOf(c) }))
    .sort((a, b) => b.score - a.score);

  const selected = [];
  const perCluster = new Map();

  for (const key of PINNED) {
    const pinned = ranked.find((c) => c.key === key);
    if (!pinned) continue;
    perCluster.set(pinned.cluster, (perCluster.get(pinned.cluster) ?? 0) + 1);
    selected.push({ ...pinned, selectionRank: selected.length + 1, pinned: true });
  }

  for (const candidate of ranked) {
    if (selected.some((x) => x.key === candidate.key)) continue;
    if (selected.length >= limit) break;
    const used = perCluster.get(candidate.cluster) ?? 0;
    if (used >= CLUSTER_CAP) continue;
    perCluster.set(candidate.cluster, used + 1);
    selected.push({ ...candidate, selectionRank: selected.length + 1 });
  }

  // If the cap left us short, backfill by score regardless of cluster.
  if (selected.length < limit) {
    for (const candidate of ranked) {
      if (selected.length >= limit) break;
      if (selected.some((x) => x.key === candidate.key)) continue;
      selected.push({ ...candidate, selectionRank: selected.length + 1 });
    }
  }

  return selected;
}

export const ALL_SCORED = () =>
  CANDIDATES.map((c) => ({ ...c, score: scoreOf(c) })).sort((a, b) => b.score - a.score);
