import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'limanex-theme-mode';

const LIGHT_THEME_COLOR = '#F7F6F2';
const DARK_THEME_COLOR = '#111317';

export function readInitialThemeMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') {
    return attr;
  }
  return 'light';
}

export function applyThemeModeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.dataset.theme = mode;
  document.documentElement.style.colorScheme = mode;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mode === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
  }
}

export function useThemeMode(): {
  mode: ThemeMode;
  setMode: (next: ThemeMode) => void;
  toggleMode: () => void;
} {
  const [mode, setModeState] = useState<ThemeMode>(() => readInitialThemeMode());

  useEffect(() => {
    applyThemeModeToDocument(mode);
  }, [mode]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
    applyThemeModeToDocument(next);
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'light' ? 'dark' : 'light');
  }, [mode, setMode]);

  return { mode, setMode, toggleMode };
}

/**
 * Inline head script string to prevent FOUC before React hydrates.
 * Synchronizes data-theme and meta[name="theme-color"] with localStorage.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var m=localStorage.getItem('${THEME_STORAGE_KEY}');if(m!=='dark'&&m!=='light'){m='light';}document.documentElement.dataset.theme=m;document.documentElement.style.colorScheme=m;var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute('content',m==='dark'?'${DARK_THEME_COLOR}':'${LIGHT_THEME_COLOR}');}}catch(e){}})();`;
