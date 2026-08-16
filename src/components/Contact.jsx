import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail, Music2, Play, Send } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { personalInfo, socialLinks } from '../data/site.js';
import { useLocale } from '../i18n.jsx';

const contactIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Instagram,
  YouTube: Play,
  TikTok: Music2,
};

export default function Contact() {
  const { t } = useLocale();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Later: replace this with fetch('/api/contact') or an email service such as EmailJS/Formspree.
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="section-band soft-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('contact')} title={t('contactTitle')}>
          Open to conversations about IT, systems, data, logistics technology, learning, projects, and career
          growth.
        </SectionHeading>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.aside
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h3 className="text-xl font-bold text-ink dark:text-white">{t('contactInfo')}</h3>
            <a className="mt-5 flex items-center gap-3 rounded-lg border border-slate-200 p-4 text-slate-700 transition hover:border-signal hover:text-signal dark:border-white/10 dark:text-slate-200 dark:hover:border-mint dark:hover:text-mint" href={`mailto:${personalInfo.email}`}>
              <Mail size={20} />
              {personalInfo.email}
            </a>

            <div className="mt-5 grid gap-3">
              {socialLinks.map((link) => {
                const Icon = contactIcons[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-slate-700 transition hover:border-signal hover:text-signal dark:border-white/10 dark:text-slate-200 dark:hover:border-mint dark:hover:text-mint"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={20} />
                      {link.label}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                );
              })}
            </div>
          </motion.aside>

          <motion.form
            className="card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-ink dark:text-white">
                {t('name')}
                <input className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white" name="name" type="text" required />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink dark:text-white">
                Email
                <input className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white" name="email" type="email" required />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-ink dark:text-white">
              {t('subject')}
              <input className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white" name="subject" type="text" required />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-ink dark:text-white">
              {t('message')}
              <textarea className="min-h-36 rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white" name="message" required />
            </label>
            <button className="button-primary mt-6 w-full sm:w-auto" type="submit">
              <Send size={18} />
              {t('send')}
            </button>
            {submitted ? (
              <p className="mt-4 rounded-lg bg-mint/10 p-4 text-sm text-slate-700 dark:text-slate-200">
                Message captured on the front end. Connect an API or email service when you are ready.
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
