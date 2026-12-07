import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="wrap flex min-h-[70vh] flex-col items-start justify-center py-32">
        <p className="label mb-3">404</p>
        <h1 className="heading">This page doesn’t exist</h1>
        <p className="mt-3 max-w-md" style={{ color: 'var(--ink-2)' }}>
          The link may be broken or the page may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Go home</Link>
          <Link href="/#projects" className="btn-ghost">See projects</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
