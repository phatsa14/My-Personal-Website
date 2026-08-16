import { motion } from 'framer-motion';
import { Blocks, Code2, Database, GitBranch, LineChart, Settings2 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/skills.js';
import { useLocale } from '../i18n.jsx';

const icons = {
  Programming: Code2,
  'Frameworks & Tools': Blocks,
  Database,
  'Data & Business': LineChart,
  Systems: Settings2,
  Other: GitBranch,
};

export default function Skills() {
  const { t } = useLocale();
  return (
    <section id="skills" className="section-band soft-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('skills')} title={t('skillsTitle')}>
          Skill cards show areas I am learning and using. I avoid fake percentage bars because growth is more
          honest when it is shown through projects and real work.
        </SectionHeading>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.category];
            return (
              <motion.article
                key={group.category}
                className="card hover:-translate-y-1 hover:border-signal/45 dark:hover:border-mint/45"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal/10 text-signal dark:bg-mint/10 dark:text-mint">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-ink dark:text-white">{group.category}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
