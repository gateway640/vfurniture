export interface LookbookPin {
  id: string;
  xPercent: number;
  yPercent: number;
  sku: string;
  label: string;
  summary: string;
}

export interface LookbookScene {
  id: string;
  title: string;
  subtitle: string;
  sector: string;
  image: string;
  pins: LookbookPin[];
}

export const LOOKBOOK_SCENES: LookbookScene[] = [
  {
    id: 'corporate-office',
    title: 'Modern Corporate Workspace',
    subtitle: 'Modular workstation clusters paired with heavy-gauge 20G plain storewells and ergonomic mesh seating.',
    sector: 'Office & Administrative',
    image: '/images/hero/hero-office-workstation.jpg',
    pins: [
      {
        id: 'pin-workstation',
        xPercent: 46,
        yPercent: 60,
        sku: 'VOF 006',
        label: 'Modular Work Station (VOF 006)',
        summary: '25 mm Greenlam/Associate PLB top, 16G GI tubular frame & bottom storage units.',
      },
      {
        id: 'pin-chair',
        xPercent: 22,
        yPercent: 72,
        sku: 'VSS 005',
        label: 'Revolving Workstation Chair (VSS 005)',
        summary: 'Ergonomic mid-back chair with pneumatic lift & heavy chrome 5-star base.',
      },
      {
        id: 'pin-almirah',
        xPercent: 84,
        yPercent: 45,
        sku: 'VOF 001',
        label: 'Plain Store Well Almirah (VOF 001)',
        summary: '1960×900×450 mm 20G steel cabinet with 5 compartments & 3-way bolting lock.',
      },
    ],
  },
  {
    id: 'campus-classroom',
    title: 'Academic Classroom & Library Bay',
    subtitle: 'Real campus deployments across MVGR, Andhra University, DIET, and Visakha Valley School.',
    sector: 'Education & Campuses',
    image: '/images/products/mvgr-student-bench-real.jpg',
    pins: [
      {
        id: 'pin-bench',
        xPercent: 48,
        yPercent: 56,
        sku: 'VEF 007',
        label: 'Student Metal / Modesty Bench (VEF 007)',
        summary: '1"×1"×16G galvanized frame with 20G laser-branded modesty panel.',
      },
      {
        id: 'pin-study',
        xPercent: 72,
        yPercent: 32,
        sku: 'VOF 007',
        label: 'Teacher / Study Table (VOF 007)',
        summary: '3\'×2\'×30" table with single lockable drawer & 18 mm ISI PLB top.',
      },
    ],
  },
  {
    id: 'library-stacks',
    title: 'University Library & Archival Wing',
    subtitle: 'High-density double-faced 7\'6" galvanized book stacks deployed at premier engineering institutes.',
    sector: 'University Libraries',
    image: '/images/products/library-book-stacks-real.jpg',
    pins: [
      {
        id: 'pin-stacks',
        xPercent: 55,
        yPercent: 50,
        sku: 'VIF 007',
        label: 'Double-Faced Library Book Stacks (VIF 007)',
        summary: '7\'6"×900×530 mm, 7 panels (6 tiers) in 18G/20G GI sheet with book stoppers.',
      },
      {
        id: 'pin-bookcase',
        xPercent: 22,
        yPercent: 60,
        sku: 'VOF 004',
        label: '4-Glass Door Book Case (VOF 004)',
        summary: '66"×33"×12" dust-free reference cabinet with individual compartment locks.',
      },
    ],
  },
  {
    id: 'pharma-lab',
    title: 'Pharma & Cleanroom Laboratory',
    subtitle: 'Customized chemical-resistant island & wall workbenches with integrated sink & reagent racks.',
    sector: 'Pharma & Healthcare',
    image: '/images/products/lab-work-table.jpg',
    pins: [
      {
        id: 'pin-lab-table',
        xPercent: 52,
        yPercent: 62,
        sku: 'VPH 001',
        label: 'Custom Lab Work Table (VPH 001)',
        summary: 'Under-bench lockable modules, reagent rack & SS sink cutout per lab layout.',
      },
      {
        id: 'pin-reagent',
        xPercent: 48,
        yPercent: 28,
        sku: 'VCF 002',
        label: 'Chemical Safety Cupboard (VCF 002)',
        summary: 'Double-wall 18G safety cabinet for solvents & hazardous lab reagents.',
      },
    ],
  },
];
