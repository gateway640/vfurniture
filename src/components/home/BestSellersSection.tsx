import React from 'react';
import { PRODUCTS, ProductItem } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { SectionHeader } from '../common/SectionHeader';

interface BestSellersSectionProps {
  onQuickView: (product: ProductItem) => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({ onQuickView }) => {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Most requested models"
          title="Best-selling institutional specifications"
          subtitle="High-demand steel furniture ordered by engineering colleges, corporate offices, hospitals, and plants."
          ctaLabel="View all 57 models"
          ctaTo="/products"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((prod) => (
            <ProductCard key={prod.sku} product={prod} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  );
};
