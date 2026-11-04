import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { blogPosts, getPostBySlug } from '@/data/blogs';
import { site } from '@/data/site';
import { formatDateUTC } from '../../lib/formatDate';
import styles from '../blog.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [site.name],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <header className="page-hero">
        <div className={`container ${styles.narrow}`}>
          <Link href="/blog" className={styles.back}>
            <ArrowLeft size={16} aria-hidden />
            All articles
          </Link>
          <span className={styles.category}>{post.category}</span>
          <h1 className={styles.postTitle}>{post.title}</h1>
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
        </div>
      </header>

      <div className="section">
        <div className={`container ${styles.narrow}`}>
          {/* contentHtml is authored in-repo (src/data/blogs.js), never user-supplied. */}
          <div className={styles.postBody} dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          <footer className={styles.postFooter}>
            <Link href="/blog" className="btn btn-secondary">
              <ArrowLeft size={18} aria-hidden />
              Back to all articles
            </Link>
          </footer>
        </div>
      </div>
    </article>
  );
}
