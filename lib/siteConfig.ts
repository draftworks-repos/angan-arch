export const ASSETS = {
  hero_main:
    'https://images.pexels.com/photos/11701954/pexels-photo-11701954.jpeg?auto=compress&cs=tinysrgb&w=2400',
  hero_pill:
    'https://images.pexels.com/photos/36363111/pexels-photo-36363111.jpeg?auto=compress&cs=tinysrgb&w=1600',
  why_large:
    'https://images.pexels.com/photos/30561044/pexels-photo-30561044.jpeg?auto=compress&cs=tinysrgb&w=1600',
  why_small:
    'https://images.pexels.com/photos/30184033/pexels-photo-30184033.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_1:
    'https://images.pexels.com/photos/28991200/pexels-photo-28991200.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_2:
    'https://images.pexels.com/photos/35839979/pexels-photo-35839979.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_3:
    'https://images.pexels.com/photos/7302888/pexels-photo-7302888.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_4:
    'https://images.pexels.com/photos/13675272/pexels-photo-13675272.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_5:
    'https://images.pexels.com/photos/38369495/pexels-photo-38369495.jpeg?auto=compress&cs=tinysrgb&w=1600',
  work_6:
    'https://images.pexels.com/photos/31267707/pexels-photo-31267707.jpeg?auto=compress&cs=tinysrgb&w=1600',
  quote_room:
    'https://images.pexels.com/photos/7576096/pexels-photo-7576096.jpeg?auto=compress&cs=tinysrgb&w=1600',
  service_home:
    'https://images.pexels.com/photos/8092165/pexels-photo-8092165.jpeg?auto=compress&cs=tinysrgb&w=1600',
  service_kitchen:
    'https://images.pexels.com/photos/31234946/pexels-photo-31234946.jpeg?auto=compress&cs=tinysrgb&w=1600',
  service_office:
    'https://images.pexels.com/photos/36777844/pexels-photo-36777844.jpeg?auto=compress&cs=tinysrgb&w=1600',
  service_lighting:
    'https://images.pexels.com/photos/7851906/pexels-photo-7851906.jpeg?auto=compress&cs=tinysrgb&w=1600',
  about_wide:
    'https://images.pexels.com/photos/5483233/pexels-photo-5483233.jpeg?auto=compress&cs=tinysrgb&w=1600',
  contact_tall:
    'https://images.pexels.com/photos/15456906/pexels-photo-15456906.jpeg?auto=compress&cs=tinysrgb&w=1600',
  dream_day: '/images/dream-day.jpg',
  dream_night: '/images/dream-night.jpg',
} as const;

export const SITE_CONFIG = {
  brand: 'Angan & Arch',
  brandMarkUpper: 'ANGAN & ARCH',
  tagline: 'Calm, enduring interiors shaped for everyday life.',
  description:
    'Interior architecture and residential design studio working across homes, kitchens, workspaces, and lighting.',
  contact: {
    phoneDisplay: '+91 98201 44560',
    phoneE164: '+919820144560',
    whatsappNumber: '919820144560',
    email: 'studio@anganandarch.example',
    addressLine1: '14 Kala Ghoda Lane, Fort',
    addressLine2: 'Mumbai 400001, India',
    hours: 'Mon – Sat, 10:00 AM – 6:30 PM',
  },
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  cities: [
    'Mumbai',
    'Pune',
    'Bengaluru',
    'Ahmedabad',
    'Goa',
    'Hyderabad',
    'New Delhi',
    'Jaipur',
  ],
} as const;

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: 'compass' | 'layers' | 'users' | 'mapPin';
  dark?: boolean;
}

