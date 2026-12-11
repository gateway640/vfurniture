import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';

interface ProductCardProps {
  product: ProductItem;
  onQuickView?: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addItem } = useQuote();

  return (
    <article className="group bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] hover:border-[rgba(14,44,104,0.28)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-200 flex flex-col p-3">
      {/* Unobstructed Studio Furniture Frame (nested radius 14 - 6 = 8px) */}
      <Link
        to={`/product/${product.slug}`}
        className="bg-white rounded-[8px] aspect-[6/5] overflow-hidden p-4 flex items-center justify-center border border-[rgba(31,27,22,0.06)]"
      >
        <img
          src={product.image}
          alt={`${product.sku} ${product.name} — ${product.materialGrade}, ${product.dimensions}`}
          width={480}
          height={400}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain"
        />
      </Link>

      {/* Quiet Metadata & Info */}
      <div className="pt-3.5 px-1 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#7B7266]">
          <span className="font-mono font-medium text-[#0E2C68]">{product.sku}</span>
          <span className="truncate">{product.subCategory}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="text-[15px] font-medium text-[#1F1B16] hover:text-[#0E2C68] transition-colors mt-1.5 line-clamp-1"
        >
          {product.name}
        </Link>

        <p className="text-[13px] text-[#5E554A] mt-1 line-clamp-2 leading-relaxed flex-1">
          {product.shortSpec}
        </p>

        <p className="mt-3 pt-2.5 border-t border-[rgba(31,27,22,0.08)] text-xs text-[#7B7266] truncate">
          {product.gaugeSummary}
        </p>

        {/* Aligned Action Row */}
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => addItem(product, 1)}
            className="flex-1 h-10 px-3 text-[13px] btn-secondary cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#5E554A] shrink-0" strokeWidth={1.5} />
            <span>Add to quote</span>
          </button>
          {onQuickView ? (
            <button
              onClick={() => onQuickView(product)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-[8px] border border-[rgba(31,27,22,0.14)] bg-[#F7F4EE] hover:bg-[#EFE9DF] text-[#1F1B16] transition-colors cursor-pointer shrink-0"
              aria-label={`Quick view ${product.name}`}
              title="Quick specs"
            >
              <Eye className="w-4 h-4" strokeWidth={1.5} />
            </button>
          ) : (
            <Link
              to={`/product/${product.slug}`}
              className="h-10 px-3 text-[13px] btn-navy shrink-0"
            >
              Specs
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};
