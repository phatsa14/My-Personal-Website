import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { personalInfo, quickFacts } from '../data/site.js';

export default function About() {
  return (
    <section id="about" className="section-band soft-band">
      <div className="container-page">
        <SectionHeading eyebrow="About Me" title="About Me">
          I&apos;m interested in how technology connects with real work: systems, data, business processes,
          logistics technology, automation, continuous learning, and personal development.
        </SectionHeading>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-300"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <p>
              I&apos;m building my career at the intersection of Information Technology, systems, data, and
              real-world operations. My experience has helped me see that good technology is not only about
              code. It is also about understanding people, processes, accuracy, communication, and the small
              details that make work smoother.
            </p>
            <p>
              I enjoy learning by building. Whether I am practicing web development, working with data,
              supporting WMS-related tasks, or improving a tracking process, I try to connect the technical
              side with practical business value.
            </p>
            <div className="rounded-lg border border-mint/30 bg-mint/10 p-5 text-ink dark:text-white">
              <p className="text-2xl font-bold">{personalInfo.motto}</p>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                This is the mindset behind my portfolio and the way I want to grow professionally.
              </p>
            </div>
          </motion.div>

          <motion.aside
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-ink dark:text-white">Quick Facts</h3>
            <div className="mt-5 grid gap-4">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-mint" size={18} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{fact.label}</p>
                    <p className="text-sm text-slate-800 dark:text-slate-100">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
