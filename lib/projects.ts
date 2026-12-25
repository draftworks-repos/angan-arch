import { ASSETS } from './siteConfig';

export type RoomFilter = 'All' | 'Living Room' | 'Kitchen' | 'Bedroom' | 'Workspace' | 'Bath';
export type StyleFilter = 'All' | 'Minimal' | 'Warm Modern' | 'Contemporary';
export type BudgetFilter = 'All' | 'Under ₹15L' | '₹15L–₹30L' | '₹30L+';

export const ROOM_OPTIONS: RoomFilter[] = [
  'All',
  'Living Room',
  'Kitchen',
  'Bedroom',
  'Workspace',
  'Bath',
];

export const STYLE_OPTIONS: StyleFilter[] = [
  'All',
  'Minimal',
  'Warm Modern',
  'Contemporary',
];

export const BUDGET_OPTIONS: BudgetFilter[] = [
  'All',
  'Under ₹15L',
  '₹15L–₹30L',
  '₹30L+',
];

export interface ProjectFilters {
  room: RoomFilter;
  style: StyleFilter;
  budget: BudgetFilter;
}

export const DEFAULT_FILTERS: ProjectFilters = {
  room: 'All',
  style: 'All',
  budget: 'All',
};

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  year: string;
  areaSqFt: string;
  room: Exclude<RoomFilter, 'All'>;
  style: Exclude<StyleFilter, 'All'>;
  budget: Exclude<BudgetFilter, 'All'>;
  budgetNote: string;
  image: string;
  gallery: string[];
  summary: string;
  story: string[];
  materials: string[];
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'malabar-hill-living',
    title: 'Malabar Hill Residence',
    location: 'Mumbai',
    year: '2026',
    areaSqFt: '2,400 sq ft',
    room: 'Living Room',
    style: 'Warm Modern',
    budget: '₹30L+',
    budgetNote: '₹38L turnkey',
    image: ASSETS.work_1,
    gallery: [ASSETS.work_1, ASSETS.service_home, ASSETS.quote_room],
    summary:
      'A sunlit living room anchored by pale linen curves, matte stone tables, and sculptural indoor greenery.',
    story: [
      'The original apartment was split into tight, dim bays by heavy drywall partitions. Opening the central spine allowed morning light to drift across pale cream upholstery and soft plaster walls.',
      'We kept the palette calm and tactile—bouclé seating, rounded low coffee tables, and sheer linen curtains so the room feels effortless and unhurried from morning to dusk.',
    ],
    materials: ['Cream bouclé', 'Lime plaster', 'Sheer Belgian linen', 'Honed travertine'],
    highlights: [
      'Curved sofa profile maximizing seating without crowding sightlines',
      'Filtered daylight glazing tuned for coastal afternoon glare',
      'Warm 2700K indirect lighting for quiet evening gatherings',
    ],
  },
  {
    slug: 'koregaon-timber-suite',
    title: 'Koregaon Timber Suite',
    location: 'Pune',
    year: '2025',
    areaSqFt: '1,650 sq ft',
    room: 'Bedroom',
    style: 'Warm Modern',
    budget: '₹15L–₹30L',
    budgetNote: '₹24L turnkey',
    image: ASSETS.work_2,
    gallery: [ASSETS.work_2, ASSETS.why_large, ASSETS.why_small],
    summary:
      'Rich wood-paneled walls paired with heritage joinery, soft woven drapery, and grounded amber shadows.',
    story: [
      'Designed as an intimate retreat away from city noise, this suite celebrates aged timber grain instead of covering it in paint.',
      'Solid carved wood seating, linen bedding, and filtered window light give the bedroom a quiet warmth reminiscent of classic Pune bungalows.',
    ],
    materials: ['Reclaimed teak paneling', 'Natural linen', 'Carved hardwood', 'Woven cotton rug'],
    highlights: [
      'Full-height timber wall cladding engineered for acoustic warmth',
      'Custom side tables crafted from salvaged local wood',
      'Layered sheer window treatments softening midday sun',
    ],
  },
  {
    slug: 'indiranagar-modular-kitchen',
    title: 'Indiranagar Oak Kitchen',
    location: 'Bengaluru',
    year: '2025',
    areaSqFt: '480 sq ft',
    room: 'Kitchen',
    style: 'Minimal',
    budget: 'Under ₹15L',
    budgetNote: '₹13.5L kitchen scope',
    image: ASSETS.work_3,
    gallery: [ASSETS.work_3, ASSETS.service_kitchen, ASSETS.hero_pill],
    summary:
      'A crisp open kitchen pairing pale oak framing, sliding matte cabinets, and white grid tile backsplashes.',
    story: [
      'Built for daily home cooking in a bright Bengaluru apartment, every jar, cutting board, and stoneware bowl sits within easy reach.',
      'Sliding upper doors eliminate swung-open collisions while an open central shelf keeps everyday ceramics accessible and calm to look at.',
    ],
    materials: ['Pale white oak', 'Matte chalk laminate', 'Grid ceramic tile', 'Brushed steel'],
    highlights: [
      'Space-saving sliding overhead cabinetry with integrated recessed pulls',
      'Deep quartz preparation counter with tucked-in power outlets',
      'Durable wipe-clean tile backsplash calibrated for bright natural light',
    ],
  },
  {
    slug: 'navrangpura-dining-room',
    title: 'Navrangpura Dining Room',
    location: 'Ahmedabad',
    year: '2026',
    areaSqFt: '620 sq ft',
    room: 'Living Room',
    style: 'Contemporary',
    budget: '₹15L–₹30L',
    budgetNote: '₹18L dining & lounge',
    image: ASSETS.work_4,
    gallery: [ASSETS.work_4, ASSETS.service_home, ASSETS.hero_pill],
    summary:
      'A grounded dining room framed by fluted timber paneling, charcoal oak seating, and warm ceramic accents.',
    story: [
      'Our clients love hosting long family dinners without stiff formality. We anchored the space with a generous dark-stained table paired with softly curved taupe chairs.',
      'Vertical ribbed wood paneling behind the table gives gentle rhythm and acoustic softness without relying on loud wallpaper or heavy art.',
    ],
    materials: ['Fluted timber paneling', 'Charcoal stained oak', 'Matte stoneware', 'Brass tray accents'],
    highlights: [
      'Custom 8-seater dining table with eased rounded edges',
      'Integrated wall ribbing hiding concealed electrical conduits',
      'Curated botanical centerpiece and muted warm-neutral styling',
    ],
  },
  {
    slug: 'fort-reading-corner',
    title: 'Fort Editorial Corner',
    location: 'Mumbai',
    year: '2025',
    areaSqFt: '1,100 sq ft',
    room: 'Workspace',
    style: 'Minimal',
    budget: '₹30L+',
    budgetNote: '₹31L turnkey',
    image: ASSETS.work_5,
    gallery: [ASSETS.work_5, ASSETS.service_office, ASSETS.contact_tall],
    summary:
      'A bright dressing and desk alcove pairing warm oak flooring, full-height mirrors, and sculpted white seating.',
    story: [
      'Designed inside a compact heritage apartment near Kala Ghoda, every corner works double duty without feeling cramped.',
      'An oversized leaning mirror expands morning daylight across pale timber planks while a single sculptural chair anchors quiet reading and desk hours.',
    ],
    materials: ['Engineered oak flooring', 'Bouclé accent chair', 'Clear low-iron mirror', 'Natural jute rug'],
    highlights: [
      'Floor-to-ceiling mirror proportion magnifying natural window light',
      'Concealed baseboard wiring for clean, clutter-free walls',
      'Warm matte flooring finished in low-VOC natural oil',
    ],
  },
  {
    slug: 'assagao-bath-suite',
    title: 'Assagao Bath Retreat',
    location: 'Goa',
    year: '2026',
    areaSqFt: '240 sq ft',
    room: 'Bath',
    style: 'Minimal',
    budget: 'Under ₹15L',
    budgetNote: '₹9.8L bath remodel',
    image: ASSETS.work_6,
    gallery: [ASSETS.work_6, ASSETS.service_lighting, ASSETS.why_small],
    summary:
      'A bright tiled bath suite pairing crisp rectangular ceramic walls, frameless glass enclosure, and honed stone floors.',
    story: [
      'Wet-dry zoning was the core challenge in this compact coastal villa bathroom. By keeping the floor plane continuous in slip-resistant grey stone and using clear glass, the room reads twice as spacious.',
      'Simple white fixtures and subtle chrome hardware ensure effortless maintenance against coastal humidity.',
    ],
    materials: ['Matte grey floor tile', 'Large-format white ceramic', 'Tempered clear glass', 'Chrome fittings'],
    highlights: [
      'Frameless walk-in glass partition keeping light unbroken',
      'Slip-resistant matte stone flooring engineered for wet zones',
      'Wall-mounted porcelain basin simplifying floor care',
    ],
  },
];

export function filterProjects(
  projects: ProjectItem[],
  filters: ProjectFilters
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesRoom = filters.room === 'All' || project.room === filters.room;
    const matchesStyle = filters.style === 'All' || project.style === filters.style;
    const matchesBudget = filters.budget === 'All' || project.budget === filters.budget;
    return matchesRoom && matchesStyle && matchesBudget;
  });
}

export function countActiveFilters(filters: ProjectFilters): number {
  let count = 0;
  if (filters.room !== 'All') count += 1;
  if (filters.style !== 'All') count += 1;
  if (filters.budget !== 'All') count += 1;
  return count;
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { prev: PROJECTS[PROJECTS.length - 1], next: PROJECTS[0] };
  }
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}
