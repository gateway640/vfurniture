import React, { createContext, useContext, useEffect, useState } from 'react';
import { ProductItem } from '../data/products';

export interface QuoteItem {
  product: ProductItem;
  quantity: number;
  selectedFinish: string;
  customNote?: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: ProductItem, quantity?: number, finish?: string, customNote?: string) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
  clearItems: () => void;
  totalUnits: number;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const STORAGE_KEY = 'vfurniture_quote_basket_v1';

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<QuoteItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const addItem = (
    product: ProductItem,
    quantity = 1,
    finish?: string,
    customNote?: string
  ) => {
    const chosenFinish = finish || product.finishOptions[0] || 'Standard Powder Coat';
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.sku === product.sku && i.selectedFinish === chosenFinish
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
          customNote: customNote || next[idx].customNote,
        };
        return next;
      }
      return [...prev, { product, quantity, selectedFinish: chosenFinish, customNote }];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (sku: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(sku);
      return;
    }
    setItems((prev) => prev.map((i) => (i.product.sku === sku ? { ...i, quantity } : i)));
  };

  const removeItem = (sku: string) => {
    setItems((prev) => prev.filter((i) => i.product.sku !== sku));
  };

  const clearItems = () => setItems([]);

  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <QuoteContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearItems,
        totalUnits,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = () => {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider');
  return ctx;
};
