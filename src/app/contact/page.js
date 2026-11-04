import { Mail, MapPin, Phone } from 'lucide-react';
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from '@/components/BrandIcons';
import { site } from '@/data/site';
import ContactForm from './ContactForm';
import styles from './contact.module.css';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Achraf Boudabous about job opportunities, freelance projects, or collaborations.',
  alternates: { canonical: '/contact' },
};

const methods = [
  { icon: <Mail size={18} aria-hidden />, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: <Phone size={18} aria-hidden />, label: 'Phone', value: site.phone, href: site.phoneHref },
  { icon: <WhatsAppIcon />, label: 'WhatsApp', value: 'Message me directly', href: site.whatsapp, external: true },
  { icon: <MapPin size={18} aria-hidden />, label: 'Location', value: site.location },
];

const socials = [
  { label: 'LinkedIn', href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', href: site.socials.github, Icon: GitHubIcon },
  { label: 'Instagram', href: site.socials.instagram, Icon: InstagramIcon },
  { label: 'Facebook', href: site.socials.facebook, Icon: FacebookIcon },
];

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="page-title">Let&apos;s work together</h1>
          <p className="page-lead">
            Open to full-time roles, freelance projects, and collaborations. I typically respond within 12–24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <div className={styles.info}>
            <h2 className={styles.heading}>Contact details</h2>
            <ul className={styles.methods} role="list">
              {methods.map((m) => {
                const inner = (
                  <>
                    <span className={styles.methodIcon}>{m.icon}</span>
                    <span>
                      <span className={styles.methodLabel}>{m.label}</span>
                      <span className={styles.methodValue}>{m.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={m.label}>
                    {m.href ? (
                      <a
                        href={m.href}
                        className={`${styles.method} ${styles.methodLink}`}
                        {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={styles.method}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <h3 className={styles.subheading}>Find me online</h3>
            <div className={styles.socials}>
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className={`card ${styles.formCard}`}>
            <h2 className={styles.heading}>Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
