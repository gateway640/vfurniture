import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Plus } from 'lucide-react';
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
  return ['#1E222B', '#1F4B99', '#8C5B38'][idx % 3];
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addItem } = useQuote();
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const indicativePrice = getIndicativePrice(product.sku);
  const hoverImg = product.hoverImage || product.gallery?.[1];
  const selectedFinish = product.finishOptions[selectedSwatchIdx] || product.finishOptions[0] || 'Standard';

  const handleQuickAdd = () => {
    addItem(product, 1, selectedFinish);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-transparent">
      {/* Studio Image Canvas with Seamless Hover Swap */}
      <div className="relative aspect-square bg-[#F6F4EF] overflow-hidden ring-1 ring-inset ring-transparent group-hover:ring-[#082462]/35 transition-shadow duration-300">
        <Link
          to={`/product/${product.slug}`}
          className="relative w-full h-full flex items-center justify-center p-5"
        >
          {/* Default Front Cutout Image */}
          <img
            src={product.image}
            alt={`${product.sku} ${product.name} — ${product.materialGrade}, ${product.dimensions}`}
            width={480}
            height={480}
            loading="lazy"
            decoding="async"
            className={`max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hoverImg ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]'
            }`}
          />

          {/* Hover Lifestyle / Architectural Environment Image */}
          {hoverImg && (
            <img
              src={hoverImg}
              alt={`${product.sku} ${product.name} installed in a real architectural environment`}
              width={720}
              height={720}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-[1.03] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          )}
        </Link>

        {/* Subtle Top-left SKU Pill */}
        <span className="absolute top-3 left-3 z-10 bg-[#EAECF0]/95 text-[#1E222B] text-[11px] font-medium px-2 py-0.5 rounded-[2px] font-mono group-hover:bg-white/95 group-hover:text-[#082462] group-hover:shadow-sm transition-all duration-300">
          {product.sku}
        </span>

        {/* Bottom-right floating tactile actions */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="w-8 h-8 rounded-full bg-white text-[#1E222B] hover:text-[#082462] hover:-translate-y-0.5 active:scale-90 shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-200 cursor-pointer"
              aria-label={`Quick view ${product.name}`}
              title="Quick specs"
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          )}
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`w-8 h-8 rounded-full shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90 hover:-translate-y-0.5 ${
              justAdded
                ? 'bg-[#16A34A] text-white'
                : 'bg-white text-[#1E222B] hover:bg-[#082462] hover:text-white'
            }`}
            aria-label={justAdded ? `Added ${product.name}` : `Add ${product.name} to quote list`}
            title={justAdded ? 'Added to Quote List' : `Add ${selectedFinish} to Quote List`}
          >
            {justAdded ? (
              <Check className="w-4 h-4" strokeWidth={2} />
            ) : (
              <Plus className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Subtle bottom-left toast when quick-added */}
        {justAdded && (
          <span className="absolute bottom-3 left-3 z-10 bg-[#16A34A] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-[2px] shadow-sm animate-panel-enter">
            Added to BOQ
          </span>
        )}
      </div>

      {/* Borderless Metadata Strip Underneath */}
      <div className="pt-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="text-[14px] font-medium text-[#1E222B] group-hover:text-[#082462] transition-colors duration-200 leading-snug line-clamp-2 flex-1"
          >
            {product.name}
          </Link>
          <span className="text-[14px] font-semibold text-[#1E222B] tabular-nums shrink-0">
            ₹{indicativePrice.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 mt-1">
          <p className="text-[12px] text-[#5C626E] truncate">{product.gaugeSummary}</p>
          <span className="text-[11px] font-medium text-[#082462] whitespace-nowrap shrink-0">
            Ex-Works Base
          </span>
        </div>

        {/* Interactive Finish Swatches */}
        {product.finishOptions.length > 0 && (
          <div className="mt-2.5 flex items-center gap-2">
            {product.finishOptions.slice(0, 4).map((fin, i) => {
              const active = i === selectedSwatchIdx;
              return (
                <button
                  key={fin}
                  type="button"
                  onClick={() => setSelectedSwatchIdx(i)}
                  title={`Finish: ${fin}`}
                  aria-label={`Select finish ${fin}`}
                  aria-pressed={active}
                  className={`w-3.5 h-3.5 rounded-full inline-block border border-black/20 transition-transform duration-150 hover:scale-115 cursor-pointer ${
                    active ? 'ring-1 ring-offset-2 ring-[#1E222B] scale-105' : ''
                  }`}
                  style={{ backgroundColor: resolveSwatchHex(fin, i) }}
                />
              );
            })}
            <span className="text-[11px] text-[#5C626E] truncate ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {selectedFinish}
            </span>
          </div>
        )}
      </div>
    </article>
  );
};
