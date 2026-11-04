import Link from 'next/link';
import {
  ArrowRight, Award, Bot, Brain, ChartColumn, Cloud, Code, Database, FileText, GitBranch, Globe,
  MessageCircle, RefreshCw, Rocket, ScanSearch, Timer, Users, Wrench, Zap,
} from 'lucide-react';
import { about } from '@/data/about';
import styles from './about.module.css';

export const metadata = {
  title: 'About',
  description:
    'About Achraf Boudabous: software engineer specializing in AI, automation, and full-stack development. Experience, education, skills, and certifications.',
  alternates: { canonical: '/about' },
};

const ICONS = {
  bot: Bot, zap: Zap, code: Code, globe: Globe, cloud: Cloud, database: Database, git: GitBranch,
  chart: ChartColumn, wrench: Wrench, message: MessageCircle, brain: Brain, timer: Timer, file: FileText,
  users: Users, search: ScanSearch, refresh: RefreshCw, rocket: Rocket,
};

const Icon = ({ name, size = 18 }) => {
  const C = ICONS[name] || Code;
  return <C size={size} aria-hidden />;
};

const SECTIONS = [
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['skills', 'Skills'],
  ['certifications', 'Certifications'],
  ['languages', 'Languages'],
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About me</span>
          <h1 className="page-title">{about.hero.title}</h1>
          <p className="page-lead">{about.hero.subtitle}</p>
          <nav aria-label="On this page" className={styles.toc}>
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={styles.tocLink}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Bio */}
      <section className="section" aria-labelledby="bio">
        <div className={`container ${styles.split}`}>
          <div className="section-head">
            <span className="eyebrow">Bio</span>
            <h2 id="bio" className="section-title">Who I am</h2>
          </div>
          <div className={styles.prose}>
            {about.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section section-alt" aria-labelledby="experience">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Career</span>
            <h2 id="experience" className="section-title">Experience</h2>
          </div>
          <ol className={styles.timeline} role="list">
            {about.experience.map((item, idx) => (
              <li className={styles.timelineItem} key={`${item.role}-${idx}`}>
                <div className={`card ${styles.timelineCard}`}>
                  <div className={styles.timelineHeader}>
                    <h3 className={styles.timelineTitle}>{item.role}</h3>
                    <span className={styles.period}>{item.period}</span>
                  </div>
                  <p className={styles.org}>
                    {item.institution}
                    <span className={styles.location}> · {item.location}</span>
                  </p>
                  <ul className={styles.bullets}>
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Education */}
      <section className="section" aria-labelledby="education">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Studies</span>
            <h2 id="education" className="section-title">Education</h2>
          </div>
          <ol className={styles.timeline} role="list">
            {about.education.map((edu, idx) => (
              <li className={styles.timelineItem} key={`${edu.degree}-${idx}`}>
                <div className={`card ${styles.timelineCard}`}>
                  <div className={styles.timelineHeader}>
                    <h3 className={styles.timelineTitle}>{edu.degree}</h3>
                    <span className={styles.period}>{edu.period}</span>
                  </div>
                  <p className={styles.org}>{edu.institution}</p>
                  <p className={styles.eduDesc}>{edu.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technical skills */}
      <section className="section section-alt" aria-labelledby="skills">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Toolbox</span>
            <h2 id="skills" className="section-title">Technical skills</h2>
          </div>
          <div className={styles.skillsGrid}>
            {about.skills.map((group) => (
              <div className={`card ${styles.skillCard}`} key={group.category}>
                <h3 className={styles.skillTitle}>
                  <span className={styles.iconBox}>
                    <Icon name={group.icon} />
                  </span>
                  {group.category}
                </h3>
                <ul className="chip-list" role="list">
                  {group.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className={styles.subhead}>Soft skills</h3>
          <ul className={styles.softGrid} role="list">
            {about.softSkills.map((s) => (
              <li className={styles.softSkill} key={s.label}>
                <span className={styles.iconBox}>
                  <Icon name={s.icon} />
                </span>
                {s.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certifications */}
      <section className="section" aria-labelledby="certifications">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Credentials</span>
            <h2 id="certifications" className="section-title">Certifications</h2>
          </div>
          <ul className={styles.certGrid} role="list">
            {about.certifications.map((c) => (
              <li className={styles.cert} key={c}>
                <Award size={18} className={styles.certIcon} aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Languages */}
      <section className="section section-alt" aria-labelledby="languages">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Communication</span>
            <h2 id="languages" className="section-title">Languages</h2>
          </div>
          <dl className={styles.langGrid}>
            {about.languages.map((l) => (
              <div className={`card ${styles.lang}`} key={l.name}>
                <dt className={styles.langName}>{l.name}</dt>
                <dd className={styles.langLevel}>{l.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Interests */}
      <section className="section" aria-labelledby="interests">
        <div className={`container ${styles.split}`}>
          <div className="section-head">
            <span className="eyebrow">Personal</span>
            <h2 id="interests" className="section-title">Beyond the code</h2>
          </div>
          <div className={styles.prose}>
            <p>{about.interestsParagraph}</p>
            <Link href="/contact" className="btn btn-primary">
              Let&apos;s talk
              <ArrowRight size={18} className="arrow" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
