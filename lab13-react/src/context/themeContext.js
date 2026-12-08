import { createContext, useContext } from 'react';

// 1. Create the context. null = "no provider above"
export const ThemeContext = createContext(null);

// 2. A custom hook for consumers: shorter to use, and gives a clear error if the provider is missing
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return context;
}
