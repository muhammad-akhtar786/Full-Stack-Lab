import { useCallback, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ThemeContext } from './themeContext';

// 3. The provider owns the state and shares it with every component below it
function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  // Side effect: tell the browser which theme is active (CSS variables react to this attribute)
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  // useMemo keeps the SAME object between renders, so consumers re-render only when theme really changes
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default ThemeProvider;
