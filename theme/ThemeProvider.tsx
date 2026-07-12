import React, { createContext, useContext, useMemo } from 'react';

import { theme, type Theme } from './index';

const ThemeContext = createContext<Theme>(theme);

/**
 * Wraps the app so screens/components can call `useTheme()` instead of
 * importing the static `theme` object. This is the seam a future dark-mode
 * or per-user theming feature would hook into without touching call sites.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo(() => theme, []);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
