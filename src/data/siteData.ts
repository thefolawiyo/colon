export const figmaAsset = (fileName: string): string => `/assets/figma/${fileName}`;
export const lightAsset = (fileName: string): string => `/assets/light/${fileName}`;
export const photoAsset = (fileName: string): string => `/assets/photos/${fileName}`;
export const personaAsset = (fileName: string): string => `/assets/personas/${fileName}`;

export const ASSETS = {
  // Hero & Photo-Backed Liquid Glass Section Backgrounds
  heroEstateBg: photoAsset('hero-estate.jpg'),
  aboutHeroBg: photoAsset('about-hero-bg.jpg'),
  projectsHeroBg: photoAsset('projects-hero-bg.jpg'),
  servicesHeroBg: photoAsset('services-hero-bg.jpg'),
  whyColonBg: photoAsset('why-colon-bg.jpg'),
  ctaPavilionBg: photoAsset('cta-pavilion-bg.jpg'),

  // Background decorative elements (legacy aliases kept safe)
  bgWaveHome1: lightAsset('b9d7a.svg'),
  bgWaveHome2: lightAsset('ae69b.svg'),
  bgWaveInner: lightAsset('eb2e4.svg'),
  bgGlowBase: lightAsset('710ae.svg'),
  bgGlowOverlay: figmaAsset('46622.svg'),

  // Navigation & Footer
  logoHome: '/colon-logo.svg',
  logoInner: '/colon-logo.svg',
  hamburger: lightAsset('437cd.svg'),
  footerLogoMark: '/colon-logo.svg',
  mailIcon: lightAsset('e85d4.svg'),
  sendPlaneIcon: figmaAsset('ee900.svg'),
  sendPlaneFooter: figmaAsset('ee900.svg'),
  socialFb: figmaAsset('07ca7.svg'),
  socialIn: figmaAsset('d1041.svg'),
  socialTw: figmaAsset('e6b91.svg'),
  socialYt: figmaAsset('293f9.svg'),

  // Shared CTA Banner
  ctaWaveLeft: figmaAsset('58a71.svg'),
  ctaWaveRight: figmaAsset('c9e43.svg'),
  ctaPillIcon: figmaAsset('7ca66.svg'),

  // Home Hero & Global Diaspora Community Avatars / Stars
  homeSkyscraper: figmaAsset('58b9c.png'),
  reviewJamesAvatar: personaAsset('avatar-uk.jpg'),
  reviewAmandaAvatar: personaAsset('avatar-lagos.jpg'),
  starsSmall: figmaAsset('fde95.svg'),
  starsMedium: figmaAsset('935da.svg'),
  starsLarge: figmaAsset('86d60.svg'),
  communityWave: figmaAsset('deca8.svg'),
  communityTiltedImg: figmaAsset('c1786.png'),
  communityAvatar1: personaAsset('author-amara.jpg'),
  communityAvatar2: personaAsset('avatar-uk.jpg'),
  communityAvatar3: personaAsset('avatar-lagos.jpg'),
  communityAvatar4: personaAsset('avatar-toronto.jpg'),

  // Section Title Icons
  iconSlantedBar: figmaAsset('e86d4.svg'),
  iconAsterisk: figmaAsset('6646a.svg'),
  iconDiamondExclaim: figmaAsset('64555.svg'),
  iconAchievementsSpacer: lightAsset('86cf4.svg'),
  iconHourglass: figmaAsset('fd2c3.svg'),
  iconClover: figmaAsset('b5f06.svg'),
  iconFaqCircles: figmaAsset('eb345.svg'),
  iconProjectSquares: figmaAsset('722fc.svg'),
  sectionDivider: lightAsset('c857e.svg'),

  // Common UI Icons
  locationPin: lightAsset('7ca96.svg'),
  arrowPrev: lightAsset('c86bd.svg'),
  arrowNext: lightAsset('0ba49.svg'),
  arrowBack: lightAsset('90cea.svg'),
  calendarSmall: lightAsset('1e76c.svg'),
  calendarLarge: lightAsset('a6e75.svg'),
  lineHorizontal: lightAsset('ef185.svg'),

  // Curated Portfolio Property Photography (Every Property Distinct)
  propGrandEstate: photoAsset('prop-grand-estate.jpg'),
  propBusinessHub: figmaAsset('d94ee.png'),
  propVillage1: figmaAsset('fa3d0.png'),
  propSkyline: photoAsset('prop-skyline-tower.jpg'),
  propOldMill: figmaAsset('d524e.png'),
  propVillage2: photoAsset('prop-village-west.jpg'),
  propEstatePhase2: figmaAsset('4c62a.png'),
  propSkylinePenthouse: figmaAsset('04836.png'),
  propMillLofts: figmaAsset('5a161.png'),
  propBuildingDark: figmaAsset('200c7.png'),
  projectsCityMap: figmaAsset('48a66.png'),
  mapPinDot: figmaAsset('26066.svg'),

  // Curated Capabilities Photography (12 Distinct Cards across 4 Tabs)
  capCustomHomes: photoAsset('cap-custom-homes.jpg'),
  capCommunityDev: photoAsset('cap-community-dev.jpg'),
  capRenovations: photoAsset('cap-renovations.jpg'),
  capTenantRelations: photoAsset('cap-tenant-relations.jpg'),
  capAssetMaintenance: figmaAsset('0d276.png'),
  capFinancialReporting: photoAsset('cap-financial-reporting.jpg'),
  capOfficeComplexes: photoAsset('cap-office-complexes.jpg'),
  capRetailMixed: figmaAsset('200c7.png'),
  capTenantBuildouts: photoAsset('cap-tenant-buildouts.jpg'),
  capSiteAcquisition: photoAsset('cap-site-acquisition.jpg'),
  capMasterPlanning: figmaAsset('95b67.png'),
  capTurnkeyDelivery: photoAsset('cap-turnkey-delivery.jpg'),

  // Curated Journal & Insights Photography (7 Distinct Editorial Cards)
  blogSmartHome: photoAsset('blog-smart-home.jpg'),
  blogEnergySolar: photoAsset('blog-energy-solar.jpg'),
  blogHomeValue: photoAsset('services-hero.jpg'),
  blogSustainableTimber: photoAsset('blog-sustainable-timber.jpg'),
  blogDreamPlan: figmaAsset('1e43d.png'),
  blogBiophilicLiving: photoAsset('blog-biophilic-living.jpg'),
  blogModernFacade: photoAsset('blog-modern-facade.jpg'),

  // Search & Form Icons
  flagLocationSearch: lightAsset('8f921.svg'),
  chevronSearch: lightAsset('a8d04.svg'),
  boxTypeSearch: lightAsset('ada52.svg'),
  billBudget: lightAsset('af5ba.svg'),
  userProfile: lightAsset('f7628.svg'),
  chevronForm: lightAsset('97277.svg'),
  phoneIcon: lightAsset('a520e.svg'),
  flagLocationForm: lightAsset('9238d.svg'),
  officeBuilding: lightAsset('095ea.svg'),
  chatMessage: lightAsset('ea8b9.svg'),
  countryFlagLeft: figmaAsset('96c29.svg'),
  countryFlagMid: figmaAsset('03f3e.svg'),
  countryFlagRight: figmaAsset('8c1b0.svg'),
  countryStar0: figmaAsset('1e978.svg'),
  countryStar1: figmaAsset('25d50.svg'),
  countryStar2: figmaAsset('56d55.svg'),
  countryStar3: figmaAsset('bd325.svg'),
  countryStar4: figmaAsset('e7853.svg'),

  // Testimonials & Leadership Portraits (America, Africa, UK, Canada)
  ratingAvatar1: personaAsset('author-amara.jpg'),
  ratingAvatar2: personaAsset('avatar-uk.jpg'),
  ratingAvatar3: personaAsset('avatar-lagos.jpg'),
  ratingAvatar4: personaAsset('avatar-toronto.jpg'),
  clientDarius: personaAsset('client-darius.jpg'),
  clientChidi: personaAsset('client-chidi.jpg'),
  clientNia: personaAsset('client-nia.jpg'),
  clientDevon: personaAsset('client-devon.jpg'),
  // Backward-compatible aliases pointed to new portraits
  clientEmily1: personaAsset('client-darius.jpg'),
  clientDavid: personaAsset('client-chidi.jpg'),
  clientEmily2: personaAsset('client-nia.jpg'),
  clientSarah: personaAsset('client-devon.jpg'),
  aboutHeroBase: figmaAsset('72763.png'),
  aboutHeroTeam: personaAsset('team-marcus.jpg'),
  teamMarcus: personaAsset('team-marcus.jpg'),
  teamTunde: personaAsset('team-tunde.jpg'),
  teamSimone: personaAsset('team-simone.jpg'),
  teamAlistair: personaAsset('team-alistair.jpg'),
  teamCamille: personaAsset('team-camille.jpg'),
  teamZainab: personaAsset('team-zainab.jpg'),
  teamAdaeze: personaAsset('team-adaeze.jpg'),
  teamDaniel: personaAsset('team-daniel.jpg'),
  teamAma: personaAsset('team-ama.jpg'),

  // Services Page Hero & Detail Images
  serviceHeroMid: figmaAsset('edfd0.png'),
  serviceHeroTop: photoAsset('services-hero.jpg'),
  serviceCustomHomes: photoAsset('cap-custom-homes.jpg'),
  serviceCommunityDev: photoAsset('cap-community-dev.jpg'),
  serviceRenovations: photoAsset('cap-renovations.jpg'),

  // Project Details Images & Share Icons
  detailPlanImg: figmaAsset('95b67.png'),
  detailDesign1: figmaAsset('5a161.png'),
  detailDesign2: figmaAsset('63b2c.png'),
  detailAmenity1: figmaAsset('1f8ee.png'),
  detailAmenity2: figmaAsset('e904b.png'),
  detailCommunity: figmaAsset('0d276.png'),
  shareLink: lightAsset('ff913.svg'),
  shareTray: lightAsset('8efdc.svg'),
  shareFb: lightAsset('a163d.svg'),
  shareIg: lightAsset('8d202.svg'),
  shareIn: lightAsset('10ea1.svg'),

  // Blog Details Author & Editorial Assets
  authorAmara: personaAsset('author-amara.jpg'),
  authorMira: personaAsset('author-amara.jpg'),
  blogDetailHero: figmaAsset('1e43d.png'),

  // Contact Page
  contactHero: figmaAsset('3b744.png'),
  contactFb: lightAsset('81c3d.svg'),
  contactX: lightAsset('87989.svg'),
  contactIn: lightAsset('e5eda.svg'),
} as const;

