import { motion } from 'framer-motion';
import { personalInfo } from '../data/site.js';

export default function BrandStatement() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white dark:bg-black">
      <div className="mesh-lines absolute inset-0 opacity-20" aria-hidden="true" />
      <motion.div
        className="container-page relative text-center"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Personal Philosophy</p>
        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">{personalInfo.motto}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
          I believe growth comes from continuously learning, building real things, and learning from every
          experience.
        </p>
      </motion.div>
    </section>
  );
}
