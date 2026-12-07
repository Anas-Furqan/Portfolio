import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/data/site';
import ScrollReveal from '@/components/ScrollReveal';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const description =
  'Full-stack developer in Karachi building real-time web apps and AI tools. CS student at FAST-NUCES.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Anas Furqan — Full Stack Developer', template: '%s — Anas Furqan' },
  description,
  keywords: ['Anas Furqan', 'Full Stack Developer', 'Next.js', 'React', 'TypeScript', 'Real-time', 'Karachi', 'FAST-NUCES'],
  authors: [{ name: 'Anas Furqan', url: SITE_URL }],
  creator: 'Anas Furqan',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Anas Furqan',
    title: 'Anas Furqan — Full Stack Developer',
    description,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: 'Anas Furqan — Full Stack Developer', description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5EFE6' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
};

// Runs before first paint: apply saved theme, and decide whether the
// one-time intro plays (first visit of the session to "/" only).
const bootScript = `
(function () {
  var d = document.documentElement;
  try {
    var t = localStorage.getItem('af-theme');
    if (t === 'light' || (!t && matchMedia('(prefers-color-scheme: light)').matches)) d.setAttribute('data-theme', 'light');
  } catch (e) {}
  try {
    if (location.pathname === '/' && !location.search && !location.hash && !sessionStorage.getItem('af-intro')) {
      d.setAttribute('data-intro', '');
    }
    sessionStorage.setItem('af-intro', '1');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
