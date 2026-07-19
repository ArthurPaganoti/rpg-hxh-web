import { useTheme } from '../lib/theme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-lg backdrop-blur transition-all hover:scale-110 hover:border-nen-400 dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-nen-400"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}