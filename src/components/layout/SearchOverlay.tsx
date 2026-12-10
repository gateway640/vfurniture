import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_TERMS = [
  'VEF 001',
  'Steel Almirah',
  '316 Grade SS',
  'Bunk Bed',
  'Compactor',
  'Hospital Bed',
  'Work Station',
  'Lab Table',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        (p.modelAlias && p.modelAlias.toLowerCase().includes(q)) ||
        p.materialGrade.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.dimensions.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center pt-14 px-4">
      <div className="bg-white w-full max-w-4xl rounded-[16px] shadow-[0_24px_48px_rgba(31,27,22,0.16)] overflow-hidden border border-[rgba(31,27,22,0.12)]">
        <div className="p-4 sm:p-5 border-b border-[rgba(31,27,22,0.09)] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#5E554A] shrink-0" strokeWidth={1.5} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SKUs, gauges, or dimensions"
            className="w-full text-base outline-none text-[#1F1B16] placeholder:text-[#7B7266]"
          />
          <button
            onClick={onClose}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[8px] hover:bg-[#EFE9DF] text-[#5E554A] cursor-pointer"
            aria-label="Close Search"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#F7F4EE] border-b border-[rgba(31,27,22,0.09)] flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#7B7266] mr-1">Common specs:</span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 rounded-[6px] bg-white border border-[rgba(31,27,22,0.12)] text-xs font-medium text-[#1F1B16] hover:border-[#0E2C68] cursor-pointer whitespace-nowrap"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {results.map((prod) => (
            <Link
              key={prod.sku}
              to={`/product/${prod.slug}`}
              onClick={onClose}
              className="flex items-center gap-3.5 p-3 rounded-[12px] border border-[rgba(31,27,22,0.09)] hover:border-[#0E2C68] hover:bg-[#F7F4EE] transition-colors group"
            >
              <img
                src={prod.image}
                alt={prod.name}
                className="w-16 h-16 rounded-[8px] object-contain bg-white border border-[rgba(31,27,22,0.08)] p-1 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#0E2C68] font-medium">{prod.sku}</span>
                  <span className="text-xs text-[#7B7266] truncate">{prod.categoryLabel}</span>
                </div>
                <p className="text-sm font-medium text-[#1F1B16] truncate group-hover:text-[#0E2C68]">
                  {prod.name}
                </p>
                <p className="text-xs text-[#5E554A] truncate">{prod.dimensions}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7B7266] group-hover:text-[#0E2C68] shrink-0" strokeWidth={1.5} />
            </Link>
          ))}
          {results.length === 0 && (
            <div className="col-span-full py-10 text-center text-sm text-[#5E554A]">
              No matching model found. Try searching by gauge (16G, 20G), SS 316, or browse the catalog.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
