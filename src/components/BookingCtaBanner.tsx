import { ArrowUpRight, Phone, Sparkles } from 'lucide-react';
import { CLINIC } from '../lib/clinic';

export function BookingCtaBanner({
  eyebrow,
  title,
  supportingCopy,
  primaryLabel,
  onPrimaryClick,
  callLabel,
  directWhatsAppHref,
  directWhatsAppLabel,
  inquiryNotice,
  className = '',
}: {
  eyebrow: string;
  title: string;
  supportingCopy: string;
  primaryLabel: string;
  onPrimaryClick: () => void;
  callLabel: string;
  directWhatsAppHref?: string;
  directWhatsAppLabel?: string;
  inquiryNotice?: string;
  className?: string;
}) {
  return (
    <div
      className={`theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] px-6 py-12 sm:px-12 sm:py-16 text-center ${className}`}
      data-reveal
    >
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
        <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-serif-editorial mx-auto mt-3 max-w-2xl text-[clamp(2.25rem,5vw,3.85rem)] leading-[1.04] text-[var(--ink)] text-balance">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">{supportingCopy}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <button type="button" onClick={onPrimaryClick} className="btn-indigo">
          <span>{primaryLabel}</span>
          <ArrowUpRight size={17} className="arrow-diag" />
        </button>
        {directWhatsAppHref && directWhatsAppLabel && (
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline bg-[var(--surface-white)]"
          >
            <span>{directWhatsAppLabel}</span>
            <ArrowUpRight size={15} className="arrow-diag" />
          </a>
        )}
        <a href={CLINIC.phoneHref} className="btn-outline bg-[var(--surface-white)]">
          <Phone size={15} aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
      </div>
      {inquiryNotice && (
        <p className="mx-auto mt-5 max-w-lg text-xs leading-relaxed text-[var(--subtle-text)]">{inquiryNotice}</p>
      )}
    </div>
  );
}
