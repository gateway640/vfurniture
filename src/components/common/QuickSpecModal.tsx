import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Check, Plus, ArrowRight } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';

interface QuickSpecModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const QuickSpecModal: React.FC<QuickSpecModalProps> = ({ product, onClose }) => {
  const { addItem } = useQuote();
  const [qty, setQty] = useState(10);
  const [selectedFinish, setSelectedFinish] = useState('');

  if (!product) return null;

  const activeFinish = selectedFinish || product.finishOptions[0] || 'Standard Powder Coat';

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-[2px] shadow-[0_24px_48px_rgba(74,69,65,0.2)] overflow-hidden border border-[#D8D1C7] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
        <div className="md:col-span-5 bg-[#F6F2EC] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E6E0D8]">
          <span className="self-start font-mono text-xs px-2.5 py-1 bg-[#E9E3D8] text-[#4A4541] mb-3">
            {product.sku}
          </span>
          <img
            src={product.image}
            alt={`${product.sku} ${product.name}`}
            width={300}
            height={240}
            loading="eager"
            className="max-h-60 w-full object-contain p-3"
          />
          <p className="text-xs text-[#78716A] mt-3 text-center">
            {product.materialGrade}
          </p>
        </div>

        <div className="md:col-span-7 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center hover:bg-[#F6F2EC] text-[#4A4541] cursor-pointer"
            aria-label="Close quick spec"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <p className="text-xs font-medium text-[#FF5D55]">{product.categoryLabel}</p>
          <p className="text-xl font-medium text-[#4A4541] mt-1 pr-8">{product.name}</p>
          <p className="text-sm text-[#78716A] mt-2 leading-relaxed">{product.fullDescription}</p>

          <div className="mt-4 bg-[#F6F2EC] p-3.5 space-y-1.5 text-xs text-[#4A4541]">
            <p><span className="text-[#78716A]">Dimensions:</span> {product.dimensions}</p>
            <p><span className="text-[#78716A]">Gauge / Spec:</span> {product.gaugeSummary}</p>
          </div>

          <ul className="mt-4 space-y-1.5">
            {product.highlights.slice(0, 3).map((hl) => (
              <li key={hl} className="flex items-start gap-2 text-xs text-[#4A4541]">
                <Check className="w-4 h-4 text-[#FF5D55] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#4A4541] mb-1.5">Finish color</p>
            <div className="flex flex-wrap gap-1.5">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFinish === fin
                      ? 'bg-[#4A4541] text-white border-[#4A4541]'
                      : 'bg-white text-[#4A4541] border-[#D8D1C7] hover:border-[#FF5D55]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E6E0D8] flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-[#78716A]">Qty</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 h-10 px-2 border border-[#D8D1C7] text-sm font-mono tabular-nums text-center"
              />
            </div>
            <button
              onClick={() => {
                addItem(product, qty, activeFinish);
                onClose();
              }}
              className="flex-1 h-10 px-4 text-sm btn-primary cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Add to quote</span>
            </button>
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="h-10 px-3 text-xs btn-secondary"
            >
              <span>Full spec</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
