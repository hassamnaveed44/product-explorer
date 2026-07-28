'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

/**
 * GLOBAL CLIENT STATE — REACT CONTEXT FOR THEME
 * --------------------------------------------
 * State Management Decision:
 * 1. Why React Context? Light/Dark theme is a low-frequency, top-down UI preference. Context is the ideal
 *    built-in tool for simple global theme cascading without requiring heavy state libraries.
 * 2. Why Client Component? Theme requires DOM manipulation (toggling 'dark' class on <html>) and reading localStorage.
 * 3. Scope: Mounted inside layout.tsx to provide theme state to children without converting layout.tsx into a Client Component.
 */

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
