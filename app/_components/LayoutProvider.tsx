'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type SectionId = 'hero' | 'featured' | 'chooseUs';

interface LayoutContextType {
  order: SectionId[];
  moveUp: (id: SectionId) => void;
  moveDown: (id: SectionId) => void;
}

const DEFAULT_ORDER: SectionId[] = ['hero', 'featured', 'chooseUs'];

const LayoutContext = createContext<LayoutContextType>({
  order: DEFAULT_ORDER,
  moveUp: () => {},
  moveDown: () => {},
});

export const useLayout = () => useContext(LayoutContext);

export const SECTION_LABELS: Record<SectionId, string> = {
  hero: 'Hero Section',
  featured: 'Featured Products',
  chooseUs: 'Why Choose Us',
};

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState<SectionId[]>(DEFAULT_ORDER);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('layout-order');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as SectionId[];
        if (Array.isArray(parsed) && parsed.length === DEFAULT_ORDER.length) {
          setOrder(parsed);
        }
      } catch {}
    }
  }, []);

  const saveOrder = (newOrder: SectionId[]) => {
    setOrder(newOrder);
    localStorage.setItem('layout-order', JSON.stringify(newOrder));
  };

  const moveUp = (id: SectionId) => {
    const idx = order.indexOf(id);
    if (idx <= 0) return;
    const newOrder = [...order];
    [newOrder[idx - 1], newOrder[idx]] = [newOrder[idx], newOrder[idx - 1]];
    saveOrder(newOrder);
  };

  const moveDown = (id: SectionId) => {
    const idx = order.indexOf(id);
    if (idx < 0 || idx >= order.length - 1) return;
    const newOrder = [...order];
    [newOrder[idx], newOrder[idx + 1]] = [newOrder[idx + 1], newOrder[idx]];
    saveOrder(newOrder);
  };

  return (
    <LayoutContext.Provider value={{ order: mounted ? order : DEFAULT_ORDER, moveUp, moveDown }}>
      {children}
    </LayoutContext.Provider>
  );
}