export interface PropertyAngle {
  label: string;
  src: string;
}

export interface PropertyItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  location: string;
  tag: string;
  type: string;
  costRange: string;
  image: string;
  angles: PropertyAngle[];
  address: string;
}

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'grand-estate',
    slug: 'the-grand-estate',
    title: 'The Grand Estate',
    description:
      'The Grand Estate is a bespoke residential enclave featuring 12 limestone-and-glass family estates, each crafted for generational living with private wellness suites.',
    location: 'Buckhead, Atlanta, GA, USA',
    tag: 'Private Cinema',
    type: 'Residential',
    costRange: '$1M - $5M',
    image: ASSETS.propGrandEstate,
    angles: [
      { label: 'Front Elevation', src: ASSETS.propGrandEstate },
      { label: 'Pool Terrace', src: ASSETS.capTurnkeyDelivery },
      { label: 'Twilight Court', src: ASSETS.heroEstateBg },
    ],
    address: '128 Tuxedo Park Rd',
  },
  {
    id: 'the-skyline',
    slug: 'the-skyline',
    title: 'The Skyline Tower',
    description:
      'A landmark high-rise condominium tower offering 20 full-floor and duplex residences with planted sky-terraces and panoramic city views.',
    location: 'Yorkville, Toronto, Canada',
    tag: 'Sky Terraces',
    type: 'Residential',
    costRange: '$1M - $5M',
    image: ASSETS.propSkyline,
    angles: [
      { label: 'Tower Exterior', src: ASSETS.propSkyline },
      { label: 'Sky Terrace', src: ASSETS.propSkylinePenthouse },
      { label: 'Penthouse Suite', src: ASSETS.capTenantRelations },
    ],
    address: '180 Bloor St West',
  },
  {
    id: 'business-hub',
    slug: 'the-business-hub',
    title: 'The Business Hub',
    description:
      'State-of-the-art commercial headquarters featuring floor-to-ceiling curtain-wall glazing, collaborative plazas, and enterprise-grade connectivity.',
    location: 'SoMa, San Francisco, CA, USA',
    tag: 'Gigabit Fiber',
    type: 'Commercial',
    costRange: '$5M+',
    image: ASSETS.propBusinessHub,
    angles: [
      { label: 'Campus Exterior', src: ASSETS.propBusinessHub },
      { label: 'Executive Suites', src: ASSETS.capTenantBuildouts },
      { label: 'Sky Boardroom', src: ASSETS.capFinancialReporting },
    ],
    address: '560 Mission Corridor',
  },
  {
    id: 'the-village-1',
    slug: 'the-village',
    title: 'The Village',
    description:
      'A walkable gated lagoon-side neighborhood uniting modern courtyard residences, artisan cafés, and lush tropical botanical gardens.',
    location: 'Ikoyi, Lagos, Nigeria',
    tag: 'Botanical Courtyard',
    type: 'Mixed-Use',
    costRange: '$2M - $5M',
    image: ASSETS.propVillage1,
    angles: [
      { label: 'Lagoon Courtyard', src: ASSETS.propVillage1 },
      { label: 'Travertine Atrium', src: ASSETS.blogBiophilicLiving },
      { label: 'Club Pavilion', src: ASSETS.detailCommunity },
    ],
    address: '24 Bourdillon Gardens',
  },
  {
    id: 'the-old-mill',
    slug: 'the-old-mill',
    title: 'The Old Mill',
    description:
      'An acclaimed adaptive-reuse restoration transforming a heritage masonry warehouse into sunlit design studios, lofts, and dining.',
    location: 'Shoreditch, London, UK',
    tag: 'Adaptive Reuse',
    type: 'Renovation',
    costRange: '$500K - $1M',
    image: ASSETS.propOldMill,
    angles: [
      { label: 'Heritage Facade', src: ASSETS.propOldMill },
      { label: 'Restored Loft', src: ASSETS.propMillLofts },
      { label: 'Double-Height Salon', src: ASSETS.detailDesign2 },
    ],
    address: '14 Curtain Road',
  },
  {
    id: 'the-village-2',
    slug: 'the-village-west',
    title: 'The Village West',
    description:
      'Contemporary brick-and-cedar architectural townhomes lining a tree-canopied pedestrian mews with net-zero solar readiness.',
    location: 'Kensington, London, UK',
    tag: 'Greenway Access',
    type: 'Mixed-Use',
    costRange: '$2M - $5M',
    image: ASSETS.propVillage2,
    angles: [
      { label: 'Greenway Mews', src: ASSETS.propVillage2 },
      { label: 'Garden Elevation', src: ASSETS.capCustomHomes },
      { label: 'Chef’s Kitchen', src: ASSETS.capRenovations },
    ],
    address: '42 Holland Park Mews',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  project?: string;
  projectSlug?: string;
  location?: string;
  highlight?: string;
  year?: string;
  mutedRole?: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: `"Building our family’s forever estate with Colon felt effortless from day one. Their architects listened deeply to how we gather, host, and live — delivering craftsmanship that exceeded every expectation."`,
    author: 'Darius J. Carter',
    role: 'Estate Homeowner & Managing Partner',
    location: 'Atlanta, GA, USA',
    project: 'The Grand Estate',
    projectSlug: 'the-grand-estate',
    highlight: 'Turnkey Custom Estate',
    year: '2025',
    image: ASSETS.clientDarius,
  },
  {
    id: 't2',
    quote: `"Partnering with Colon’s Ikoyi and San Francisco teams gave us world-class structural engineering and seamless accountability on the ground in Lagos. Every milestone landed ahead of schedule."`,
    author: 'Chidi Nwachukwu',
    role: 'Founder, Meridian Holdings',
    location: 'Ikoyi, Lagos, Nigeria',
    project: 'The Village',
    projectSlug: 'the-village',
    highlight: 'Delivered 3 Weeks Early',
    year: '2026',
    image: ASSETS.clientChidi,
  },
  {
    id: 't3',
    quote: `"From initial architectural feasibility to final turnkey handover in West London, Colon balanced heritage Portland stone detailing with net-zero modern performance flawlessly."`,
    author: 'Nia Campbell-Wright',
    role: 'Principal, Kensington Estates',
    location: 'Kensington, London, UK',
    project: 'The Village West',
    projectSlug: 'the-village-west',
    highlight: 'Net-Zero Heritage Build',
    year: '2025',
    image: ASSETS.clientNia,
  },
  {
    id: 't4',
    quote: `"Colon brings rare transparency to luxury real estate development. Whether investing in Toronto or stateside, their budget discipline and architectural polish make them our first call."`,
    author: 'Devon T. Clarke',
    role: 'Managing Partner, Clarke Ventures',
    location: 'Yorkville, Toronto, Canada',
    project: 'The Skyline Tower',
    projectSlug: 'the-skyline',
    highlight: 'Full-Floor Sky Residence',
    year: '2026',
    image: ASSETS.clientDevon,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long has Colon been in business?',
    answer:
      'Colon was founded in 2005 by Marcus Sterling in San Francisco, and for over two decades we have delivered more than 500 residential and commercial landmarks across North America, the UK, and West Africa.',
  },
  {
    id: 'faq-2',
    question: 'Which regions does Colon serve?',
    answer:
      'Anchored by our San Francisco headquarters and our Ikoyi, Lagos design studio, Colon executes custom estates, commercial developments, and cross-border advisory mandates across the United States, Nigeria & Ghana, the United Kingdom, and Canada.',
  },
  {
    id: 'faq-3',
    question: 'How does Colon ensure the quality of its work?',
    answer:
      'Quality is at the heart of everything we do at Colon. We follow a rigorous quality assurance process involving multi-stage engineering inspections, premium sustainable materials, and comprehensive post-handover warranties.',
  },
  {
    id: 'faq-4',
    question: "What is Colon's approach to sustainability?",
    answer:
      'Sustainability is a core pillar at Colon. We integrate passive solar orientation, high-efficiency thermal envelopes, and low-carbon materials into every project so our buildings perform beautifully for generations.',
  },
];

