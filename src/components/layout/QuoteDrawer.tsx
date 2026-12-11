import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, MessageCircle, Mail, ClipboardList } from 'lucide-react';
import { useQuote } from '../../context/QuoteContext';
import { COMPANY } from '../../data/company';

export const QuoteDrawer: React.FC = () => {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, clearItems, totalUnits } =
    useQuote();

  if (!isDrawerOpen) return null;

  const formattedText = items
    .map(
      (item, idx) =>
        `${idx + 1}. [${item.product.sku}] ${item.product.name} — Qty: ${item.quantity} | Finish: ${item.selectedFinish}${
          item.customNote ? ` (${item.customNote})` : ''
        }`
    )
    .join('\n');

  const whatsappUrl = `https://wa.me/${COMPANY.contacts[0].whatsappRaw}?text=${encodeURIComponent(
    `Hello Venkatadri Industries,\nPlease share a quotation for the following furniture requirement:\n\n${formattedText}`
  )}`;

  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Bulk Furniture Quotation Request (${items.length} SKUs / ${totalUnits} Units)`
  )}&body=${encodeURIComponent(
    `Dear M/s. Venkatadri Industries Team,\n\nPlease provide your quotation and delivery timeline for:\n\n${formattedText}\n\nCompany / Institution Name:\nContact Number:\nDelivery Location:`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[rgba(31,27,22,0.09)] flex items-center justify-between bg-[#F7F4EE]">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-[#0E2C68]" strokeWidth={1.5} />
            <div>
              <p className="text-base font-medium text-[#1F1B16]">BOQ Quote List</p>
              <p className="text-xs text-[#5E554A] tabular-nums">
                {items.length} Model(s) • {totalUnits} Units
              </p>
            </div>
          </div>
          <button
            onClick={closeDrawer}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[8px] hover:bg-white text-[#5E554A] cursor-pointer"
            aria-label="Close Quote Drawer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4">
              <ClipboardList className="w-10 h-10 text-[#7B7266] mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-base font-medium text-[#1F1B16]">Your Quote List is empty</p>
              <p className="text-sm text-[#5E554A] mt-1.5">
                Add student benches, steel almirahs, racks, or hospital cots to build an instant quotation request.
              </p>
              <Link
                to="/products"
                onClick={closeDrawer}
                className="mt-5 h-10 px-5 text-sm btn-navy"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.sku}-${item.selectedFinish}`}
                className="flex gap-3.5 p-3.5 rounded-[12px] border border-[rgba(31,27,22,0.09)] bg-white"
              >
                <img
                  src={item.product.image}
                  alt={`${item.product.sku} ${item.product.name}`}
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 object-contain rounded-[8px] border border-[rgba(31,27,22,0.08)] bg-white p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs text-[#0E2C68]">{item.product.sku}</span>
                    <button
                      onClick={() => removeItem(item.product.sku)}
                      className="text-[#7B7266] hover:text-[#C93B32] cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={closeDrawer}
                    className="text-sm font-medium text-[#1F1B16] hover:text-[#0E2C68] line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-[#5E554A] mt-0.5">{item.selectedFinish}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[rgba(31,27,22,0.16)] rounded-[8px]">
                      <button
                        onClick={() => updateQuantity(item.product.sku, item.quantity - 1)}
                        className="p-1.5 hover:bg-[#F7F4EE] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.product.sku, Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-12 text-center text-xs font-mono tabular-nums outline-none"
                      />
                      <button
                        onClick={() => updateQuantity(item.product.sku, item.quantity + 1)}
                        className="p-1.5 hover:bg-[#F7F4EE] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                    <span className="text-xs text-[#7B7266]">Units</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full h-11 px-4 rounded-[8px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Send via WhatsApp</span>
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a href={mailtoUrl} className="h-10 px-3 text-xs btn-navy">
                <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                <span>Email RFQ</span>
              </a>
              <Link to="/contact" onClick={closeDrawer} className="h-10 px-3 text-xs btn-primary">
                <span>Submit Quote</span>
              </Link>
            </div>
            <button
              onClick={clearItems}
              className="w-full text-center text-xs text-[#5E554A] hover:text-[#C93B32] pt-1 cursor-pointer"
            >
              Clear quote list
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
