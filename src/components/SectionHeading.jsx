import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, children, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {children ? <p className="section-copy">{children}</p> : null}
    </motion.div>
  );
}
