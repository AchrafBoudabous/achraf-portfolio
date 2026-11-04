'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Package } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { projectPeriod } from '@/app/lib/formatDate';
import styles from '../styles/ProjectCard.module.css';

const MAX_TECH = 6;
const LONG_DESCRIPTION = 240;

export const badgeVariant = (badge = '') => {
  const b = badge.toLowerCase();
  if (b.includes('thesis')) return 'thesis';
  if (b.includes('work')) return 'work';
  return 'personal';
};

const BADGE_LABEL = {
  'Masters Thesis': "Master's Thesis",
  'Personal Project': 'Personal',
  'Work Project': 'Work',
};

export default function ProjectCard({ project, headingLevel = 'h3' }) {
  const [expanded, setExpanded] = useState(false);
  const [allTech, setAllTech] = useState(false);
  const descId = useId();
  const Heading = headingLevel;

  const isLong = project.description.length > LONG_DESCRIPTION;
  const tech = allTech ? project.technologies : project.technologies.slice(0, MAX_TECH);
  const hiddenTech = project.technologies.length - MAX_TECH;
  const showInstitution = project.institution && !['Personal Project', 'Work Project'].includes(project.institution);
  const demoIsPackage = project.demoLabel === 'PyPI';

  return (
    <article className={`card card-hover ${styles.card}`}>
      <div className={styles.top}>
        <span className={`${styles.badge} ${styles[badgeVariant(project.badge)]}`}>
          {BADGE_LABEL[project.badge] || project.badge}
        </span>
        <span className={styles.date}>{projectPeriod(project)}</span>
      </div>

      <div className={styles.head}>
        <Heading className={styles.title}>{project.title}</Heading>
        {(showInstitution || project.status) && (
          <p className={styles.meta}>
            {showInstitution && <span>{project.institution}</span>}
            {project.status && (
              <span className={styles.status}>
                <span className={styles.statusDot} aria-hidden />
                {project.status}
              </span>
            )}
          </p>
        )}
      </div>

      <div className={styles.body}>
        <p id={descId} className={`${styles.description} ${isLong && !expanded ? styles.clamped : ''}`}>
          {project.description}
        </p>
        {isLong && (
          <button
            type="button"
            className={styles.moreBtn}
            aria-expanded={expanded}
            aria-controls={descId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <ul className="chip-list" aria-label="Technologies">
        {tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
        {hiddenTech > 0 && (
          <li>
            <button
              type="button"
              className={`chip ${styles.moreChip}`}
              aria-expanded={allTech}
              onClick={() => setAllTech((v) => !v)}
            >
              {allTech ? 'Show less' : `+${hiddenTech} more`}
            </button>
          </li>
        )}
      </ul>

      {(project.github || project.demo) && (
        <div className={styles.links}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <GitHubIcon size={16} />
              Code
              <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {demoIsPackage ? <Package size={16} aria-hidden /> : <ArrowUpRight size={16} aria-hidden />}
              {project.demoLabel || 'Live demo'}
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
