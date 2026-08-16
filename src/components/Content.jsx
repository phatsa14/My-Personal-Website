import { motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Music2, Play } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { socialLinks } from '../data/site.js';
import { useLocale } from '../i18n.jsx';

const contentChannels = [
  {
    name: 'YouTube',
    icon: Play,
    description: 'Technology, career, learning, lifestyle, and personal growth content.',
  },
  {
    name: 'TikTok',
    icon: Music2,
    description: 'Short-form personal growth and lifestyle content.',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    description: 'Professional career journey and networking.',
  },
];

function getUrl(name) {
  return socialLinks.find((link) => link.label === name)?.url ?? '#';
}

export default function Content() {
  const { t } = useLocale();
  return (
    <section id="content" className="section-band">
      <div className="container-page">
        <SectionHeading eyebrow={t('content')} title={t('contentTitle')}>
          My online presence is part of the brand too: learning in public, sharing progress, and connecting
          with people who care about growth.
        </SectionHeading>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {contentChannels.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <motion.article
                key={channel.name}
                className="card hover:-translate-y-1 hover:border-signal/45 dark:hover:border-mint/45"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-signal/10 text-signal dark:bg-mint/10 dark:text-mint">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">{channel.name}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{channel.description}</p>
                <a className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-signal dark:text-mint" href={getUrl(channel.name)} target="_blank" rel="noreferrer">
                  Visit {channel.name}
                  <ArrowUpRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
