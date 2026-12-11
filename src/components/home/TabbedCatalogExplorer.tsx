import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../../data/products';

interface TabbedCatalogExplorerProps {
  onQuickView: (product: ProductItem) => void;
}

const FEATURED_TABS: { slug: ProductCategorySlug; label: string }[] = [
  { slug: 'office', label: 'Workstations & Almirahs' },
  { slug: 'educational', label: 'Classroom Benches' },
  { slug: 'seating', label: 'Ergonomic Chairs' },
  { slug: 'industrial', label: 'Racks & Lockers' },
  { slug: 'hospital-pharma', label: 'Hospital & SS 316' },
];

export const TabbedCatalogExplorer: React.FC<TabbedCatalogExplorerProps> = ({ onQuickView }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeTab = FEATURED_TABS[activeIdx].slug;
  const activeCategory = CATEGORIES.find((c) => c.slug === activeTab)!;
  const filteredProducts = PRODUCTS.filter((p) => p.category === activeTab).slice(0, 4);

  return (
    <section className="py-14 lg:py-16 bg-[#F6F4EF]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
            Curated for you
          </h2>
          <Link
            to={`/category/${activeTab}`}
            className="text-[14px] font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] hover:border-[#082462] pb-0.5 whitespace-nowrap"
          >
            View all {activeCategory.shortName}
          </Link>
        </div>

        {/* Interio Partitioned Tab Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border border-[#C4CBD5] divide-y sm:divide-y-0 sm:divide-x divide-[#C4CBD5] mb-8 max-w-4xl">
          {FEATURED_TABS.map((tab, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={tab.slug}
                onClick={() => setActiveIdx(idx)}
                className={`py-3.5 px-4 text-center text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E222B] font-semibold'
                    : 'bg-[#F6F4EF] text-[#5C626E] hover:text-[#1E222B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 4-Up Clean Cards with Interio Short Coral Underline */}
        <div key={activeTab} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-panel-enter">
          {filteredProducts.map((prod) => (
            <div key={prod.sku} className="group flex flex-col">
              <Link to={`/product/${prod.slug}`} className="relative block aspect-[16/10] bg-white overflow-hidden ring-1 ring-inset ring-[#E1E5EB] group-hover:ring-[#082462]/45 transition-all duration-300">
                <img
                  src={prod.image}
                  alt={`${prod.sku} ${prod.name} — ${prod.materialGrade}`}
                  width={360}
                  height={225}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-contain p-3 mix-blend-multiply transition-all duration-300 ${
                    prod.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]'
                  }`}
                />
                {prod.hoverImage && (
                  <img
                    src={prod.hoverImage}
                    alt={`${prod.sku} ${prod.name} — detail and structural view`}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-[1.04] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                )}
              </Link>
              <div className="pt-3 flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    to={`/product/${prod.slug}`}
                    className="text-[15px] font-medium text-[#1E222B] group-hover:text-[#082462] transition-colors line-clamp-1"
                  >
                    {prod.name}
                  </Link>
                  <span className="block w-7 group-hover:w-16 h-[2px] bg-[#C29A53] mt-1 mb-2 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <p className="text-xs text-[#5C626E] line-clamp-2 leading-relaxed">
                    {prod.sku} · {prod.gaugeSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickView(prod)}
                  className="mt-2.5 self-start text-[12px] font-medium text-[#1E222B] hover:text-[#082462] underline underline-offset-4 cursor-pointer"
                >
                  Quick specs
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Progress Track */}
        <div className="mt-10 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3] overflow-hidden">
          <div
            className="h-full bg-[#082462] transition-all duration-300"
            style={{
              width: `${100 / FEATURED_TABS.length}%`,
              marginLeft: `${(activeIdx * 100) / FEATURED_TABS.length}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
};
