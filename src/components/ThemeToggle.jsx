import { Moon, Sun } from 'lucide-react';
import { useLocale } from '../i18n.jsx';

export default function ThemeToggle({ theme, onToggleTheme }) {
  const { t } = useLocale();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-signal hover:text-signal dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-mint dark:hover:text-mint"
      aria-label={isDark ? t('lightMode') : t('darkMode')}
      title={isDark ? t('lightMode') : t('darkMode')}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
