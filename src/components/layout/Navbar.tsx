import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Building2,
  Phone,
  ClipboardList,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { COMPANY } from '../../data/company';
import { useQuote } from '../../context/QuoteContext';
import { useViewMode } from '../../context/ModeContext';
import { TopUtilityBar } from './TopUtilityBar';
import { SearchOverlay } from './SearchOverlay';

const NAV_GROUPS = [
  {
    label: 'Educational',
    slug: 'educational',
    path: '/category/educational',
    links: [
      { label: 'Student Modesty Bench (VEF 001)', to: '/product/vef-001' },
      { label: 'Student Metal Bench (VEF 007)', to: '/product/vef-007' },
      { label: 'Commercial & Premium Benches', to: '/category/educational' },
      { label: 'Library Book Stacks (VIF 007)', to: '/product/vif-007' },
    ],
  },
  {
    label: 'Seating',
    slug: 'seating',
    path: '/category/seating',
    links: [
      { label: 'Visitor & Mesh Chairs (VSS 001–003)', to: '/category/seating' },
      { label: 'Revolving Task Chairs (VSS 004–006)', to: '/category/seating' },
      { label: 'Writing Pad Chairs (VSS 007–009)', to: '/category/seating' },
      { label: 'SS & 3-Seater Tandems (VSS 010–012)', to: '/product/vss-011' },
    ],
  },
  {
    label: 'Office & Study',
    slug: 'office',
    path: '/category/office',
    links: [
      { label: 'Plain & Glass Storewells (VOF 001/003)', to: '/product/vof-001' },
      { label: '4-Door Glass Book Case (VOF 004)', to: '/product/vof-004' },
      { label: 'Movable Compactor (VOF 005)', to: '/product/vof-005' },
      { label: 'Modular Workstations (VOF 006)', to: '/product/vof-006' },
      { label: 'T8 / T9 & Conference Tables', to: '/product/vof-009' },
    ],
  },
  {
    label: 'Industrial',
    slug: 'industrial',
    path: '/category/industrial',
    links: [
      { label: 'Slotted Angular & Pigeon Racks', to: '/product/vif-001' },
      { label: 'Heavy-Duty Multi-Bent Racks', to: '/product/vif-003' },
      { label: '15/18 Door Personal Lockers', to: '/product/vif-004' },
      { label: 'SS 316 Canteen Tables & Bunk Beds', to: '/product/vif-005' },
    ],
  },
  {
    label: 'Hospital & Pharma',
    slug: 'hospital-pharma',
    path: '/category/hospital-pharma',
    links: [
      { label: 'Patient Foldable Cots (VCF 004)', to: '/product/vcf-004' },
      { label: 'Attendant Cot & Mattress (VCF 005)', to: '/product/vcf-005' },
      { label: 'SS 304 Bedside Lockers & Stools', to: '/product/vcf-006' },
      { label: 'Pharma Lab Tables & SS Trolleys', to: '/product/vph-001' },
    ],
  },
  {
    label: 'Residential',
    slug: 'residential',
    path: '/category/residential',
    links: [
      { label: 'Wardrobe Storewells & Beds', to: '/product/vrf-001' },
      { label: 'Modular Steel Kitchens (VRF 003)', to: '/product/vrf-003' },
      { label: 'Metal Wall Cupboards (VRF 005)', to: '/product/vrf-005' },
      { label: 'Pressed Doors & Fire Cabinets', to: '/category/customized' },
    ],
  },
];

