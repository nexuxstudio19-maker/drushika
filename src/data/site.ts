export interface ProjectItem {
  slug: string;
  number: string;
  tag: string;
  name: string;
  officialTitle: string;
  location: string;
  exactAddress: string;
  developmentType: string;
  tagline: string;
  overview: string;
  rera?: string;
  href: string;
  ctaLabel: string;
  videoSrc: string;
  posterSrc: string;
  videoLabel: string;
  youtubeId: string;
  youtubeTitle: string;
  rowClass: string;
  connectivity: string[];
  infrastructureSpecs: string[];
  officialAmenities: string[];
}

export interface AmenityItem {
  roman: string;
  title: string;
  imageSrc: string;
  alt: string;
  rowClass: string;
  imageFirst: boolean;
}

export const VIDEOS = {
  premium:
    '/assets/videos/Drushika%20Premium%20Walkthrough%20_%20Smartly%20Planned%20Residential%20Project%20by%20Drushika%20Real%20Estate.mp4',
  imperial:
    '/assets/videos/Drushika%20Imperial%20Walkthrough_%20Discover%20Luxurious%20Living%20in%20the%20Heart%20of%20Indore1.mp4',
  heera:
    '/assets/videos/The%20Heera%20Residency%20Walkthrough%20Premium%20Plotted%20Living%20at%20Super%20Corridor%20Indore%20Drushika%20Group.mp4',
  vrindavan: '/assets/videos/vrindavan-hd.mp4',
  ayodhyapuram: '/assets/videos/Ayodhyapuram%20Walkthrough.mp4',
} as const;

export const POSTERS = {
  heroPremium: '/assets/posters/hero-premium.webp',
  imperial: '/assets/posters/imperial.webp',
  heera: '/assets/posters/heera.webp',
  vrindavan: '/assets/posters/vrindavan.webp',
  ayodhyapuram: '/assets/posters/ayodhyapuram.webp',
} as const;

export const NAV_PROJECTS = [
  { name: 'Drushika Imperial', href: '/projects/drushika-imperial' },
  { name: 'Dahira Residency', href: '/projects/dahira-residency' },
  { name: 'Drushika Premium', href: '/projects/drushika-premium' },
  { name: 'Drushika Vrindavan', href: '/projects/drushika-vrindavan' },
  { name: 'Drushika Ayodhyapuram', href: '/projects/drushika-ayodhyapuram' },
] as const;

