import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Anas Furqan — Full Stack & Real-Time Systems Developer',
  description:
    'Full Stack Developer specializing in real-time systems, AI applications, blockchain, and hackathon leadership. Building at FAST-NUCES.',
  keywords: ['Anas Furqan', 'Full Stack Developer', 'Real-Time Systems', 'Next.js', 'React', 'TypeScript', 'Socket.IO', 'Web3', 'Blockchain', 'Pakistan', 'FAST-NUCES', 'Hackathon'],
  authors: [{ name: 'Anas Furqan' }],
  creator: 'Anas Furqan',
  openGraph: {
    title: 'Anas Furqan — Full Stack Developer',
    description: 'Building real-time systems, AI applications, and blockchain experiences.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anas Furqan — Full Stack Developer',
    description: 'Building real-time systems, AI applications, and blockchain experiences.',
  },
  robots: { index: true, follow: true },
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="icon" href="/profile.webp" type="image/webp" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
