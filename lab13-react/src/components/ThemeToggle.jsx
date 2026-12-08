import { useTheme } from '../context/themeContext';
import Button from './ui/Button';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme(); // read from the context: no props needed
  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </Button>
  );
}

export default ThemeToggle;
