import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS, ProductCategorySlug, ProductItem } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { SectionHeader } from '../common/SectionHeader';

interface TabbedCatalogExplorerProps {
  onQuickView: (product: ProductItem) => void;
}

export const TabbedCatalogExplorer: React.FC<TabbedCatalogExplorerProps> = ({ onQuickView }) => {
  const [activeTab, setActiveTab] = useState<ProductCategorySlug>('educational');
  const activeCategory = CATEGORIES.find((c) => c.slug === activeTab)!;
  const filteredProducts = PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Product range by sector"
          title="Designed for better working and learning"
          subtitle="Select a category to inspect official brochure SKUs, exact steel gauges, and custom fabrication options."
          ctaLabel={`View all ${activeCategory.shortName}`}
          ctaTo={`/category/${activeTab}`}
        />

        {/* Responsive Horizontal Tabs (Clean 8px buttons, never clip on mobile) */}
        <div className="flex flex-wrap gap-2 pb-5 mb-6 border-b border-[rgba(31,27,22,0.09)]">
          {CATEGORIES.map((cat) => {
            const isActive = cat.slug === activeTab;
            return (
              <button
                key={cat.slug}
                onClick={() => setActiveTab(cat.slug as ProductCategorySlug)}
                className={`h-9 px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0E2C68] text-white'
                    : 'bg-[#F7F4EE] text-[#1F1B16] hover:bg-[#EFE9DF]'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Sub-types strip */}
        <div className="flex flex-wrap items-center gap-2 mb-7 text-xs text-[#5E554A]">
          <span className="font-medium text-[#1F1B16] mr-1">Includes:</span>
          {activeCategory.subTypes.map((sub, i) => (
            <span key={sub}>
              {sub}
              {i < activeCategory.subTypes.length - 1 ? ' ·' : ''}
            </span>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.slice(0, 8).map((prod) => (
            <ProductCard key={prod.sku} product={prod} onQuickView={onQuickView} />
          ))}
        </div>

        {filteredProducts.length > 8 && (
          <div className="mt-8 text-center">
            <Link to={`/category/${activeTab}`} className="h-11 px-6 text-sm btn-navy">
              <span>View all {filteredProducts.length} {activeCategory.shortName} models</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
