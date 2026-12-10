export interface CategoryMeta {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroImage: string;
  accentColor: string;
  subTypes: string[];
  mode: 'both' | 'business' | 'home';
  skuPrefix: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'educational',
    name: 'Educational Furniture',
    shortName: 'Educational',
    tagline: 'Ergonomic desks, modesty benches & library stacks built for campuses',
    description:
      'Engineered for schools, engineering colleges, and universities across Andhra Pradesh and India. Heavy-duty 16–18 gauge galvanized square & round tubular understructures paired with ISI pre-laminated tops and powder-coated steel panels.',
    heroImage: '/images/products/vef-001.jpg',
    accentColor: '#0E2C68',
    subTypes: [
      'Student Modesty Benches',
      'Dual & Single Seat Desks',
      'Perforated & Round-Pipe Benches',
      'Z-Frame & Stem Benches',
      'Library Book Stacks',
    ],
    mode: 'business',
    skuPrefix: 'VEF',
  },
  {
    slug: 'seating',
    name: 'Seating Systems & Chairs',
    shortName: 'Seating & Chairs',
    tagline: 'Visitor, revolving, lecture-pad & SS tandem seating',
    description:
      'Ergonomic seating crafted for corporate cabins, auditoriums, classrooms, and public waiting terminals. Available in cushioned mesh, high-density perforated mild steel, and 304/316 stainless steel tandem rails.',
    heroImage: '/images/products/vss-002.jpg',
    accentColor: '#2E2A27',
    subTypes: [
      'Visitor & Mesh Chairs',
      'Revolving Task Chairs',
      'Writing Pad & Lecture Chairs',
      '3-Seater Tandem & Airport Sofas',
    ],
    mode: 'both',
    skuPrefix: 'VSS',
  },
  {
    slug: 'office',
    name: 'Office & Workspace Furniture',
    shortName: 'Office Furniture',
    tagline: 'Modular workstations, steel storewells, compactors & executive tables',
    description:
      'Complete corporate and administrative furniture ecosystems—featuring 20-gauge steel plain & glass storewells, 3-way bolting almirahs, mechanical movable compactors, modular multi-seater workstations, and T8/T9 executive tables.',
    heroImage: '/images/products/vof-006.jpg',
    accentColor: '#0E2C68',
    subTypes: [
      'Plain, Locker & Glass Storewells',
      'Book Cases & Filing Cabinets',
      'Mechanical Movable Compactors',
      'Modular Workstations & Desks',
      'Executive, Office & Conference Tables',
    ],
    mode: 'both',
    skuPrefix: 'VOF',
  },
  {
    slug: 'industrial',
    name: 'Industrial & Warehouse Furniture',
    shortName: 'Industrial Storage',
    tagline: 'Heavy-duty pallet racks, slotted angles, personal lockers & hostel cots',
    description:
      'High-load industrial storage systems and plant welfare furniture constructed from Jindal/JSW prime galvanized sheets, 38×38×2 mm slotted angles, multi-bent panel bracings, 15-door personal locker units, canteen tables, and hostel bunk beds.',
    heroImage: '/images/products/vif-003.jpg',
    accentColor: '#374151',
    subTypes: [
      'Slotted Angular & Pigeon Racks',
      'Heavy-Duty Multi-Bent Racks',
      '15/18 Door Personal Lockers',
      'Canteen Dining Tables (SS 316)',
      'Library Stacks, Bunk Beds & Cots',
    ],
    mode: 'business',
    skuPrefix: 'VIF',
  },
  {
    slug: 'hospital-pharma',
    name: 'Hospital & Pharma Lab Systems',
    shortName: 'Hospital & Pharma',
    tagline: 'SS 316 cleanroom furniture, lab tables, patient beds & ward lockers',
    description:
      'Hygienic, chemical-resistant stainless steel and anti-corrosive powder-coated medical furniture built for hospitals, medical colleges, R&D centers, and pharmaceutical facilities—from 16-gauge MS patient beds to custom SS 316 lab benches and trolleys.',
    heroImage: '/images/products/vcf-004.jpg',
    accentColor: '#0F766E',
    subTypes: [
      'Hospital Patient & Attendant Cots',
      'SS 304/316 Bedside Lockers & Stools',
      'Patient Examination Couches',
      'Customized Lab Work Tables',
      'SS 316 Trays, Trolleys & Dining',
    ],
    mode: 'business',
    skuPrefix: 'VCF / VPH',
  },
  {
    slug: 'residential',
    name: 'Residential & Home Modular',
    shortName: 'Residential',
    tagline: 'Wardrobe storewells, steel beds, modular kitchens & wall cupboards',
    description:
      'Termite-proof, lifetime steel residential furniture combining warm modern styling with heavy-gauge security: wardrobe storewells with internal safe lockers, king/queen steel beds, steel modular kitchen cabinets, shoe racks, and wall-mounted cupboards.',
    heroImage: '/images/products/vrf-001.jpg',
    accentColor: '#9D5C38',
    subTypes: [
      'Wardrobe Steel Almirahs',
      'King & Queen Size Beds',
      'Modular Steel Kitchen Cabinets',
      'Shoe Racks & Metal Wall Cupboards',
    ],
    mode: 'home',
    skuPrefix: 'VRF',
  },
  {
    slug: 'customized',
    name: 'Customized & Specialized Steel',
    shortName: 'Customized',
    tagline: 'Pressed steel doors, fire-rated cupboards, retail racks & custom OEM',
    description:
      'Bespoke CNC laser-cut and press-brake engineered sheet-metal products fabricated precisely to architectural drawings: acoustic/fire pressed steel doors, chemical safety cabinets, supermarket gondola racks, cell phone lockers, and window partitions.',
    heroImage: '/images/products/vcf-002.jpg',
    accentColor: '#B45309',
    subTypes: [
      'Pressed Steel Doors & Partitions',
      'Fire-Rated Hazardous Storage Cabinets',
      'Supermarket Gondola Display Racks',
      'Cell Phone & Device Lockers',
    ],
    mode: 'both',
    skuPrefix: 'VCF',
  },
];

