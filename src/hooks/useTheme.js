import { useCallback, useEffect, useRef, useState } from 'react';

const THEME_STORAGE_KEY = 'sohail-portfolio-theme';
const VALID_THEMES = new Set(['light', 'dark']);

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return VALID_THEMES.has(savedTheme) ? savedTheme : null;
  } catch {
    return null;
  }
}

function readSystemTheme() {
  try {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

function getInitialTheme() {
  return readSavedTheme() ?? readSystemTheme();
}

export function useTheme() {
  const [theme, setThemeState] = useState(getInitialTheme);
  const hasExplicitPreference = useRef(readSavedTheme() !== null);

  const setTheme = useCallback((nextTheme) => {
    if (!VALID_THEMES.has(nextTheme)) {
      return;
    }

    hasExplicitPreference.current = true;
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    if (hasExplicitPreference.current) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Keep the in-memory theme when storage is unavailable.
      }
    }
  }, [theme]);

  useEffect(() => {
    if (hasExplicitPreference.current || !window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const syncSystemTheme = (event) => {
      setThemeState(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener?.('change', syncSystemTheme);
    return () => mediaQuery.removeEventListener?.('change', syncSystemTheme);
  }, []);

  return { theme, setTheme, toggleTheme };
}
