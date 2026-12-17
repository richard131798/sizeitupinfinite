export type CategoryId = 'animals' | 'geography' | 'pop-culture' | 'everyday';
export type ModeId = 'classic' | 'animals' | 'geography' | 'pop-culture' | 'daily';

export interface ScaleObject {
  slug: string;
  name: string;
  category: CategoryId;
  axis: 'height' | 'length' | 'wingspan' | 'diameter';
  /** Canonical primary dimension in meters (verified metric truth) */
  meters: number;
  /** Visual bounding box aspect ratio (width / height) */
  aspect: number;
  /** Short category badge */
  tag: string;
  /** Crisp 1-sentence verified scale trivia */
  fact: string;
  /** Authoritative measurement source */
  source: string;
  /** Figma-inspired block color token */
  blockColor: string;
  /** Clean SVG silhouette path in 0 0 100 100 viewBox */
  svgPath: string;
}

export interface GameMode {
  id: ModeId;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  blockColor: string;
  description: string;
  seoTitle: string;
  seoDesc: string;
  strategyTip: string;
  faqs: { q: string; a: string }[];
}

export const GAME_MODES: GameMode[] = [
  {
    id: 'classic',
    slug: 'classic',
    name: 'Classic Infinite Mix',
    shortName: 'Classic',
    badge: '∞ Unlimited',
    blockColor: '#dceeb1',
    description:
      'Play endless back-to-back scale estimation rounds mixing wildlife, landmarks, everyday gear, and pop-culture icons with zero daily lockout.',
    seoTitle: 'Size It Up Infinite — Classic Unlimited Mode',
    seoDesc:
      'Play Size It Up Infinite Classic Mode with unlimited scale estimation rounds across animals, landmarks, everyday items, and pop culture.',
    strategyTip:
      'Anchor your eye on the reference object height first, then count how many reference units stack vertically or horizontally against the mystery silhouette before locking in.',
    faqs: [
      {
        q: 'How is accuracy scored in Size It Up Infinite?',
        a: 'Accuracy uses a symmetric log-ratio formula: 100% means your resized silhouette matches the verified real-world dimension exactly, while being off by 20% scores ~82% and 2x off scores ~31%.',
      },
      {
        q: 'Can I play unlimited rounds without waiting 24 hours?',
        a: 'Yes. Classic, Animals, Geography, and Pop Culture modes all run indefinitely with zero daily cap, while Daily 5 gives every player the exact same 5 seeded rounds each UTC day.',
      },
    ],
  },
  {
    id: 'animals',
    slug: 'animals',
    name: 'Animals & Wildlife Scale',
    shortName: 'Animals',
    badge: '🐾 Wildlife',
    blockColor: '#c8e6cd',
    description:
      'Compare true-to-scale silhouettes of whales, dinosaurs, sharks, giraffes, penguins, and apex predators against familiar benchmarks.',
    seoTitle: 'Size It Up Animals — Unlimited Wildlife Scale Game',
    seoDesc:
      'Test your wildlife scale instincts in Size It Up Animals Unlimited. Resize blue whales, T-Rex, giraffes, and great white sharks to real metric scale.',
    strategyTip:
      'Marine animals like blue whales and great white sharks are measured nose-to-tail (length), whereas land animals like giraffes and African elephants are measured shoulder-to-crown (height). Check the axis pill above the canvas.',
    faqs: [
      {
        q: 'Are animal measurements based on average adult size or world records?',
        a: 'We use verified median adult biological measurements from Smithsonian National Museum of Natural History and NOAA references rather than outlier extremes.',
      },
      {
        q: 'Why do extinct dinosaurs appear in Animals mode?',
        a: 'Iconic prehistoric fauna like Tyrannosaurus rex (12.3 m length) and Argentinosaurus are among the most searched animal scale comparisons online.',
      },
    ],
  },
  {
    id: 'geography',
    slug: 'geography',
    name: 'Geography & Landmarks',
    shortName: 'Geography',
    badge: '🌍 Landmarks',
    blockColor: '#c5b0f4',
    description:
      'Resize the Eiffel Tower, Statue of Liberty, Great Pyramid of Giza, Burj Khalifa, Titanic, and Golden Gate Bridge towers to architectural scale.',
    seoTitle: 'Size It Up Geography — Landmarks & Monuments Scale',
    seoDesc:
      'Play Size It Up Geography Unlimited. Estimate the real height and length of the Eiffel Tower, Statue of Liberty, Great Pyramid, and iconic ships.',
    strategyTip:
      'Watch whether a monument includes its pedestal or spire: the Statue of Liberty is 93 m from ground to torch (46 m for the copper statue alone), and the Eiffel Tower is 330 m including its broadcast antenna.',
    faqs: [
      {
        q: 'Does the Statue of Liberty height include the pedestal?',
        a: 'Yes — Size It Up Infinite uses the official National Park Service ground-to-torch height of 93.0 meters (305 ft), clearly noted in the post-round breakdown.',
      },
      {
        q: 'How do huge structures fit on a phone screen?',
        a: 'The spatial canvas automatically normalizes both silhouettes into a shared real-time pixel-per-meter viewport so the relative proportion is always 1:1 exact.',
      },
    ],
  },
  {
    id: 'pop-culture',
    slug: 'pop-culture',
    name: 'Pop Culture & Sci-Fi',
    shortName: 'Pop Culture',
    badge: '🎬 Pop Culture',
    blockColor: '#f3c9b6',
    description:
      'Guess the canonical dimensions of Godzilla, the Millennium Falcon, Nintendo Switch 2, Cybertruck, AT-AT Walker, and iconic tech & movie props.',
    seoTitle: 'Size It Up Pop Culture — Sci-Fi & Tech Scale Game',
    seoDesc:
      'Play Size It Up Pop Culture Unlimited. Compare canonical sizes of Godzilla, Millennium Falcon, Switch 2, Cybertruck, and movie icons.',
    strategyTip:
      'Sci-fi vehicles are often smaller or larger than memory suggests: the Millennium Falcon is 34.75 m long (half a Boeing 747), while MonsterVerse Godzilla stands 119.8 m tall — taller than the Statue of Liberty.',
    faqs: [
      {
        q: 'Where do fictional character sizes come from?',
        a: 'All sci-fi and movie entries use official studio databanks (e.g., StarWars.com Databank for the Millennium Falcon and Legendary/Toho official profiles for Godzilla 2024).',
      },
      {
        q: 'Can I share my Pop Culture score card?',
        a: 'Yes — after any round or 5-round streak, click Download Score Card for a crisp 1200x630 PNG or Copy Emoji Result to paste straight into X, Discord, or Reddit.',
      },
    ],
  },
  {
    id: 'daily',
    slug: 'daily',
    name: 'Daily 5-Round Challenge',
    shortName: 'Daily 5',
    badge: '📅 Daily Seed',
    blockColor: '#f4ecd6',
    description:
      'Everyone worldwide gets the exact same 5 curated scale pairs every UTC day. Lock in all 5 rounds and share your emoji accuracy grid.',
    seoTitle: 'Size It Up Daily Challenge — 5 Seeded Scale Rounds',
    seoDesc:
      'Play today’s 5-round seeded Size It Up Daily Challenge. Compare your spatial accuracy score against friends with a 1-click emoji grid and PNG card.',
    strategyTip:
      'Take 3 extra seconds on Round 1 to calibrate your drag sensitivity — the Daily 5 mixes one micro/handheld pair, one animal pair, one vehicle pair, one landmark pair, and one pop-culture boss round.',
    faqs: [
      {
        q: 'When does the Daily 5 reset?',
        a: 'The seeded Daily 5 challenge rolls over every day at 00:00 UTC using a deterministic date hash so every player gets the same 5 pairs.',
      },
      {
        q: 'What happens after I finish today’s Daily 5?',
        a: 'You immediately get your 5-round average accuracy, Wordle-style emoji grid, and 1200x630 share card — plus a one-click jump right into Unlimited Infinite mode.',
      },
    ],
  },
];

