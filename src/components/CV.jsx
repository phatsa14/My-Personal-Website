import { BriefcaseBusiness, Download, GraduationCap, Mail, Printer, UserRound } from 'lucide-react';
import { education, certificates } from '../data/education.js';
import { experiences } from '../data/experience.js';
import { projects } from '../data/projects.js';
import { personalInfo, quickFacts, socialLinks } from '../data/site.js';
import { skillGroups } from '../data/skills.js';
import { useLocale } from '../i18n.jsx';

const timelineIcons = {
  profile: UserRound,
  experience: BriefcaseBusiness,
  education: GraduationCap,
};

function cleanUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function SidebarSection({ title, children }) {
  return (
    <section className="cv-sidebar-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function TimelineSection({ id, title, children }) {
  const Icon = timelineIcons[id];

  return (
    <section className="cv-timeline-section">
      <div className="cv-timeline-icon" aria-hidden="true">
        <Icon size={16} />
      </div>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function CV() {
  const featuredProjects = projects.slice(0, 3);
  const { t } = useLocale();

  return (
    <main className="cv-page">
      <div className="cv-actions" aria-label="CV actions">
        <a className="cv-action-button secondary" href="./">
          {t('backToWebsite')}
        </a>
        <button className="cv-action-button" type="button" onClick={() => window.print()}>
          <Printer size={17} />
          {t('savePdf')}
        </button>
        <button className="cv-action-button" type="button" onClick={() => window.print()}>
          <Download size={17} />
          {t('downloadCv')}
        </button>
      </div>

      <article className="cv-sheet">
        <header className="cv-header">
          <div className="cv-photo-wrap">
            <img src={personalInfo.profileImage} alt={`${personalInfo.name} profile`} />
          </div>
          <div className="cv-header-copy">
            <h1>{quickFacts.find((fact) => fact.label === 'Name')?.value || personalInfo.name}</h1>
            <p>{personalInfo.title}</p>
            <span className="cv-brand-statement">{personalInfo.motto} {personalInfo.summary}</span>
          </div>
        </header>

        <div className="cv-body">
          <aside className="cv-sidebar">
            <SidebarSection title={t('contact')}>
              <ul className="cv-contact-list">
                <li>
                  <Mail size={13} />
                  <span>{personalInfo.email}</span>
                </li>
                {socialLinks.filter((link) => link.label === 'LinkedIn').map((link) => (
                  <li key={link.label}>
                    <span className="cv-contact-dot" aria-hidden="true" />
                    <span>{link.label}: {cleanUrl(link.url)}</span>
                  </li>
                ))}
              </ul>
            </SidebarSection>

            <SidebarSection title={t('skillsLabel')}>
              <ul className="cv-bullet-list">
                {skillGroups.flatMap((group) => group.skills.slice(0, 4)).slice(0, 18).map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </SidebarSection>

            <SidebarSection title={t('languages')}>
              <ul className="cv-bullet-list">
                <li>Khmer</li>
                <li>English</li>
              </ul>
            </SidebarSection>

            <SidebarSection title={t('computer')}>
              <ul className="cv-bullet-list">
                {skillGroups
                  .filter((group) => ['Programming', 'Frameworks & Tools', 'Database', 'Other'].includes(group.category))
                  .map((group) => (
                    <li key={group.category}>
                      <strong>{group.category}:</strong> {group.skills.join(', ')}
                    </li>
                  ))}
              </ul>
            </SidebarSection>

            <SidebarSection title={t('certificates')}>
              <ul className="cv-bullet-list">
                {certificates.map((certificate) => (
                  <li key={certificate}>{certificate}</li>
                ))}
              </ul>
            </SidebarSection>
          </aside>

          <div className="cv-content">
            <TimelineSection id="profile" title={t('profile')}>
              <p className="cv-profile-copy">
                <strong>{personalInfo.motto}</strong> {personalInfo.summary}
              </p>
              <p className="cv-profile-copy">
                I am building my career at the intersection of Information Technology, systems, data, and
                real-world operations. I enjoy learning by building practical tools, improving tracking
                processes, and connecting technical work with business value.
              </p>
            </TimelineSection>

            <TimelineSection id="experience" title={t('workExperience')}>
              <div className="cv-entry-list">
                {experiences.map((experience) => (
                  <article className="cv-entry" key={`${experience.company}-${experience.role}`}>
                    <div className="cv-entry-heading">
                      <div>
                        <h3>{experience.company}</h3>
                        <p>{experience.role}</p>
                      </div>
                      <span>{experience.period}</span>
                    </div>
                    <p className="cv-entry-summary">{experience.summary}</p>
                    <ul>
                      {experience.responsibilities.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </TimelineSection>

            <TimelineSection id="education" title={t('education')}>
              <article className="cv-entry">
                <div className="cv-entry-heading">
                  <div>
                    <h3>{education.field}</h3>
                    <p>{education.university}</p>
                  </div>
                  <span>{education.period}</span>
                </div>
                <p className="cv-entry-summary">
                  {education.degree} - {education.status}
                </p>
                <ul>
                  {education.relevantSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </TimelineSection>

            <TimelineSection id="experience" title={t('projects')}>
              <div className="cv-project-grid">
                {featuredProjects.map((project) => (
                  <article className="cv-project" key={project.name}>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <span>{project.technologies.join(' / ')}</span>
                  </article>
                ))}
              </div>
            </TimelineSection>
          </div>
        </div>
      </article>
    </main>
  );
}
