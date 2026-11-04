'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { FILTERS, FILTER_LABELS } from '@/data/projects';
import { projectTime } from '../lib/formatDate';
import styles from './portfolio.module.css';

export default function PortfolioProjects({ projects }) {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const c = { All: projects.length };
    for (const p of projects) c[p.badge] = (c[p.badge] || 0) + 1;
    return c;
  }, [projects]);

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (active !== 'All' && p.badge !== active) return false;
      if (!q) return true;
      return [p.title, p.description, p.institution, ...p.technologies].join(' ').toLowerCase().includes(q);
    });
    return list.sort((a, b) => (sort === 'newest' ? projectTime(b) - projectTime(a) : projectTime(a) - projectTime(b)));
  }, [projects, active, deferredQuery, sort]);

  const reset = () => {
    setActive('All');
    setQuery('');
  };

  return (
    <section className={`section ${styles.projects}`} aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading" className="sr-only">
          Project list
        </h2>

        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search size={18} className={styles.searchIcon} aria-hidden />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or technology (e.g. FastAPI, Supabase)"
              className={styles.search}
              autoComplete="off"
            />
            {query && (
              <button type="button" className={styles.clear} onClick={() => setQuery('')} aria-label="Clear search">
                <X size={16} aria-hidden />
              </button>
            )}
          </div>

          <div className={styles.sortWrap}>
            <label htmlFor="project-sort" className={styles.sortLabel}>
              Sort
            </label>
            <select id="project-sort" value={sort} onChange={(e) => setSort(e.target.value)} className={styles.sort}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter by project type">
          {FILTERS.filter((f) => counts[f]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`${styles.filter} ${active === f ? styles.filterActive : ''}`}
            >
              {FILTER_LABELS[f] || f}
              <span className={styles.count}>{counts[f]}</span>
            </button>
          ))}
        </div>

        <p className={styles.resultCount} role="status" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>

        {visible.length > 0 ? (
          <ul className={styles.grid} role="list">
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>No projects match your search.</p>
            <p>Try a different keyword or clear the filters.</p>
            <button type="button" className="btn btn-secondary" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
