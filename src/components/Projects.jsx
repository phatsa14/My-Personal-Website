import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Barcode,
  Car,
  ChartNoAxesCombined,
  Github,
  UsersRound,
  WalletCards,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { projectCategories, projects } from '../data/projects.js';
import { useLocale } from '../i18n.jsx';

const projectIcons = {
  barcode: Barcode,
  chart: ChartNoAxesCombined,
  wallet: WalletCards,
  users: UsersRound,
  car: Car,
};

export default function Projects() {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('projects')} title={t('projectsTitle')}>
          Practical projects from web development, data tracking, automation, systems thinking, and academic
          learning.
        </SectionHeading>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? 'bg-signal text-white shadow-glow'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-signal hover:text-signal dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-mint dark:hover:text-mint'
              }`}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const Icon = projectIcons[project.imageType];
            return (
              <motion.article
                key={project.name}
                className="card flex flex-col overflow-hidden p-0 hover:-translate-y-1 hover:border-signal/45 dark:hover:border-mint/45"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex min-h-52 items-center justify-center bg-gradient-to-br from-slate-900 via-ocean to-signal p-8 text-white">
                  <div className="text-center">
                    <Icon size={56} className="mx-auto" aria-hidden="true" />
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
                      {project.category}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-ink dark:text-white">{project.name}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-bold text-ink dark:text-white">Problem</p>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink dark:text-white">Solution</p>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.solution}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 grid gap-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a className="button-secondary flex-1" href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Github size={17} />
                      GitHub
                    </a>
                    <a className="button-primary flex-1" href={project.demoUrl}>
                      Live Demo
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
