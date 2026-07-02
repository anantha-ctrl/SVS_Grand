import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../lib/theme';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-mist transition-all duration-300 hover:border-gold/60 hover:text-gold ${className}`}
    >
      {isDark ? <FiSun className="text-base" /> : <FiMoon className="text-base" />}
    </button>
  );
}
