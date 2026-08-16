import { motion } from 'framer-motion';
import { BookOpen, BriefcaseBusiness, Code2, Flag, GraduationCap, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { useLocale } from '../i18n.jsx';

const journeyItems = [
  {
    title: 'University',
    description: 'Learning programming, systems, databases, and software development.',
    icon: BookOpen,
  },
  {
    title: 'Internship',
    description: 'Gaining real-world IT and system experience.',
    icon: Code2,
  },
  {
    title: 'Work Experience',
    description: 'Working in logistics while supporting IT systems, WMS, operations, and reporting.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Projects',
    description: 'Building practical tools and automation systems.',
    icon: Rocket,
  },
  {
    title: 'Graduation',
    description: "Completing my Bachelor's Degree.",
    icon: GraduationCap,
  },
  {
    title: 'Next Chapter',
    description: 'Growing toward IT, Systems, Data, and Business Analysis.',
    icon: Flag,
  },
];

export default function Journey() {
  const { t } = useLocale();
  return (
    <section id="journey" className="section-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('journey')} title={t('journeyTitle')} align="center">
          A simple view of how learning, work, systems, and projects connect into the next chapter.
        </SectionHeading>

        <div className="relative mt-14">
          <div className="absolute left-5 top-0 h-full w-px bg-slate-200 dark:bg-white/10 md:left-1/2" aria-hidden="true" />
          <div className="grid gap-8">
            {journeyItems.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 1;
              return (
                <motion.article
                  key={item.title}
                  className={`relative pl-14 md:w-1/2 md:pl-0 ${isRight ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                >
                  <span className={`absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-lg bg-signal text-white shadow-lg md:left-auto ${isRight ? 'md:-left-5' : 'md:-right-5'}`}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="card">
                    <h3 className="text-lg font-bold text-ink dark:text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
