import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';
import { projects } from '@/data/projects';
import { about } from '@/data/about';
import { site } from '@/data/site';
import { projectTime } from './lib/formatDate';
import styles from './page.module.css';

const CORE_STACK = [
  'Python', 'JavaScript', 'TypeScript', 'Next.js', 'React', 'FastAPI',
  'Azure AI', 'Power Platform', 'Copilot Studio', 'Supabase', 'PostgreSQL', 'Docker',
];

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => projectTime(b) - projectTime(a))
  .slice(0, 3);

const stats = [
  { value: '2+', label: 'Years of experience' },
  { value: String(projects.length), label: 'Projects built' },
  { value: String(about.certifications.length), label: 'Certifications' },
  { value: '3', label: 'Countries worked in' },
];

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  image: `${site.url}/images/Me.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Fulda', addressCountry: 'DE' },
  alumniOf: ['Fulda University of Applied Sciences', 'University of Bahrain'],
  sameAs: [site.socials.github, site.socials.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className={styles.status}>
              <span className={styles.statusDot} aria-hidden />
              Open to new opportunities
            </p>
            <h1 className={styles.title}>
              Hi, I&apos;m Achraf.
              <span className={styles.titleSub}>I build intelligent software that saves people time.</span>
            </h1>
            <p className={styles.lead}>
              Software engineer specializing in AI-powered automation, low-code solutions with Microsoft Power
              Platform, and full-stack web applications.
            </p>
            <p className={styles.location}>
              <MapPin size={16} aria-hidden />
              {site.location}
            </p>
            <div className={styles.ctas}>
              <Link href="/portfolio" className="btn btn-primary">
                View my projects
                <ArrowRight size={18} className="arrow" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                <Mail size={18} aria-hidden />
                Get in touch
              </Link>
            </div>
            <div className={styles.socials}>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
                <GitHubIcon />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className={styles.photoWrap}>
            <Image
              src="/images/Me.jpg"
              alt="Portrait of Achraf Boudabous"
              width={360}
              height={360}
              sizes="(max-width: 860px) 160px, 360px"
              className={styles.photo}
              priority
            />
          </div>
        </div>

        <div className="container">
          <dl className={styles.stats}>
            {stats.map(({ value, label }) => (
              <div key={label} className={styles.stat}>
                <dt className={styles.statLabel}>{label}</dt>
                <dd className={styles.statValue}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <span className="eyebrow">Selected work</span>
              <h2 id="featured-heading" className="section-title">Featured projects</h2>
              <p className="section-lead">A few recent projects I&apos;m proud of, from AI testing tools to real-world web apps.</p>
            </div>
            <Link href="/portfolio" className="btn btn-ghost">
              All {projects.length} projects
              <ArrowRight size={18} className="arrow" aria-hidden />
            </Link>
          </div>
          <ul className={styles.featuredGrid} role="list">
            {featured.map((p) => (
              <li key={p.id}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="section section-alt" aria-labelledby="about-heading">
        <div className={`container ${styles.aboutGrid}`}>
          <div className="section-head">
            <span className="eyebrow">About me</span>
            <h2 id="about-heading" className="section-title">Engineer with a global perspective</h2>
          </div>
          <div className={styles.aboutBody}>
            <p>
              I&apos;m a Tunisian software engineer based in Germany with a Master of Science in Global Software
              Development from Fulda University of Applied Sciences. My work bridges AI-driven automation, low-code
              development, and full-stack engineering.
            </p>
            <p>
              Having lived and worked across Tunisia, Bahrain, and Germany, I focus on building AI-enhanced automation
              with Microsoft Power Platform and Azure AI, and modern web apps that streamline workflows.
            </p>
            <div>
              <h3 className={styles.stackTitle}>Core stack</h3>
              <ul className="chip-list" role="list">
                {CORE_STACK.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/about" className="btn btn-secondary">
              More about me
              <ArrowRight size={18} className="arrow" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className={`container ${styles.cta}`}>
          <h2 className="section-title">Have a project or role in mind?</h2>
          <p className="section-lead">I usually reply within 24 hours.</p>
          <div className={styles.ctas}>
            <Link href="/contact" className="btn btn-primary">
              Start a conversation
              <ArrowRight size={18} className="arrow" aria-hidden />
            </Link>
            <a href={`mailto:${site.email}`} className="btn btn-secondary">
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
