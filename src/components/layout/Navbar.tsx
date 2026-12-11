import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';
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
    label: 'Office',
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
    label: 'Medical',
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

  const activeCategory = CATEGORIES.find((c) => c.slug === activeMenu);
  const activePreviews = activeMenu
    ? PRODUCTS.filter((p) => p.category === activeMenu).slice(0, 3)
    : [];

  return (
    <>
      <TopUtilityBar />
      <header
        className="sticky top-0 z-40 bg-white border-b border-[rgba(31,27,22,0.09)]"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/images/brand/venkatadri-logo.png"
              alt="M/s. Venkatadri Industries — vfurniture.in"
              width={200}
              height={40}
              loading="eager"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Single-Line Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main Navigation">
            {NAV_GROUPS.map((item) => (
              <div
                key={item.slug}
                className="relative"
                onMouseEnter={() => setActiveMenu(item.slug)}
              >
                <Link
                  to={item.path}
                  className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[14px] font-medium whitespace-nowrap rounded-[8px] transition-colors ${
                    activeMenu === item.slug
                      ? 'text-[#0E2C68] bg-[#F7F4EE]'
                      : 'text-[#1F1B16] hover:text-[#0E2C68] hover:bg-[#F7F4EE]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#7B7266]" strokeWidth={1.5} />
                </Link>
              </div>
            ))}
            <Link
              to="/about"
              className="px-2.5 xl:px-3 py-2 text-[14px] font-medium whitespace-nowrap text-[#1F1B16] hover:text-[#0E2C68] hover:bg-[#F7F4EE] rounded-[8px] transition-colors"
            >
              About
            </Link>
            <Link
              to="/products"
              className="px-2.5 xl:px-3 py-2 text-[14px] font-medium whitespace-nowrap text-[#0E2C68] hover:bg-[#F7F4EE] rounded-[8px] transition-colors"
            >
              Catalog
            </Link>
          </nav>

          {/* Compact Single-Line Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="h-9 px-3 rounded-[8px] bg-[#EFE9DF] hover:bg-[#E4DDD1] text-[#1F1B16] text-[13px] font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4 text-[#5E554A] shrink-0" strokeWidth={1.5} />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              onClick={openDrawer}
              className="h-9 px-3 rounded-[8px] bg-[#EFE9DF] hover:bg-[#E4DDD1] text-[#1F1B16] text-[13px] font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
              aria-label="Open quote list"
            >
              <ShoppingBag className="w-4 h-4 text-[#5E554A] shrink-0" strokeWidth={1.5} />
              <span className="hidden sm:inline">Quote</span>
              {totalUnits > 0 && (
                <span className="min-w-5 h-5 px-1 rounded-[4px] bg-[#0E2C68] text-white text-[11px] font-mono tabular-nums flex items-center justify-center">
                  {totalUnits}
                </span>
              )}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex h-9 px-4 text-[13px] btn-primary shrink-0"
            >
              Enquire
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-[8px] text-[#1F1B16] hover:bg-[#EFE9DF] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mega-Menu Dropdown */}
        {activeMenu && activeCategory && (
          <div className="hidden lg:block absolute left-0 right-0 top-16 bg-white border-b border-[rgba(31,27,22,0.12)] shadow-[0_12px_32px_rgba(31,27,22,0.08)] z-50">
            <div className="max-w-[1440px] mx-auto px-8 py-7 grid grid-cols-12 gap-8">
              <div className="col-span-4 border-r border-[rgba(31,27,22,0.09)] pr-6">
                <p className="font-mono text-xs text-[#7B7266]">{activeCategory.skuPrefix} Series</p>
                <p className="text-xl font-medium text-[#1F1B16] mt-1">{activeCategory.name}</p>
                <p className="text-sm text-[#5E554A] mt-2 leading-relaxed">
                  {activeCategory.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {NAV_GROUPS.find((g) => g.slug === activeMenu)?.links.map((lk) => (
                    <li key={lk.label}>
                      <Link
                        to={lk.to}
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-2 text-sm text-[#1F1B16] hover:text-[#C93B32] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#7B7266]" strokeWidth={1.5} />
                        <span>{lk.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/category/${activeCategory.slug}`}
                  onClick={() => setActiveMenu(null)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0E2C68] hover:text-[#C93B32]"
                >
                  <span>Browse all {activeCategory.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="col-span-8 grid grid-cols-3 gap-5">
                {activePreviews.map((prod) => (
                  <Link
                    key={prod.sku}
                    to={`/product/${prod.slug}`}
                    onClick={() => setActiveMenu(null)}
                    className="group rounded-[12px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] hover:bg-white p-3 transition-colors"
                  >
                    <div className="aspect-[6/5] bg-white rounded-[8px] overflow-hidden flex items-center justify-center p-2">
                      <img
                        src={prod.image}
                        alt={`${prod.sku} ${prod.name} — ${prod.categoryLabel}`}
                        width={240}
                        height={180}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="mt-2.5">
                      <span className="font-mono text-[11px] text-[#7B7266]">{prod.sku}</span>
                      <p className="text-sm font-medium text-[#1F1B16] line-clamp-1 group-hover:text-[#0E2C68]">
                        {prod.name}
                      </p>
                      <p className="text-xs text-[#5E554A] line-clamp-1 mt-0.5">
                        {prod.gaugeSummary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Clean Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[rgba(31,27,22,0.09)] bg-white max-h-[82vh] overflow-y-auto px-4 py-5 space-y-5">
            <div className="grid grid-cols-2 gap-2.5">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="h-11 px-3 rounded-[8px] bg-[#F7F4EE] text-sm font-medium text-[#1F1B16] hover:bg-[#EFE9DF] flex items-center justify-between"
                >
                  <span className="truncate">{c.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7B7266] shrink-0" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-[rgba(31,27,22,0.09)] grid grid-cols-2 gap-3 text-sm font-medium text-[#1F1B16]">
              <Link to="/products" onClick={() => setMobileOpen(false)}>All Products</Link>
              <Link to="/business" onClick={() => setMobileOpen(false)}>For Businesses</Link>
              <Link to="/machinery" onClick={() => setMobileOpen(false)}>CNC Machinery</Link>
              <Link to="/clients" onClick={() => setMobileOpen(false)}>Clients</Link>
              <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
            </div>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full h-11 text-sm btn-primary"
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