export const Navbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalUnits, openDrawer } = useQuote();
  const { mode, setMode } = useViewMode();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isBusinessRoute =
    pathname.startsWith('/business') ||
    pathname.startsWith('/solutions') ||
    (mode === 'business' && pathname !== '/');
  const activeCategory = CATEGORIES.find((c) => c.slug === activeMenu);
  const activePreviews = activeMenu
    ? PRODUCTS.filter((p) => p.category === activeMenu).slice(0, 3)
    : [];

  const handleModeSwitch = (nextMode: 'home' | 'business') => {
    setMode(nextMode);
    if (nextMode === 'business') {
      navigate('/business');
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <TopUtilityBar />
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#E1E5EB]"
        onMouseLeave={() => setActiveMenu(null)}
      >
        {/* Row 1 Desktop (3-Col Balanced Interio Architecture) / Mobile Top Bar */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10 h-14 lg:h-16 grid grid-cols-12 items-center gap-2">
          {/* Left: Desktop For Homes | For Businesses Switcher OR Mobile Hamburger */}
          <div className="col-span-4 flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
            </button>

            <div className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => handleModeSwitch('home')}
                className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-[2px] whitespace-nowrap transition-colors cursor-pointer ${
                  !isBusinessRoute
                    ? 'bg-[#082462] text-white'
                    : 'text-[#1E222B] hover:text-[#082462]'
                }`}
              >
                For Homes
              </button>
              <button
                onClick={() => handleModeSwitch('business')}
                className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-[2px] whitespace-nowrap transition-colors cursor-pointer ${
                  isBusinessRoute
                    ? 'bg-[#082462] text-white'
                    : 'text-[#1E222B] hover:text-[#082462]'
                }`}
              >
                For Businesses
              </button>
            </div>
          </div>

          {/* Center: Centered Brand Wordmark */}
          <div className="col-span-4 flex items-center justify-center">
            <Link to="/" className="inline-flex items-center shrink-0">
              <img
                src="/images/brand/venkatadri-logo.png"
                alt="M/s. Venkatadri Industries — vfurniture.in"
                width={200}
                height={42}
                loading="eager"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: Clean Hairline Interio Action Icons */}
          <div className="col-span-4 flex items-center justify-end gap-4 sm:gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden lg:inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] hover:scale-110 active:scale-95 transition-all duration-150 cursor-pointer"
              aria-label="Search catalog"
              title="Search SKUs"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/clients"
              className="hidden sm:inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] hover:scale-110 active:scale-95 transition-all duration-150"
              aria-label="Clients & Institutions"
              title="Institutional Clients"
            >
              <Building2 className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </Link>

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] hover:scale-110 active:scale-95 transition-all duration-150"
              aria-label="Request Bulk Quote"
              title="Contact & Bulk BOQ"
            >
              <ClipboardList className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </Link>

            <a
              href={`tel:${COMPANY.contacts[0].phoneRaw}`}
              className="lg:hidden inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] transition-colors"
              aria-label="Call Venkatadri Industries"
            >
              <Phone className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </a>

            <button
              onClick={openDrawer}
              className="relative inline-flex items-center justify-center text-[#1E222B] hover:text-[#082462] hover:scale-110 active:scale-95 transition-all duration-150 cursor-pointer"
              aria-label="Open quote basket"
              title="BOQ Quote List"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {totalUnits > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#082462] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                  {totalUnits}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Search Prompt Bar (Exact Interio Mobile Top Spec) */}
        <div className="lg:hidden px-4 py-2 border-t border-[#F0ECE6] bg-white">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="w-full h-9 px-3 bg-white border border-[#D1D6DE] rounded-[3px] flex items-center gap-2 text-xs text-[#5C626E] text-left cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#1E222B] shrink-0" strokeWidth={1.6} />
            <span>What are you looking for? (SKUs, racks, benches...)</span>
          </button>
        </div>

        {/* Row 2 Desktop: Centered Category Mega-Menu Bar */}
        <nav
          className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 h-10 border-t border-[#ECEEE2] max-w-[1440px] mx-auto px-6"
          aria-label="Main Navigation"
        >
          {NAV_GROUPS.map((item) => (
            <div
              key={item.slug}
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveMenu(item.slug)}
            >
              <Link
                to={item.path}
                className={`text-[13.5px] font-medium whitespace-nowrap h-full inline-flex items-center border-b-2 transition-colors ${
                  activeMenu === item.slug || pathname === item.path
                    ? 'text-[#082462] border-[#082462]'
                    : 'text-[#1E222B] border-transparent hover:text-[#082462]'
                }`}
              >
                {item.label}
              </Link>
            </div>
          ))}
          <Link
            to="/products"
            className={`text-[13.5px] font-medium whitespace-nowrap h-full inline-flex items-center border-b-2 transition-colors ${
              pathname === '/products'
                ? 'text-[#082462] border-[#082462]'
                : 'text-[#1E222B] border-transparent hover:text-[#082462]'
            }`}
          >
            All Products
          </Link>
          <Link
            to="/guides"
            className={`text-[13.5px] font-medium whitespace-nowrap h-full inline-flex items-center border-b-2 transition-colors ${
              pathname.startsWith('/guides')
                ? 'text-[#082462] border-[#082462]'
                : 'text-[#1E222B] border-transparent hover:text-[#082462]'
            }`}
          >
            Buying Guides
          </Link>
        </nav>

        {/* Clean White Interio Mega-Menu Dropdown with Smooth Reveal & Image Hover Swap */}
        {activeMenu && activeCategory && (
          <div className="hidden lg:block absolute left-0 right-0 top-[104px] bg-white border-b border-[#D1D6DE] shadow-[0_14px_32px_rgba(74,69,65,0.12)] z-50 animate-menu-reveal">
            <div className="max-w-[1440px] mx-auto px-10 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-4 border-r border-[#E1E5EB] pr-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#082462]">
                  {activeCategory.skuPrefix} Series
                </p>
                <p className="text-xl font-medium text-[#1E222B] mt-1">{activeCategory.name}</p>
                <p className="text-xs text-[#5C626E] mt-2 leading-relaxed">
                  {activeCategory.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {NAV_GROUPS.find((g) => g.slug === activeMenu)?.links.map((lk) => (
                    <li key={lk.label}>
                      <Link
                        to={lk.to}
                        onClick={() => setActiveMenu(null)}
                        className="group/item inline-flex items-center gap-2 text-[13px] text-[#1E222B] hover:text-[#082462] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#5C626E] group-hover/item:text-[#082462] group-hover/item:translate-x-0.5 transition-all" strokeWidth={1.5} />
                        <span>{lk.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/category/${activeCategory.slug}`}
                  onClick={() => setActiveMenu(null)}
                  className="mt-5 group/cta inline-flex items-center gap-1.5 text-xs font-semibold text-[#082462] border-b border-[#082462] pb-0.5"
                >
                  <span>Browse all {activeCategory.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="col-span-8 grid grid-cols-3 gap-6">
                {activePreviews.map((prod) => (
                  <Link
                    key={prod.sku}
                    to={`/product/${prod.slug}`}
                    onClick={() => setActiveMenu(null)}
                    className="group flex flex-col"
                  >
                    <div className="relative aspect-square bg-[#F6F4EF] overflow-hidden flex items-center justify-center p-4 ring-1 ring-inset ring-transparent group-hover:ring-[#082462]/30 transition-all duration-300">
                      <img
                        src={prod.image}
                        alt={`${prod.sku} ${prod.name} — ${prod.categoryLabel}`}
                        width={240}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        className={`max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-300 ${
                          prod.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]'
                        }`}
                      />
                      {prod.hoverImage && (
                        <img
                          src={prod.hoverImage}
                          alt={`${prod.sku} ${prod.name} detail view`}
                          width={320}
                          height={320}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-[1.03] transition-all duration-300"
                        />
                      )}
                    </div>
                    <div className="mt-2.5">
                      <span className="font-mono text-[11px] text-[#5C626E]">{prod.sku}</span>
                      <p className="text-[13.5px] font-medium text-[#1E222B] line-clamp-1 group-hover:text-[#082462] transition-colors">
                        {prod.name}
                      </p>
                      <p className="text-xs text-[#5C626E] line-clamp-1 mt-0.5">
                        {prod.gaugeSummary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Slide-Down Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E1E5EB] bg-white max-h-[82vh] overflow-y-auto px-4 py-5 space-y-5">
            <div className="flex border border-[#D1D6DE]">
              <button
                onClick={() => {
                  handleModeSwitch('home');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2 text-xs font-semibold cursor-pointer ${
                  !isBusinessRoute ? 'bg-[#082462] text-white' : 'bg-[#F6F4EF] text-[#1E222B]'
                }`}
              >
                For Homes
              </button>
              <button
                onClick={() => {
                  handleModeSwitch('business');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2 text-xs font-semibold cursor-pointer ${
                  isBusinessRoute ? 'bg-[#082462] text-white' : 'bg-[#F6F4EF] text-[#1E222B]'
                }`}
              >
                For Businesses
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="h-10 px-3 bg-[#F6F4EF] border border-[#E1E5EB] text-xs font-medium text-[#1E222B] hover:border-[#082462] flex items-center justify-between"
                >
                  <span className="truncate">{c.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#082462] shrink-0" strokeWidth={1.5} />
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E1E5EB] grid grid-cols-2 gap-3 text-xs font-medium text-[#1E222B]">
              <Link to="/products" onClick={() => setMobileOpen(false)}>All Products</Link>
              <Link to="/furniture-in-vizag" onClick={() => setMobileOpen(false)}>Furniture in Vizag</Link>
              <Link to="/machinery" onClick={() => setMobileOpen(false)}>CNC Machinery</Link>
              <Link to="/clients" onClick={() => setMobileOpen(false)}>Our Clients</Link>
              <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
              <Link to="/guides" onClick={() => setMobileOpen(false)}>Buying Guides</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full h-11 text-xs btn-primary"
            >
              Request Bulk Quotation
            </Link>
          </div>
        )}
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
