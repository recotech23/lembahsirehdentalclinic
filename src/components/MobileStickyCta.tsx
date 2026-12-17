import { ArrowUpRight, MapPin } from 'lucide-react';
import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import type { Lang } from '../types/site';

export function MobileStickyCta({
  lang,
  visible,
  ctaLabel,
  onBookClick,
}: {
  lang: Lang;
  visible: boolean;
  ctaLabel?: string;
  onBookClick: () => void;
}) {
  if (!visible) return null;
  const label = ctaLabel ?? COPY[lang].nav.book;

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
      <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--dock-bg)] p-1.5 shadow-[var(--dock-shadow)] backdrop-blur-md">
        <a
          href={CLINIC.maps}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Google Maps Directions"
          className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)]"
        >
          <MapPin size={18} />
        </a>
        <button type="button" onClick={onBookClick} className="btn-indigo flex-1 !min-h-[44px] !text-sm">
          <span>{label}</span>
          <ArrowUpRight size={16} className="arrow-diag" />
        </button>
      </div>
    </div>
  );
}