export interface BlogPostItem {
  id: string;
  slug: string;
  tag: string;
  filterCategory: 'Home Design' | 'Sustainability' | 'Renovation';
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readMoreLabel?: string;
  authorName?: string;
  authorRole?: string;
  authorImage?: string;
}

export const FEATURED_BLOG_SLIDES: BlogPostItem[] = [
  {
    id: 'fb-1',
    slug: 'the-future-of-smart-homes',
    tag: 'Smart Tech',
    filterCategory: 'Home Design',
    title: 'The Future of Smart Homes',
    excerpt:
      'From architectural circadian lighting to invisible climate automation, discover how integrated home intelligence elevates daily comfort without visual clutter.',
    date: 'May 10, 2026',
    image: ASSETS.blogSmartHome,
    authorName: 'Dr. Amara Robinson',
    authorRole: 'Director of Building Science · San Francisco, USA',
    authorImage: ASSETS.authorAmara,
  },
  {
    id: 'fb-2',
    slug: 'benefits-of-energy-efficient-homes',
    tag: 'Net-Zero Living',
    filterCategory: 'Sustainability',
    title: 'Benefits of Energy-Efficient Homes',
    excerpt:
      'Explore how flush solar roof arrays, airtight thermal envelopes, and triple-pane glazing slash operating costs while boosting long-term property equity.',
    date: 'Apr 18, 2026',
    image: ASSETS.blogEnergySolar,
    authorName: 'Dr. Amara Robinson',
    authorRole: 'Director of Building Science · San Francisco, USA',
    authorImage: ASSETS.authorAmara,
  },
  {
    id: 'fb-3',
    slug: '5-ways-to-increase-your-homes-value',
    tag: 'Home Improvement',
    filterCategory: 'Renovation',
    title: "5 Ways to Increase Your Home's Value",
    excerpt:
      'Strategic upgrades — from retractable indoor-outdoor glass terraces to bespoke stone kitchens — that deliver immediate lifestyle and generational equity returns.',
    date: 'Mar 22, 2026',
    image: ASSETS.blogHomeValue,
    authorName: 'Alistair Whitmore, RIBA',
    authorRole: 'Principal Architect, UK · London, UK',
    authorImage: ASSETS.teamAlistair,
  },
];

