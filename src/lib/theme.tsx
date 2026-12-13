import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { readStorage, writeStorage } from './storage';

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

// A mesma chave é lida pelo script inline do index.html, que evita o flash de tema no carregamento.
const THEME_STORAGE_KEY = 'wf_theme';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

function readCurrentTheme(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readCurrentTheme);

  const applyTheme = (next: ThemeMode) => {
    document.documentElement.classList.toggle('dark', next === 'dark');
    setTheme(next);
  };

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystemTheme = (event: MediaQueryListEvent) => {
      const visitorChoseTheme = readStorage(THEME_STORAGE_KEY) !== null;
      if (!visitorChoseTheme) applyTheme(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', followSystemTheme);
    return () => media.removeEventListener('change', followSystemTheme);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    writeStorage(THEME_STORAGE_KEY, next);
  };

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
