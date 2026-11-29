import type { Theme } from '../domain/model';

const STORAGE_KEY = 'st:theme';

/** The settings hold the theme; localStorage mirrors it so index.html can apply it before first paint. */
export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', theme);
  try {
    if (theme === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode or blocked storage: the scheme still applies for this session.
  }
}