export const BLOG_GRID_POSTS: BlogPostItem[] = [
  {
    id: 'bg-1',
    slug: 'benefits-of-energy-efficient-homes',
    tag: 'Green Building',
    filterCategory: 'Sustainability',
    title: 'The Benefits of Sustainable Building Practices',
    excerpt:
      'How mass-timber framing, planted green roofs, and passive solar orientation lower lifetime carbon and operating costs.',
    date: 'Feb 20, 2026',
    image: ASSETS.blogSustainableTimber,
    authorName: 'Dr. Amara Robinson',
    authorRole: 'Director of Building Science · San Francisco, USA',
    authorImage: ASSETS.authorAmara,
  },
  {
    id: 'bg-2',
    slug: '5-ways-to-increase-your-homes-value',
    tag: 'Home Improvement',
    filterCategory: 'Renovation',
    title: "5 Ways to Increase Your Home's Value",
    excerpt:
      'Targeted architectural renovations and indoor-outdoor living spaces that maximize comfort today and equity tomorrow.',
    date: 'Jan 29, 2026',
    image: ASSETS.blogHomeValue,
    authorName: 'Alistair Whitmore, RIBA',
    authorRole: 'Principal Architect, UK · London, UK',
    authorImage: ASSETS.teamAlistair,
  },
  {
    id: 'bg-3',
    slug: 'how-to-plan-your-dream-home',
    tag: 'Home Design',
    filterCategory: 'Home Design',
    title: 'How to Plan and Build Your Dream Home',
    excerpt:
      'A step-by-step blueprint from site feasibility and material curation to structural engineering and final walkthrough.',
    date: 'Jan 15, 2026',
    image: ASSETS.blogDreamPlan,
    authorName: 'Camille Jean-Baptiste',
    authorRole: 'Director of Design · Toronto, Canada',
    authorImage: ASSETS.teamCamille,
  },
  {
    id: 'bg-4',
    slug: 'biophilic-courtyards-in-modern-residences',
    tag: 'Biophilic Design',
    filterCategory: 'Sustainability',
    title: 'Biophilic Courtyards in Modern Residences',
    excerpt:
      'Bringing natural daylight, indoor trees, and honed limestone atriums into the center of contemporary floorplans from Lagos to Atlanta.',
    date: 'Dec 12, 2025',
    image: ASSETS.blogBiophilicLiving,
    authorName: 'Tunde Adeyemi, COREN',
    authorRole: 'Managing Director, Africa · Ikoyi, Lagos',
    authorImage: ASSETS.teamTunde,
  },
  {
    id: 'bg-5',
    slug: 'architectural-materials-built-to-last',
    tag: 'Materiality',
    filterCategory: 'Renovation',
    title: 'Architectural Materials Built for Longevity',
    excerpt:
      'Why board-formed concrete, western red cedar, and architectural bronze age with grace across climates and decades.',
    date: 'Nov 28, 2025',
    image: ASSETS.blogModernFacade,
    authorName: 'Alistair Whitmore, RIBA',
    authorRole: 'Principal Architect, UK · London, UK',
    authorImage: ASSETS.teamAlistair,
  },
  {
    id: 'bg-6',
    slug: 'the-future-of-smart-homes',
    tag: 'Smart Living',
    filterCategory: 'Home Design',
    title: 'Designing Calm, Intelligent Living Spaces',
    excerpt:
      'Concealing acoustic systems, motorized shading, and warm cove lighting seamlessly inside minimalist interiors.',
    date: 'Nov 09, 2025',
    image: ASSETS.blogSmartHome,
    authorName: 'Camille Jean-Baptiste',
    authorRole: 'Director of Design · Toronto, Canada',
    authorImage: ASSETS.teamCamille,
  },
];