export const COMING_SOON_PROJECTS = [
  { name: 'Drushika Swarnabhoomi', href: '/coming-soon' },
  { name: 'Drushika Utsavbhoomi', href: '/coming-soon' },
  { name: 'Prem Vihar By Drushika', href: '/coming-soon' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'drushika-imperial',
    number: '01',
    tag: 'FLAGSHIP PROJECT',
    name: 'Drushika Imperial',
    officialTitle: 'Drushika Imperial',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh',
    exactAddress: 'Super Corridor, Puwarda Junarda, Madhya Pradesh',
    developmentType: 'Flagship Residential Plotted Development',
    tagline: 'Flagship Plotted Township on Super Corridor',
    overview:
      'Drushika Imperial is a premium residential plotted development located on Indore’s rapidly growing Super Corridor. Designed to offer a blend of nature, infrastructure, and modern living, the project features wide roads, landscaped gardens, and secure gated entry.',
    rera: 'P-OTH-24-4784',
    href: '/projects/drushika-imperial',
    ctaLabel: 'Explore Drushika Imperial ↗',
    videoSrc: VIDEOS.imperial,
    posterSrc: POSTERS.imperial,
    videoLabel: 'Drushika Imperial 4K walkthrough',
    youtubeId: 'xt2LLy6ZmZY',
    youtubeTitle: 'Drushika Imperial Walkthrough: Discover Luxurious Living in the Heart of Indore.',
    rowClass: 'pj-i pj1',
    connectivity: [
      'Located at Puwarda Junarda on Indore’s Super Corridor',
      'Near TCS Square, Aurobindo Hospital, Indore Airport & upcoming metro network',
    ],
    infrastructureSpecs: [
      'Wide internal roads & secure gated entry',
      'Vastu-compliant layout with landscaped gardens',
      'Temple, Yoga Meditation Deck, Gazebos, Open Garden Gym & Kid’s Play Area',
    ],
    officialAmenities: [
      "Kid's Play Area",
      'Temple',
      'Yoga Meditation Deck',
      'Gazebos',
      'Open Garden Gym',
      'Vastu Compliant Layout',
    ],
  },
  {
    slug: 'dahira-residency',
    number: '02',
    tag: 'PLOTTED PROJECT',
    name: 'Dahira Residency',
    officialTitle: 'Dahira Residency (The Heera Residency)',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh 453112',
    exactAddress: 'Super Corridor, RR53+2R, Puwarda Junarda, Madhya Pradesh 453112',
    developmentType: 'Residential Plotted & Gated Community',
    tagline: 'Refined Gated Plotted Living',
    overview:
      'Dahira Residency (The Heera Residency) is a thoughtfully planned residential project in Puwarda Junarda along Indore’s Super Corridor, pairing gated plots with a domed gazebo, central park, and wide avenues.',
    rera: 'P-IND-25-5526',
    href: '/projects/dahira-residency',
    ctaLabel: 'Explore Dahira Residency ↗',
    videoSrc: VIDEOS.heera,
    posterSrc: POSTERS.heera,
    videoLabel: 'Dahira Residency Full HD walkthrough',
    youtubeId: 'Rs5FLzZPItg',
    youtubeTitle: 'The Heera Residency Walkthrough | Premium Plotted Living at Super Corridor, Indore | Drushika Group',
    rowClass: 'pj-i pj2',
    connectivity: [
      'Located at Puwarda Junarda, Super Corridor (MP 453112)',
      'Easy access to schools, markets, daily necessities, and transport',
    ],
    infrastructureSpecs: [
      '12m wide high-strength internal road',
      'Underground electricity & overhead water tank',
      'Modern entry gate with security guard & 24x7 CCTV surveillance',
    ],
    officialAmenities: [
      'Swimming Pool',
      'Kids Play Area',
      'Gazebo Sitting',
      'Amphitheatre',
    ],
  },
  {
    slug: 'drushika-premium',
    number: '03',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Premium',
    officialTitle: 'Drushika Premium',
    location: 'Super Corridor, Puwarda Junarda, Madhya Pradesh 453112',
    exactAddress: 'Super Corridor, RR36+VR, Puwarda Junarda, Madhya Pradesh 453112',
    developmentType: 'Residential Plotting Project',
    tagline: 'Contemporary Plotted Living',
    overview:
      'Drushika Premium is a thoughtfully planned residential plotting project combining prime Super Corridor location, modern infrastructure, 12m palm-lined concrete roads, and strong long-term investment potential.',
    rera: 'P-IND-25-6060',
    href: '/projects/drushika-premium',
    ctaLabel: 'Explore Drushika Premium ↗',
    videoSrc: VIDEOS.premium,
    posterSrc: POSTERS.heroPremium,
    videoLabel: 'Drushika Premium 4K walkthrough',
    youtubeId: 'NOaiHnvSHIY',
    youtubeTitle: 'Drushika Premium Walkthrough | Smartly Planned Residential Project by Drushika Real Estate',
    rowClass: 'pj-i pj3',
    connectivity: [
      'Located at Puwarda Junarda, Super Corridor (MP 453112)',
      'Part of Drushika’s Super Corridor residential cluster',
    ],
    infrastructureSpecs: [
      '9m and 12m wide internal roads',
      'Designated plot boundaries & signage / direction boards',
      'Gates with security guard cabin, 24x7 security & CCTV surveillance',
    ],
    officialAmenities: ['Kids Play Area', 'Gazebos', 'Lush Lawn', 'Jogging Track'],
  },
  {
    slug: 'drushika-vrindavan',
    number: '04',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Vrindavan',
    officialTitle: 'Drushika Vrindavan',
    location: 'Super Corridor, near TCS Square, Indore, Madhya Pradesh 453112',
    exactAddress: 'Super Corridor, near TCS Square, Indore, Madhya Pradesh 453112',
    developmentType: 'Spiritually Inspired Residential Plotted Township',
    tagline: 'Where Devotion Meets Plotted Living',
    overview:
      'Drushika Vrindavan is a spiritually inspired residential plotted township near TCS Square on Indore’s Super Corridor, blending tradition with modern infrastructure, themed gardens, and wellness spaces.',
    rera: 'P-IND-25-6026',
    href: '/projects/drushika-vrindavan',
    ctaLabel: 'Explore Drushika Vrindavan ↗',
    videoSrc: VIDEOS.vrindavan,
    posterSrc: POSTERS.vrindavan,
    videoLabel: 'Drushika Vrindavan Full HD walkthrough',
    youtubeId: 'wiHKKx0L2ns',
    youtubeTitle: 'Drushika Vrindavan Walkthrough | Where Devotion Meets Lifestyle | Premium Plots in Indore',
    rowClass: 'pj-i pj5',
    connectivity: [
      'Positioned near TCS Square on Indore’s Super Corridor (PIN 453112)',
      'Direct access to Super Corridor IT & commercial belt',
    ],
    infrastructureSpecs: [
      '9m and 12m wide internal roads',
      'Compound wall, secured campus & gate with security guard cabin',
      'Overhead water tank & designer street lighting',
    ],
    officialAmenities: [
      'Elegant Gate With Security Guard Cabin',
      'Security 24x7',
      'Gazebos',
      'Pergolas',
    ],
  },
  {
    slug: 'drushika-ayodhyapuram',
    number: '05',
    tag: 'PLOTTED PROJECT',
    name: 'Drushika Ayodhyapuram',
    officialTitle: 'Drushika Ayodhyapuram',
    location: 'Sanwer Road, Mundla Husain, Madhya Pradesh 453771',
    exactAddress: 'Sanwer Road, VVCP+WQ7, Mundla Husain, Madhya Pradesh 453771',
    developmentType: 'Ayodhya-Themed Residential Plotting Project',
    tagline: 'Heritage-Inspired Plotted Living',
    overview:
      'Drushika Ayodhyapuram is an Ayodhya-themed residential plotting project on Sanwer Road, Indore, combining spiritual ambiance, sandstone entrance architecture, lamp-lined avenues, and modern infrastructure.',
    href: '/projects/drushika-ayodhyapuram',
    ctaLabel: 'Explore Drushika Ayodhyapuram ↗',
    videoSrc: VIDEOS.ayodhyapuram,
    posterSrc: POSTERS.ayodhyapuram,
    videoLabel: 'Drushika Ayodhyapuram 4K walkthrough',
    youtubeId: 'zd4l6MJJtYo',
    youtubeTitle: 'Ayodhyapuram Walkthrough',
    rowClass: 'pj-i pj6',
    connectivity: [
      'Located on Sanwer Road at Mundla Husain (MP 453771)',
      'Distinct Sanwer Road corridor with strong connectivity',
    ],
    infrastructureSpecs: [
      '9m and 12m wide internal roads',
      'Elegant gates with security guard cabin & 24x7 security',
      '24x7 CCTV surveillance & designated plot boundaries',
    ],
    officialAmenities: [
      'Kids Play Area',
      'Gazebos',
      'Lush Lawn',
      'Jogging Track',
      'Elegant Gates With Security Guard Cabin',
    ],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    roman: 'i.',
    title: 'Landscaped Gardens',
    imageSrc: '/assets/amenities/landscaped-gardens.webp',
    alt: 'Illustrative landscaped garden pathway with manicured lawns and trees',
    rowClass: 'am-row a1',
    imageFirst: true,
  },
  {
    roman: 'ii.',
    title: 'Children’s Play Area',
    imageSrc: '/assets/amenities/childrens-play-area.webp',
    alt: 'Children’s play area concept at Drushika Imperial',
    rowClass: 'am-row a2',
    imageFirst: false,
  },
  {
    roman: 'iii.',
    title: 'Internal Concrete Roads',
    imageSrc: '/assets/amenities/internal-concrete-roads.webp',
    alt: 'Illustrative wide internal concrete road in a planned plotted community',
    rowClass: 'am-row a3',
    imageFirst: true,
  },
  {
    roman: 'iv.',
    title: 'Open Gym & Yoga Space',
    imageSrc: '/assets/amenities/open-gym-yoga.webp',
    alt: 'Illustrative outdoor gym equipment and wooden yoga deck surrounded by greenery',
    rowClass: 'am-row a4',
    imageFirst: false,
  },
];

