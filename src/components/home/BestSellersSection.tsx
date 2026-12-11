import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, ProductItem } from '../../data/products';
import { ProductCard } from '../common/ProductCard';

interface BestSellersSectionProps {
  onQuickView: (product: ProductItem) => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({ onQuickView }) => {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
            Just arrived &amp; best sellers
          </h2>
          <Link
            to="/products"
            className="text-[14px] font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] hover:border-[#082462] pb-0.5 whitespace-nowrap"
          >
            View all products
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {bestSellers.map((prod) => (
            <ProductCard key={prod.sku} product={prod} onQuickView={onQuickView} />
          ))}
        </div>

        {/* Centered Coral Divider Track */}
        <div className="mt-10 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3]">
          <div className="h-full w-1/3 bg-[#082462]" />
        </div>
      </div>
    </section>
  );
};
