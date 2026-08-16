import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Instagram, Linkedin, Play, Music2 } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/site.js';
import { useLocale } from '../i18n.jsx';

const iconMap = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Instagram,
  YouTube: Play,
  TikTok: Music2,
};

export default function Hero() {
  const { t } = useLocale();
  return (
    <section id="home" className="hero-backdrop relative min-h-[720px] overflow-hidden pt-[4.625rem]">
      <div className="mesh-lines absolute inset-0 opacity-70" aria-hidden="true" />
      <motion.div
        className="absolute left-6 top-28 hidden h-28 w-28 rounded-lg border border-white/40 bg-white/20 backdrop-blur md:block"
        animate={{ y: [0, 14, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute bottom-24 right-8 hidden h-36 w-36 rounded-full border border-mint/30 bg-mint/10 md:block"
        animate={{ y: [0, -16, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <div className="container-page relative flex min-h-[calc(720px-4.625rem)] items-center py-10">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="eyebrow">Hi, I&apos;m {personalInfo.displayName} 👋</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
              {t('title')}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {t('summary')}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              I&apos;m building my career at the intersection of technology, systems, data, and real-world
              operations. I&apos;m still learning, but I build real things and keep improving through every
              project and experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a className="button-primary" href="#journey">
                {t('explore')}
                <ArrowDown size={18} />
              </a>
              <a className="button-secondary" href="#projects">
                {t('viewProjects')}
              </a>
              <a className="button-secondary" href={personalInfo.cvUrl} target="_blank" rel="noreferrer">
                <Download size={18} />
                {t('downloadCv')}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3" aria-label="Social links">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-signal hover:text-signal dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-mint dark:hover:text-mint"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-[460px]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="relative overflow-hidden rounded-lg border border-white/60 bg-white/55 p-2 shadow-glow backdrop-blur dark:border-white/10 dark:bg-white/5">
              <img
                src={personalInfo.profileImage}
                alt="Professional portrait of Phatsa Phan"
                className="aspect-[647/832] w-full rounded-lg object-contain"
                loading="eager"
              />
            </div>
            <div className="mx-5 mt-4 rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-[#0d1b2d]">
              <p className="text-sm font-semibold text-ink dark:text-white">{personalInfo.motto}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {t('summary')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
