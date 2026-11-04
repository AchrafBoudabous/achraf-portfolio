import Link from 'next/link';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { navLinks, site } from '@/data/site';
import styles from '../styles/Footer.module.css';

const YEAR = new Date().getUTCFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.tagline}>{site.role} · {site.location}</p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links} role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.socials}>
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${site.email}`} className="icon-btn" aria-label="Email">
            <Mail size={18} aria-hidden />
          </a>
        </div>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© {YEAR} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
