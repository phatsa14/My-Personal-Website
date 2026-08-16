import { motion } from 'framer-motion';
import { Route } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { goals } from '../data/goals.js';
import { useLocale } from '../i18n.jsx';

export default function Goals() {
  const { t } = useLocale();
  return (
    <section id="goals" className="section-band soft-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('goals')} title={t('goalsTitle')}>
          A future roadmap, not a guarantee. These are directions I want to grow toward through learning,
          practice, and real professional experience.
        </SectionHeading>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {goals.map((goal, index) => (
            <motion.article
              key={goal.year}
              className="card relative overflow-hidden hover:-translate-y-1 hover:border-signal/45 dark:hover:border-mint/45"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-signal/10 dark:bg-mint/10" aria-hidden="true" />
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal text-white">
                <Route size={20} aria-hidden="true" />
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-ocean dark:text-mint">{goal.year}</p>
              <h3 className="mt-3 text-xl font-bold text-ink dark:text-white">{goal.title}</h3>
              <ul className="mt-5 grid gap-3">
                {goal.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
