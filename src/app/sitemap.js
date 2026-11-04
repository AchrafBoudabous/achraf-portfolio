import { blogPosts } from '@/data/blogs';
import { site } from '@/data/site';

export default function sitemap() {
  const pages = ['', '/about', '/portfolio', '/blog', '/contact'].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