export const SCALE_OBJECTS: ScaleObject[] = [
  // Everyday & Tech (small-to-medium anchors)
  {
    slug: 'credit-card',
    name: 'Credit Card (ISO 7810)',
    category: 'everyday',
    axis: 'length',
    meters: 0.0856,
    aspect: 1.58,
    tag: 'Everyday',
    fact: 'Standard ISO/IEC 7810 ID-1 bank cards measure exactly 85.6 mm × 53.98 mm worldwide.',
    source: 'ISO/IEC 7810 ID-1 Standard',
    blockColor: '#f4ecd6',
    svgPath: 'M8 22 H92 A6 6 0 0 1 98 28 V72 A6 6 0 0 1 92 78 H8 A6 6 0 0 1 2 72 V28 A6 6 0 0 1 8 22 Z M14 42 H32 V54 H14 Z M14 64 H56 V68 H14 Z',
  },
  {
    slug: 'soda-can',
    name: '12 oz Soda Can',
    category: 'everyday',
    axis: 'height',
    meters: 0.1227,
    aspect: 0.54,
    tag: 'Everyday',
    fact: 'A standard North American 12 fl oz aluminum beverage can stands 12.27 cm (4.83 in) tall.',
    source: 'Can Manufacturers Institute',
    blockColor: '#f4ecd6',
    svgPath: 'M28 8 H72 L76 16 V86 L70 94 H30 L24 86 V16 Z M28 16 H72 M26 86 H74',
  },
  {
    slug: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    category: 'pop-culture',
    axis: 'height',
    meters: 0.1496,
    aspect: 0.48,
    tag: 'Tech',
    fact: 'The iPhone 16 Pro measures 149.6 mm (5.89 in) tall with a 6.3-inch display.',
    source: 'Apple Technical Specifications',
    blockColor: '#f3c9b6',
    svgPath: 'M28 4 H72 A8 8 0 0 1 80 12 V88 A8 8 0 0 1 72 96 H28 A8 8 0 0 1 20 88 V12 A8 8 0 0 1 28 4 Z M40 12 H60 V16 H40 Z',
  },
  {
    slug: 'basketball',
    name: 'NBA Basketball',
    category: 'everyday',
    axis: 'diameter',
    meters: 0.242,
    aspect: 1.0,
    tag: 'Sports',
    fact: 'An official Size 7 NBA basketball has a diameter of 24.2 cm (9.51 inches).',
    source: 'NBA Official Rulebook',
    blockColor: '#f4ecd6',
    svgPath: 'M50 6 A44 44 0 1 0 50 94 A44 44 0 1 0 50 6 Z M6 50 H94 M50 6 V94',
  },
  {
    slug: 'nintendo-switch-2',
    name: 'Nintendo Switch 2',
    category: 'pop-culture',
    axis: 'length',
    meters: 0.272,
    aspect: 2.34,
    tag: 'Gaming',
    fact: 'Nintendo Switch 2 spans 272 mm (10.7 in) wide with Joy-Con 2 controllers attached.',
    source: 'Nintendo Hardware Spec Sheet',
    blockColor: '#f3c9b6',
    svgPath: 'M14 26 H86 A10 10 0 0 1 96 36 V64 A10 10 0 0 1 86 74 H14 A10 10 0 0 1 4 64 V36 A10 10 0 0 1 14 26 Z M20 32 H80 V68 H20 Z',
  },
  {
    slug: 'bowling-pin',
    name: 'Ten-Pin Bowling Pin',
    category: 'everyday',
    axis: 'height',
    meters: 0.381,
    aspect: 0.32,
    tag: 'Sports',
    fact: 'Regulation USBC bowling pins are exactly 15 inches (38.1 cm) tall — much bigger than they look down the lane.',
    source: 'USBC Equipment Specifications',
    blockColor: '#f4ecd6',
    svgPath: 'M42 8 A8 8 0 0 1 58 8 L56 26 C64 40 68 58 64 78 L58 94 H42 L36 78 C32 58 36 40 44 26 Z',
  },
  {
    slug: 'traffic-cone',
    name: 'Highway Traffic Cone',
    category: 'everyday',
    axis: 'height',
    meters: 0.71,
    aspect: 0.52,
    tag: 'Everyday',
    fact: 'Standard US MUTCD highway work-zone cones stand 28 inches (71 cm) tall.',
    source: 'FHWA MUTCD Standard',
    blockColor: '#f4ecd6',
    svgPath: 'M44 10 H56 L70 84 H86 V94 H14 V84 H30 Z',
  },
  {
    slug: 'emperor-penguin',
    name: 'Emperor Penguin',
    category: 'animals',
    axis: 'height',
    meters: 1.15,
    aspect: 0.46,
    tag: 'Wildlife',
    fact: 'Adult Emperor Penguins average 1.15 m (3.8 ft) tall — roughly the height of a 6-year-old child.',
    source: 'British Antarctic Survey',
    blockColor: '#c8e6cd',
    svgPath: 'M46 10 C54 8 60 12 62 18 L70 20 L60 25 C66 42 68 64 62 84 L70 92 H36 L40 84 C34 66 34 40 42 22 C42 14 43 11 46 10 Z',
  },
  {
    slug: 'human-adult',
    name: 'Average Adult Human',
    category: 'everyday',
    axis: 'height',
    meters: 1.72,
    aspect: 0.34,
    tag: 'Anchor',
    fact: 'Global adult height benchmark set at 1.72 m (5 ft 7.7 in) for intuitive visual scale.',
    source: 'WHO Anthropometric Reference',
    blockColor: '#dceeb1',
    svgPath: 'M50 6 A9 9 0 1 0 50 24 A9 9 0 1 0 50 6 Z M34 28 H66 L72 56 H64 L60 38 V94 H52 V62 H48 V94 H40 V38 L36 56 H28 Z',
  },
  {
    slug: 'standard-door',
    name: 'Standard US Interior Door',
    category: 'everyday',
    axis: 'height',
    meters: 2.032,
    aspect: 0.42,
    tag: 'Anchor',
    fact: 'Standard residential doors are 80 inches (2.032 m) tall and 32–36 inches wide.',
    source: 'International Residential Code',
    blockColor: '#dceeb1',
    svgPath: 'M24 4 H76 V96 H24 Z M32 12 H68 V46 H32 Z M32 54 H68 V88 H32 Z M68 50 A2.5 2.5 0 1 0 68 55 A2.5 2.5 0 1 0 68 50 Z',
  },
  {
    slug: 'grizzly-bear',
    name: 'Standing Grizzly Bear',
    category: 'animals',
    axis: 'height',
    meters: 2.44,
    aspect: 0.56,
    tag: 'Wildlife',
    fact: 'A mature coastal grizzly bear reaches 2.44 m (8 ft) tall when standing on its hind legs.',
    source: 'National Park Service',
    blockColor: '#c8e6cd',
    svgPath: 'M40 12 A6 6 0 0 1 48 10 H52 A6 6 0 0 1 60 12 L64 22 C74 30 78 44 74 56 L66 54 L68 78 L62 94 H52 L50 74 L48 94 H38 L32 78 L34 54 L26 56 C22 44 26 30 36 22 Z',
  },
  {
    slug: 'basketball-hoop',
    name: 'Regulation Basketball Hoop',
    category: 'everyday',
    axis: 'height',
    meters: 3.05,
    aspect: 0.45,
    tag: 'Sports',
    fact: 'The NBA/FIBA rim sits exactly 10 feet (3.05 m) above the hardwood floor.',
    source: 'FIBA / NBA Rulebook',
    blockColor: '#f4ecd6',
    svgPath: 'M24 10 H62 V38 H24 Z M34 32 H54 L50 48 H38 Z M58 24 H76 V96 H68 V32 H58 Z M54 90 H84 V96 H54 Z',
  },
  {
    slug: 'african-elephant',
    name: 'African Bush Elephant',
    category: 'animals',
    axis: 'height',
    meters: 3.3,
    aspect: 1.48,
    tag: 'Wildlife',
    fact: 'Adult bull African bush elephants average 3.3 m (10.8 ft) tall at the shoulder.',
    source: 'Smithsonian National Zoo',
    blockColor: '#c8e6cd',
    svgPath: 'M22 36 C28 18 48 16 68 20 C80 22 86 30 88 46 L94 64 L88 66 L82 48 L80 88 H70 L68 62 H44 L42 88 H32 L30 62 L24 88 H16 L18 54 C10 60 8 72 14 78 L10 82 C2 72 4 50 18 40 Z',
  },
  {
    slug: 'london-bus',
    name: 'London Double-Decker Bus',
    category: 'everyday',
    axis: 'height',
    meters: 4.38,
    aspect: 2.35,
    tag: 'Vehicles',
    fact: 'The New Routemaster double-decker bus stands 4.38 m (14.4 ft) tall and 11.2 m long.',
    source: 'Transport for London',
    blockColor: '#f4ecd6',
    svgPath: 'M10 22 H88 A6 6 0 0 1 94 28 V74 H82 A10 10 0 0 1 62 74 H36 A10 10 0 0 1 16 74 H6 V28 A6 6 0 0 1 10 22 Z M14 30 H86 V44 H14 Z M14 52 H78 V64 H14 Z',
  },
  {
    slug: 'giraffe',
    name: 'Adult Male Giraffe',
    category: 'animals',
    axis: 'height',
    meters: 5.5,
    aspect: 0.44,
    tag: 'Wildlife',
    fact: 'Adult male giraffes reach 5.5 m (18 ft) tall — their neck alone is nearly 2 meters long.',
    source: 'San Diego Zoo Wildlife Alliance',
    blockColor: '#c8e6cd',
    svgPath: 'M56 6 L64 8 L66 14 L58 18 L52 48 C62 50 68 56 68 64 L70 94 H64 L60 68 H44 L40 94 H34 L38 62 L46 14 Z',
  },
  {
    slug: 'tesla-cybertruck',
    name: 'Tesla Cybertruck',
    category: 'pop-culture',
    axis: 'length',
    meters: 5.68,
    aspect: 2.8,
    tag: 'Vehicles',
    fact: 'The stainless-steel Tesla Cybertruck measures 5.68 m (223.7 in) bumper to bumper.',
    source: 'Tesla Vehicle Specifications',
    blockColor: '#f3c9b6',
    svgPath: 'M6 54 L46 34 L94 46 L94 68 H82 A10 10 0 0 1 62 68 H36 A10 10 0 0 1 16 68 H6 Z',
  },
  {
    slug: 'great-white-shark',
    name: 'Great White Shark',
    category: 'animals',
    axis: 'length',
    meters: 6.0,
    aspect: 2.45,
    tag: 'Wildlife',
    fact: 'Large adult female great white sharks reach 6.0 m (20 ft) in length — longer than a full-size pickup truck.',
    source: 'NOAA Fisheries',
    blockColor: '#c8e6cd',
    svgPath: 'M6 54 C18 38 38 36 46 36 L52 16 L60 36 C72 38 82 44 88 48 L96 34 L92 52 L96 68 L86 56 C72 64 48 66 28 62 L18 70 L20 60 Z',
  },
  {
    slug: 'orca-whale',
    name: 'Orca (Killer Whale)',
    category: 'animals',
    axis: 'length',
    meters: 8.2,
    aspect: 2.1,
    tag: 'Wildlife',
    fact: 'Adult bull orcas measure up to 8.2 m (27 ft) long with a dorsal fin reaching 1.8 m high.',
    source: 'NOAA Marine Mammals',
    blockColor: '#c8e6cd',
    svgPath: 'M6 58 C16 40 36 38 46 38 L52 10 L58 38 C72 42 84 48 92 52 L96 42 L92 56 L96 68 L84 60 C68 68 38 70 16 64 Z',
  },
  {
    slug: 'school-bus',
    name: 'US Type-C School Bus',
    category: 'everyday',
    axis: 'length',
    meters: 10.7,
    aspect: 2.95,
    tag: 'Anchor',
    fact: 'A standard 66-passenger yellow school bus is 10.7 m (35 ft) long — the classic scale yardstick.',
    source: 'US NHTSA Bus Standards',
    blockColor: '#dceeb1',
    svgPath: 'M6 48 L16 46 L20 34 H92 V68 H82 A9 9 0 0 1 64 68 H34 A9 9 0 0 1 16 68 H6 Z M24 40 H86 V50 H24 Z',
  },
  {
    slug: 't-rex',
    name: 'Tyrannosaurus rex',
    category: 'animals',
    axis: 'length',
    meters: 12.3,
    aspect: 2.05,
    tag: 'Dinosaurs',
    fact: 'The famous "Sue" T. rex specimen at the Field Museum measures 12.3 m (40.5 ft) from snout to tail tip.',
    source: 'Field Museum of Natural History',
    blockColor: '#c8e6cd',
    svgPath: 'M10 24 H34 L38 34 L28 38 L44 44 C56 42 74 44 96 42 L74 54 C62 58 56 64 56 76 L62 90 H50 L46 68 L38 90 H28 L36 62 L24 52 L16 44 L10 34 Z',
  },
  {
    slug: 'semi-truck',
    name: '18-Wheeler Semi Truck',
    category: 'everyday',
    axis: 'length',
    meters: 21.9,
    aspect: 3.6,
    tag: 'Vehicles',
    fact: 'A standard US tractor plus 53-foot trailer totals 21.9 m (72 ft) in length.',
    source: 'US DOT Federal Size Regs',
    blockColor: '#f4ecd6',
    svgPath: 'M4 46 L14 44 L18 34 H28 V66 H24 A6 6 0 0 1 12 66 H4 Z M32 30 H96 V66 H88 A6 6 0 0 1 76 66 H44 A6 6 0 0 1 32 66 Z',
  },
  {
    slug: 'at-at-walker',
    name: 'Star Wars AT-AT Walker',
    category: 'pop-culture',
    axis: 'height',
    meters: 22.5,
    aspect: 1.15,
    tag: 'Sci-Fi',
    fact: 'Imperial AT-AT Walkers stand 22.5 m (74 ft) tall — about the height of a 7-story apartment block.',
    source: 'StarWars.com Official Databank',
    blockColor: '#f3c9b6',
    svgPath: 'M8 26 H28 L34 32 H38 V18 H78 V48 H72 L78 94 H68 L62 52 H54 L58 94 H48 L44 52 H36 L32 94 H22 L28 48 H22 L8 38 Z',
  },
  {
    slug: 'blue-whale',
    name: 'Blue Whale',
    category: 'animals',
    axis: 'length',
    meters: 25.0,
    aspect: 3.4,
    tag: 'Wildlife',
    fact: 'Adult Antarctic blue whales average 25 m (82 ft) long — the largest animal ever known to live on Earth.',
    source: 'NOAA / Smithsonian Ocean',
    blockColor: '#c8e6cd',
    svgPath: 'M4 52 C14 38 38 36 64 42 C76 45 84 48 90 50 L98 40 L94 52 L98 62 L88 56 C72 62 42 64 14 58 Z',
  },
  {
    slug: 'millennium-falcon',
    name: 'Millennium Falcon',
    category: 'pop-culture',
    axis: 'length',
    meters: 34.75,
    aspect: 1.35,
    tag: 'Sci-Fi',
    fact: 'Han Solo’s YT-1300 Corellian freighter is 34.75 m (114 ft) long — roughly half the length of a Boeing 747.',
    source: 'StarWars.com Official Databank',
    blockColor: '#f3c9b6',
    svgPath: 'M50 12 A38 38 0 0 1 88 50 A38 38 0 0 1 50 88 A38 38 0 0 1 12 50 A38 38 0 0 1 50 12 Z M62 12 L94 28 L94 42 L68 42 M68 58 L94 58 L94 72 L62 88',
  },
  {
    slug: 'christ-the-redeemer',
    name: 'Christ the Redeemer',
    category: 'geography',
    axis: 'height',
    meters: 38.0,
    aspect: 0.78,
    tag: 'Landmarks',
    fact: 'Including its 8 m stone pedestal, Christ the Redeemer in Rio stands 38 m (125 ft) tall with a 28 m arm span.',
    source: 'IPHAN Brazil Heritage',
    blockColor: '#c5b0f4',
    svgPath: 'M44 10 H56 V22 H88 V32 H58 V76 H66 V94 H34 V76 H42 V32 H12 V22 H44 Z',
  },
  {
    slug: 'leaning-tower-pisa',
    name: 'Leaning Tower of Pisa',
    category: 'geography',
    axis: 'height',
    meters: 56.7,
    aspect: 0.34,
    tag: 'Landmarks',
    fact: 'The campanile stands 56.67 m (186 ft) on its high side and tilts at roughly 3.97 degrees.',
    source: 'Opera della Primaziale Pisana',
    blockColor: '#c5b0f4',
    svgPath: 'M42 8 H64 L54 94 H30 Z M38 24 H62 M36 42 H60 M34 60 H58 M32 78 H56',
  },
  {
    slug: 'boeing-747',
    name: 'Boeing 747-400',
    category: 'everyday',
    axis: 'length',
    meters: 70.6,
    aspect: 1.1,
    tag: 'Aviation',
    fact: 'The Boeing 747-400 stretches 70.6 m (231 ft) from nose cone to tail fin with a 64.4 m wingspan.',
    source: 'Boeing Commercial Specifications',
    blockColor: '#f4ecd6',
    svgPath: 'M46 6 H54 L56 36 L94 54 V62 L56 54 L55 78 L72 88 V94 L50 88 L28 94 V88 L45 78 L44 54 L6 62 V54 L44 36 Z',
  },
  {
    slug: 'statue-of-liberty',
    name: 'Statue of Liberty',
    category: 'geography',
    axis: 'height',
    meters: 93.0,
    aspect: 0.34,
    tag: 'Landmarks',
    fact: 'Measured from ground to the tip of the torch, the Statue of Liberty stands 93.0 m (305 ft) tall.',
    source: 'US National Park Service',
    blockColor: '#c5b0f4',
    svgPath: 'M48 4 L52 12 L50 28 H56 L58 58 H66 L70 94 H30 L34 58 H42 L44 28 L46 12 Z',
  },
  {
    slug: 'big-ben',
    name: 'Elizabeth Tower (Big Ben)',
    category: 'geography',
    axis: 'height',
    meters: 96.0,
    aspect: 0.24,
    tag: 'Landmarks',
    fact: 'London’s Elizabeth Tower rises 96 m (315 ft) above Westminster — 3 meters taller than the Statue of Liberty.',
    source: 'UK Parliament Estate',
    blockColor: '#c5b0f4',
    svgPath: 'M50 4 L60 28 V94 H40 V28 Z M44 34 H56 V46 H44 Z',
  },
  {
    slug: 'iss-station',
    name: 'International Space Station',
    category: 'geography',
    axis: 'wingspan',
    meters: 109.0,
    aspect: 1.5,
    tag: 'Space',
    fact: 'End-to-end across its solar arrays, the ISS spans 109 m (357 ft) — virtually an entire American football field.',
    source: 'NASA ISS Reference Guide',
    blockColor: '#c5b0f4',
    svgPath: 'M4 46 H96 V54 H4 Z M10 18 H22 V82 H10 Z M26 18 H38 V82 H26 Z M62 18 H74 V82 H62 Z M78 18 H90 V82 H78 Z M46 28 H54 V72 H46 Z',
  },
  {
    slug: 'godzilla-2024',
    name: 'Godzilla (MonsterVerse)',
    category: 'pop-culture',
    axis: 'height',
    meters: 119.8,
    aspect: 0.72,
    tag: 'Movies',
    fact: 'Modern MonsterVerse Godzilla towers 119.8 m (393 ft) tall — more than twice the height of the 1954 original (50 m).',
    source: 'Legendary / Toho Official Profile',
    blockColor: '#f3c9b6',
    svgPath: 'M38 10 H52 L54 20 L48 24 L62 34 L66 26 L70 38 L76 34 L76 52 L92 84 L66 74 L60 94 H46 L48 70 L36 94 H22 L32 62 L24 44 L36 28 Z',
  },
  {
    slug: 'great-pyramid',
    name: 'Great Pyramid of Giza',
    category: 'geography',
    axis: 'height',
    meters: 138.5,
    aspect: 1.66,
    tag: 'Landmarks',
    fact: 'Standing 138.5 m (454 ft) today (originally 146.6 m), it held the record as the tallest human structure for 3,800 years.',
    source: 'UNESCO World Heritage Centre',
    blockColor: '#c5b0f4',
    svgPath: 'M50 14 L94 86 H6 Z',
  },
  {
    slug: 'golden-gate-tower',
    name: 'Golden Gate Bridge Tower',
    category: 'geography',
    axis: 'height',
    meters: 227.4,
    aspect: 0.38,
    tag: 'Landmarks',
    fact: 'Each Art Deco steel tower rises 227.4 m (746 ft) above the waters of San Francisco Bay.',
    source: 'Golden Gate Bridge District',
    blockColor: '#c5b0f4',
    svgPath: 'M34 6 H42 V94 H34 Z M58 6 H66 V94 H58 Z M34 14 H66 V22 H34 Z M34 34 H66 V42 H34 Z M34 54 H66 V62 H34 Z M14 70 H86 V76 H14 Z',
  },
  {
    slug: 'rms-titanic',
    name: 'RMS Titanic',
    category: 'geography',
    axis: 'length',
    meters: 269.1,
    aspect: 3.8,
    tag: 'History',
    fact: 'RMS Titanic stretched 269.1 m (882.8 ft) long — if stood on end, it would nearly match the Eiffel Tower.',
    source: 'Harland & Wolff Builder Specs',
    blockColor: '#c5b0f4',
    svgPath: 'M4 58 H96 L88 74 H12 Z M24 42 H30 V58 H24 Z M40 42 H46 V58 H40 Z M56 42 H62 V58 H56 Z M72 42 H78 V58 H72 Z',
  },
  {
    slug: 'eiffel-tower',
    name: 'Eiffel Tower',
    category: 'geography',
    axis: 'height',
    meters: 330.0,
    aspect: 0.38,
    tag: 'Landmarks',
    fact: 'Including its top broadcast antenna, the Eiffel Tower stands exactly 330 m (1,083 ft) tall in Paris.',
    source: 'Société d’Exploitation Tour Eiffel',
    blockColor: '#c5b0f4',
    svgPath: 'M48 4 H52 L56 46 L68 94 H58 C56 80 44 80 42 94 H32 L44 46 Z M38 66 H62 M43 44 H57',
  },
  {
    slug: 'empire-state-building',
    name: 'Empire State Building',
    category: 'geography',
    axis: 'height',
    meters: 443.2,
    aspect: 0.26,
    tag: 'Landmarks',
    fact: 'Tip height reaches 443.2 m (1,454 ft) in Midtown Manhattan, with the 102nd-floor roof at 381 m.',
    source: 'CTBUH Skyscraper Center',
    blockColor: '#c5b0f4',
    svgPath: 'M49 4 H51 V20 H56 V32 H62 V52 H68 V94 H32 V52 H38 V32 H44 V20 H49 Z',
  },
];

