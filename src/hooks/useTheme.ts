import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

// Must stay in sync with the pre-paint script in index.html.
const THEME_STORAGE_KEY = 'theme';

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

// The theme lives on <html data-theme="...">, set before first paint by the
// script in index.html (stored choice, else the system preference). This
// hook reads it from there rather than keeping its own copy, so the
// prerendered HTML (always 'light') hydrates cleanly and every toggle
// instance agrees.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const readTheme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  listeners.forEach((listener) => listener());
}

// Defaults to the system preference; an explicit toggle is persisted and
// wins on return visits.
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light' as Theme);

  // Follow live system changes until the user has made an explicit choice.
  useEffect(() => {
    const query = systemQuery();
    const onChange = (event: MediaQueryListEvent) => {
      if (!readStoredTheme()) applyTheme(event.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode etc.) — theme still applies for this visit.
    }
    applyTheme(next);
  }, []);

  return { theme, toggleTheme };
}
