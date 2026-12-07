import type { Metadata } from 'next';
import TerminalView from '@/components/terminal/TerminalView';

export const metadata: Metadata = {
  title: 'Terminal',
  description: 'Browse Anas Furqan’s portfolio from a command-line interface.',
  alternates: { canonical: '/terminal' },
};

export default function TerminalPage() {
  return <TerminalView />;
}
