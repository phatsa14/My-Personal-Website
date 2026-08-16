import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { certificates, education } from '../data/education.js';
import { useLocale } from '../i18n.jsx';

export default function Education() {
  const { t } = useLocale();
  return (
    <section id="education" className="section-band soft-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('education')} title={t('educationTitle')}>
          Editable education and certificate information, structured so you can replace placeholders with
          exact university, date, status, and training details later.
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <motion.article
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-signal/10 text-signal dark:bg-mint/10 dark:text-mint">
                <GraduationCap size={24} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-ink dark:text-white">{education.degree}</h3>
                <p className="mt-2 font-semibold text-ocean dark:text-mint">{education.field}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {education.university} | {education.period} | {education.status}
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="font-bold text-ink dark:text-white">{t('majorProjects')}</h4>
                <ul className="mt-3 grid gap-2">
                  {education.majorProjects.map((project) => (
                    <li key={project} className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {project}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-ink dark:text-white">{t('relevantSkills')}</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.relevantSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mint/10 text-mint">
                <Award size={21} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-ink dark:text-white">{t('certificates')}</h3>
            </div>
            <div className="mt-5 grid gap-3">
              {certificates.map((certificate) => (
                <div
                  key={certificate}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  {certificate}
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
