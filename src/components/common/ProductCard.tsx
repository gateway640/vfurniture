import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Plus } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';
import { getIndicativePrice } from '../../lib/seo/schemas';

interface ProductCardProps {
  product: ProductItem;
  onQuickView?: (product: ProductItem) => void;
}

const SWATCH_COLORS: Record<string, string> = {
  'dark grey': '#4A4D52',
  'da grey': '#4A4D52',
  'slate grey': '#5B6470',
  'light grey': '#C8CBCF',
  ivory: '#EDE7DB',
  white: '#F4F4F2',
  'royal blue': '#1F4B99',
  navy: '#1B366B',
  black: '#232325',
  teak: '#8C5B38',
  walnut: '#593722',
  maple: '#C49A6C',
  oak: '#B98F62',
};

function resolveSwatchHex(label: string, idx: number): string {
  const lower = label.toLowerCase();
  for (const [key, hex] of Object.entries(SWATCH_COLORS)) {
    if (lower.includes(key)) return hex;
  }
  return ['#4A4541', '#1F4B99', '#8C5B38'][idx % 3];
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addItem } = useQuote();
  const indicativePrice = getIndicativePrice(product.sku);

  return (
    <article className="group flex flex-col bg-transparent">
      {/* Unbordered Warm Sand Interio Square Studio Canvas */}
      <div className="relative aspect-square bg-[#F6F2EC] overflow-hidden flex items-center justify-center p-5">
        <Link
          to={`/product/${product.slug}`}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={`${product.sku} ${product.name} — ${product.materialGrade}, ${product.dimensions}`}
            width={480}
            height={480}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>

        {/* Top-left Interio-style subtle tag */}
        <span className="absolute top-3 left-3 bg-[#E9E3D8] text-[#4A4541] text-[11px] font-medium px-2 py-0.5 rounded-[2px] font-mono">
          {product.sku}
        </span>

        {/* Bottom-right floating circular actions */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="w-8 h-8 rounded-full bg-white text-[#4A4541] hover:text-[#FF5D55] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
              aria-label={`Quick view ${product.name}`}
              title="Quick specs"
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          )}
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className="w-8 h-8 rounded-full bg-white text-[#4A4541] hover:bg-[#FF5D55] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            aria-label={`Add ${product.name} to quote list`}
            title="Add to quote list"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Borderless Metadata Strip Underneath (Exact Interio PLP / Slider Match) */}
      <div className="pt-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="text-[14px] font-medium text-[#4A4541] hover:text-[#FF5D55] transition-colors leading-snug line-clamp-2 flex-1"
          >
            {product.name}
          </Link>
          <span className="text-[14px] font-semibold text-[#4A4541] tabular-nums shrink-0">
            ₹{indicativePrice.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 mt-1">
          <p className="text-[12px] text-[#78716A] truncate">{product.gaugeSummary}</p>
          <span className="text-[11px] font-medium text-[#FF5D55] whitespace-nowrap shrink-0">
            Ex-Works Base
          </span>
        </div>

        {/* Finish Swatches matching Interio PLP */}
        {product.finishOptions.length > 0 && (
          <div className="mt-2.5 flex items-center gap-2">
            {product.finishOptions.slice(0, 4).map((fin, i) => (
              <span
                key={fin}
                title={fin}
                className={`w-3.5 h-3.5 rounded-full inline-block border border-black/15 ${
                  i === 0 ? 'ring-1 ring-offset-2 ring-[#4A4541]' : ''
                }`}
                style={{ backgroundColor: resolveSwatchHex(fin, i) }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
