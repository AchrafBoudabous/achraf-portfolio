'use client';

import { useRef, useState } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { site } from '@/data/site';
import styles from './contact.module.css';

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');
  const statusRef = useRef(null);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(EMPTY);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.message || 'Something went wrong.');
        setStatus('error');
      }
    } catch {
      setError('Network error. Please check your connection.');
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const sending = status === 'sending';

  return (
    <form onSubmit={onSubmit} className={styles.form} aria-describedby="form-note">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name"
            value={form.name} onChange={onChange} placeholder="Jane Doe" />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email"
            value={form.email} onChange={onChange} placeholder="jane@company.com" />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" type="text" required maxLength={150}
          value={form.subject} onChange={onChange} placeholder="Job opportunity, project, collaboration…" />
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="message">Message</label>
          <span className={styles.counter} aria-hidden>
            {form.message.length}/5000
          </span>
        </div>
        <textarea id="message" name="message" rows={6} required maxLength={5000}
          value={form.message} onChange={onChange} placeholder="Tell me about your project or role…" />
      </div>

      {/* Honeypot: hidden from people and assistive tech, filled in by bots */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off"
          value={form.website} onChange={onChange} />
      </div>

      <button type="submit" className="btn btn-primary" disabled={sending} aria-busy={sending}>
        {sending ? (
          <>
            <LoaderCircle size={18} className={styles.spin} aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send size={18} aria-hidden /> Send message
          </>
        )}
      </button>

      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className={styles.statusRegion}>
        {status === 'success' && (
          <p className={styles.success}>
            <CircleCheck size={18} aria-hidden />
            Thanks! Your message was sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status === 'error' && (
          <p className={styles.error}>
            <CircleAlert size={18} aria-hidden />
            <span>
              {error} You can also email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
            </span>
          </p>
        )}
      </div>

      <p id="form-note" className={styles.note}>
        All fields are required. Your details are only used to reply to you.
      </p>
    </form>
  );
}
