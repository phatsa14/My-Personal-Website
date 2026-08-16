import { Github, Instagram, Linkedin, Music2, Play } from 'lucide-react';
import { navItems, personalInfo, socialLinks } from '../data/site.js';
import { useLocale } from '../i18n.jsx';

const iconMap = {
  LinkedIn: Linkedin,
  GitHub: Github,
  YouTube: Play,
  TikTok: Music2,
  Instagram: Instagram,
};

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-night">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xl font-bold text-ink dark:text-white">{personalInfo.name}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{personalInfo.motto}</p>
          </div>
          <nav className="flex flex-wrap gap-3" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} className="text-sm text-slate-600 transition hover:text-signal dark:text-slate-300 dark:hover:text-mint" href={item.href}>
                {t(item.label.toLowerCase())}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.label];
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-signal hover:text-signal dark:border-white/10 dark:text-slate-300 dark:hover:border-mint dark:hover:text-mint"
                  aria-label={link.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
        <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">© 2026 Phatsa Phan. All rights reserved.</p>
      </div>
    </footer>
  );
}
