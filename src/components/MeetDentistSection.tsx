import { ArrowRight, Instagram } from 'lucide-react';
import { DENTIST_COPY, DR_YINNIE } from '../data/dentistProfile';
import { buildPath } from '../lib/routing';
import type { Lang } from '../types/site';

export function DoctorPortraitPlaceholder({
  label,
  sublabel,
  compact = false,
}: {
  label: string;
  sublabel: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`theme-surface relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] text-center ${
        compact ? 'h-[168px] sm:h-[220px] lg:h-full lg:min-h-[340px]' : 'aspect-[4/5] w-full'
      }`}
      role="img"
      aria-label={`${DR_YINNIE.fullName} — ${label}`}
    >
      {/* Subtle architectural radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, var(--surface-white) 0%, transparent 68%)',
          opacity: 0.7,
        }}
      />
      <div className="relative z-10 flex flex-col items-center px-5">
        <span
          aria-hidden="true"
          className={`font-serif-editorial inline-flex items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] shadow-xs ${
            compact ? 'h-16 w-16 text-2xl lg:h-24 lg:w-24 lg:text-4xl' : 'h-24 w-24 text-4xl'
          }`}
        >
          YG
        </span>
        <span className="mt-3 text-xs font-semibold tracking-wide text-[var(--ink)]">{sublabel}</span>
        <span className="mt-1 inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--surface-white)]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
          {label}
        </span>
      </div>
    </div>
  );
}

export function MeetDentistSection({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
}) {
  const c = DENTIST_COPY[lang].homeSection;
  const profileHref = buildPath('dentist', lang);

  const handleProfileClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(profileHref);
  };

  return (
    <section
      id="meet-dentist"
      aria-labelledby="meet-dentist-heading"
      className="hairline-t bg-[var(--surface-white)] py-11 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center" data-reveal>
          {/* Portrait side (compact on mobile to keep section ~450-550px) */}
          <div className="lg:col-span-5">
            <DoctorPortraitPlaceholder
              label={c.portraitPlaceholderLabel}
              sublabel={c.portraitPlaceholderSub}
              compact
            />
          </div>

          {/* Editorial text & CTAs */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {c.eyebrow}
            </p>

            <h2
              id="meet-dentist-heading"
              className="font-serif-editorial mt-2 text-[clamp(1.95rem,4.2vw,3.35rem)] leading-[1.06] text-[var(--ink)] text-balance"
            >
              {c.headline}
            </h2>

            <p className="mt-2.5 text-sm font-semibold text-[var(--brand-text)]">
              {DR_YINNIE.fullName}{' '}
              <span className="font-normal text-[var(--muted)]">· {c.designation}</span>
            </p>

            <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
              {c.shortIntro}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={profileHref}
                onClick={handleProfileClick}
                className="btn-indigo !min-h-[44px] !px-5 !text-sm"
              >
                <span>{c.primaryCta}</span>
                <ArrowRight size={15} className="arrow-right" />
              </a>

              <a
                href={DR_YINNIE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${DR_YINNIE.fullName} Instagram (${DR_YINNIE.instagramHandle})`}
                className="btn-outline !min-h-[44px] !px-4 !text-xs sm:!text-sm"
              >
                <Instagram size={15} aria-hidden="true" />
                <span>{DR_YINNIE.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
