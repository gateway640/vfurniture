import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';

export const CatalogPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const initialMat = searchParams.get('material') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>(initialMat);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const activeCategory = CATEGORIES.find((c) => c.slug === slug);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (slug && p.category !== (slug as ProductCategorySlug)) return false;

      if (selectedSector !== 'all' && !p.sectorTags.includes(selectedSector as any)) return false;

      if (selectedMaterial !== 'all') {
        const hay = `${p.materialGrade} ${p.gaugeSummary} ${p.shortSpec}`.toLowerCase();
        if (selectedMaterial === 'galvanized' && !hay.includes('galvanized') && !hay.includes('gi'))
          return false;
        if (selectedMaterial === 'ss' && !hay.includes('ss') && !hay.includes('stainless'))
          return false;
        if (selectedMaterial === 'crca' && !hay.includes('crca') && !hay.includes('ms'))
          return false;
        if (selectedMaterial === 'plb' && !hay.includes('plb') && !hay.includes('laminat'))
          return false;
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const text = `${p.sku} ${p.name} ${p.modelAlias || ''} ${p.shortSpec} ${p.dimensions} ${p.materialGrade}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [slug, selectedSector, selectedMaterial, searchTerm]);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Category / Catalog Header Banner (Mirroring Interio CLP Header) */}
      <div className="bg-white border-b border-[#E3DDD6]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 sm:py-10">
          <div className="text-xs text-[#78716A] mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-[#0E2C68]">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#0E2C68]">Products</Link>
            {activeCategory && (
              <>
                <span>/</span>
                <span className="text-[#2F2B28] font-semibold">{activeCategory.name}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
                {activeCategory ? `${activeCategory.skuPrefix} Engineering Series` : 'Complete Factory Catalog'}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#2F2B28] mt-1">
                {activeCategory ? activeCategory.name : 'All Steel & Sheet-Metal Furniture'}
              </h1>
              <p className="text-sm text-[#6B645E] mt-2 max-w-3xl leading-relaxed">
                {activeCategory
                  ? activeCategory.description
                  : 'Explore all 57+ Venkatadri Industries furniture models engineered with TATA, JSW, Jindal, APL Apollo steel & Action TESA / Greenlam boards.'}
              </p>
            </div>
            <div className="shrink-0 text-xs font-bold bg-[#F5F0EA] border border-[#E3DDD6] px-4 py-2.5 rounded-xl text-[#0E2C68]">
              Showing {filtered.length} Model{filtered.length === 1 ? '' : 's'}
            </div>
          </div>

          {/* Horizontal Category Switcher Pills */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <Link
              to="/products"
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                !slug ? 'bg-[#0E2C68] text-white' : 'bg-[#F5F0EA] text-[#4A4541] hover:bg-[#EAE1D5]'
              }`}
            >
              All Categories ({PRODUCTS.length})
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  slug === cat.slug
                    ? 'bg-[#0E2C68] text-white'
                    : 'bg-[#F5F0EA] text-[#4A4541] hover:bg-[#EAE1D5]'
                }`}
              >
                {cat.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content: Filters + Product Grid */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E3DDD6] p-5 space-y-5 sticky top-24">
            <div className="flex items-center justify-between border-b border-[#EAE1D5] pb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2F2B28]">
                <SlidersHorizontal className="w-4 h-4 text-[#0E2C68]" />
                <span>Filter Specifications</span>
              </div>
              {(selectedSector !== 'all' || selectedMaterial !== 'all' || searchTerm) && (
                <button
                  onClick={() => {
                    setSelectedSector('all');
                    setSelectedMaterial('all');
                    setSearchTerm('');
                  }}
                  className="text-xs font-semibold text-[#FF5D55] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {/* Search Filter */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716A] block mb-2">
                Search SKU / Size
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#978F88] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="e.g. VEF 001, 20G, 1960"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#E3DDD6] outline-none focus:border-[#0E2C68]"
                />
              </div>
            </div>

            {/* Sector Filter */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716A] block mb-2">
                Application Sector
              </label>
              <div className="space-y-1.5 text-xs">
                {[
                  ['all', 'All Sectors'],
                  ['education', 'Schools, Colleges & Hostels'],
                  ['corporate', 'Corporate & Admin Offices'],
                  ['industrial', 'Factories & Warehouses'],
                  ['healthcare', 'Hospitals & Clinics'],
                  ['pharma', 'Pharma & Cleanroom Labs'],
                  ['home', 'Residential Homes'],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setSelectedSector(val)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
                      selectedSector === val
                        ? 'bg-[#0E2C68] text-white'
                        : 'hover:bg-[#F5F0EA] text-[#4A4541]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Filter */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716A] block mb-2">
                Material Grade
              </label>
              <div className="space-y-1.5 text-xs">
                {[
                  ['all', 'All Materials'],
                  ['galvanized', 'Galvanized Iron (GI) Sheet / Tube'],
                  ['crca', 'Prime CRCA / Mild Steel'],
                  ['ss', 'Stainless Steel (SS 304 / 316)'],
                  ['plb', 'Steel + Pre-Laminated Top'],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setSelectedMaterial(val)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
                      selectedMaterial === val
                        ? 'bg-[#FF5D55] text-white'
                        : 'hover:bg-[#F5F0EA] text-[#4A4541]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E3DDD6] p-12 text-center">
              <h3 className="text-lg font-bold text-[#2F2B28]">No Matching Products</h3>
              <p className="text-sm text-[#6B645E] mt-1">
                Try clearing one of your material or sector filters, or contact us for 100% custom sheet-metal fabrication.
              </p>
              <button
                onClick={() => {
                  setSelectedSector('all');
                  setSelectedMaterial('all');
                  setSearchTerm('');
                }}
                className="mt-4 px-5 py-2.5 text-xs font-bold btn-interio-navy cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((prod) => (
                <ProductCard key={prod.sku} product={prod} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          )}
        </div>
      </div>

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
