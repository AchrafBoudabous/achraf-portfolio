import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import PortfolioProjects from './PortfolioProjects';
import styles from './portfolio.module.css';

export const metadata = {
  title: 'Projects',
  description:
    'Projects by Achraf Boudabous across AI, automation, and full-stack development: theses, work projects, and open-source personal projects.',
  alternates: { canonical: '/portfolio' },
};

export default function Portfolio() {
  const personal = projects.filter((p) => p.badge === 'Personal Project').length;
  const withDemo = projects.filter((p) => p.demo).length;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Projects</span>
          <h1 className="page-title">Things I&apos;ve built</h1>
          <p className="page-lead">
            {projects.length} projects spanning AI quality assurance, automation, and full-stack web apps.
            {' '}{personal} are personal projects with source code on GitHub, and {withDemo} have a live demo.
          </p>
        </div>
      </section>

      <PortfolioProjects projects={projects} />

      <section className={`section section-alt ${styles.cta}`}>
        <div className="container">
          <span className="eyebrow">Let&apos;s work together</span>
          <h2 className="section-title">Open to new opportunities</h2>
          <p className="section-lead">
            I&apos;m open to full-time roles, freelance work, and collaborations in software engineering, AI, and
            automation.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Get in touch
            <ArrowRight size={18} className="arrow" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