export const STUDIO_STATS: StatItem[] = [
  {
    value: 12,
    suffix: '',
    label: 'Years of experience in interior design',
    icon: 'compass',
  },
  {
    value: 180,
    suffix: '+',
    label: 'Successfully completed projects',
    icon: 'layers',
    dark: true,
  },
  {
    value: 35,
    suffix: '+',
    label: 'Craft experts and architects',
    icon: 'users',
  },
  {
    value: 8,
    suffix: '',
    label: 'Cities across India',
    icon: 'mapPin',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectType: string;
  image: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'quote-1',
    quote:
      'From the first site walk to the final cushion placement, Angan & Arch turned a cramped apartment into a calm, sunlit home that actually fits how our family lives.',
    author: 'Rohan & Meera Kulkarni',
    role: 'Homeowners, Bandra West',
    projectType: '3BHK Full Home',
    image: ASSETS.quote_room,
  },
  {
    id: 'quote-2',
    quote:
      'Their kitchen planning saved us endless guesswork. Every drawer, stone ledge, and pendant light sits exactly where your hand naturally reaches.',
    author: 'Ananya Deshmukh',
    role: 'Homeowner, Koregaon Park',
    projectType: 'Kitchen & Dining Remodel',
    image: ASSETS.service_kitchen,
  },
  {
    id: 'quote-3',
    quote:
      'Our studio feels noticeably quieter and warmer now. Clients stay longer, our team focuses better, and the timber joinery has aged beautifully over two years.',
    author: 'Vikramaditya Nair',
    role: 'Partner, Harbourline Advisory',
    projectType: 'Boutique Office Interior',
    image: ASSETS.service_office,
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  timeline: string;
  image: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'full-homes',
    number: '01',
    title: 'Full Home Interiors',
    summary: 'Complete layout planning, custom millwork, material sourcing, and final styling for apartments and villas.',
    description:
      'We rework circulation, daylight, and storage from the bare shell outward so every room speaks one calm material language. Timber, lime plaster, handwoven textiles, and brass hardware are chosen to patina gracefully with daily use.',
    deliverables: [
      'Spatial layout & demolition drawings',
      'Custom wardrobes, shelving & carpentry details',
      'Stone, flooring & wall finish schedules',
      'Furniture procurement & handover styling',
    ],
    timeline: '14 – 24 weeks',
    image: ASSETS.service_home,
  },
  {
    id: 'kitchens',
    number: '02',
    title: 'Modular & Custom Kitchens',
    summary: 'Hard-working kitchens balanced around natural workflow, durable stone surfaces, and uncluttered storage.',
    description:
      'Built for real cooking—heavy spices, morning coffee, and weekend hosting alike. We pair moisture-resistant cabinetry and concealed ventilation with tactile countertops and integrated task lighting.',
    deliverables: [
      'Ergonomic work-triangle & plumbing layout',
      'Cabinetry elevations & hardware specification',
      'Countertop, backsplash & appliance integration',
      'On-site supervision through installation',
    ],
    timeline: '6 – 10 weeks',
    image: ASSETS.service_kitchen,
  },
  {
    id: 'workspaces',
    number: '03',
    title: 'Boutique Workspaces',
    summary: 'Focused studios, client lounges, and offices shaped with acoustic warmth and disciplined natural light.',
    description:
      'Offices do not have to feel sterile or loud. We design grounded work environments with solid oak tables, acoustic baffling disguised as architectural paneling, and clear zones for deep work and conversation.',
    deliverables: [
      'Team seating, meeting & acoustic zoning',
      'Bespoke reception & conference joinery',
      'Electrical, data & HVAC coordination',
      'Material sourcing & site execution review',
    ],
    timeline: '10 – 16 weeks',
    image: ASSETS.service_office,
  },
  {
    id: 'lighting',
    number: '04',
    title: 'Lighting & Styling',
    summary: 'Layered day-to-evening lighting plans, sculptural fixtures, and curated furnishings that finish a room.',
    description:
      'Light defines how stone, plaster, and wood feel after sunset. We map ambient, task, and accent circuits alongside dimmers, then bring in rugs, linen drapery, ceramics, and art to complete the atmosphere.',
    deliverables: [
      'Reflected ceiling & dimming circuit plans',
      'Fixture schedule & Kelvin warmth calibration',
      'Rug, curtain & upholstery curation',
      'Art placement & final object styling',
    ],
    timeline: '4 – 8 weeks',
    image: ASSETS.service_lighting,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Walkthrough & Listening',
    detail:
      'We visit your site, study daylight and movement patterns, and gather how your household or team actually spends each day.',
  },
  {
    number: '02',
    title: 'Concept & Material Palette',
    detail:
      'Floor plans, elevation sketches, and physical stone, veneer, and fabric samples arrive together so every choice is grounded in reality.',
  },
  {
    number: '03',
    title: 'Drawings & Craft Build',
    detail:
      'Detailed carpentry, electrical, and plumbing drawings guide our trusted carpenters and masons with scheduled weekly site reviews.',
  },
  {
    number: '04',
    title: 'Lighting & Handover',
    detail:
      'Fixtures are aimed, drapes hung, timber oiled, and rooms styled before we hand over the keys with a care guide for every material.',
  },
] as const;

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Proportion before ornament',
    detail:
      'When doorways align, ceilings breathe, and furniture leaves room to walk, you rarely need extra decoration.',
  },
  {
    number: '02',
    title: 'Honest local materials',
    detail:
      'We work with teak, Kota stone, lime wash, terracotta, and raw linen sourced from regional makers who know how they age.',
  },
  {
    number: '03',
    title: 'Clarity on cost and time',
    detail:
      'Every drawing package comes with itemized specifications and realistic schedules before carpentry begins on site.',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;
