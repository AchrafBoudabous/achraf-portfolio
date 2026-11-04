import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { blogPosts } from '@/data/blogs';
import { formatDateUTC } from '../lib/formatDate';
import styles from './blog.module.css';

export const metadata = {
  title: 'Blog',
  description: 'Articles on software engineering, AI quality assurance, automation, and technology.',
  alternates: { canonical: '/blog' },
};

export default function Blog() {
  const posts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Blog</span>
          <h1 className="page-title">Writing</h1>
          <p className="page-lead">Insights on software engineering, AI, automation, and technology trends.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {posts.length === 0 ? (
            <div className={styles.empty}>
              <h2>Posts coming soon</h2>
              <p>Articles on software engineering, AI, and automation — stay tuned.</p>
            </div>
          ) : (
            <ul className={styles.grid} role="list">
              {posts.map((post) => (
                <li key={post.id}>
                  <article className={`card card-hover ${styles.card}`}>
                    <span className={styles.category}>{post.category}</span>
                    <h2 className={styles.cardTitle}>
                      <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className={styles.excerpt}>{post.excerpt}</p>
                    <div className={styles.meta}>
                      <span>
                        <Calendar size={14} aria-hidden />
                        <time dateTime={post.date}>{formatDateUTC(post.date)}</time>
                      </span>
                      <span>
                        <Clock size={14} aria-hidden />
                        {post.readTime}
                      </span>
                    </div>
                    <span className={styles.readMore} aria-hidden>
                      Read article <ArrowRight size={16} />
                    </span>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