export const SECTOR_SOLUTIONS = [
  {
    id: 'education',
    slug: 'educational',
    title: 'Education & Campuses',
    subtitle: 'Schools, Engineering Colleges, Universities & Hostels',
    summary:
      'Complete campus outfitting from K-12 classrooms and lecture halls to double-faced library stacks, hostel bunk beds, and 8-seater canteen tables.',
    heroImage: '/images/products/mvgr-student-bench-real.jpg',
    featuredSkus: ['VEF 001', 'VEF 005', 'VEF 007', 'VEF 009', 'VSS 008', 'VIF 007', 'VIF 008'],
    highlights: [
      'Deployed across MVGR, GITAM, Andhra University, Krishna University, IMU, DIET & Visakha Valley School',
      '20-gauge prime galvanized panels & 1"×1"×16G tubular frames',
      'Custom institution branding & Visakha Valley-style laser-perforated modesty panels',
    ],
  },
  {
    id: 'workspace',
    slug: 'office',
    title: 'Corporate & Administrative Workspaces',
    subtitle: 'Workstations, Executive Suites, Conference Rooms & Archival Storage',
    summary:
      'Modular work benches with aluminium privacy screens, T8/T9 executive tables, ergonomic mesh chairs, 16-seater conference tables, and mechanical compactors.',
    heroImage: '/images/hero/hero-office-workstation.jpg',
    featuredSkus: ['VOF 006', 'VOF 001', 'VOF 003', 'VOF 005', 'VOF 009', 'VOF 010', 'VSS 002'],
    highlights: [
      '25 mm Action TESA / Greenlam PLB tops with 2 mm PVC edge lipping',
      '3-way Godrej/cam bolting systems on plain & glass almirahs',
      'High-density mechanical movable compactors saving 50%+ floor space',
    ],
  },
  {
    id: 'industrial',
    slug: 'industrial',
    title: 'Industrial Plants & Warehouses',
    subtitle: 'Heavy-Duty Racking, Worker Lockers, Canteens & Steel Doors',
    summary:
      'Built for Vizag Steel, Coromandel, GMR, and Autonagar manufacturing plants: heavy-duty multi-bent racking, 15/18-door personal lockers, SS 316 dining, and fire-rated storage.',
    heroImage: '/images/products/vif-003.jpg',
    featuredSkus: ['VIF 003', 'VIF 001', 'VIF 004', 'VIF 005', 'VCF 001', 'VCF 002', 'VCF 008'],
    highlights: [
      '50×25×16G galvanized rectangular frames with double stiffener bracings',
      'Perforated air-circulated industrial lockers with card holders & padlock loops',
      'Pressed steel fire/plant doors & mobile phone security deposit racks',
    ],
  },
  {
    id: 'healthcare',
    slug: 'hospital-pharma',
    title: 'Hospitals, Medical Colleges & Pharma Labs',
    subtitle: 'SS 316 Cleanroom Tables, Patient Wards & Clinical Storage',
    summary:
      'Corrosion-proof 304/316 grade stainless steel and hospital-grade powder-coated beds, attendant cots, bedside lockers, revolving stools, and custom lab benches.',
    heroImage: '/images/products/lab-work-table.jpg',
    featuredSkus: ['VCF 004', 'VCF 005', 'VCF 006', 'VHF 001', 'VHF 002', 'VPH 001', 'VPH 003'],
    highlights: [
      'JSW 316-grade SS square tube & 18-gauge SS top dining and lab tables',
      'Anti-corrosive pre-treatment & smooth sanitary edge finishing',
      '40 mm OD 14-gauge MS hospital cots with 10G corner gusset plates',
    ],
  },
];
