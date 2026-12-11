import { useTheme } from '../../lib/theme';
import { Moon, Sun } from './Icons';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!dark}
      className={`relative grid place-items-center w-11 h-11 border border-[var(--line-2)] text-[var(--fg)] hover:border-[var(--brand-text)] transition-colors overflow-hidden ${className}`}
    >
      <span className="relative w-5 h-5">
        <Sun className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${dark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
        <Moon className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${dark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} />
      </span>
    </button>
  );
}
