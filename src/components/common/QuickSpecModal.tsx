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
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-[16px] shadow-[0_24px_48px_rgba(31,27,22,0.18)] overflow-hidden border border-[rgba(31,27,22,0.12)] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
        <div className="md:col-span-5 bg-[#F7F4EE] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[rgba(31,27,22,0.09)]">
          <span className="self-start font-mono text-xs px-2.5 py-1 rounded-[6px] bg-white border border-[rgba(31,27,22,0.1)] text-[#0E2C68] mb-3">
            {product.sku}
          </span>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-60 w-full object-contain rounded-[8px] bg-white p-3 border border-[rgba(31,27,22,0.08)]"
          />
          <p className="text-xs text-[#5E554A] mt-3 text-center">
            {product.materialGrade}
          </p>
        </div>

        <div className="md:col-span-7 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-[8px] hover:bg-[#EFE9DF] text-[#5E554A] cursor-pointer"
            aria-label="Close quick spec"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <p className="text-xs font-medium text-[#7B7266]">{product.categoryLabel}</p>
          <h3 className="text-xl font-medium text-[#1F1B16] mt-1 pr-8">{product.name}</h3>
          <p className="text-sm text-[#5E554A] mt-2 leading-relaxed">{product.fullDescription}</p>

          <div className="mt-4 bg-[#F7F4EE] rounded-[10px] p-3.5 space-y-1.5 text-xs text-[#1F1B16]">
            <p><span className="text-[#5E554A]">Dimensions:</span> {product.dimensions}</p>
            <p><span className="text-[#5E554A]">Gauge / Spec:</span> {product.gaugeSummary}</p>
          </div>

          <ul className="mt-4 space-y-1.5">
            {product.highlights.slice(0, 3).map((hl) => (
              <li key={hl} className="flex items-start gap-2 text-xs text-[#5E554A]">
                <Check className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#1F1B16] mb-1.5">Select finish</p>
            <div className="flex flex-wrap gap-1.5">
              {product.finishOptions.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3 py-1.5 rounded-[6px] text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFinish === fin
                      ? 'bg-[#0E2C68] text-white border-[#0E2C68]'
                      : 'bg-white text-[#1F1B16] border-[rgba(31,27,22,0.14)] hover:border-[#0E2C68]'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[rgba(31,27,22,0.09)] flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-[#5E554A]">Qty</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 h-10 px-2 border border-[rgba(31,27,22,0.16)] rounded-[8px] text-sm font-mono tabular-nums text-center"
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
