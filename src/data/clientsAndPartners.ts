export interface ClientInfo {
  id: string;
  name: string;
  sector: string;
  location: string;
  logo: string;
  workDelivered: string;
}

export interface BrandPartnerInfo {
  id: string;
  name: string;
  category: string;
  logo: string;
  usage: string;
}

export const CLIENTS: ClientInfo[] = [
  {
    id: 'gitam',
    name: 'GITAM Institute of Medical Sciences & Research',
    sector: 'Healthcare & Higher Education',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-01-gitam.jpg',
    workDelivered: 'Hospital beds, attendant cots, medical college desks & stainless steel utilities',
  },
  {
    id: 'gmr',
    name: 'GMR Group',
    sector: 'Infrastructure & Corporate',
    location: 'Andhra Pradesh & Pan-India',
    logo: '/images/clients/client-02-gmr.jpg',
    workDelivered: 'Heavy-duty storage racks, personal lockers, modular workstations & administrative storewells',
  },
  {
    id: 'mvgr',
    name: 'MVGR College of Engineering (MANSAS)',
    sector: 'Engineering & Technical Campus',
    location: 'Vizianagaram',
    logo: '/images/clients/client-03-mvgr.jpg',
    workDelivered: 'Custom laser-cut student desk-cum-benches, ECE lab workbenches & double-faced library stacks',
  },
  {
    id: 'imu',
    name: 'Indian Maritime University (IMU)',
    sector: 'Central Maritime University',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-04-imu.jpg',
    workDelivered: 'Hostel iron cots, two-tier bunk beds, academic seating & archival cabinets',
  },
  {
    id: 'krishna-univ',
    name: 'Krishna University',
    sector: 'State Public University',
    location: 'Machilipatnam, A.P.',
    logo: '/images/clients/client-05-krishna-university.jpg',
    workDelivered: 'Classroom benching systems, faculty tables, glass almirahs & 16-seater conference tables',
  },
  {
    id: 'andhra-univ',
    name: 'Andhra University',
    sector: 'Premier State University',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-06-andhra-university.jpg',
    workDelivered: 'Library stacks, steel book cases, laboratory work tables & departmental storage systems',
  },
  {
    id: 'coromandel',
    name: 'Coromandel International Ltd.',
    sector: 'Industrial & Chemical Manufacturing',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-07-coromandel.jpg',
    workDelivered: 'Industrial 15-door worker lockers, canteen SS dining tables, fire-rated cupboards & racking',
  },
  {
    id: 'vizag-steel',
    name: 'Vizag Steel — RINL',
    sector: 'Public Sector Steel Enterprise',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-08-vizag-steel.jpg',
    workDelivered: 'Heavy-duty slotted racks, workshop lockers, movable compactors & industrial office desks',
  },
  {
    id: 'diet',
    name: 'Dadi Institute of Engineering & Technology (DIET)',
    sector: 'Autonomous Engineering College',
    location: 'Anakapalle, Visakhapatnam',
    logo: '/images/clients/client-09-diet.jpg',
    workDelivered: 'Student desks, writing pad chairs, computer tables & lab workstations',
  },
  {
    id: 'visakha-valley',
    name: 'Visakha Valley School',
    sector: 'Premier K-12 Institution',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-10-visakha-valley.jpg',
    workDelivered: 'Branded laser-perforated student metal benches, teacher tables & school storage units',
  },
  {
    id: 'ap-govt-edu',
    name: 'A.P. Government Educational Institutions',
    sector: 'Public Sector Schools & Hostels',
    location: 'Andhra Pradesh',
    logo: '/images/clients/client-11-ap-govt-edu.jpg',
    workDelivered: 'Bulk classroom desk-cum-benches, hostel cots & dining sets',
  },
  {
    id: 'st-anns',
    name: "St. Ann's E.M. School",
    sector: 'K-12 Educational Institution',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-12-st-anns.jpg',
    workDelivered: 'Ergonomic student modesty desks, staff almirahs & library book cases',
  },
  {
    id: 'little-angels',
    name: 'Little Angels English Medium Schools',
    sector: 'K-12 Educational Group',
    location: 'Visakhapatnam',
    logo: '/images/clients/client-13-little-angels.jpg',
    workDelivered: 'Color-coded steel benches, compact student desks & classroom lockers',
  },
];

export const BRAND_PARTNERS: BrandPartnerInfo[] = [
  {
    id: 'tata-steel',
    name: 'Tata Steel',
    category: 'Prime CRCA & GI Steel',
    logo: '/images/partners/partner-01-tata-steel.jpg',
    usage: 'CRCA sheets & multi-bent structural cabinet frames',
  },
  {
    id: 'apl-apollo',
    name: 'APL Apollo Steel Pipes',
    category: 'Tubular Steel Profiles',
    logo: '/images/partners/partner-02-apl-apollo.jpg',
    usage: '16G/18G square, rectangular & round ERW pipes for benches, cots & frames',
  },
  {
    id: 'jsw',
    name: 'JSW Steel',
    category: 'Galvanized & SS 316 Steel',
    logo: '/images/partners/partner-03-jsw.jpg',
    usage: 'Prime galvanized panels, SS 316 pharma tubes & heavy-duty rack sheets',
  },
  {
    id: 'unbrako',
    name: 'Unbrako',
    category: 'Precision Fasteners',
    logo: '/images/partners/partner-04-unbrako.jpg',
    usage: 'High-tensile bolts, nuts & heavy structural rack anchor hardware',
  },
  {
    id: 'rapid-coat',
    name: 'RapidCoat Powder Coatings',
    category: 'Surface Finishing',
    logo: '/images/partners/partner-05-rapid-coat.jpg',
    usage: '40–60 micron weather- & chemical-resistant electrostatic powder coatings',
  },
  {
    id: 'ebco',
    name: 'Ebco',
    category: 'Architectural Hardware',
    logo: '/images/partners/partner-06-ebco.jpg',
    usage: 'Telescopic keyboard channels, heavy-duty drawer slides & hinges',
  },
  {
    id: 'n-rack',
    name: 'N-Rack Accessories Pvt. Ltd.',
    category: 'Storage & Compactor Fittings',
    logo: '/images/partners/partner-07-n-rack.jpg',
    usage: 'Modular racking brackets, supermarket gondola accessories & corner gussets',
  },
  {
    id: 'action-tesa',
    name: 'Action TESA',
    category: 'Pre-Laminated Boards',
    logo: '/images/partners/partner-08-action-tesa.jpg',
    usage: '18 mm & 25 mm ISI pre-laminated particle board desktops with 2 mm PVC lipping',
  },
  {
    id: 'associate',
    name: 'Associate Laminates',
    category: 'Decorative Laminates',
    logo: '/images/partners/partner-09-associate.jpg',
    usage: 'High-pressure Sunmica & pre-laminated boards for workstations and conference tops',
  },
  {
    id: 'greenply',
    name: 'Greenply Plywood',
    category: 'Structural Plywood',
    logo: '/images/partners/partner-10-greenply.jpg',
    usage: '25 mm structural plywood cores for executive & 16-seater conference tables',
  },
];