export const RERA_RECORDS = [
  { project: 'Drushika Imperial', number: 'P-OTH-24-4784' },
  { project: 'Drushika Paradise Grande', number: 'P-OTH-25-5339' },
  { project: 'Dahira Residency (The Heera Residency)', number: 'P-IND-25-5526' },
  { project: 'Drushika Premium', number: 'P-IND-25-6060' },
  { project: 'Drushika Vrindavan', number: 'P-IND-25-6026' },
] as const;

export const USPS = [
  {
    roman: 'i.',
    title: 'Concept-Driven Developments',
    description:
      'Each project is thoughtfully designed around a unique theme, blending modern aesthetics with functional planning to create communities that inspire elevated living.',
  },
  {
    roman: 'ii.',
    title: 'Strategic Location Selection',
    description:
      'Our projects are developed in carefully chosen locations that offer strong connectivity, growth potential, and long-term appreciation.',
  },
  {
    roman: 'iii.',
    title: 'Superior Construction Quality',
    description:
      'Built using high-grade materials and stringent quality standards, our developments are crafted for durability, safety, and long-term value.',
  },
  {
    roman: 'iv.',
    title: 'Customer-First Commitment',
    description:
      'Every decision is guided by transparency, trust, and client satisfaction, ensuring a smooth and confident property ownership experience.',
  },
  {
    roman: 'v.',
    title: 'On-Time Project Delivery',
    description:
      'With structured planning and disciplined execution, we ensure timely completion and handover without compromising on quality or attention to detail.',
  },
  {
    roman: 'vi.',
    title: 'End-to-End Professional Support',
    description:
      'From consultation to possession and beyond, our dedicated team provides seamless assistance at every stage of your real estate journey.',
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      '“Drushika Real Estate ke saath mera home buying experience bahut smooth raha. Transparency, timely possession aur premium construction quality ne mujhe complete satisfaction diya.”',
    name: 'Rohit Mehta',
    role: 'Happy Customer',
  },
  {
    quote:
      '“As a channel partner, Drushika Real Estate ke projects sell karna easy hota hai. Clear documentation, professional team support aur strong brand value clients ko trust build karne mein help karti hai.”',
    name: 'Arjun Verma',
    role: 'Channel Partner / Broker',
  },
  {
    quote:
      '“Drushika Real Estate long-term investment ke liye ek trusted naam hai. Location selection aur development planning future appreciation ko dhyan mein rakh kar ki jati hai.”',
    name: 'Amit Jain',
    role: 'Real Estate Investor',
  },
] as const;

