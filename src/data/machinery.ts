export interface MachineItem {
  id: string;
  name: string;
  origin: string;
  manufacturer: string;
  highlight: string;
  image: string;
  specs: string[];
  capabilityNote: string;
}

export const MACHINERY: MachineItem[] = [
  {
    id: 'dne-laser',
    name: 'DNE Laser Cutting Machine',
    origin: "Switzerland's Bystronic Group",
    manufacturer: 'Bystronic DNE Fiber Laser',
    highlight: 'Along with Double Shuttle Bed',
    image: '/images/machinery/dne-laser-cutting.jpg',
    specs: [
      'Automated dual-pallet shuttle bed for continuous high-volume batch runs',
      'Clean burr-free CNC laser slotting, ventilation louvers & custom logo perforations',
      'Precision cutting on CRCA, GI, MS & SS 304/316 sheets up to heavy gauges',
    ],
    capabilityNote:
      'Enables intricate perforated modesty panels (e.g., Visakha Valley School logo cutouts), slotted rack uprights, and precision locker ventilation louvers.',
  },
  {
    id: 'amada-bending',
    name: 'Amada CNC Bending Machine',
    origin: "Japan's CNC Press Brake",
    manufacturer: 'AMADA HFE 170-3 Press Brake',
    highlight: 'Along with Zero Tolerance',
    image: '/images/machinery/amada-bending-machine.jpg',
    specs: [
      '170-ton 3-meter Japanese CNC servo-hydraulic press brake accuracy',
      'Multi-bend profiled cabinet frames, channel ribs & drawer stiffeners',
      'Zero-tolerance repeatable angle alignment for modular assembly',
    ],
    capabilityNote:
      'Produces multi-bent door shutters, heavy-duty rack beams with dual bracings, and crisp 90-degree corners with zero seam gaps.',
  },
  {
    id: 'powder-coating',
    name: 'In-House Powder Coating Plant',
    origin: 'Automated Pretreatment & Curing Oven',
    manufacturer: 'Plant Premises Coating Line',
    highlight: 'High-Quality Electrostatic Gun in Our Plant Premises',
    image: '/images/machinery/powder-coating-plant.jpg',
    specs: [
      'Multi-tank anti-corrosive chemical pretreatment (degreasing, derusting, phosphating)',
      'Uniform 40–60 micron RapidCoat epoxy-polyester powder film thickness',
      'High-temperature thermal curing chamber inside our 10,000 sq. ft. facility',
    ],
    capabilityNote:
      'Guarantees scratch resistance, rust prevention in coastal Visakhapatnam humidity, and custom institution color matching.',
  },
  {
    id: 'pipe-bending',
    name: 'CNC Hollow Pipe Bending Machine',
    origin: "Japan's CNC Tube Bending Tech",
    manufacturer: 'Precision Mandrel Pipe Bender',
    highlight: 'Along with Zero Tolerance',
    image: '/images/machinery/hollow-pipe-bending.jpg',
    specs: [
      'Mandrel-assisted zero-distortion bends on round, square & oval steel tubes',
      'Handles 14G, 16G & 18G ERW pipes for cots, tandem seating & round-pipe desks',
      'Consistent radius repeatability across 1,000+ unit institutional batches',
    ],
    capabilityNote:
      'Forms seamless, weld-minimized curved chair cantilevers, hospital cot headboards, and round-pipe student bench frames.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Raw Material Selection',
    desc: 'Certified prime CRCA, Galvanized Iron, SS 316/304 & ERW pipes sourced strictly from Tata Steel, JSW, Jindal, and APL Apollo.',
  },
  {
    step: '02',
    title: 'Bystronic CNC Laser Cutting',
    desc: 'CAD-to-sheet precision blanking, hole punching, and custom institutional branding cutouts with zero sharp burrs.',
  },
  {
    step: '03',
    title: 'Amada Press Brake & Tube Bending',
    desc: 'Multi-bend profiled stiffeners and mandrel tube bends formed with zero tolerance for high structural load capacity.',
  },
  {
    step: '04',
    title: 'Welding & Hardware Integration',
    desc: 'CO2/MIG structural welding, 3-way locking rods, Godrej locks, Ebco telescopic slides, and Unbrako fasteners.',
  },
  {
    step: '05',
    title: 'Chemical Pre-Treatment & Powder Coating',
    desc: 'Anti-corrosion chemical bath followed by electrostatic powder coating up to 40–60 microns and oven curing.',
  },
  {
    step: '06',
    title: 'QC Testing, Packing & On-Site Installation',
    desc: 'Dimension check, PVC edge-lipping inspection, safe transit dispatch, and turnkey installation by our factory technicians.',
  },
];
