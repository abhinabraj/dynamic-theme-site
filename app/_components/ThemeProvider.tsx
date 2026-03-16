'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'green' | 'blue' | 'purple' | 'rose' | 'amber';

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'green',
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const THEME_OPTIONS: { value: ThemeId; label: string; swatch: string }[] = [
  { value: 'green', label: 'Forest', swatch: '#15803d' },
  { value: 'blue', label: 'Ocean', swatch: '#1d4ed8' },
  { value: 'purple', label: 'Amethyst', swatch: '#7e22ce' },
  { value: 'rose', label: 'Rose', swatch: '#be123c' },
  { value: 'amber', label: 'Amber', swatch: '#b45309' },
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>('green');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('color-theme') as ThemeId;
    if (saved && THEME_OPTIONS.some((t) => t.value === saved)) {
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme, mounted]);

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    localStorage.setItem('color-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
