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
      <div className="bg-white w-full max-w-3xl rounded-[2px] shadow-[0_24px_48px_rgba(74,69,65,0.2)] overflow-hidden border border-[#D1D6DE] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto animate-modal-pop">
        <div className="md:col-span-5 bg-[#F6F4EF] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E1E5EB]">
          <span className="self-start font-mono text-xs px-2.5 py-1 bg-[#EAECF0] text-[#1E222B] mb-3">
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
          <p className="text-xs text-[#5C626E] mt-3 text-center">
            {product.materialGrade}
          </p>
        </div>

        <div className="md:col-span-7 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center hover:bg-[#F6F4EF] text-[#1E222B] cursor-pointer"
            aria-label="Close quick spec"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <p className="text-xs font-medium text-[#082462]">{product.categoryLabel}</p>
          <p className="text-xl font-medium text-[#1E222B] mt-1 pr-8">{product.name}</p>
          <p className="text-sm text-[#5C626E] mt-2 leading-relaxed">{product.fullDescription}</p>

          <div className="mt-4 bg-[#F6F4EF] p-3.5 space-y-1.5 text-xs text-[#1E222B]">
            <p><span className="text-[#5C626E]">Dimensions:</span> {product.dimensions}</p>
            <p><span className="text-[#5C626E]">Gauge / Spec:</span> {product.gaugeSummary}</p>
          </div>

          <ul className="mt-4 space-y-1.5">
            {product.highlights.slice(0, 3).map((hl) => (
              <li key={hl} className="flex items-start gap-2 text-xs text-[#1E222B]">
                <Check className="w-4 h-4 text-[#082462] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#1E222B] mb-1.5">Finish color</p>
            <div className="flex flex-wrap gap-1.5">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFinish === fin
                      ? 'bg-[#1E222B] text-white border-[#1E222B]'
                      : 'bg-white text-[#1E222B] border-[#D1D6DE] hover:border-[#082462]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E1E5EB] flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-[#5C626E]">Qty</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 h-10 px-2 border border-[#D1D6DE] text-sm font-mono tabular-nums text-center"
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
