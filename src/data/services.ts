export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-fabrication',
    title: 'Custom Sheet-Metal Fabrication',
    subtitle: 'CAD Drawings to Finished Steel Products',
    description:
      'Need exact non-standard dimensions, departmental enclosures, perforated branding, or specialized gauges? Our Bystronic laser and Amada press brake line fabricates directly to engineer specifications.',
    image: '/images/machinery/dne-laser-cutting.jpg',
    features: [
      'Custom H × W × D sizing for tender BOQs',
      'Laser-cut college & school emblems on bench panels',
      'SS 304/316 & CRCA sheet options (22G to 14G)',
    ],
  },
  {
    id: 'powder-coating-refurbish',
    title: 'Repainting & Powder Coating Care',
    subtitle: 'Anti-Corrosive Treatment & 40–60 Micron Finish',
    description:
      'Restore weathered institutional desks, steel almirahs, lockers, and hospital cots or specify dual-tone epoxy-polyester coatings via our in-house chemical pretreatment and curing plant.',
    image: '/images/machinery/powder-coating-plant.jpg',
    features: [
      'Multi-stage chemical derusting & phosphating',
      '40–60 micron RapidCoat powder film curing',
      'Custom institutional color matching (DA Grey, Ivory, Blue)',
    ],
  },
  {
    id: 'turnkey-installation',
    title: 'Bulk Turnkey Supply & Installation',
    subtitle: 'Wall Cupboards, Compactors, Labs & Campuses',
    description:
      'End-to-end delivery and on-site installation across Andhra Pradesh and India—including heavy-duty rayal-peg wall mounting, compactor track leveling, and full classroom commissioning.',
    image: '/images/hero/hero-office-workstation.jpg',
    features: [
      'Wall-mounted cupboards anchored with heavy-duty rayal pegs',
      'Mechanical compactor alignment & floor leveling',
      'Post-installation inspection & annual maintenance support',
    ],
  },
];