export const HOME_SERVICE_TABS = [
  'Residential',
  'Property Management',
  'Commercial',
  'Development',
] as const;

export type ServiceTabName = (typeof HOME_SERVICE_TABS)[number];

export const HOME_SERVICES_BY_TAB: Record<
  ServiceTabName,
  Array<{ title: string; description: string; image: string }>
> = {
  Residential: [
    {
      title: 'Custom Homes',
      description:
        'Bespoke single-family residences architected from the ground up around your site, light, and family legacy.',
      image: ASSETS.capCustomHomes,
    },
    {
      title: 'Community Dev',
      description:
        'Master-planned residential neighborhoods uniting walkable streets, pocket parks, and cohesive modern homes.',
      image: ASSETS.capCommunityDev,
    },
    {
      title: 'Renovations',
      description:
        'Full-scale structural reconfigurations, marble-and-oak chef kitchens, and seamless indoor-outdoor additions.',
      image: ASSETS.capRenovations,
    },
  ],
  'Property Management': [
    {
      title: 'Tenant Relations',
      description:
        'Boutique hospitality-grade resident onboarding, concierge support, and proactive lease stewardship.',
      image: ASSETS.capTenantRelations,
    },
    {
      title: 'Asset Maintenance',
      description:
        'Preventive building-envelope care, landscape curation, and capital planning that protect generational value.',
      image: ASSETS.capAssetMaintenance,
    },
    {
      title: 'Financial Reporting',
      description:
        'Institutional-grade monthly operating statements, yield forecasting, and transparent owner dashboards.',
      image: ASSETS.capFinancialReporting,
    },
  ],
  Commercial: [
    {
      title: 'Office Complexes',
      description:
        'Daylight-filled corporate headquarters and glass-atrium campuses engineered for modern teams.',
      image: ASSETS.capOfficeComplexes,
    },
    {
      title: 'Retail & Mixed-Use',
      description:
        'Vibrant ground-floor retail promenades paired with upper-level residential living and public plazas.',
      image: ASSETS.capRetailMixed,
    },
    {
      title: 'Tenant Build-Outs',
      description:
        'Bespoke commercial interiors featuring acoustic timber ceilings, glass suites, and turnkey delivery.',
      image: ASSETS.capTenantBuildouts,
    },
  ],
  Development: [
    {
      title: 'Site Acquisition',
      description:
        'Rigorous zoning feasibility, environmental due diligence, and strategic land acquisition in premier growth corridors.',
      image: ASSETS.capSiteAcquisition,
    },
    {
      title: 'Master Planning',
      description:
        'Holistic 3D urban and neighborhood frameworks integrating architecture, mobility, and green infrastructure.',
      image: ASSETS.capMasterPlanning,
    },
    {
      title: 'Turnkey Delivery',
      description:
        'Single-team execution from entitlement and civil engineering through final occupancy handover.',
      image: ASSETS.capTurnkeyDelivery,
    },
  ],
};

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'marcus-sterling',
    name: 'Marcus Sterling, AIA',
    role: 'Founder & CEO',
    location: 'San Francisco, USA',
    bio: 'Raised between Atlanta and San Francisco, Marcus brings over 20 years of architectural and development leadership — uniting cultural warmth with net-zero building science.',
    image: ASSETS.teamMarcus,
  },
  {
    id: 'tunde-adeyemi',
    name: 'Tunde Adeyemi, COREN',
    role: 'Managing Director, Africa',
    location: 'Ikoyi, Lagos, Nigeria',
    bio: 'Leading Colon’s West African practice from Bourdillon Road in Ikoyi, Tunde directs luxury coastal estates, mixed-use developments, and cross-border diaspora builds.',
    image: ASSETS.teamTunde,
  },
  {
    id: 'simone-vance-brooks',
    name: 'Simone Vance-Brooks',
    role: 'VP of Operations',
    location: 'Atlanta, GA, USA',
    bio: 'Simone orchestrates engineering schedules, municipal entitlements, and turnkey construction delivery across Colon’s residential enclaves and commercial campuses.',
    image: ASSETS.teamSimone,
  },
  {
    id: 'alistair-whitmore',
    name: 'Alistair Whitmore, RIBA',
    role: 'Principal Architect, UK',
    location: 'Kensington, London, UK',
    bio: 'A RIBA-chartered architect based in London, Alistair leads bespoke townhouse restorations, sustainable mass-timber homes, and UK commercial design.',
    image: ASSETS.teamAlistair,
  },
  {
    id: 'camille-jean-baptiste',
    name: 'Camille Jean-Baptiste',
    role: 'Director of Design',
    location: 'Toronto, Canada',
    bio: 'Based in Toronto, Camille shapes Colon’s interior architecture and material curation — pairing honed limestone, warm white oak, and biophilic light for four-season living.',
    image: ASSETS.teamCamille,
  },
  {
    id: 'zainab-okafor',
    name: 'Zainab Okafor',
    role: 'Head of Capital & Advisory',
    location: 'Lagos & London',
    bio: 'Zainab advises homeowners, family offices, and institutional partners across the US, UK, Canada, and Africa on site acquisition and generational portfolio growth.',
    image: ASSETS.teamZainab,
  },
  {
    id: 'adaeze-nwosu',
    name: 'Adaeze Nwosu, LEED AP',
    role: 'Head of Sustainability',
    location: 'Ikoyi, Lagos, Nigeria',
    bio: 'Adaeze leads Colon’s net-zero strategy — embedding passive cooling, solar readiness, and low-carbon materials into every estate from Lagos to Atlanta.',
    image: ASSETS.teamAdaeze,
  },
  {
    id: 'daniel-hartley',
    name: 'Daniel Hartley, CPA',
    role: 'Chief Financial Officer',
    location: 'Toronto, Canada',
    bio: 'Daniel oversees capital structuring, project budgets, and investor reporting — bringing institutional-grade financial discipline to every Colon development.',
    image: ASSETS.teamDaniel,
  },
  {
    id: 'ama-owusu',
    name: 'Ama Owusu',
    role: 'Director of Client Experience',
    location: 'Accra, Ghana',
    bio: 'Ama guides diaspora clients from first consultation to key handover — coordinating site visits, progress updates, and concierge support across time zones.',
    image: ASSETS.teamAma,
  },
];
