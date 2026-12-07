import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="wrap flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="text-sm tabular-nums text-muted">404</p>
        <h1 className="h-section mt-4">This page doesn’t exist</h1>
        <p className="measure mt-4 text-muted">
          The link may be broken or the page may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">Go home</Link>
          <Link href="/#projects" className="btn-outline">See projects</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
