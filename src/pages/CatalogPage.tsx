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
    <div className="bg-[#F7F4EE] min-h-screen">
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <div className="bg-white border-b border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Catalog', path: '/products' },
              ...(activeCategory ? [{ name: activeCategory.name }] : []),
            ]}
            className="mb-3"
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#5E554A]">
                {activeCategory ? `${activeCategory.skuPrefix} series` : 'Complete factory catalog'}
              </p>
              <h1 className="text-2xl sm:text-4xl font-medium text-[#1F1B16] mt-1 tracking-[-0.015em]">
                {activeCategory ? activeCategory.name : 'All steel & sheet-metal furniture'}
              </h1>
              <p className="text-sm text-[#5E554A] mt-2 max-w-3xl leading-relaxed">
                {activeCategory
                  ? activeCategory.description
                  : 'All Venkatadri Industries furniture models engineered with TATA, JSW, Jindal, APL Apollo steel and Action TESA / Greenlam boards.'}
              </p>
            </div>
            <div className="shrink-0 font-mono text-xs bg-[#F7F4EE] border border-[rgba(31,27,22,0.1)] px-3.5 py-2 rounded-[8px] text-[#1F1B16] tabular-nums whitespace-nowrap">
              {filtered.length} model{filtered.length === 1 ? '' : 's'}
            </div>
          </div>

          {/* Horizontal Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/products"
              className={`h-9 px-3.5 rounded-[8px] text-xs font-medium inline-flex items-center whitespace-nowrap transition-colors ${
                !slug ? 'bg-[#0E2C68] text-white' : 'bg-[#F7F4EE] text-[#1F1B16] hover:bg-[#EFE9DF]'
              }`}
            >
              All ({PRODUCTS.length})
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={`h-9 px-3.5 rounded-[8px] text-xs font-medium inline-flex items-center whitespace-nowrap transition-colors ${
                  slug === cat.slug
                    ? 'bg-[#0E2C68] text-white'
                    : 'bg-[#F7F4EE] text-[#1F1B16] hover:bg-[#EFE9DF]'
                }`}
              >
                {cat.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-5">
          <div className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] p-5 space-y-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-[rgba(31,27,22,0.08)] pb-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#1F1B16]">
                <SlidersHorizontal className="w-4 h-4 text-[#0E2C68]" strokeWidth={1.5} />
                <span>Filter specifications</span>
              </div>
              {(selectedSector !== 'all' || selectedMaterial !== 'all' || searchTerm) && (
                <button
                  onClick={() => {
                    setSelectedSector('all');
                    setSelectedMaterial('all');
                    setSearchTerm('');
                  }}
                  className="text-xs font-medium text-[#C93B32] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3 h-3" strokeWidth={1.5} /> Reset
                </button>
              )}
            </div>

            <div>
              <label className="text-xs font-medium text-[#5E554A] block mb-2">
                Search SKU or size
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#7B7266] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="VEF 001, 20G, 1960"
                  className="w-full h-10 pl-9 pr-3 text-xs rounded-[8px] border border-[rgba(31,27,22,0.16)] outline-none focus:border-[#0E2C68]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#5E554A] block mb-2">
                Application sector
              </label>
              <div className="space-y-1 text-xs">
                {[
                  ['all', 'All sectors'],
                  ['education', 'Schools, colleges & hostels'],
                  ['corporate', 'Corporate & admin offices'],
                  ['industrial', 'Factories & warehouses'],
                  ['healthcare', 'Hospitals & clinics'],
                  ['pharma', 'Pharma & cleanroom labs'],
                  ['home', 'Residential homes'],
                ].map(([val, label]) => (
                  <Link
                    key={val}
                    to={buildFilterHref(val, selectedMaterial)}
                    onClick={() => setSelectedSector(val)}
                    className={`flex items-center w-full text-left h-9 px-3 rounded-[8px] font-medium transition-colors ${
                      selectedSector === val
                        ? 'bg-[#0E2C68] text-white'
                        : 'hover:bg-[#F7F4EE] text-[#1F1B16]'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#5E554A] block mb-2">
                Material grade
              </label>
              <div className="space-y-1 text-xs">
                {[
                  ['all', 'All materials'],
                  ['galvanized', 'Galvanized iron (GI)'],
                  ['crca', 'Prime CRCA / mild steel'],
                  ['ss', 'Stainless steel (SS 304 / 316)'],
                  ['plb', 'Steel + pre-laminated top'],
                ].map(([val, label]) => (
                  <Link
                    key={val}
                    to={buildFilterHref(selectedSector, val)}
                    onClick={() => setSelectedMaterial(val)}
                    className={`flex items-center w-full text-left h-9 px-3 rounded-[8px] font-medium transition-colors ${
                      selectedMaterial === val
                        ? 'bg-[#1F1B16] text-white'
                        : 'hover:bg-[#F7F4EE] text-[#1F1B16]'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] p-12 text-center">
              <h3 className="text-lg font-medium text-[#1F1B16]">No matching models</h3>
              <p className="text-sm text-[#5E554A] mt-1">
                Try clearing a material or sector filter, or contact us for custom sheet-metal fabrication.
              </p>
              <button
                onClick={() => {
                  setSelectedSector('all');
                  setSelectedMaterial('all');
                  setSearchTerm('');
                }}
                className="mt-4 h-10 px-5 text-xs btn-navy cursor-pointer"
              >
                Reset filters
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

      {/* Category Procurement FAQ */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pb-12">
        <h2 className="text-xl font-medium text-[#1F1B16] mb-4">
          Procurement Questions — {activeCategory ? activeCategory.name : 'Complete Factory Catalog'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryFaqs.map((faq) => (
            <details
              key={faq.q}
              open
              className="group bg-white border border-[rgba(31,27,22,0.09)] rounded-[12px] p-5"
            >
              <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-medium text-sm text-[#1F1B16]">
                <span>{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[#7B7266] shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-xs sm:text-sm text-[#5E554A] leading-relaxed mt-2.5 pt-2.5 border-t border-[rgba(31,27,22,0.07)]">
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
