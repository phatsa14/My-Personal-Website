import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/site.js';
import ThemeToggle from './ThemeToggle.jsx';
import { localeOptions, useLocale } from '../i18n.jsx';

const navTranslationKeys = { Home: 'home', About: 'about', Experience: 'experience', Skills: 'skills', Projects: 'projects', Education: 'education', Journey: 'journey', Goals: 'goals', Content: 'content', Contact: 'contact' };

export default function Navbar({ theme, onToggleTheme }) {
  const { locale, setLocale, t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-[#e6f8f8]/92 backdrop-blur-xl dark:border-white/10 dark:bg-night/82">
      <nav className="container-page flex h-[4.625rem] items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" onClick={handleNavigate}>
          <span className="h-12 w-12 overflow-hidden rounded-xl bg-[#5caee6] shadow-sm">
            <img
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} profile`}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-ink dark:text-white">{personalInfo.name}</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">IT & Systems</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const itemId = item.href.replace('#', '');
            const isActive = activeSection === itemId;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-100 text-signal dark:bg-white/10 dark:text-mint'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-signal dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-mint'
                }`}
              >
                {t(navTranslationKeys[item.label])}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="site-language">{t('language')}</label>
          <div className="relative hidden sm:block">
            <Languages className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
            <select id="site-language" value={locale} onChange={(event) => setLocale(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white py-0 pl-7 pr-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100">
              {localeOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
            </select>
          </div>
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-signal hover:text-signal dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-mint dark:hover:text-mint lg:hidden"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-night lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="container-page grid gap-1 py-4">
              <label className="mb-2 grid gap-1 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400" htmlFor="site-language-mobile">
                {t('language')}
                <select id="site-language-mobile" value={locale} onChange={(event) => setLocale(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100">
                  {localeOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
                </select>
              </label>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavigate}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  {t(navTranslationKeys[item.label])}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
