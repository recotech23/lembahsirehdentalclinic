export function SectionHeader({
  eyebrow,
  heading,
  lead,
  align = 'left',
  className = '',
}: {
  eyebrow: string;
  heading: string;
  lead?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)] ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-serif-editorial mt-3 text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] text-[var(--ink)] text-balance">
        {heading}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{lead}</p>}
    </div>
  );
}
