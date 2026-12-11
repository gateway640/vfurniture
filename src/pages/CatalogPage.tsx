import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { getCatalogAllMeta, getCategoryMeta } from '../lib/seo/metadata';
import {
  buildBreadcrumbSchema,
  buildCollectionSchema,
  buildFaqSchema,
} from '../lib/seo/schemas';

export const CatalogPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const initialSector = searchParams.get('sector') || 'all';
  const initialMat = searchParams.get('material') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>(initialSector);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(initialMat);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    setSelectedSector(searchParams.get('sector') || 'all');
    setSelectedMaterial(searchParams.get('material') || 'all');
  }, [searchParams, slug]);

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

  const meta = activeCategory ? getCategoryMeta(activeCategory) : getCatalogAllMeta();
  const basePath = activeCategory ? `/category/${activeCategory.slug}` : '/products';

  const categoryFaqs = useMemo(() => {
    const label = activeCategory ? activeCategory.name : 'Steel & Institutional Furniture';
    return [
      {
        q: `Can ${label} dimensions, gauge, and powder coat finish be customized?`,
        a: `Yes. Every ${label.toLowerCase()} SKU manufactured at M/s. Venkatadri Industries (IDA Autonagar, Visakhapatnam) can be customized in 14–22G CRCA, GI, or SS 304/316 grades with custom RAL finishes.`,
      },
      {
        q: `Do you supply ${label} directly across Vizag and Andhra Pradesh?`,
        a: 'Yes. We provide direct ex-factory dispatch and on-site installation across Visakhapatnam, Vizianagaram, Kakinada, Vijayawada, and pan-India institutional tenders.',
      },
    ];
  }, [activeCategory]);

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Catalog', path: '/products' },
        ...(activeCategory
          ? [{ name: activeCategory.name, path: `/category/${activeCategory.slug}` }]
          : []),
      ]),
      buildCollectionSchema(
        activeCategory ? activeCategory.name : 'Venkatadri Industries Complete Furniture Catalog',
        meta.description,
        basePath,
        PRODUCTS.filter((p) => !slug || p.category === slug)
      ),
      buildFaqSchema(categoryFaqs),
    ],
    [activeCategory, meta.description, basePath, slug, categoryFaqs]
  );

  const buildFilterHref = (nextSector: string, nextMat: string) => {
    const params = new URLSearchParams();
    if (nextSector !== 'all') params.set('sector', nextSector);
    if (nextMat !== 'all') params.set('material', nextMat);
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div className="bg-white min-h-screen">
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />

      {/* Exact Interio Centered PLP Hero Header */}
      <div className="bg-white pt-6 pb-8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Catalog', path: '/products' },
              ...(activeCategory ? [{ name: activeCategory.name }] : []),
            ]}
            className="mb-6"
          />

          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex flex-wrap items-baseline justify-center gap-3">
              <h1 className="text-3xl sm:text-[42px] font-medium text-[#1E222B] tracking-[-0.015em]">
                {activeCategory ? activeCategory.name : 'All steel & sheet-metal furniture'}
              </h1>
              <span className="text-sm text-[#5C626E] tabular-nums">
                {filtered.length} Product{filtered.length === 1 ? '' : 's'}
              </span>
            </div>
            <p className="text-sm text-[#5C626E] mt-3 leading-relaxed">
              {activeCategory
                ? activeCategory.description
                : 'Our engineered steel furniture range crafted with prime TATA, JSW, Jindal, and APL Apollo steel for schools, offices, industries, hospitals, and homes.'}
            </p>
          </div>

          {/* Exact Interio Centered Partitioned Sub-Category Bar */}
          <div className="mt-8 overflow-x-auto no-scrollbar">
            <div className="inline-flex min-w-full justify-start lg:justify-center">
              <div className="inline-flex border border-[#C4CBD5] divide-x divide-[#C4CBD5]">
                <Link
                  to="/products"
                  className={`px-4 py-3 text-xs font-medium whitespace-nowrap transition-colors ${
                    !slug
                      ? 'bg-[#EBECE7] text-[#1E222B] font-semibold'
                      : 'bg-white text-[#1E222B] hover:bg-[#FAF8F5]'
                  }`}
                >
                  All ({PRODUCTS.length})
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className={`px-4 py-3 text-xs font-medium whitespace-nowrap transition-colors ${
                      slug === cat.slug
                        ? 'bg-[#EBECE7] text-[#1E222B] font-semibold'
                        : 'bg-white text-[#1E222B] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {cat.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exact Interio Horizontal Filter Bar matching Screenshot pdp_top.png */}
      <div className="border-y border-[#E1E5EB] bg-white lg:sticky lg:top-[104px] z-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-2 font-medium text-[#1E222B] hover:text-[#082462] underline underline-offset-4 cursor-pointer"
            >
              <span>{showFilters ? 'Hide filters' : 'All filters'}</span>
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>

            <span className="text-[#D1D6DE]">|</span>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                ['all', 'All Materials'],
                ['galvanized', 'Galvanized (GI)'],
                ['crca', 'CRCA Steel'],
                ['ss', 'SS 304 / 316'],
                ['plb', 'Steel + PLB'],
              ].map(([val, label]) => (
                <Link
                  key={val}
                  to={buildFilterHref(selectedSector, val)}
                  onClick={() => setSelectedMaterial(val)}
                  className={`px-2.5 py-1 border text-xs transition-colors ${
                    selectedMaterial === val
                      ? 'border-[#1E222B] bg-[#F6F4EF] text-[#1E222B] font-semibold'
                      : 'border-transparent text-[#5C626E] hover:text-[#1E222B]'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#5C626E] absolute left-0 top-1/2 -translate-y-1/2" strokeWidth={1.6} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search SKU or size..."
                className="w-44 sm:w-56 h-8 pl-5 pr-2 text-xs border-b border-[#C4CBD5] focus:border-[#082462] outline-none bg-transparent text-[#1E222B]"
              />
            </div>

            {(selectedSector !== 'all' || selectedMaterial !== 'all' || searchTerm) && (
              <Link
                to={basePath}
                onClick={() => {
                  setSelectedSector('all');
                  setSelectedMaterial('all');
                  setSearchTerm('');
                }}
                className="text-xs font-medium text-[#082462] hover:underline inline-flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Reset
              </Link>
            )}
          </div>
        </div>

        {/* Expandable Sector Filter Drawer Strip */}
        {showFilters && (
          <div className="border-t border-[#ECEEE2] bg-[#FAF8F5]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#5C626E] mr-2">Application Sector:</span>
              {[
                ['all', 'All Sectors'],
                ['education', 'Schools & Colleges'],
                ['corporate', 'Corporate Offices'],
                ['industrial', 'Factories & Warehouses'],
                ['healthcare', 'Hospitals & Clinics'],
                ['pharma', 'Pharma Cleanrooms'],
                ['home', 'Residential Homes'],
              ].map(([val, label]) => (
                <Link
                  key={val}
                  to={buildFilterHref(val, selectedMaterial)}
                  onClick={() => setSelectedSector(val)}
                  className={`px-3 py-1 border transition-colors ${
                    selectedSector === val
                      ? 'bg-[#1E222B] text-white border-[#1E222B]'
                      : 'bg-white text-[#1E222B] border-[#D1D6DE] hover:border-[#082462]'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Exact Interio 3-Column Product Grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10">
        {filtered.length === 0 ? (
          <div className="border border-[#D1D6DE] bg-[#FAF8F5] p-12 text-center">
            <h2 className="text-lg font-medium text-[#1E222B]">No matching models</h2>
            <p className="text-sm text-[#5C626E] mt-1">
              Try clearing a material or sector filter, or contact us for custom sheet-metal fabrication.
            </p>
            <button
              onClick={() => {
                setSelectedSector('all');
                setSelectedMaterial('all');
                setSearchTerm('');
              }}
              className="mt-5 h-10 px-6 text-xs btn-primary cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filtered.map((prod) => (
              <ProductCard key={prod.sku} product={prod} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        )}
      </div>

      {/* Category Procurement FAQ */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 pb-12">
        <h2 className="text-xl font-medium text-[#1E222B] mb-4">
          Procurement Questions — {activeCategory ? activeCategory.name : 'Complete Factory Catalog'}
        </h2>
        <div className="border-t border-b border-[#D1D6DE] divide-y divide-[#D1D6DE]">
          {categoryFaqs.map((faq) => (
            <details key={faq.q} open className="group py-4">
              <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-medium text-sm text-[#1E222B]">
                <span>{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[#5C626E] shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-xs sm:text-sm text-[#5C626E] leading-relaxed mt-2.5 max-w-4xl">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <RelatedLinksBlock excludePath={basePath} />

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
