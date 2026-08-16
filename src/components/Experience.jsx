import { motion } from 'framer-motion';
import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { experiences } from '../data/experience.js';
import { useLocale } from '../i18n.jsx';

export default function Experience() {
  const { t } = useLocale();
  return (
    <section id="experience" className="section-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('experience')} title={t('experienceTitle')}>
          A practical timeline of system support, WMS operations, logistics processes, reporting, and
          hands-on project learning.
        </SectionHeading>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-slate-200 dark:bg-white/10 md:block" />
          <div className="grid gap-8">
            {experiences.map((item, index) => (
              <motion.article
                key={item.role}
                className="relative md:pl-12"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span className="absolute left-0 top-6 hidden h-8 w-8 items-center justify-center rounded-full bg-signal text-white shadow-lg md:flex">
                  <BriefcaseBusiness size={16} aria-hidden="true" />
                </span>
                <div className="card hover:-translate-y-1 hover:border-signal/45 dark:hover:border-mint/45">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-ink dark:text-white">{item.role}</h3>
                      <p className="mt-2 text-base font-semibold text-ocean dark:text-mint">{item.company}</p>
                    </div>
                    <div className="grid gap-2 text-sm text-slate-500 dark:text-slate-400 sm:grid-cols-2 lg:grid-cols-1">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={16} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={16} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">{item.summary}</p>
                  <ul className="mt-5 grid gap-3">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
