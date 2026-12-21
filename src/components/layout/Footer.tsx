import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ExternalLink } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { SOCIAL_CHANNELS } from '../common/SocialIcons';

const SERVICE_CITIES = [
  { name: 'Visakhapatnam', to: '/furniture-in-vizag' },
  { name: 'Gajuwaka', to: '/furniture-near-gajuwaka-autonagar' },
  { name: 'MVP Colony', to: '/furniture-mvp-colony-madhurawada-dwaraka-nagar' },
  { name: 'Madhurawada', to: '/furniture-mvp-colony-madhurawada-dwaraka-nagar' },
  { name: 'Vizianagaram', to: '/contact' },
  { name: 'Anakapalle', to: '/contact' },
  { name: 'Srikakulam', to: '/contact' },
  { name: 'Kakinada', to: '/contact' },
  { name: 'Rajahmundry', to: '/contact' },
  { name: 'Vijayawada', to: '/contact' },
  { name: 'Guntur', to: '/contact' },
  { name: 'Tirupati', to: '/contact' },
  { name: 'Hyderabad', to: '/contact' },
  { name: 'Bhubaneswar', to: '/contact' },
  { name: 'Pan-India Turnkey', to: '/business' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E222B] text-[#E6E1DA] pt-14 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-14 lg:px-20">
        {/* Upper 5-Column Directory matching Interio Footer Geometry */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/25">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <div className="inline-block bg-white px-5 py-3 rounded-[2px]">
              <img
                src="/images/brand/venkatadri-logo-clean.png"
                alt="M/s. Venkatadri Industries steel furniture manufacturer Visakhapatnam"
                width={320}
                height={108}
                loading="lazy"
                decoding="async"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-white/80 leading-relaxed max-w-xs">
              {COMPANY.firmName} — CNC &amp; fiber-laser steel furniture manufacturer in
              Autonagar, Gajuwaka, Visakhapatnam.
            </p>
            <div>
              <p className="text-xs font-semibold text-white mb-2.5">Direct channels &amp; socials</p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${COMPANY.email}`}
                  aria-label="Email Venkatadri Industries"
                  className="w-9 h-9 border border-white/45 flex items-center justify-center hover:border-[#C29A53] hover:text-[#E5C17B] transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a
                  href={COMPANY.address.googleMapsShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Google Business Profile"
                  className="w-9 h-9 border border-white/45 flex items-center justify-center hover:border-[#C29A53] hover:text-[#E5C17B] transition-colors"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </a>
                {SOCIAL_CHANNELS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    aria-label={`${item.label} — Venkatadri Industries`}
                    title={item.label}
                    className={`w-9 h-9 border border-white/45 flex items-center justify-center transition-colors ${item.hoverFooterClass}`}
                  >
                    {item.renderIcon('w-4 h-4')}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* About */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white mb-4">About</p>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link to="/about#philosophy" className="hover:text-white transition-colors">Design philosophy</Link></li>
              <li><Link to="/machinery" className="hover:text-white transition-colors">CNC &amp; machinery</Link></li>
              <li><Link to="/clients" className="hover:text-white transition-colors">Institutional clients</Link></li>
              <li><Link to="/clients#partners" className="hover:text-white transition-colors">Brand partners</Link></li>
              <li><Link to="/business" className="hover:text-white transition-colors">For businesses</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white mb-4">Services</p>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link to="/services" className="hover:text-white transition-colors">Custom fabrication</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Powder coating</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Turnkey installation</Link></li>
              <li><Link to="/category/residential" className="hover:text-white transition-colors">Modular kitchens</Link></li>
              <li><Link to="/guides" className="hover:text-white transition-colors">Buying guides</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Complete 57 SKUs</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white mb-4">Help</p>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link to="/#faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/furniture-in-vizag" className="hover:text-white transition-colors">Delivery in Vizag</Link></li>
              <li><Link to="/shop-by-space/educational-campuses" className="hover:text-white transition-colors">Campus spaces</Link></li>
              <li><Link to="/shop-by-space/hospital-and-pharma-cleanrooms" className="hover:text-white transition-colors">SS 316 cleanrooms</Link></li>
              <li><Link to="/collections/space-saving-compactors-and-bunks" className="hover:text-white transition-colors">Movable compactors</Link></li>
              <li><Link to="/collections/rust-proof-coastal-steel-furniture" className="hover:text-white transition-colors">Coastal GI range</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-2.5 text-[13px] text-white/80">
            <p className="text-sm font-semibold text-white mb-4">Contact</p>
            <p className="text-white">{COMPANY.address.line1}</p>
            <p className="text-xs text-white/75">{COMPANY.address.line2}</p>
            <div className="pt-1 space-y-1 text-xs tabular-nums">
              {COMPANY.contacts.map((ct) => (
                <p key={ct.phoneRaw}>
                  <a href={`tel:${ct.phoneRaw}`} className="text-white hover:underline font-medium">
                    +91 {ct.phoneRaw}
                  </a>{' '}
                  <span className="text-white/70">({ct.name})</span>
                </p>
              ))}
            </div>
            <p className="text-xs">
              WhatsApp:{' '}
              <a
                href={`https://wa.me/${COMPANY.whatsappRaw}`}
                target="_blank"
                rel="noreferrer"
                className="text-white hover:underline font-medium"
              >
                {COMPANY.whatsappDisplay}
              </a>
            </p>
            <p className="text-xs">
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                {COMPANY.email}
              </a>
              <span className="text-white/50"> · </span>
              <a
                href={COMPANY.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white hover:underline font-medium"
              >
                {COMPANY.domain}
              </a>
            </p>
            <a
              href={COMPANY.address.googleMapsShareUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-white underline underline-offset-4 hover:text-[#E5C17B]"
            >
              <span>Autonagar showroom directions</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Two-Column Interio Catalog & City Directory Strip */}
        <div className="py-10 border-b border-white/25 grid grid-cols-1 lg:grid-cols-2 gap-10 text-xs text-white/75 leading-relaxed">
          <div className="space-y-2">
            <p className="text-base font-medium text-white mb-3">Categories we manufacture</p>
            <p>
              <Link to="/category/educational" className="text-white font-medium hover:underline">Educational:</Link>{' '}
              <Link to="/product/vef-001" className="hover:text-white">Student Modesty Bench</Link> |{' '}
              <Link to="/product/vef-002" className="hover:text-white">Perforated Desk Bench</Link> |{' '}
              <Link to="/product/vef-005" className="hover:text-white">Commercial Desk Bench</Link> |{' '}
              <Link to="/product/vef-007" className="hover:text-white">All-Steel Bench</Link> |{' '}
              <Link to="/product/vif-007" className="hover:text-white">Library Stacks</Link>
            </p>
            <p>
              <Link to="/category/office" className="text-white font-medium hover:underline">Office &amp; Study:</Link>{' '}
              <Link to="/product/vof-001" className="hover:text-white">Plain Storewell Almirah</Link> |{' '}
              <Link to="/product/vof-003" className="hover:text-white">Glass Storewell</Link> |{' '}
              <Link to="/product/vof-004" className="hover:text-white">Book Cases</Link> |{' '}
              <Link to="/product/vof-005" className="hover:text-white">Movable Compactors</Link> |{' '}
              <Link to="/product/vof-006" className="hover:text-white">Modular Workstations</Link> |{' '}
              <Link to="/product/vof-009" className="hover:text-white">Executive Tables</Link>
            </p>
            <p>
              <Link to="/category/seating" className="text-white font-medium hover:underline">Seating:</Link>{' '}
              <Link to="/product/vss-001" className="hover:text-white">Visitor Chairs</Link> |{' '}
              <Link to="/product/vss-004" className="hover:text-white">Revolving Task Chairs</Link> |{' '}
              <Link to="/product/vss-008" className="hover:text-white">Lecture Writing Chairs</Link> |{' '}
              <Link to="/product/vss-011" className="hover:text-white">SS Seater Tandem</Link> |{' '}
              <Link to="/product/vss-012" className="hover:text-white">Airport Sofa</Link>
            </p>
            <p>
              <Link to="/category/industrial" className="text-white font-medium hover:underline">Industrial &amp; Medical:</Link>{' '}
              <Link to="/product/vif-001" className="hover:text-white">Slotted Angular Racks</Link> |{' '}
              <Link to="/product/vif-003" className="hover:text-white">Heavy-Duty Racks</Link> |{' '}
              <Link to="/product/vif-004" className="hover:text-white">15-Door Personal Lockers</Link> |{' '}
              <Link to="/product/vif-005" className="hover:text-white">SS 316 Canteen Tables</Link> |{' '}
              <Link to="/product/vcf-004" className="hover:text-white">Hospital Beds</Link> |{' '}
              <Link to="/product/vph-001" className="hover:text-white">Pharma Lab Tables</Link>
            </p>
            <p>
              <Link to="/category/residential" className="text-white font-medium hover:underline">Residential Steel:</Link>{' '}
              <Link to="/product/vrf-001" className="hover:text-white">Wardrobe Almirahs</Link> |{' '}
              <Link to="/product/vrf-002" className="hover:text-white">Steel Beds</Link> |{' '}
              <Link to="/product/vrf-003" className="hover:text-white">Modular Steel Kitchens</Link> |{' '}
              <Link to="/product/vrf-005" className="hover:text-white">Metal Wall Cupboards</Link>
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-base font-medium text-white mb-3">
              Popular searches &amp; delivery hubs in <span className="whitespace-nowrap">Andhra Pradesh</span>
            </p>
            <p>
              <Link to="/furniture-in-vizag" className="hover:text-white">Furniture in Vizag</Link> |{' '}
              <Link to="/steel-furniture-visakhapatnam" className="hover:text-white">Steel Furniture Visakhapatnam</Link> |{' '}
              <Link to="/office-furniture-vizag" className="hover:text-white">Office Furniture Vizag</Link> |{' '}
              <Link to="/institutional-furniture-visakhapatnam" className="hover:text-white">College &amp; School Furniture Vizag</Link> |{' '}
              <Link to="/furniture-near-gajuwaka-autonagar" className="hover:text-white">Gajuwaka &amp; Autonagar Factory</Link> |{' '}
              <Link to="/furniture-mvp-colony-madhurawada-dwaraka-nagar" className="hover:text-white">MVP Colony, Madhurawada &amp; Dwaraka Nagar</Link>
            </p>
            <p className="pt-1">
              {SERVICE_CITIES.map((city, i) => (
                <span key={city.name}>
                  <Link to={city.to} className="hover:text-white">
                    {city.name}
                  </Link>
                  {i < SERVICE_CITIES.length - 1 ? ' | ' : ''}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {COMPANY.firmName} ({COMPANY.domain}) · <strong className="font-bold text-white">GSTIN {COMPANY.gstNo}</strong>
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white">About Us</Link>
            <Link to="/guides" className="hover:text-white">Buying Guides</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