export const HERO_CLIPS = [
  {
    videoSrc: VIDEOS.premium,
    posterSrc: POSTERS.heroPremium,
    title: 'Drushika Premium',
  },
  {
    videoSrc: VIDEOS.imperial,
    posterSrc: POSTERS.imperial,
    title: 'Drushika Imperial',
  },
  {
    videoSrc: VIDEOS.ayodhyapuram,
    posterSrc: POSTERS.ayodhyapuram,
    title: 'Drushika Ayodhyapuram',
  },
] as const;

export const STATEMENT =
  'Excellence is not just an aspiration — it is a legacy shaped by vision, integrity, and precision. Every project is thoughtfully designed to combine modern aesthetics with enduring quality, creating spaces that elevate lifestyles and stand the test of time.';

export const TRUST_SCENES = [
  {
    tab: 'RERA',
    title: 'RERA-registered projects',
    description: 'RERA Approved Development.',
  },
  {
    tab: 'Titles',
    title: 'Clear titles',
    description: 'Clear titles & legally compliant layouts.',
  },
  {
    tab: 'Township',
    title: 'Well-planned gated township',
    description: 'Multiple plot size options (800–2000 sq ft).',
  },
  {
    tab: 'Planning',
    title: 'Strong project planning',
    description: 'Long-term durability & infrastructure focus.',
  },
  {
    tab: 'Location',
    title: 'Prime Super Corridor location',
    description: 'Excellent connectivity to IT hubs, TCS, SEZ & key city zones.',
  },
] as const;

export const PROC_PAIRS: ReadonlyArray<[string, string]> = [
  ['/images/story3.jpg', '/images/article1.jpg'],
  ['/assets/amenities/internal-concrete-roads.webp', '/images/story2.jpg'],
  ['/images/article3.jpg', '/assets/amenities/childrens-play-area.webp'],
  ['/images/story1.jpg', '/images/article2.jpg'],
  ['/assets/amenities/landscaped-gardens.webp', '/images/article1.jpg'],
];

export const CONTACT = {
  phones: ['+91-9111928668', '+91-9111928669'],
  whatsapp: '919111928668',
  email: 'info@drushikarealestate.com',
  address: '17, Tigaria Badshah, Super Corridor, Indore, Madhya Pradesh, 453112',
  gstin: '23GVVPS9568F2ZH',
  facebook: 'https://www.facebook.com/drushika.realestate/',
  instagram: 'https://www.instagram.com/drushika.realestate/',
} as const;

export const BLOG_CATEGORIES = [
  'Plot Buying Guide',
  'Super Corridor Guide',
  'Investment & NRI',
  'Vastu & Design',
  'Real Estate',
  'Events',
] as const;
