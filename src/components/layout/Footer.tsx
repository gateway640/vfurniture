import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ExternalLink } from 'lucide-react';
import { COMPANY } from '../../data/company';

const SERVICE_CITIES = [
  'Visakhapatnam',
  'Gajuwaka',
  'Vizianagaram',
  'Anakapalle',
  'Srikakulam',
  'Kakinada',
  'Rajahmundry',
  'Vijayawada',
  'Guntur',
  'Tirupati',
  'Machilipatnam',
  'Hyderabad',
  'Bhubaneswar',
  'Pan-India Turnkey',
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F1B16] text-[#EDE9E2] pt-14 pb-8 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block bg-white rounded-[10px] px-3.5 py-2">
              <img
                src="/images/brand/venkatadri-logo.png"
                alt="M/s. Venkatadri Industries steel furniture manufacturer Visakhapatnam"
                width={220}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              <span className="text-white font-medium">{COMPANY.firmName}</span> — Established {COMPANY.establishedYear}, backed by{' '}
              {COMPANY.experienceYears} years of management experience. Specialists in CNC & laser-engineered steel and sheet-metal furniture.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {COMPANY.certifications.map((c) => (
                <span
                  key={c.code}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-white/8 text-white/85 border border-white/12"
                >
                  {c.code}
                </span>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <p className="text-sm font-medium text-white mb-4">Company</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/about#philosophy" className="hover:text-white transition-colors">Design Philosophy</Link></li>
              <li><Link to="/machinery" className="hover:text-white transition-colors">CNC Plant & Machinery</Link></li>
              <li><Link to="/clients" className="hover:text-white transition-colors">Our Clients</Link></li>
              <li><Link to="/clients#partners" className="hover:text-white transition-colors">Brand Partners</Link></li>
              <li><Link to="/business" className="hover:text-white transition-colors">For Businesses</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <p className="text-sm font-medium text-white mb-4">Services &amp; Catalog</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/services" className="hover:text-white transition-colors">Custom Sheet-Metal Fabrication</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">In-House Powder Coating</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Turnkey Campus Installation</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Complete 57-Model Catalog</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Request Bulk Quotation</Link></li>
              <li><Link to="/#faq" className="hover:text-white transition-colors">Tender & Spec FAQs</Link></li>
            </ul>
          </div>

          {/* Facility & Direct Contacts */}
          <div className="lg:col-span-3 space-y-3 text-sm text-white/75">
            <p className="text-sm font-medium text-white mb-4">Plant &amp; Contact</p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-white/60 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-white">{COMPANY.address.line1}</p>
                <p className="text-white/65 text-xs mt-0.5">{COMPANY.address.line2}</p>
                <a
                  href={COMPANY.address.googleMapsShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#E8C57B] hover:underline mt-1.5"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-white/60 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div className="space-y-1 text-xs tabular-nums">
                {COMPANY.contacts.map((ct) => (
                  <p key={ct.phoneRaw}>
                    <a href={`tel:${ct.phoneRaw}`} className="hover:text-white font-medium text-white">
                      +91 {ct.phoneRaw}
                    </a>{' '}
                    <span className="text-white/60">({ct.name})</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <Mail className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.5} />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                {COMPANY.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <Globe className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.5} />
              <span>{COMPANY.domain}</span>
            </div>
          </div>
        </div>

        {/* Categories Index */}
        <div className="py-8 border-b border-white/10 space-y-2.5 text-xs text-white/65">
          <p className="text-sm font-medium text-white mb-3">Categories we manufacture</p>
          <p>
            <Link to="/category/educational" className="text-white hover:underline">Educational:</Link>{' '}
            <Link to="/product/vef-001" className="hover:text-white">Student Modesty Bench</Link> ·{' '}
            <Link to="/product/vef-002" className="hover:text-white">Perforated Desk Bench</Link> ·{' '}
            <Link to="/product/vef-005" className="hover:text-white">Commercial Desk Bench</Link> ·{' '}
            <Link to="/product/vef-007" className="hover:text-white">All-Steel Metal Bench</Link> ·{' '}
            <Link to="/product/vif-007" className="hover:text-white">Library Book Stacks</Link>
          </p>
          <p>
            <Link to="/category/seating" className="text-white hover:underline">Seating:</Link>{' '}
            <Link to="/product/vss-001" className="hover:text-white">Visitor Chairs</Link> ·{' '}
            <Link to="/product/vss-004" className="hover:text-white">Revolving Task Chairs</Link> ·{' '}
            <Link to="/product/vss-007" className="hover:text-white">Full Writing Plank Chairs</Link> ·{' '}
            <Link to="/product/vss-011" className="hover:text-white">SS Seater Tandem</Link> ·{' '}
            <Link to="/product/vss-012" className="hover:text-white">Airport Sofa</Link>
          </p>
          <p>
            <Link to="/category/office" className="text-white hover:underline">Office:</Link>{' '}
            <Link to="/product/vof-001" className="hover:text-white">Plain Storewell Almirah</Link> ·{' '}
            <Link to="/product/vof-003" className="hover:text-white">Glass Storewell</Link> ·{' '}
            <Link to="/product/vof-004" className="hover:text-white">4-Door Book Case</Link> ·{' '}
            <Link to="/product/vof-005" className="hover:text-white">Movable Compactors</Link> ·{' '}
            <Link to="/product/vof-006" className="hover:text-white">Modular Workstations</Link> ·{' '}
            <Link to="/product/vof-010" className="hover:text-white">16-Seater Conference Table</Link>
          </p>
          <p>
            <Link to="/category/industrial" className="text-white hover:underline">Industrial &amp; Medical:</Link>{' '}
            <Link to="/product/vif-001" className="hover:text-white">Slotted Angular Racks</Link> ·{' '}
            <Link to="/product/vif-003" className="hover:text-white">Heavy-Duty Racks</Link> ·{' '}
            <Link to="/product/vif-004" className="hover:text-white">15/18 Door Lockers</Link> ·{' '}
            <Link to="/product/vif-005" className="hover:text-white">SS 316 Canteen Tables</Link> ·{' '}
            <Link to="/product/vcf-004" className="hover:text-white">Hospital Patient Beds</Link> ·{' '}
            <Link to="/product/vph-001" className="hover:text-white">Pharma Lab Tables</Link>
          </p>
          <p>
            <Link to="/furniture-in-vizag" className="text-white hover:underline">Popular Searches in Vizag:</Link>{' '}
            <Link to="/furniture-in-vizag" className="hover:text-white">Furniture in Vizag</Link> ·{' '}
            <Link to="/steel-furniture-visakhapatnam" className="hover:text-white">Steel Furniture Visakhapatnam</Link> ·{' '}
            <Link to="/office-furniture-vizag" className="hover:text-white">Office Furniture Vizag</Link> ·{' '}
            <Link to="/institutional-furniture-visakhapatnam" className="hover:text-white">Institutional &amp; College Desks</Link> ·{' '}
            <Link to="/furniture-near-gajuwaka-autonagar" className="hover:text-white">Gajuwaka &amp; Autonagar Factory</Link> ·{' '}
            <Link to="/furniture-mvp-colony-madhurawada-dwaraka-nagar" className="hover:text-white">MVP Colony &amp; Madhurawada</Link>
          </p>
          <p>
            <Link to="/guides" className="text-white hover:underline">Spaces &amp; Buying Guides:</Link>{' '}
            <Link to="/shop-by-space/educational-campuses" className="hover:text-white">Educational Campuses</Link> ·{' '}
            <Link to="/shop-by-space/corporate-workspaces" className="hover:text-white">Corporate Workspaces</Link> ·{' '}
            <Link to="/shop-by-space/hospital-and-pharma-cleanrooms" className="hover:text-white">SS 316 Cleanrooms</Link> ·{' '}
            <Link to="/collections/space-saving-compactors-and-bunks" className="hover:text-white">Movable Compactors &amp; Bunks</Link> ·{' '}
            <Link to="/collections/rust-proof-coastal-steel-furniture" className="hover:text-white">Rust-Proof Coastal Steel</Link> ·{' '}
            <Link to="/guides/steel-vs-wood-furniture-coastal-weather-vizag" className="hover:text-white">Steel vs Wood Coastal Guide</Link>
          </p>
          <div className="pt-2">
            <span className="text-white">Regions served: </span>
            {SERVICE_CITIES.map((city, i) => (
              <span key={city}>
                <Link
                  to={
                    city === 'Visakhapatnam'
                      ? '/furniture-in-vizag'
                      : city === 'Gajuwaka'
                        ? '/furniture-near-gajuwaka-autonagar'
                        : '/contact'
                  }
                  className="hover:text-white"
                >
                  {city}
                </Link>
                {i < SERVICE_CITIES.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {COMPANY.firmName} ({COMPANY.domain}) · GSTIN {COMPANY.gstNo}
          </p>
          <p>{COMPANY.motto}</p>
        </div>
      </div>
    </footer>
  );
};
