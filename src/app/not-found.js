import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 16 }}>
        <span className="eyebrow">Error 404</span>
        <h1 className="page-title">Page not found</h1>
        <p className="section-lead">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={18} aria-hidden />
          Back to home
        </Link>
      </div>
    </section>
  );
}
