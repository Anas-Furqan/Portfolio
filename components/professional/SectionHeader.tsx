/* Hairline rule, muted section number, one serif heading. Same left edge everywhere. */
export default function SectionHeader({ n, title, intro }: { n: string; title: string; intro?: string }) {
  return (
    <header data-reveal className="mb-12 border-t border-line pt-6 md:mb-16">
      <p className="text-sm tabular-nums text-muted">{n}</p>
      <h2 className="h-section mt-4">{title}</h2>
      {intro && <p className="measure mt-4 text-muted">{intro}</p>}
    </header>
  );
}
