'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type FontOption = 'font-sans' | 'font-serif' | 'font-mono';

interface FontContextType {
  font: FontOption;
  setFont: (font: FontOption) => void;
}

const FontContext = createContext<FontContextType>({
  font: 'font-sans',
  setFont: () => {},
});

export const useFont = () => useContext(FontContext);

export function FontProvider({ children }: { children: React.ReactNode }) {
  const [font, setFontState] = useState<FontOption>('font-sans');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('user-font') as FontOption;
    if (saved) {
      setFontState(saved);
    }
  }, []);

  const setFont = (newFont: FontOption) => {
    setFontState(newFont);
    localStorage.setItem('user-font', newFont);
  };

  return (
    <FontContext.Provider value={{ font, setFont }}>
      <div className={mounted ? font : 'font-sans'}>
        {children}
      </div>
    </FontContext.Provider>
  );
}