export interface ScalePair {
  ref: string;
  target: string;
  mode: CategoryId;
}

export const CURATED_PAIRS: ScalePair[] = [
  // Everyday & Tech
  { ref: 'credit-card', target: 'nintendo-switch-2', mode: 'pop-culture' },
  { ref: 'soda-can', target: 'iphone-16-pro', mode: 'pop-culture' },
  { ref: 'iphone-16-pro', target: 'nintendo-switch-2', mode: 'pop-culture' },
  { ref: 'basketball', target: 'bowling-pin', mode: 'everyday' },
  { ref: 'bowling-pin', target: 'traffic-cone', mode: 'everyday' },
  { ref: 'human-adult', target: 'standard-door', mode: 'everyday' },
  { ref: 'human-adult', target: 'basketball-hoop', mode: 'everyday' },
  { ref: 'standard-door', target: 'london-bus', mode: 'everyday' },
  { ref: 'school-bus', target: 'semi-truck', mode: 'everyday' },
  // Animals
  { ref: 'human-adult', target: 'emperor-penguin', mode: 'animals' },
  { ref: 'standard-door', target: 'grizzly-bear', mode: 'animals' },
  { ref: 'human-adult', target: 'african-elephant', mode: 'animals' },
  { ref: 'african-elephant', target: 'giraffe', mode: 'animals' },
  { ref: 'london-bus', target: 'giraffe', mode: 'animals' },
  { ref: 'tesla-cybertruck', target: 'great-white-shark', mode: 'animals' },
  { ref: 'great-white-shark', target: 'orca-whale', mode: 'animals' },
  { ref: 'school-bus', target: 't-rex', mode: 'animals' },
  { ref: 't-rex', target: 'blue-whale', mode: 'animals' },
  { ref: 'semi-truck', target: 'blue-whale', mode: 'animals' },
  // Pop Culture
  { ref: 'school-bus', target: 'tesla-cybertruck', mode: 'pop-culture' },
  { ref: 't-rex', target: 'at-at-walker', mode: 'pop-culture' },
  { ref: 'blue-whale', target: 'millennium-falcon', mode: 'pop-culture' },
  { ref: 'boeing-747', target: 'millennium-falcon', mode: 'pop-culture' },
  { ref: 'statue-of-liberty', target: 'godzilla-2024', mode: 'pop-culture' },
  { ref: 'great-pyramid', target: 'godzilla-2024', mode: 'pop-culture' },
  // Geography & Landmarks
  { ref: 'at-at-walker', target: 'christ-the-redeemer', mode: 'geography' },
  { ref: 'christ-the-redeemer', target: 'leaning-tower-pisa', mode: 'geography' },
  { ref: 'leaning-tower-pisa', target: 'boeing-747', mode: 'geography' },
  { ref: 'boeing-747', target: 'statue-of-liberty', mode: 'geography' },
  { ref: 'statue-of-liberty', target: 'big-ben', mode: 'geography' },
  { ref: 'statue-of-liberty', target: 'iss-station', mode: 'geography' },
  { ref: 'big-ben', target: 'great-pyramid', mode: 'geography' },
  { ref: 'great-pyramid', target: 'golden-gate-tower', mode: 'geography' },
  { ref: 'golden-gate-tower', target: 'rms-titanic', mode: 'geography' },
  { ref: 'rms-titanic', target: 'eiffel-tower', mode: 'geography' },
  { ref: 'eiffel-tower', target: 'empire-state-building', mode: 'geography' },
];

export function formatMeters(m: number): string {
  if (m < 1) {
    const cm = m * 100;
    const inches = m * 39.3701;
    return `${cm.toFixed(1)} cm (${inches.toFixed(1)} in)`;
  }
  const ft = m * 3.28084;
  return `${m >= 100 ? m.toFixed(0) : m.toFixed(1)} m (${ft >= 100 ? Math.round(ft).toLocaleString() : ft.toFixed(1)} ft)`;
}

export function getObjectBySlug(slug: string): ScaleObject | undefined {
  return SCALE_OBJECTS.find((o) => o.slug === slug);
}

export function getModeById(id: string): GameMode {
  return GAME_MODES.find((m) => m.id === id) || GAME_MODES[0];
}
